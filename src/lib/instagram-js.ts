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

  function removeElement(el) {
    if (el && el.parentNode) {
      el.style.display = 'none';
    }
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
          // Stop at article boundaries or main feed container
          if (parent.tagName === 'ARTICLE' || parent.tagName === 'MAIN' || parent.role === 'main') {
            break;
          }
          // If this looks like a section container (has siblings that are posts), hide it
          if (container.nextElementSibling || container.previousElementSibling) {
            removeElement(container);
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
