// Settings types and localStorage persistence

export interface FocusedSettings {
  // Blocking toggles
  blockReels: boolean;
  blockExplore: boolean;
  blockSuggestedPosts: boolean;
  blockSuggestedUsers: boolean;
  blockReelsInFeed: boolean;

  // End-of-feed options
  showEndOfFeed: boolean;
  quoteStyle: "mindfulness" | "productivity" | "humor" | "nature" | "none";
}

export const DEFAULT_SETTINGS: FocusedSettings = {
  blockReels: true,
  blockExplore: true,
  blockSuggestedPosts: true,
  blockSuggestedUsers: true,
  blockReelsInFeed: true,
  showEndOfFeed: true,
  quoteStyle: "mindfulness",
};

const STORAGE_KEY = "focused-instagram-settings";

export function loadSettings(): FocusedSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_SETTINGS };
}

export function saveSettings(settings: FocusedSettings): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
