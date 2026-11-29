import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { loadSettings, saveSettings, type FocusedSettings } from "@/lib/settings";
import { downloadUserscript, generateUserscript } from "@/lib/userscript";
import { ArrowLeft, Check, Copy, Download } from "lucide-react";

const QUOTE_STYLES: { value: FocusedSettings["quoteStyle"]; label: string; description: string }[] = [
  { value: "mindfulness", label: "Mindfulness", description: "Calm, present-moment quotes" },
  { value: "productivity", label: "Productivity", description: "Get-things-done motivation" },
  { value: "humor", label: "Humor", description: "Light-hearted and funny" },
  { value: "nature", label: "Nature", description: "Inspired by the outdoors" },
  { value: "none", label: "None", description: "No quote shown" },
];

const BLOCKING_RULES: { key: keyof FocusedSettings; label: string; description: string }[] = [
  { key: "blockReels", label: "Reels tab", description: "Hide the Reels icon in bottom navigation" },
  { key: "blockExplore", label: "Explore page", description: "Hide Explore tab and redirect if accessed" },
  { key: "blockSuggestedPosts", label: "Suggested posts", description: "Remove \"Suggested for you\" sections" },
  { key: "blockSuggestedUsers", label: "Suggested users", description: "Remove follow suggestions" },
  { key: "blockReelsInFeed", label: "Reels in feed", description: "Hide Reels mixed into your feed" },
];

const Settings = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<FocusedSettings>(loadSettings);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [copying, setCopying] = useState(false);
  const userscript = generateUserscript(settings);

  const updateSetting = <K extends keyof FocusedSettings>(key: K, value: FocusedSettings[K]) => {
    const next = { ...settings, [key]: value };
    setSettings(next);
    saveSettings(next);
    setCopyStatus("idle");
  };

  const copyUserscript = async () => {
    setCopying(true);
    try {
      await navigator.clipboard.writeText(userscript);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    } finally {
      setCopying(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center bg-background p-6">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-accent"
            aria-label="Go back"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        </div>

        {/* Blocking Rules */}
        <div className="space-y-4 rounded-xl border border-border bg-card p-4">
          <h2 className="font-semibold text-foreground">Blocking Rules</h2>
          <p className="text-xs text-muted-foreground">
            Choose which distracting elements to hide on Instagram.
          </p>
          <div className="space-y-4">
            {BLOCKING_RULES.map((rule) => (
              <div key={rule.key} className="flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <Label htmlFor={rule.key} className="text-sm font-medium text-foreground">
                    {rule.label}
                  </Label>
                  <p className="text-xs text-muted-foreground">{rule.description}</p>
                </div>
                <Switch
                  id={rule.key}
                  checked={settings[rule.key] as boolean}
                  onCheckedChange={(checked) => updateSetting(rule.key, checked)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* End of Feed */}
        <div className="space-y-4 rounded-xl border border-border bg-card p-4">
          <h2 className="font-semibold text-foreground">End of Feed</h2>
          <p className="text-xs text-muted-foreground">
            What happens when you've seen all posts from people you follow.
          </p>

          <div className="flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <Label htmlFor="showEndOfFeed" className="text-sm font-medium text-foreground">
                Show "All caught up" wall
              </Label>
              <p className="text-xs text-muted-foreground">
                Stop scrolling with a banner and lock the feed
              </p>
            </div>
            <Switch
              id="showEndOfFeed"
              checked={settings.showEndOfFeed}
              onCheckedChange={(checked) => updateSetting("showEndOfFeed", checked)}
            />
          </div>

          {settings.showEndOfFeed && (
            <div className="space-y-2">
              <Label htmlFor="quoteStyle" className="text-sm font-medium text-foreground">
                Quote style
              </Label>
              <Select
                value={settings.quoteStyle}
                onValueChange={(value) =>
                  updateSetting("quoteStyle", value as FocusedSettings["quoteStyle"])
                }
              >
                <SelectTrigger id="quoteStyle" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {QUOTE_STYLES.map((style) => (
                    <SelectItem key={style.value} value={style.value}>
                      <div className="flex flex-col">
                        <span>{style.label}</span>
                        <span className="text-xs text-muted-foreground">{style.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        <section className="space-y-4 border-t border-border pt-6" aria-labelledby="userscript-heading">
          <h2 id="userscript-heading" className="font-semibold text-foreground">Tampermonkey userscript</h2>
          <div className="flex flex-wrap gap-2">
            <Button onClick={copyUserscript} disabled={copying}>
              {copyStatus === "copied" ? <Check /> : <Copy />}
              {copyStatus === "copied" ? "Copied" : "Copy userscript"}
            </Button>
            <Button variant="outline" onClick={() => downloadUserscript(userscript)}>
              <Download /> Download .user.js
            </Button>
          </div>
          <p role="status" className="text-xs text-muted-foreground">
            {copyStatus === "failed"
              ? "Clipboard unavailable. Select and copy the script below, or download the file."
              : copyStatus === "copied"
                ? "Userscript copied to clipboard."
                : "Includes your saved settings. Replace your installed script after changing them."}
          </p>
          <details className="text-sm text-foreground">
            <summary className="cursor-pointer">View userscript</summary>
            <textarea
              aria-label="Generated Tampermonkey userscript"
              readOnly
              value={userscript}
              spellCheck={false}
              onFocus={(event) => event.currentTarget.select()}
              className="mt-3 h-64 w-full rounded-md border border-input bg-background p-3 font-mono text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </details>
        </section>

        {/* Info */}
        <p className="text-center text-xs text-muted-foreground">
          Settings are saved locally and used when generating your userscript.
        </p>
      </div>
    </div>
  );
};

export default Settings;
