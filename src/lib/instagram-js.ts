import { type FocusedSettings } from "./settings";

const QUOTES: Record<string, string[]> = {
  mindfulness: [
    "\u201CAlmost everything will work again if you unplug it for a few minutes \u2014 including you.\u201D \u2014 Anne Lamott",
    "\u201CThe ability to be in the present moment is a major component of mental wellness.\u201D \u2014 Abraham Maslow",
    "\u201CYour calm mind is the ultimate weapon against your challenges.\u201D \u2014 Bryant McGill",
    "\u201CDo not dwell in the past, do not dream of the future, concentrate the mind on the present moment.\u201D \u2014 Buddha",
    "\u201CBe where you are, not where you think you should be.\u201D \u2014 Unknown",
  ],
  productivity: [
    "\u201CThe key is not to prioritize what\u2019s on your schedule, but to schedule your priorities.\u201D \u2014 Stephen Covey",
    "\u201CFocus on being productive instead of busy.\u201D \u2014 Tim Ferriss",
    "\u201CAction is the foundational key to all success.\u201D \u2014 Pablo Picasso",
    "\u201CThe way to get started is to quit talking and begin doing.\u201D \u2014 Walt Disney",
    "\u201CYou don\u2019t need more time, you need more focus.\u201D \u2014 Unknown",
  ],
  humor: [
    "\u201CI\u2019m not procrastinating, I\u2019m doing side quests.\u201D \u2014 Unknown",
    "\u201CMy phone battery lasts longer when I\u2019m not scrolling. Coincidence?\u201D \u2014 Unknown",
    "\u201CTouch grass, as the kids say.\u201D \u2014 The Internet",
    "\u201CThis app just saved you from watching a cat ride a skateboard for the 47th time.\u201D \u2014 Unknown",
    "\u201CCongratulations! You\u2019ve reached the bottom of the internet.\u201D \u2014 Unknown",
  ],
  nature: [
    "\u201CIn every walk with nature, one receives far more than he seeks.\u201D \u2014 John Muir",
    "\u201CThe earth has music for those who listen.\u201D \u2014 William Shakespeare",
    "\u201CLook deep into nature, and then you will understand everything better.\u201D \u2014 Albert Einstein",
    "\u201CThe sun does not shine for a few trees and flowers, but for the wide world\u2019s joy.\u201D \u2014 Henry Ward Beecher",
    "\u201CAdopt the pace of nature: her secret is patience.\u201D \u2014 Ralph Waldo Emerson",
  ],
};

// JavaScript to inject into Instagram's mobile web for dynamic content removal
export function generateInstagramJS(settings: FocusedSettings): string {
  const shouldBlockSuggested = settings.blockSuggestedPosts || settings.blockSuggestedUsers;
  const showEndOfFeed = settings.showEndOfFeed && shouldBlockSuggested;
  const quoteStyle = settings.quoteStyle;
  const quotes = quoteStyle !== "none" ? (QUOTES[quoteStyle] || QUOTES.mindfulness) : [];

  return `
(function() {
  'use strict';

  ${shouldBlockSuggested ? `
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
    var lower = text.toLowerCase().trim();
    return SUGGESTED_PATTERNS.some(function(p) { return lower.includes(p); });
  }
  ` : ""}

  function removeElement(el) {
    if (el && el.parentNode) {
      el.style.display = 'none';
    }
  }

  var endOfFeedInserted = false;

  ${showEndOfFeed ? `
  var quotes = ${JSON.stringify(quotes)};
  var quote = quotes.length > 0 ? quotes[Math.floor(Math.random() * quotes.length)] : '';

  function createEndOfFeedBanner() {
    if (endOfFeedInserted) return null;
    endOfFeedInserted = true;
    var banner = document.createElement('div');
    banner.id = 'focused-end-of-feed';
    banner.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 24px 120px;text-align:center;background:linear-gradient(180deg,transparent 0%,rgba(0,0,0,0.03) 100%);border-top:1px solid rgba(0,0,0,0.1);margin-top:16px;';
    banner.innerHTML = '<div style="font-size:48px;margin-bottom:16px;">✓</div>' +
      '<div style="font-size:18px;font-weight:600;margin-bottom:8px;color:#262626;">You\\'re all caught up</div>' +
      '<div style="font-size:14px;color:#8e8e8e;max-width:280px;margin-bottom:24px;">You\\'ve seen all new posts from people you follow. Time to do something else!</div>' +
      ${quotes.length > 0 ? `'<div style="font-size:14px;font-style:italic;color:#8e8e8e;max-width:320px;line-height:1.5;padding:16px;border-left:3px solid rgba(0,0,0,0.1);">' + quote + '</div>' +` : ""}
      '<div style="margin-top:24px;font-size:13px;color:#c7c7c7;">— Focused Instagram —</div>';
    return banner;
  }

  function lockScrollAtBanner() {
    var banner = document.getElementById('focused-end-of-feed');
    if (!banner) return;
    var maxScroll = 0;
    function updateMaxScroll() {
      var rect = banner.getBoundingClientRect();
      var bannerBottom = window.scrollY + rect.top + rect.offsetHeight;
      maxScroll = bannerBottom - window.innerHeight;
      if (maxScroll < 0) maxScroll = 0;
    }
    window.addEventListener('resize', updateMaxScroll);
    updateMaxScroll();
    window.addEventListener('scroll', function() {
      updateMaxScroll();
      if (window.scrollY > maxScroll) {
        window.scrollTo(0, maxScroll);
      }
    }, { passive: false });
  }
  ` : ""}

  ${shouldBlockSuggested ? `
  function hideSuggestedContent() {
    var walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );
    var node;
    while (node = walker.nextNode()) {
      if (textMatchesSuggested(node.textContent || '')) {
        var container = node.parentElement;
        for (var i = 0; i < 8 && container; i++) {
          var parent = container.parentElement;
          if (!parent) break;
          if (parent.tagName === 'ARTICLE' || parent.tagName === 'MAIN' || parent.role === 'main') break;
          if (container.nextElementSibling || container.previousElementSibling) {
            removeElement(container);
            ${showEndOfFeed ? `
            if (!endOfFeedInserted) {
              var banner = createEndOfFeedBanner();
              if (banner) container.parentElement.insertBefore(banner, container);
              lockScrollAtBanner();
            }
            ` : ""}
            var sibling = container.nextElementSibling;
            while (sibling) {
              if (sibling.id !== 'focused-end-of-feed') sibling.style.display = 'none';
              sibling = sibling.nextElementSibling;
            }
            break;
          }
          container = parent;
        }
      }
    }
  }
  ` : ""}

  ${settings.blockExplore || settings.blockReels ? `
  function checkAndRedirectURL() {
    var path = window.location.pathname;
    ${settings.blockExplore ? `if (path.startsWith('/explore')) { window.location.replace('/'); return; }` : ""}
    ${settings.blockReels ? `if (path.startsWith('/reels')) { window.location.replace('/'); return; }` : ""}
  }
  ` : ""}

  // Run on initial load
  ${shouldBlockSuggested ? "hideSuggestedContent();" : ""}
  ${settings.blockExplore || settings.blockReels ? "checkAndRedirectURL();" : ""}

  // MutationObserver for dynamically loaded content
  var observer = new MutationObserver(function(mutations) {
    var shouldCheck = false;
    for (var i = 0; i < mutations.length; i++) {
      if (mutations[i].addedNodes.length > 0) { shouldCheck = true; break; }
    }
    if (shouldCheck) {
      ${shouldBlockSuggested ? "hideSuggestedContent();" : ""}
      ${settings.blockExplore || settings.blockReels ? "checkAndRedirectURL();" : ""}
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  ${settings.blockExplore || settings.blockReels ? `
  var origPushState = history.pushState;
  var origReplaceState = history.replaceState;
  history.pushState = function() { origPushState.apply(this, arguments); setTimeout(checkAndRedirectURL, 0); };
  history.replaceState = function() { origReplaceState.apply(this, arguments); setTimeout(checkAndRedirectURL, 0); };
  window.addEventListener('popstate', checkAndRedirectURL);
  ` : ""}
})();
`;
}
