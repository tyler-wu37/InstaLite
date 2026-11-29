import { describe, expect, it, afterEach } from "vitest";
import { generateInstagramCSS } from "@/lib/instagram-css";
import { generateInstagramJS } from "@/lib/instagram-js";
import { DEFAULT_SETTINGS, loadSettings, saveSettings } from "@/lib/settings";
import { generateUserscript } from "@/lib/userscript";

afterEach(() => localStorage.clear());

describe("userscript export", () => {
  it("combines both generators using the saved settings", () => {
    const settings = { ...DEFAULT_SETTINGS, blockReels: false, quoteStyle: "productivity" as const };
    saveSettings(settings);
    const saved = loadSettings();
    const script = generateUserscript(saved);
    expect(script).toContain(`style.textContent = ${JSON.stringify(generateInstagramCSS(settings))};`);
    expect(script).toContain(generateInstagramJS(settings));
    expect(script).toContain("Focus on being productive instead of busy.");
    expect(script).not.toContain("path.startsWith('/reels')");
    expect(script).toContain("path.startsWith('/explore')");
    expect(() => new Function(script)).not.toThrow();
  });

  it("exports reel blocking when enabled", () => {
    const script = generateUserscript(DEFAULT_SETTINGS);
    expect(script).toContain('a[href*=\\"/reels\\"]');
    expect(script).toContain("path.startsWith('/reels')");
    expect(() => new Function(script)).not.toThrow();
  });

  it("omits quotes and the wall when disabled in saved settings", () => {
    saveSettings({ ...DEFAULT_SETTINGS, showEndOfFeed: false, quoteStyle: "none" });
    const script = generateUserscript(loadSettings());
    expect(script).not.toContain("function createEndOfFeedBanner");
    expect(script).not.toContain("Almost everything will work again");
    expect(() => new Function(script)).not.toThrow();
  });
});