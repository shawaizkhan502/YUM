/* ==========================================================================
   YUM Bakers — Intro guard
   --------------------------------------------------------------------------
   Loads synchronously in <head> so it can run before the first paint.

   The intro plays on every normal visit and every reload. It is skipped only:
     1. when the visitor used the browser's Back/Forward button to return to
        the page inside the same session (they already saw it), or
     2. when the visitor prefers reduced motion.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var INTRO_KEY = "yum-intro-seen";

  root.classList.remove("no-js");

  var seen = false;
  try {
    seen = window.sessionStorage.getItem(INTRO_KEY) === "1";
  } catch (error) {
    /* Storage can be blocked (private mode, strict settings). In that case
       the intro simply plays as normal. */
  }

  var navigationType = "navigate";
  if (window.performance && window.performance.getEntriesByType) {
    var navigationEntry = window.performance.getEntriesByType("navigation")[0];
    if (navigationEntry && navigationEntry.type) {
      navigationType = navigationEntry.type;
    }
  }

  var isBackForwardReturn = seen && navigationType === "back_forward";

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (isBackForwardReturn || prefersReducedMotion) {
    root.classList.add("intro-skip");
    root.classList.remove("intro-pending");
  }
})();
