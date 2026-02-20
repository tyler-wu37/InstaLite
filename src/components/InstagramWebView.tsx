import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Settings } from "lucide-react";

const InstagramWebView = () => {
  const navigate = useNavigate();
  const [showInfo, setShowInfo] = useState(true);

  // Instagram blocks iframes with X-Frame-Options, so in a PWA context
  // we redirect the user to Instagram in the same tab and inject via
  // a bookmarklet/userscript approach. For now, show the info screen.

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <div className="w-full max-w-md space-y-6 text-center">
        {/* Settings button */}
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/settings")}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Settings"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>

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

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Open Instagram
        </a>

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

        <div className="space-y-2 rounded-xl border border-border bg-card p-4 text-left">
          <h2 className="font-semibold text-foreground">Install this app:</h2>
          <p className="text-sm text-muted-foreground">
            <strong>iPhone:</strong> Tap the Share button → "Add to Home Screen"
          </p>
          <p className="text-sm text-muted-foreground">
            <strong>Android:</strong> Tap the browser menu → "Install app"
          </p>
        </div>

        <p className="text-xs text-muted-foreground">
          Content filtering requires a browser extension or userscript manager
          (like Tampermonkey) to inject the blocking rules into Instagram.
        </p>
      </div>
    </div>
  );
};

export default InstagramWebView;
