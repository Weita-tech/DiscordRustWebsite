// Intro: Discord flies in from the left, Rust from the right, they meet
// around the ×, hold a beat, then the whole lockup lifts to the top of
// the page and fades as the real page rises in. Click / tap / Esc skips.
(function () {
  var intro = document.getElementById('intro');
  if (!intro) { document.body.classList.remove('intro-on'); return; }
  // Only once per device: a returning visitor goes straight to the page.
  // Decide from the head script's snapshot (__dcrIntroWasSeen), taken
  // before it marked this visit as seen — a fresh storage read here
  // would always find that just-written mark and skip the intro even
  // on the very first visit. Only when the snapshot is missing (head
  // script never ran, so nothing was marked yet) is a direct
  // localStorage read still truthful.
  var seen = false;
  try { seen = window.__dcrIntroWasSeen === true; } catch (e) {}
  if (!seen && typeof window.__dcrIntroWasSeen !== 'boolean') {
    try { seen = window.localStorage.getItem('discordrust-intro-seen-2') === '1'; } catch (e) {}
  }
  if (seen || document.documentElement.getAttribute('data-intro-seen') === '1') {
    document.body.classList.remove('intro-on');
    if (intro.parentNode) intro.parentNode.removeChild(intro);
    return;
  }
  // First visit on this device: remember it right away, through every
  // channel available, so the intro never replays on reload — even if
  // the tab is closed mid-animation.
  try { if (typeof window.__dcrIntroMark === 'function') window.__dcrIntroMark(); } catch (e) {}
  try { window.localStorage.setItem('discordrust-intro-seen-2', '1'); } catch (e) {}
  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var finished = false, timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function finish() {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    intro.classList.add('is-leaving');
    document.body.classList.remove('intro-on');
    later(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); }, reduce ? 60 : 720);
  }
  intro.addEventListener('pointerdown', finish);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') finish(); });
  if (reduce) { later(finish, 200); return; }
  later(finish, 1800);
  later(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 3200); // safety net
})();
