// CSS to inject into Instagram's mobile web to hide distracting content
export const INSTAGRAM_HIDE_CSS = `
/* ===== Hide Reels tab in bottom navigation ===== */
a[href="/reels/"],
a[href*="/reels"] {
  display: none !important;
}

/* ===== Hide Explore/Search tab in bottom navigation ===== */
a[href="/explore/"],
a[href*="/explore"] {
  display: none !important;
}

/* ===== Hide "Suggested for you" post sections in feed ===== */
/* Targets the "Suggested Posts" header and its container */
article + div:has(> div > div > div > span:not(:empty)),
div[style*="order"]:has(a[href*="/explore/"]) {
  display: none !important;
}

/* ===== Hide suggested users / "Suggestions For You" sidebar/section ===== */
div:has(> div > div > span:not(:empty)):has(a[href*="suggested"]) {
  display: none !important;
}

/* ===== Generic suggested content patterns ===== */
/* Hide any element containing "Suggested for you" text containers */
div[role="presentation"]:has(> div > div > a[href="/explore/"]) {
  display: none !important;
}

/* ===== Hide Reels content mixed into feed ===== */
div:has(> div > div > div[role="button"] > div > video):not(article *) {
  display: none !important;
}

/* ===== Ensure remaining nav items space evenly ===== */
nav[role="navigation"] > div {
  justify-content: space-around !important;
}
`;
