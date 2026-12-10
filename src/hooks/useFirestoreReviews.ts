import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ClientReview, INITIAL_REVIEWS } from '../data/studioData';
import { db, handleFirestoreError, OperationType } from '../firebase';

const REVIEWS_COLLECTION = 'reviews';
const REVIEWS_STORAGE_KEY = 'mavique_firestore_reviews_v4';
const LEGACY_STORAGE_KEYS = [
  'mavique_client_reviews',
  'mavique_firestore_reviews_v2',
  'mavique_firestore_reviews_v3',
];
const MAX_LIVE_REVIEWS = 50;

// Volumetric & structural bounds synced verbatim with firebase-blueprint.json & firestore.rules
export const REVIEW_FIELD_LIMITS = {
  nameMin: 1,
  nameMax: 80,
  quoteMin: 3,
  quoteMax: 600,
  dateMin: 4,
  dateMax: 32,
  ratingMin: 1,
  ratingMax: 5,
} as const;

const RETIRED_REVIEW_IDS = new Set(['rev-rohan', 'rev-ananya', 'rev-sweatnheal']);
const RETIRED_AUTHOR_NAMES = new Set(['dr. siddhesh patekar', 'dr siddhesh patekar']);

export interface SubmitReviewInput {
  name: string;
  rating: number;
  quote: string;
}

function normalizeAuthorKey(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

function dedupeById(list: ClientReview[]): ClientReview[] {
  const seenIds = new Set<string>();
  const result: ClientReview[] = [];

  for (const review of list) {
    if (RETIRED_REVIEW_IDS.has(review.id)) continue;
    const authorKey = normalizeAuthorKey(review.name);
    if (RETIRED_AUTHOR_NAMES.has(authorKey)) continue;
    if (seenIds.has(review.id)) continue;
    seenIds.add(review.id);
    result.push(review);
  }

  return result;
}

function mergeWithStarterReviews(remoteReviews: ClientReview[]): ClientReview[] {
  const cleaned = dedupeById(remoteReviews);
  if (cleaned.length === 0) return INITIAL_REVIEWS;

  const existingIds = new Set(cleaned.map((r) => r.id));
  const existingStarterNames = new Set(
    cleaned.map((r) => normalizeAuthorKey(r.name))
  );
  const missingStarters = INITIAL_REVIEWS.filter(
    (starter) =>
      !existingIds.has(starter.id) &&
      !existingStarterNames.has(normalizeAuthorKey(starter.name))
  );
  return [...cleaned, ...missingStarters];
}

function readCachedReviews(): ClientReview[] {
  try {
    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      window.localStorage.removeItem(legacyKey);
    }
    const saved = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as ClientReview[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return mergeWithStarterReviews(parsed);
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return INITIAL_REVIEWS;
}

function writeCachedReviews(nextReviews: ClientReview[]) {
  try {
    window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(nextReviews));
  } catch {
    // Ignore storage write errors
  }
}

export function useFirestoreReviews() {
  const [reviews, setReviews] = useState<ClientReview[]>(readCachedReviews);
  const [isLoading, setIsLoading] = useState(true);
  const [liveArrivalCount, setLiveArrivalCount] = useState(0);
  const [listenerError, setListenerError] = useState<Error | null>(null);
  const pendingLocalRef = useRef<Map<string, { review: ClientReview; expiresAt: number }>>(
    new Map()
  );
  const hasLoadedInitialSnapshotRef = useRef(false);
  const knownRemoteIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const reviewsQuery = query(
      collection(db, REVIEWS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(MAX_LIVE_REVIEWS)
    );

    const unsubscribe = onSnapshot(
      reviewsQuery,
      (snapshot) => {
        const now = Date.now();
        const remoteReviews: ClientReview[] = [];
        const remoteIds = new Set<string>();
        let hasNewRemoteReview = false;

        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const id = docSnap.id;
          if (RETIRED_REVIEW_IDS.has(id)) return;
          if (typeof data.name !== 'string' || typeof data.quote !== 'string') return;

          if (
            hasLoadedInitialSnapshotRef.current &&
            !knownRemoteIdsRef.current.has(id) &&
            !pendingLocalRef.current.has(id)
          ) {
            hasNewRemoteReview = true;
          }

          remoteIds.add(id);
          remoteReviews.push({
            id,
            name: data.name,
            rating:
              typeof data.rating === 'number'
                ? Math.min(REVIEW_FIELD_LIMITS.ratingMax, Math.max(REVIEW_FIELD_LIMITS.ratingMin, Math.round(data.rating)))
                : 5,
            quote: data.quote,
            date:
              typeof data.date === 'string' && data.date.trim()
                ? data.date
                : new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          });
        });

        knownRemoteIdsRef.current = remoteIds;
        hasLoadedInitialSnapshotRef.current = true;

        for (const [id, entry] of pendingLocalRef.current.entries()) {
          if (remoteIds.has(id) || entry.expiresAt < now) {
            pendingLocalRef.current.delete(id);
          }
        }

        const pendingReviews = Array.from(pendingLocalRef.current.values())
          .map((entry) => entry.review)
          .filter((r) => !remoteIds.has(r.id));

        const merged = mergeWithStarterReviews([...pendingReviews, ...remoteReviews]);
        setReviews(merged);
        writeCachedReviews(merged);
        if (hasNewRemoteReview) {
          setLiveArrivalCount((prev) => prev + 1);
        }
        setIsLoading(false);
      },
      (error) => {
        setIsLoading(false);
        try {
          handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
        } catch (wrappedError) {
          setListenerError(
            wrappedError instanceof Error ? wrappedError : new Error(String(wrappedError))
          );
        }
      }
    );

    return unsubscribe;
  }, []);

  if (listenerError) {
    throw listenerError;
  }

  const submitReview = useCallback(async (input: SubmitReviewInput): Promise<ClientReview> => {
    const cleanName = input.name.trim().slice(0, REVIEW_FIELD_LIMITS.nameMax);
    const cleanQuote = input.quote.trim().slice(0, REVIEW_FIELD_LIMITS.quoteMax);
    const cleanRating = Math.min(
      REVIEW_FIELD_LIMITS.ratingMax,
      Math.max(REVIEW_FIELD_LIMITS.ratingMin, Math.round(input.rating))
    );
    const cleanDate = new Date()
      .toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
      .slice(0, REVIEW_FIELD_LIMITS.dateMax);

    if (cleanName.length < REVIEW_FIELD_LIMITS.nameMin) {
      throw new Error('Please enter your name.');
    }
    if (cleanQuote.length < REVIEW_FIELD_LIMITS.quoteMin) {
      throw new Error('Please write at least 3 characters for your review.');
    }

    const reviewId = `rev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const newReview: ClientReview = {
      id: reviewId,
      name: cleanName,
      rating: cleanRating,
      quote: cleanQuote,
      date: cleanDate,
    };

    pendingLocalRef.current.set(reviewId, {
      review: newReview,
      expiresAt: Date.now() + 60_000,
    });

    setReviews((prev) => {
      const updated = [newReview, ...prev.filter((r) => r.id !== reviewId)];
      writeCachedReviews(updated);
      return updated;
    });

    const docPath = `${REVIEWS_COLLECTION}/${reviewId}`;
    try {
      await setDoc(doc(db, REVIEWS_COLLECTION, reviewId), {
        name: cleanName,
        rating: cleanRating,
        quote: cleanQuote,
        date: cleanDate,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      pendingLocalRef.current.delete(reviewId);
      setReviews((prev) => {
        const reverted = prev.filter((r) => r.id !== reviewId);
        writeCachedReviews(reverted);
        return reverted;
      });
      handleFirestoreError(error, OperationType.CREATE, docPath);
    }

    return newReview;
  }, []);

  return {
    reviews,
    isLoading,
    liveArrivalCount,
    submitReview,
  };
}
