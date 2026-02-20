import { useEffect, useRef, useState } from "react";
import { INSTAGRAM_HIDE_CSS } from "@/lib/instagram-css";
import { INSTAGRAM_HIDE_JS } from "@/lib/instagram-js";

const INSTAGRAM_URL = "https://www.instagram.com/";

const InstagramWebView = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isNative, setIsNative] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    // Check if running inside Capacitor native shell
    const checkNative = async () => {
      try {
        const { Capacitor } = await import("@capacitor/core");
        setIsNative(Capacitor.isNativePlatform());
      } catch {
        setIsNative(false);
      }
    };
    checkNative();
  }, []);

  useEffect(() => {
    // In native mode, Capacitor's webview will load Instagram directly
    // The CSS/JS injection happens via Capacitor's webview plugin config
    // For the web preview, show instructions instead
    if (!isNative) {
      setShowFallback(true);
    }
  }, [isNative]);

  if (showFallback) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
        <div className="w-full max-w-md space-y-6 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[hsl(270,60%,55%)] via-[hsl(330,80%,55%)] to-[hsl(30,90%,55%)]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-10 w-10"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-foreground">
            Focused Instagram
          </h1>
          <p className="text-muted-foreground">
            A distraction-free Instagram experience. No Reels, no Explore, no
            suggested content — just the people you follow.
          </p>

          <div className="space-y-3 rounded-xl border border-border bg-card p-4 text-left">
            <h2 className="font-semibold text-foreground">What's included:</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="text-[hsl(142,70%,45%)]">✓</span> Home feed from people you follow
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[hsl(142,70%,45%)]">✓</span> Stories
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[hsl(142,70%,45%)]">✓</span> Direct Messages
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[hsl(142,70%,45%)]">✓</span> Your profile
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[hsl(142,70%,45%)]">✓</span> Search for specific users
              </li>
            </ul>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-card p-4 text-left">
            <h2 className="font-semibold text-foreground">What's blocked:</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="text-destructive">✗</span> Reels
              </li>
              <li className="flex items-center gap-2">
                <span className="text-destructive">✗</span> Explore page
              </li>
              <li className="flex items-center gap-2">
                <span className="text-destructive">✗</span> Suggested posts &amp; users
              </li>
            </ul>
          </div>

          <p className="text-xs text-muted-foreground">
            This app must be run on an iOS device via Xcode to load Instagram
            in a native webview.
          </p>
        </div>
      </div>
    );
  }

  // Native mode — full screen iframe (Capacitor webview handles the rest)
  return (
    <iframe
      ref={iframeRef}
      src={INSTAGRAM_URL}
      className="h-screen w-screen border-0"
      title="Instagram"
      allow="camera; microphone"
      sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-top-navigation"
    />
  );
};

export default InstagramWebView;
