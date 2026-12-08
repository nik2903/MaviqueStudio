import { User } from 'firebase/auth';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ClientReview, INITIAL_REVIEWS } from '../data/studioData';
import { getAccessToken, googleSignIn, initAuth, logout } from '../lib/googleSheetsAuth';
import {
  appendReviewToSheet,
  fetchReviewsFromSheet,
  fetchReviewsFromWebhook,
  postReviewToWebhook,
} from '../lib/googleSheetsReviews';

const REVIEWS_STORAGE_KEY = 'mavique_client_reviews';
const SHEET_ID_STORAGE_KEY = 'mavique_google_sheet_id';
const SHEET_TITLE_STORAGE_KEY = 'mavique_google_sheet_title';
const WEBHOOK_URL_STORAGE_KEY = 'mavique_reviews_webhook_url';

const DEFAULT_POLL_INTERVAL_MS = 8000;

export interface SubmitReviewInput {
  name: string;
  role?: string;
  rating: number;
  quote: string;
}

export interface UseGoogleSheetReviewsOptions {
  pollIntervalMs?: number;
  initialWebhookUrl?: string;
}

const RETIRED_REVIEW_IDS = new Set(['rev-rohan', 'rev-ananya']);

function readStoredReviews(): ClientReview[] {
  try {
    const saved = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as ClientReview[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        const cleaned = parsed.filter((review) => !RETIRED_REVIEW_IDS.has(review.id));
        const withStarters = mergeWithStarterReviews(cleaned);
        if (cleaned.length !== parsed.length) {
          window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(withStarters));
        }
        return withStarters;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return INITIAL_REVIEWS;
}

function mergeWithStarterReviews(remoteReviews: ClientReview[]): ClientReview[] {
  const cleaned = remoteReviews.filter((review) => !RETIRED_REVIEW_IDS.has(review.id));
  if (cleaned.length === 0) return INITIAL_REVIEWS;
  const missingStarters = INITIAL_REVIEWS.filter(
    (starter) => !cleaned.some((remote) => remote.id === starter.id)
  );
  return [...cleaned, ...missingStarters];
}

export function useGoogleSheetReviews(options: UseGoogleSheetReviewsOptions = {}) {
  const { pollIntervalMs = DEFAULT_POLL_INTERVAL_MS, initialWebhookUrl } = options;

  const [reviews, setReviews] = useState<ClientReview[]>(readStoredReviews);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);

  const [sheetId, setSheetId] = useState<string>(() => {
    try {
      return (
        window.localStorage.getItem(SHEET_ID_STORAGE_KEY) ||
        import.meta.env.VITE_GOOGLE_SHEET_ID ||
        ''
      );
    } catch {
      return import.meta.env.VITE_GOOGLE_SHEET_ID || '';
    }
  });

  const [sheetTitle, setSheetTitle] = useState<string>(() => {
    try {
      return window.localStorage.getItem(SHEET_TITLE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [webhookUrl, setWebhookUrl] = useState<string>(() => {
    if (initialWebhookUrl) return initialWebhookUrl;
    try {
      return (
        window.localStorage.getItem(WEBHOOK_URL_STORAGE_KEY) ||
        import.meta.env.VITE_REVIEWS_WEBHOOK_URL ||
        ''
      );
    } catch {
      return import.meta.env.VITE_REVIEWS_WEBHOOK_URL || '';
    }
  });

  const isMountedRef = useRef(true);
  const fetchSequenceRef = useRef(0);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        if (!isMountedRef.current) return;
        setAuthUser(user);
        setAccessToken(token);
      },
      (user) => {
        if (!isMountedRef.current) return;
        setAuthUser(user);
        setAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const applySyncedReviews = useCallback((nextReviews: ClientReview[]) => {
    if (nextReviews.length === 0 || !isMountedRef.current) return;
    const merged = mergeWithStarterReviews(nextReviews);
    setReviews(merged);
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const refreshReviews = useCallback(async () => {
    if (!webhookUrl && (!sheetId || !accessToken)) return;

    const requestId = ++fetchSequenceRef.current;
    if (isMountedRef.current) {
      setIsSyncing(true);
    }

    try {
      if (webhookUrl) {
        const remote = await fetchReviewsFromWebhook(webhookUrl);
        if (!isMountedRef.current || requestId !== fetchSequenceRef.current) return;
        if (remote.length > 0) {
          applySyncedReviews(remote);
        }
        setSyncError(null);
        setLastSyncedAt(Date.now());
        return;
      }

      if (sheetId && accessToken) {
        const result = await fetchReviewsFromSheet(sheetId, accessToken);
        if (!isMountedRef.current || requestId !== fetchSequenceRef.current) return;

        if (result.spreadsheetTitle && result.spreadsheetTitle !== sheetTitle) {
          setSheetTitle(result.spreadsheetTitle);
          try {
            window.localStorage.setItem(SHEET_TITLE_STORAGE_KEY, result.spreadsheetTitle);
          } catch {
            // Ignore storage errors
          }
        }

        if (result.reviews.length > 0) {
          applySyncedReviews(result.reviews);
        }
        setSyncError(null);
        setLastSyncedAt(Date.now());
      }
    } catch (err) {
      if (!isMountedRef.current || requestId !== fetchSequenceRef.current) return;
      setSyncError(err instanceof Error ? err.message : 'Unable to sync reviews right now.');
    } finally {
      if (isMountedRef.current && requestId === fetchSequenceRef.current) {
        setIsSyncing(false);
      }
    }
  }, [accessToken, applySyncedReviews, sheetId, sheetTitle, webhookUrl]);

  // Fetch on mount & keep reviews synced in real-time via polling + focus/online/storage events
  useEffect(() => {
    const handleStorageSync = (event: StorageEvent) => {
      if (event.key === REVIEWS_STORAGE_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue) as ClientReview[];
          if (Array.isArray(parsed) && parsed.length > 0 && isMountedRef.current) {
            setReviews(parsed);
          }
        } catch {
          // Ignore malformed storage updates
        }
      }
      if (event.key === WEBHOOK_URL_STORAGE_KEY) {
        setWebhookUrl(event.newValue || import.meta.env.VITE_REVIEWS_WEBHOOK_URL || '');
      }
    };

    window.addEventListener('storage', handleStorageSync);

    if (!webhookUrl && (!sheetId || !accessToken)) {
      return () => {
        window.removeEventListener('storage', handleStorageSync);
      };
    }

    // Immediate fetch on mount / connection activation
    void refreshReviews();

    const intervalId = window.setInterval(() => {
      void refreshReviews();
    }, pollIntervalMs);

    const handleActiveRefresh = () => {
      if (document.visibilityState === 'visible') {
        void refreshReviews();
      }
    };

    window.addEventListener('focus', handleActiveRefresh);
    window.addEventListener('online', handleActiveRefresh);
    document.addEventListener('visibilitychange', handleActiveRefresh);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('storage', handleStorageSync);
      window.removeEventListener('focus', handleActiveRefresh);
      window.removeEventListener('online', handleActiveRefresh);
      document.removeEventListener('visibilitychange', handleActiveRefresh);
    };
  }, [accessToken, pollIntervalMs, refreshReviews, sheetId, webhookUrl]);

  const signInWithGoogle = useCallback(async (): Promise<string | null> => {
    setIsSigningIn(true);
    try {
      const { user, accessToken: token } = await googleSignIn();
      if (!isMountedRef.current) return null;
      setAuthUser(user);
      setAccessToken(token);
      return token;
    } catch {
      return null;
    } finally {
      if (isMountedRef.current) {
        setIsSigningIn(false);
      }
    }
  }, []);

  const signOutGoogle = useCallback(async () => {
    await logout();
    if (!isMountedRef.current) return;
    setAuthUser(null);
    setAccessToken(null);
  }, []);

  const saveConnection = useCallback(
    (next: { sheetId?: string; sheetTitle?: string; webhookUrl?: string }) => {
      if (next.sheetId !== undefined) {
        setSheetId(next.sheetId);
        try {
          window.localStorage.setItem(SHEET_ID_STORAGE_KEY, next.sheetId);
        } catch {
          // Ignore storage errors
        }
      }
      if (next.sheetTitle !== undefined) {
        setSheetTitle(next.sheetTitle);
        try {
          window.localStorage.setItem(SHEET_TITLE_STORAGE_KEY, next.sheetTitle);
        } catch {
          // Ignore storage errors
        }
      }
      if (next.webhookUrl !== undefined) {
        setWebhookUrl(next.webhookUrl);
        try {
          window.localStorage.setItem(WEBHOOK_URL_STORAGE_KEY, next.webhookUrl);
        } catch {
          // Ignore storage errors
        }
      }
    },
    []
  );

  const submitReview = useCallback(
    async (input: SubmitReviewInput): Promise<ClientReview> => {
      const newReview: ClientReview = {
        id: `rev-${Date.now()}`,
        name: input.name.trim(),
        role: input.role?.trim() || 'Client',
        rating: input.rating,
        quote: input.quote.trim(),
        date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      };

      setReviews((prev) => {
        const updated = [newReview, ...prev];
        try {
          window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage write errors
        }
        return updated;
      });

      try {
        if (webhookUrl) {
          await postReviewToWebhook(webhookUrl, newReview);
          window.setTimeout(() => {
            void refreshReviews();
          }, 1500);
        } else if (sheetId) {
          const token = accessToken || (await getAccessToken());
          if (token) {
            await appendReviewToSheet(sheetId, token, newReview);
            void refreshReviews();
          }
        }
      } catch {
        // Preserve optimistic review locally if background Google Sheet write fails
      }

      return newReview;
    },
    [accessToken, refreshReviews, sheetId, webhookUrl]
  );

  return {
    reviews,
    isSyncing,
    syncError,
    lastSyncedAt,
    webhookUrl,
    sheetId,
    sheetTitle,
    authUser,
    accessToken,
    isSigningIn,
    refreshReviews,
    applySyncedReviews,
    submitReview,
    signInWithGoogle,
    signOutGoogle,
    saveConnection,
  };
}
