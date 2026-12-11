/* ==========================================================================
   YUM Bakers — Intro
   --------------------------------------------------------------------------
   Calm single-scene intro. No scene switching, no heavy animation.
   Plays on normal loads/reloads. Skipped on Back/Forward returns and when
   reduced motion is preferred.
   ========================================================================== */

(function () {
  "use strict";

  var INTRO_KEY = "yum-intro-seen";
  var HOLD_MS = 2900;
  var EXIT_MS = 700;

  var root = document.documentElement;
  var intro = document.getElementById("intro");
  var shell = document.getElementById("site-shell");
  var home = document.getElementById("home");

  if (!intro) {
    root.classList.remove("intro-pending");
    return;
  }

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var navEntry =
    window.performance &&
    window.performance.getEntriesByType &&
    window.performance.getEntriesByType("navigation")[0];
  var navType = navEntry ? navEntry.type : "navigate";

  var seen = false;
  try {
    seen = window.sessionStorage.getItem(INTRO_KEY) === "1";
  } catch (e) {
    seen = false;
  }

  var shouldSkip = reducedMotion || (seen && navType === "back_forward");

  function setInert(value) {
    if (!shell) return;
    if (value) {
      shell.setAttribute("inert", "");
      shell.setAttribute("aria-hidden", "true");
    } else {
      shell.removeAttribute("inert");
      shell.removeAttribute("aria-hidden");
    }
  }

  function markSeen() {
    try {
      window.sessionStorage.setItem(INTRO_KEY, "1");
    } catch (e) {
      /* ignore storage failures */
    }
  }

  function removeIntro(moveFocus) {
    if (!intro || !intro.parentNode) return;
    intro.parentNode.removeChild(intro);
    root.classList.remove("intro-pending");
    setInert(false);
    if (moveFocus && home) {
      home.focus({ preventScroll: true });
    }
  }

  if (shouldSkip) {
    removeIntro(false);
    return;
  }

  // Lock background while intro is visible.
  setInert(true);
  markSeen();

  // Move focus into the dialog without scrolling, then trigger the reveal
  // on the next frame so the transitions run.
  intro.focus({ preventScroll: true });

  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () {
      intro.classList.add("is-ready");
    });
  });

  var exitTimer = null;
  var removeTimer = null;
  var done = false;

  function finish(moveFocus) {
    if (done) return;
    done = true;

    window.clearTimeout(exitTimer);
    window.clearTimeout(removeTimer);

    intro.classList.add("is-leaving");

    // Fallback in case transitionend doesn't fire.
    removeTimer = window.setTimeout(function () {
      removeIntro(moveFocus);
    }, EXIT_MS + 120);

    intro.addEventListener(
      "transitionend",
      function handler(event) {
        if (event.target !== intro || event.propertyName !== "opacity") return;
        intro.removeEventListener("transitionend", handler);
        window.clearTimeout(removeTimer);
        removeIntro(moveFocus);
      }
    );
  }

  // Auto-exit after the hold.
  exitTimer = window.setTimeout(function () {
    finish(true);
  }, HOLD_MS);

  intro.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      finish(true);
    }
  });
})();
