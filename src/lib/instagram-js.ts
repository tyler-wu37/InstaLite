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
    const quotes = [
      '"Almost everything will work again if you unplug it for a few minutes — including you." — Anne Lamott',
      '"The ability to be in the present moment is a major component of mental wellness." — Abraham Maslow',
      '"Your calm mind is the ultimate weapon against your challenges." — Bryant McGill',
      '"Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment." — Buddha',
      '"The greatest weapon against stress is our ability to choose one thought over another." — William James',
      '"Life is what happens when you stop scrolling." — Unknown',
      '"Be where you are, not where you think you should be." — Unknown',
      '"You will never reach your destination if you stop and throw stones at every dog that barks." — Winston Churchill',
    ];
    const quote = quotes[Math.floor(Math.random() * quotes.length)];

    const banner = document.createElement('div');
    banner.id = 'focused-end-of-feed';
    banner.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 24px 120px;text-align:center;background:linear-gradient(180deg,transparent 0%,rgba(0,0,0,0.03) 100%);border-top:1px solid rgba(0,0,0,0.1);margin-top:16px;';
    banner.innerHTML = '<div style="font-size:48px;margin-bottom:16px;">✓</div>' +
      '<div style="font-size:18px;font-weight:600;margin-bottom:8px;color:#262626;">You\\'re all caught up</div>' +
      '<div style="font-size:14px;color:#8e8e8e;max-width:280px;margin-bottom:24px;">You\\'ve seen all new posts from people you follow. Time to do something else!</div>' +
      '<div style="font-size:14px;font-style:italic;color:#8e8e8e;max-width:320px;line-height:1.5;padding:16px;border-left:3px solid rgba(0,0,0,0.1);">' + quote + '</div>' +
      '<div style="margin-top:24px;font-size:13px;color:#c7c7c7;">— Focused Instagram —</div>';
    return banner;
  }

  function lockScrollAtBanner() {
    const banner = document.getElementById('focused-end-of-feed');
    if (!banner) return;

    let maxScroll = 0;

    function updateMaxScroll() {
      const rect = banner.getBoundingClientRect();
      const bannerBottom = window.scrollY + rect.top + rect.offsetHeight;
      maxScroll = bannerBottom - window.innerHeight;
      if (maxScroll < 0) maxScroll = 0;
    }

    // Recalculate on resize
    window.addEventListener('resize', updateMaxScroll);
    updateMaxScroll();

    // Clamp scroll position on every scroll event
    window.addEventListener('scroll', function() {
      updateMaxScroll();
      if (window.scrollY > maxScroll) {
        window.scrollTo(0, maxScroll);
      }
    }, { passive: false });

    // Also block touch-scroll past the limit on mobile
    document.addEventListener('touchmove', function(e) {
      if (window.scrollY >= maxScroll) {
        const touch = e.touches[0];
        if (touch && touch.clientY < (window._lastTouchY || 0)) {
          // scrolling down — allow (it will be clamped)
        }
      }
      window._lastTouchY = e.touches[0] ? e.touches[0].clientY : 0;
    }, { passive: true });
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
              // Lock scrolling past the banner
              lockScrollAtBanner();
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
