// JavaScript to inject into Instagram's mobile web for dynamic content removal
export const INSTAGRAM_HIDE_JS = `
(function() {
  'use strict';

  // Text patterns that indicate suggested content (multi-language support)
  const SUGGESTED_PATTERNS = [
    'suggested for you',
    'suggestions for you', 
    'suggested posts',
    'suggested reels',
    'recommended for you',
    'discover people',
    'sugerido para ti',
    'sugerencias para ti',
  ];

  function textMatchesSuggested(text) {
    const lower = text.toLowerCase().trim();
    return SUGGESTED_PATTERNS.some(p => lower.includes(p));
  }

  let endOfFeedInserted = false;

  function removeElement(el) {
    if (el && el.parentNode) {
      el.style.display = 'none';
    }
  }

  function createEndOfFeedBanner() {
    if (endOfFeedInserted) return null;
    endOfFeedInserted = true;
    const banner = document.createElement('div');
    banner.id = 'focused-end-of-feed';
    banner.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 24px;text-align:center;background:linear-gradient(180deg,transparent 0%,rgba(0,0,0,0.03) 100%);border-top:1px solid rgba(0,0,0,0.1);margin-top:16px;';
    banner.innerHTML = '<div style="font-size:48px;margin-bottom:16px;">✓</div>' +
      '<div style="font-size:18px;font-weight:600;margin-bottom:8px;color:#262626;">You\\'re all caught up</div>' +
      '<div style="font-size:14px;color:#8e8e8e;max-width:280px;">You\\'ve seen all new posts from people you follow. Time to do something else!</div>' +
      '<div style="margin-top:24px;font-size:13px;color:#c7c7c7;">— Focused Instagram —</div>';
    return banner;
  }

  function hideSuggestedContent() {
    // Find all text nodes / spans that contain suggestion text
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );

    let node;
    while (node = walker.nextNode()) {
      if (textMatchesSuggested(node.textContent || '')) {
        // Walk up to find a reasonable container to hide
        let container = node.parentElement;
        for (let i = 0; i < 8 && container; i++) {
          const parent = container.parentElement;
          if (!parent) break;
          if (parent.tagName === 'ARTICLE' || parent.tagName === 'MAIN' || parent.role === 'main') {
            break;
          }
          if (container.nextElementSibling || container.previousElementSibling) {
            removeElement(container);
            // Insert end-of-feed banner before the hidden suggested content
            if (!endOfFeedInserted) {
              const banner = createEndOfFeedBanner();
              if (banner) {
                container.parentElement.insertBefore(banner, container);
              }
            }
            // Also hide all subsequent siblings (suggested posts that follow)
            let sibling = container.nextElementSibling;
            while (sibling) {
              if (sibling.id !== 'focused-end-of-feed') {
                sibling.style.display = 'none';
              }
              sibling = sibling.nextElementSibling;
            }
            break;
          }
          container = parent;
        }
      }
    }
  }

  // URL interception — block /explore/ and /reels/ navigation
  function checkAndRedirectURL() {
    const path = window.location.pathname;
    if (path.startsWith('/explore') || path.startsWith('/reels')) {
      window.location.replace('/');
    }
  }

  // Run on initial load
  hideSuggestedContent();
  checkAndRedirectURL();

  // MutationObserver for dynamically loaded content
  const observer = new MutationObserver(function(mutations) {
    let shouldCheck = false;
    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        shouldCheck = true;
        break;
      }
    }
    if (shouldCheck) {
      hideSuggestedContent();
      checkAndRedirectURL();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Also intercept pushState/replaceState for SPA navigation
  const origPushState = history.pushState;
  const origReplaceState = history.replaceState;

  history.pushState = function() {
    origPushState.apply(this, arguments);
    setTimeout(checkAndRedirectURL, 0);
  };
  history.replaceState = function() {
    origReplaceState.apply(this, arguments);
    setTimeout(checkAndRedirectURL, 0);
  };

  window.addEventListener('popstate', checkAndRedirectURL);
})();
`;
