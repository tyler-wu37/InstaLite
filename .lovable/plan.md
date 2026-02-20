
# Focused Instagram — Native iOS App

## Overview
A native iOS app (built with Capacitor) that loads Instagram's mobile web version inside a controlled webview, with injected CSS/JS to hide distracting features like Reels, Explore, and suggested content — leaving only the core experience.

## What stays accessible
- **Home feed** — posts from accounts you follow
- **Stories** — from people you follow
- **DMs / Messages** — full messaging functionality
- **Your profile** — view and edit your own profile
- **Search for specific users** — ability to look up people by name

## What gets blocked (hidden/removed)
- **Reels tab** — bottom navigation icon and all Reels content
- **Explore page** — search/explore tab hidden, redirected if accessed directly
- **Suggested posts** — "Suggested for you" sections in the feed
- **Suggested users** — "Suggestions for you" follow prompts
- **Reels mixed into feed** — suggested Reels that appear between feed posts

## How it works
1. **Webview wrapper** — The app loads Instagram's mobile web (`instagram.com`) in a full-screen webview
2. **CSS injection** — Custom stylesheets are injected to hide blocked navigation items (Reels, Explore tabs) and suggested content sections
3. **JS injection** — A MutationObserver script continuously monitors the DOM for dynamically loaded suggested content and removes it as it appears
4. **URL blocking** — Navigation to `/explore/` and `/reels/` paths is intercepted and redirected back to the home feed

## App setup
- Native iOS app via Capacitor, runnable on a real iPhone through Xcode
- Clean launch screen and app icon
- The app opens directly to Instagram's login/home page

## Important limitations to be aware of
- Instagram may change their web UI at any time, which could require updating the hiding rules
- Some features may work differently on Instagram's mobile web vs the native Instagram app
- Push notifications won't be available (Instagram web doesn't support them in embedded webviews)
