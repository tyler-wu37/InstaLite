import { type FocusedSettings } from "./settings";

// CSS to inject into Instagram's mobile web to hide distracting content
export function generateInstagramCSS(settings: FocusedSettings): string {
  const rules: string[] = [];

  if (settings.blockReels) {
    rules.push(`
a[href="/reels/"],
a[href*="/reels"] {
  display: none !important;
}`);
  }

  if (settings.blockExplore) {
    rules.push(`
a[href="/explore/"],
a[href*="/explore"] {
  display: none !important;
}`);
  }

  if (settings.blockSuggestedPosts) {
    rules.push(`
article + div:has(> div > div > div > span:not(:empty)),
div[style*="order"]:has(a[href*="/explore/"]) {
  display: none !important;
}
div[role="presentation"]:has(> div > div > a[href="/explore/"]) {
  display: none !important;
}`);
  }

  if (settings.blockSuggestedUsers) {
    rules.push(`
div:has(> div > div > span:not(:empty)):has(a[href*="suggested"]) {
  display: none !important;
}`);
  }

  if (settings.blockReelsInFeed) {
    rules.push(`
div:has(> div > div > div[role="button"] > div > video):not(article *) {
  display: none !important;
}`);
  }

  // Always space nav items evenly
  rules.push(`
nav[role="navigation"] > div {
  justify-content: space-around !important;
}`);

  return rules.join("\n");
}
