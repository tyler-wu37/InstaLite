
# Focused Instagram — Installable Web App (PWA)

## Overview
A PWA that provides a distraction-free Instagram landing/info screen, installable to your phone's home screen. Content filtering scripts are provided for use with a userscript manager.

## What stays accessible
- **Home feed** — posts from accounts you follow
- **Stories** — from people you follow
- **DMs / Messages** — full messaging functionality
- **Your profile** — view and edit your own profile
- **Search for specific users** — ability to look up people by name

## What gets blocked (via userscript)
- **Reels tab** — bottom navigation icon and all Reels content
- **Explore page** — search/explore tab hidden, redirected if accessed directly
- **Suggested posts** — "Suggested for you" sections in the feed
- **Suggested users** — "Suggestions for you" follow prompts
- **Reels mixed into feed** — suggested Reels that appear between feed posts

## How it works
1. **PWA wrapper** — Installable web app with offline support and home screen icon
2. **CSS injection script** — Ready-made stylesheet to hide blocked navigation items
3. **JS injection script** — MutationObserver that continuously removes suggested content and intercepts blocked URLs
4. **Content filtering** — Scripts in `src/lib/instagram-css.ts` and `src/lib/instagram-js.ts` for use with Tampermonkey or similar

## Important limitations
- Instagram blocks embedding in iframes, so content filtering requires a userscript manager
- Instagram may change their web UI at any time, requiring rule updates
- Push notifications won't be available
