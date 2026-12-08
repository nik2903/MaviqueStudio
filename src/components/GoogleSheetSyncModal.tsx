import { User } from 'firebase/auth';
import {
  Check,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  LogOut,
  Plus,
  RefreshCw,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { ClientReview } from '../data/studioData';
import {
  createReviewsSpreadsheet,
  ensureSheetHeaders,
  extractSpreadsheetId,
  fetchReviewsFromSheet,
  fetchReviewsFromWebhook,
  getAppsScriptBridgeCode,
  getFirstSheetMetadata,
} from '../lib/googleSheetsReviews';

interface GoogleSheetSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  authUser: User | null;
  accessToken: string | null;
  isSigningIn: boolean;
  onGoogleSignIn: () => Promise<string | null>;
  onGoogleLogout: () => Promise<void>;
  sheetId: string;
  sheetTitle: string;
  webhookUrl: string;
  onSaveConnection: (next: { sheetId?: string; sheetTitle?: string; webhookUrl?: string }) => void;
  onReviewsSynced: (reviews: ClientReview[]) => void;
  currentReviews: ClientReview[];
  onRefreshNow: () => Promise<void>;
  isSyncing: boolean;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function GoogleSheetSyncModal({
  isOpen,
  onClose,
  authUser,
  accessToken,
  isSigningIn,
  onGoogleSignIn,
  onGoogleLogout,
  sheetId,
  sheetTitle,
  webhookUrl,
  onSaveConnection,
  onReviewsSynced,
  currentReviews,
  onRefreshNow,
  isSyncing,
}: GoogleSheetSyncModalProps) {
  const [sheetInput, setSheetInput] = useState(sheetId);
  const [webhookInput, setWebhookInput] = useState(webhookUrl);
  const [busyAction, setBusyAction] = useState<'create' | 'connect' | 'seed' | 'webhook' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);
  const [showPublicGuide, setShowPublicGuide] = useState(true);

  // Explicit user confirmation dialog state for mutating spreadsheet operations
  const [pendingConfirmation, setPendingConfirmation] = useState<{
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => Promise<void>;
  } | null>(null);

  const ensureToken = async (): Promise<string | null> => {
    if (accessToken) return accessToken;
    return await onGoogleSignIn();
  };

  const handleCreateNewSheet = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setBusyAction('create');
    try {
      const token = await ensureToken();
      if (!token) return;
      const created = await createReviewsSpreadsheet(token, currentReviews);
      setSheetInput(created.spreadsheetId);
      onSaveConnection({
        sheetId: created.spreadsheetId,
        sheetTitle: created.spreadsheetTitle,
      });
      setSuccessMsg(`Created "${created.spreadsheetTitle}" and synced ${currentReviews.length} review(s).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to create Google Sheet.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleConnectExistingSheet = async (e: FormEvent) => {
    e.preventDefault();
    const parsedId = extractSpreadsheetId(sheetInput);
    if (!parsedId) {
      setErrorMsg('Please paste a valid Google Sheet URL or spreadsheet ID.');
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    setBusyAction('connect');
    try {
      const token = await ensureToken();
      if (!token) return;

      const { reviews, spreadsheetTitle, sheetTitle: tabTitle } = await fetchReviewsFromSheet(
        parsedId,
        token
      );

      onSaveConnection({
        sheetId: parsedId,
        sheetTitle: spreadsheetTitle,
      });
      setSheetInput(parsedId);

      if (reviews.length > 0) {
        onReviewsSynced(reviews);
        setSuccessMsg(`Connected "${spreadsheetTitle}" (${reviews.length} reviews loaded).`);
      } else {
        // Ask explicit user confirmation before writing headers + reviews into their sheet
        setPendingConfirmation({
          title: `Initialize "${spreadsheetTitle}"?`,
          description: `The tab "${tabTitle}" currently has no review rows. Confirm to add column headers and write your ${currentReviews.length} existing website review(s) into rows A1:F${currentReviews.length + 1}.`,
          confirmLabel: 'Initialize & Sync Reviews',
          onConfirm: async () => {
            setBusyAction('seed');
            try {
              await ensureSheetHeaders(parsedId, tabTitle, token, currentReviews);
              const refreshed = await fetchReviewsFromSheet(parsedId, token);
              onReviewsSynced(refreshed.reviews);
              setSuccessMsg(`Initialized "${spreadsheetTitle}" with ${refreshed.reviews.length} review(s).`);
            } finally {
              setBusyAction(null);
            }
          },
        });
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to connect Google Sheet.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleRequestPushExisting = async () => {
    if (!sheetId) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const token = await ensureToken();
      if (!token) return;
      const meta = await getFirstSheetMetadata(sheetId, token);
      setPendingConfirmation({
        title: `Update "${meta.spreadsheetTitle}"?`,
        description: `This will write column headers and overwrite rows A1:F${currentReviews.length + 1} in tab "${meta.sheetTitle}" with the ${currentReviews.length} review(s) currently shown on the site.`,
        confirmLabel: 'Update Google Sheet',
        onConfirm: async () => {
          setBusyAction('seed');
          try {
            await ensureSheetHeaders(sheetId, meta.sheetTitle, token, currentReviews);
            setSuccessMsg(`Updated "${meta.spreadsheetTitle}" with ${currentReviews.length} review(s).`);
          } finally {
            setBusyAction(null);
          }
        },
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to prepare Google Sheet update.');
    }
  };

  const handleSaveWebhook = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = webhookInput.trim();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!cleaned) {
      onSaveConnection({ webhookUrl: '' });
      setSuccessMsg('Public Apps Script feed disconnected.');
      return;
    }

    setBusyAction('webhook');
    try {
      const remoteReviews = await fetchReviewsFromWebhook(cleaned);
      onSaveConnection({ webhookUrl: cleaned });
      if (remoteReviews.length > 0) {
        onReviewsSynced(remoteReviews);
      }
      setSuccessMsg(
        `Public live sync enabled! (${remoteReviews.length} review(s) fetched from Google Sheet)`
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not reach the Apps Script Web App URL. Make sure "Who has access" is set to Anyone.'
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(getAppsScriptBridgeCode(sheetId || undefined));
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="google-sheet-sync-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/75 p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="bg-white dark:bg-[#17181E] rounded-[20px] max-w-[600px] w-full max-h-[90vh] overflow-y-auto border border-black/10 dark:border-white/12 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-[#C2F4D6] text-[#141414] font-semibold text-[12px] px-3 py-1 rounded-full">
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Google Sheets Live Sync</span>
                </span>
                <h3
                  id="google-sheet-sync-title"
                  className="mt-2 font-display font-extrabold text-[24px] sm:text-[26px] tracking-[-0.025em] text-[#141414] dark:text-[#F5F5F7]"
                >
                  Sync reviews with Google Sheets
                </h3>
                <p className="mt-1 text-[14px] text-[#4A5058] dark:text-[#A8B0BA]">
                  Save every submitted review directly to your spreadsheet and keep your website updated in real time.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Google Sheets settings"
                className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 inline-flex items-center justify-center text-[#141414] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Feedback Messages */}
            {errorMsg && (
              <div className="mt-4 rounded-[12px] border border-[#F85633]/40 bg-[#FFE2DA]/60 dark:bg-[#F85633]/15 px-4 py-3 text-[13.5px] text-[#9A240B] dark:text-[#FFB4A2]">
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="mt-4 rounded-[12px] border border-emerald-500/35 bg-[#C2F4D6]/55 dark:bg-emerald-500/15 px-4 py-3 text-[13.5px] text-[#0F4D2A] dark:text-[#A7F3D0]">
                {successMsg}
              </div>
            )}

            {/* Confirmation Dialog for Mutating Spreadsheet Data */}
            {pendingConfirmation ? (
              <div className="mt-5 rounded-[16px] border-2 border-[#F85633] bg-[#FAFAF9] dark:bg-[#101116] p-5">
                <h4 className="font-display font-bold text-[17px] text-[#141414] dark:text-[#F5F5F7]">
                  {pendingConfirmation.title}
                </h4>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#4A5058] dark:text-[#A8B0BA]">
                  {pendingConfirmation.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setPendingConfirmation(null)}
                    className="px-4 py-2 rounded-[10px] border border-black/15 dark:border-white/15 text-[13.5px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={busyAction === 'seed'}
                    onClick={async () => {
                      const fn = pendingConfirmation.onConfirm;
                      setPendingConfirmation(null);
                      try {
                        await fn();
                      } catch (err) {
                        setErrorMsg(
                          err instanceof Error ? err.message : 'Failed to update Google Sheet.'
                        );
                      }
                    }}
                    className="bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[13.5px] px-5 py-2 rounded-[10px] shadow-[3px_3px_0px_#F85633] cursor-pointer disabled:opacity-60"
                  >
                    {busyAction === 'seed' ? 'Updating...' : pendingConfirmation.confirmLabel}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                {/* Step 1: Google Sign-In */}
                <div className="rounded-[16px] border border-black/10 dark:border-white/12 bg-[#FAFAF9] dark:bg-[#101116] p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-[13px] font-semibold text-[#141414] dark:text-[#F5F5F7]">
                        1. Connect your Google account
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#5B626B] dark:text-[#9CA3AF]">
                        {accessToken && authUser
                          ? `Signed in as ${authUser.displayName || authUser.email}`
                          : 'Sign in with Google to create or link your reviews spreadsheet.'}
                      </p>
                    </div>

                    {accessToken && authUser ? (
                      <button
                        type="button"
                        onClick={onGoogleLogout}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] border border-black/15 dark:border-white/15 text-[13px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0 self-start sm:self-auto"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign out</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={isSigningIn}
                        onClick={onGoogleSignIn}
                        className="gsi-material-button inline-flex items-center gap-3 rounded-full border border-[#747775]/40 bg-white px-4 py-2.5 text-[14px] font-medium text-[#1f1f1f] shadow-sm hover:bg-[#f8f9fa] active:bg-[#f1f3f4] transition-colors cursor-pointer shrink-0 self-start sm:self-auto disabled:opacity-60"
                      >
                        <span className="w-5 h-5 shrink-0 block">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 48 48"
                            className="w-full h-full block"
                          >
                            <path
                              fill="#EA4335"
                              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                            />
                            <path
                              fill="#4285F4"
                              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                            />
                            <path
                              fill="#34A853"
                              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                            />
                          </svg>
                        </span>
                        <span>{isSigningIn ? 'Signing in...' : 'Sign in with Google'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Step 2: Create or Link Spreadsheet */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[13px] font-semibold text-[#141414] dark:text-[#F5F5F7]">
                        2. Choose your Reviews Google Sheet
                      </p>
                      {sheetId && (
                        <p className="mt-0.5 text-[12.5px] text-[#5B626B] dark:text-[#9CA3AF]">
                          Connected: <span className="font-semibold text-[#141414] dark:text-[#F5F5F7]">{sheetTitle || sheetId}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={busyAction === 'create'}
                      onClick={handleCreateNewSheet}
                      className="inline-flex items-center gap-1.5 bg-[#FFD43B] text-[#141414] font-semibold text-[13px] px-3.5 py-2 rounded-[10px] hover:brightness-95 transition-all cursor-pointer disabled:opacity-60"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{busyAction === 'create' ? 'Creating...' : 'Create new Sheet'}</span>
                    </button>
                  </div>

                  <form onSubmit={handleConnectExistingSheet} className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={sheetInput}
                      onChange={(e) => setSheetInput(e.target.value)}
                      placeholder="Paste Google Sheet URL or Spreadsheet ID"
                      className="flex-1 px-3.5 py-2.5 rounded-[10px] border border-black/15 dark:border-white/15 bg-white dark:bg-[#101116] text-[13.5px] text-[#141414] dark:text-[#F5F5F7] placeholder:text-[#6B7280] focus:outline-none focus:border-[#141414] dark:focus:border-[#F85633]"
                    />
                    <button
                      type="submit"
                      disabled={busyAction === 'connect'}
                      className="px-4 py-2.5 rounded-[10px] bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[13.5px] cursor-pointer whitespace-nowrap disabled:opacity-60"
                    >
                      {busyAction === 'connect' ? 'Connecting...' : 'Connect Sheet'}
                    </button>
                  </form>

                  {sheetId && (
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <a
                        href={`https://docs.google.com/spreadsheets/d/${sheetId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-black/15 dark:border-white/15 text-[13px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:border-[#141414] dark:hover:border-white/50"
                      >
                        <span>Open in Google Sheets</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={onRefreshNow}
                        disabled={isSyncing}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-black/15 dark:border-white/15 text-[13px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:border-[#141414] dark:hover:border-white/50 cursor-pointer disabled:opacity-60"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                        <span>{isSyncing ? 'Syncing...' : 'Sync now'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleRequestPushExisting}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] border border-black/15 dark:border-white/15 text-[13px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:border-[#F85633] cursor-pointer"
                      >
                        <span>Push local reviews to Sheet</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Step 3: Public Visitor Real-Time Webhook (Apps Script) */}
                <div className="pt-4 border-t border-black/8 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowPublicGuide((prev) => !prev)}
                    className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div>
                      <p className="text-[13px] font-semibold text-[#141414] dark:text-[#F5F5F7]">
                        3. Allow public visitors to sync without Google sign-in
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#5B626B] dark:text-[#9CA3AF]">
                        Optional 1-minute Apps Script URL so any site visitor can submit &amp; see live Sheet reviews.
                      </p>
                    </div>
                    <span className="text-[12.5px] font-semibold text-[#F85633] shrink-0">
                      {showPublicGuide ? 'Hide' : 'Setup'}
                    </span>
                  </button>

                  {showPublicGuide && (
                    <div className="mt-4 space-y-3 rounded-[14px] border border-black/10 dark:border-white/12 bg-[#FAFAF9] dark:bg-[#101116] p-4">
                      <ol className="text-[12.5px] leading-[1.6] text-[#4A5058] dark:text-[#A8B0BA] list-decimal pl-4 space-y-1">
                        <li>Open your Google Sheet and go to <strong>Extensions → Apps Script</strong>.</li>
                        <li>Paste the script below, deploy as <strong>Web app</strong> (Execute as <em>Me</em>, Who has access: <em>Anyone</em>).</li>
                        <li>Paste the generated Web App URL below (or set <code className="text-[#141414] dark:text-[#F5F5F7]">VITE_REVIEWS_WEBHOOK_URL</code> in env).</li>
                      </ol>

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-medium text-[#5B626B] dark:text-[#9CA3AF]">
                          Apps Script Bridge Code
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyScript}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-black/15 dark:border-white/15 bg-white dark:bg-[#17181E] text-[12px] font-semibold text-[#141414] dark:text-[#F5F5F7] cursor-pointer"
                        >
                          {copiedScript ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#F85633]" />
                              <span>Copied script</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy script</span>
                            </>
                          )}
                        </button>
                      </div>

                      <form onSubmit={handleSaveWebhook} className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="url"
                          value={webhookInput}
                          onChange={(e) => setWebhookInput(e.target.value)}
                          placeholder="https://script.google.com/macros/s/.../exec"
                          className="flex-1 px-3 py-2 rounded-[10px] border border-black/15 dark:border-white/15 bg-white dark:bg-[#17181E] text-[13px] text-[#141414] dark:text-[#F5F5F7] placeholder:text-[#6B7280] focus:outline-none focus:border-[#141414] dark:focus:border-[#F85633]"
                        />
                        <button
                          type="submit"
                          disabled={busyAction === 'webhook'}
                          className="px-4 py-2 rounded-[10px] bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[13px] cursor-pointer whitespace-nowrap disabled:opacity-60"
                        >
                          {busyAction === 'webhook' ? 'Saving...' : 'Save URL'}
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
