// Set the theme before first paint: follow the system preference.
(function () {
  var t = 'dark';
  try { if (window.matchMedia('(prefers-color-scheme: light)').matches) t = 'light'; } catch (e) {}
  document.documentElement.setAttribute('data-theme', t);
})();
// Intro plays only once per device. Remember "seen" through every
// channel this environment allows, because no single one works
// everywhere: localStorage throws inside sandboxed frames (the
// Muse preview), cookies can be partitioned, and window.name —
// which survives reloads in the same tab regardless of origin —
// covers exactly that case. Check all of them before first paint
// so a returning visitor never flashes the intro, and mark seen
// immediately so even a mid-animation reload counts as shown.
//
// The check result is SNAPSHOTTED into __dcrIntroWasSeen before
// marking. The intro script must decide from that snapshot, never
// from a fresh storage read: the mark written below lands in the
// same page load, so re-reading storage afterwards always answers
// "seen" — an earlier build did exactly that and the intro never
// played at all, not even on the very first visit. The key carries
// a "-2" suffix because that build silently marked every device
// that loaded it; the fresh key gives those devices their one
// real first showing, then never again.
(function () {
  var KEY = 'discordrust-intro-seen-2';
  function lsSeen() { try { return window.localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function cookieSeen() { try { return ('; ' + document.cookie).indexOf('; ' + KEY + '=1') !== -1; } catch (e) { return false; } }
  function nameSeen() { try { return (window.name || '').indexOf(KEY + '=1') !== -1; } catch (e) { return false; } }
  function seen() { return lsSeen() || cookieSeen() || nameSeen(); }
  function mark() {
    try { window.localStorage.setItem(KEY, '1'); } catch (e) {}
    try { document.cookie = KEY + '=1; max-age=31536000; path=/; SameSite=Lax'; } catch (e) {}
    try { if (!nameSeen()) window.name = (window.name ? window.name + '|' : '') + KEY + '=1'; } catch (e) {}
  }
  var wasSeen = seen();
  window.__dcrIntroWasSeen = wasSeen;
  window.__dcrIntroMark = mark;
  if (wasSeen) document.documentElement.setAttribute('data-intro-seen', '1');
  mark();
})();
