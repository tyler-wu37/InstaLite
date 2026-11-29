import { generateInstagramCSS } from "./instagram-css";
import { generateInstagramJS } from "./instagram-js";
import { type FocusedSettings } from "./settings";

export const USERSCRIPT_FILENAME = "focused-instagram.user.js";

export function generateUserscript(settings: FocusedSettings): string {
  const css = JSON.stringify(generateInstagramCSS(settings));
  const js = generateInstagramJS(settings);

  return `// ==UserScript==
// @name         Focused Instagram
// @namespace    https://calm-scroll-ios.lovable.app/
// @version      1.0.0
// @description  Hide Instagram distractions with your chosen blocking rules and end-of-feed quote.
// @match        https://www.instagram.com/*
// @match        https://instagram.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  var style = document.createElement('style');
  style.id = 'focused-instagram-style';
  style.textContent = ${css};
  (document.head || document.documentElement).appendChild(style);

${js}
})();
`;
}

export function downloadUserscript(script: string): void {
  const blob = new Blob([script], { type: "text/javascript;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = USERSCRIPT_FILENAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}