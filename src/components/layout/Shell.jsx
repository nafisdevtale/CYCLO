import { useState, lazy, Suspense } from "react";
import { Bell, WifiOff, X } from "lucide-react";
import { useApp } from "@/App.jsx";
import { Btn } from "@/components/common/ui.jsx";
import { SaheliLogo, AmbientGlow } from "@/components/brand/SaheliLogo.jsx";
import { QuickLogSheet } from "@/components/logging/QuickLogSheet.jsx";
import { NovaShell } from "@/components/nova";
import { UnifiedLockScreen } from "@/components/security/UnifiedLockScreen.jsx";
import { AdultTransitionCard } from "@/components/onboarding/AdultTransitionCard.jsx";
import { MissingDobCard } from "@/components/onboarding/MissingDobCard.jsx";
import { useSpeechController } from "@/lib/audioController.ts";

const OnboardingFlow = lazy(() =>
  import("@/components/onboarding/OnboardingFlow.jsx").then((m) => ({ default: m.OnboardingFlow })),
);

export function Shell({ children }) {
  const app = useApp();
  const {
    t,
    prefs,
    setPrefs,
    status,
    isDemo,
    banners,
    dismissBanner,
    isOnline,
    updateWaiting,
    applyUpdate,
    dismissUpdate,
    today,
  } = app;

  const [speechFailed, setSpeechFailed] = useState(false);
  const [quickLogOpen, setQuickLogOpen] = useState(false);
  const { isSpeaking, toggle: toggleSpeech } = useSpeechController();

  if (status === "loading")
    return (
      <div className="flex min-h-screen items-center justify-center p-8 text-center" role="status">
        <div className="flex flex-col items-center gap-3">
          <SaheliLogo size={48} animated />
          <p className="text-sm font-semibold text-muted-foreground">{t("common.loading")}</p>
        </div>
      </div>
    );

  if (status === "error")
    return (
      <div className="flex min-h-screen items-center justify-center p-8 text-center" role="alert">
        <div className="max-w-md rounded-3xl border border-destructive/20 bg-card p-8 shadow-md space-y-3">
          <p className="font-bold text-destructive">{t("set.failed")}</p>
        </div>
      </div>
    );

  if (status === "onboarding")
    return (
      <Suspense
        fallback={
          <div
            className="flex min-h-screen items-center justify-center p-8 text-center"
            role="status"
          >
            <div className="flex flex-col items-center gap-3">
              <SaheliLogo size={48} animated />
              <p className="text-sm font-semibold text-muted-foreground">{t("common.loading")}</p>
            </div>
          </div>
        }
      >
        <OnboardingFlow />
      </Suspense>
    );
  if (status === "locked") return <UnifiedLockScreen />;

  return (
    <>
      <AmbientGlow />

      <NovaShell
        t={t}
        prefs={prefs}
        setPrefs={setPrefs}
        isOnline={isOnline}
        userRole={app.userRole}
        onQuickLog={() => setQuickLogOpen(true)}
        onReadAloud={() => {
          const mainEl = document.getElementById("main");
          const text = mainEl?.innerText || "";
          toggleSpeech(text, prefs.lang);
        }}
        isSpeaking={isSpeaking}
        systemAlerts={
          <>
            <AdultTransitionCard />
            <MissingDobCard />
            {!isOnline && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center justify-center gap-2 border-b border-border bg-muted/80 px-4 py-1.5 text-center text-xs font-semibold text-muted-foreground print:hidden"
              >
                <WifiOff aria-hidden className="h-3.5 w-3.5" />
                <span>{prefs.discreet ? t("pwa.offlineDiscreet") : t("pwa.offline")}</span>
              </div>
            )}

            {updateWaiting && (
              <div
                role="alert"
                aria-live="polite"
                className="mx-auto my-3 w-full max-w-6xl px-4 print:hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-accent p-3.5 text-sm text-accent-foreground shadow-md">
                  <p className="font-semibold">
                    {prefs.discreet ? t("pwa.updateReadyDiscreet") : t("pwa.updateReady")}
                  </p>
                  <div className="flex shrink-0 items-center gap-2">
                    <Btn size="sm" onClick={applyUpdate}>
                      {t("pwa.updateNow")}
                    </Btn>
                    <Btn size="sm" variant="ghost" onClick={dismissUpdate}>
                      {t("pwa.updateLater")}
                    </Btn>
                  </div>
                </div>
              </div>
            )}

            {isDemo && (
              <div className="bg-accent/40 border-b border-accent/60 px-4 py-1 text-center text-xs font-bold text-accent-foreground print:hidden">
                {t("common.demoBadge")}
              </div>
            )}

            {speechFailed && (
              <p
                role="status"
                className="mx-auto max-w-6xl px-4 py-1 text-xs text-muted-foreground print:hidden"
              >
                {t("common.ttsUnsupported")}
              </p>
            )}
          </>
        }
        banners={
          banners.length > 0 && (
            <div
              aria-live="polite"
              className="mx-auto w-full max-w-6xl space-y-2 px-4 pt-3 print:hidden"
            >
              {banners.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-2 rounded-2xl bg-accent/80 p-3 text-sm text-accent-foreground shadow-2xs border border-accent-strong/20"
                >
                  <span className="flex items-center gap-2">
                    <Bell aria-hidden className="h-4 w-4 shrink-0" /> {b.text}
                  </span>
                  <button
                    type="button"
                    aria-label={t("rem.dismiss")}
                    onClick={() => dismissBanner(b.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-background/40 cursor-pointer"
                  >
                    <X aria-hidden className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )
        }
      >
        {children}
      </NovaShell>

      {/* Global Quick Log Sheet */}
      <QuickLogSheet
        isOpen={quickLogOpen}
        onClose={() => setQuickLogOpen(false)}
        targetDate={today}
      />
    </>
  );
}
