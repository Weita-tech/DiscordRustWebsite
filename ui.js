// ---- shared UI strings (mutated by the i18n script on language switch) ----
var L = {
  copy: 'COPY', copied: 'COPIED ✓',
  healthy: 'Healthy', lagging: 'Lagging',
  send: 'Send ↵', sending: 'Sending…',
  page: function (i, n) { return 'Page ' + i + ' of ' + n; }
};
var THOUSANDS = ',';

// ---- copy buttons ----
document.querySelectorAll('.copy-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var el = document.getElementById(btn.getAttribute('data-copy'));
    if (!el) return;
    var text = el.textContent.trim();
    function done() {
      btn.textContent = L.copied;
      btn.classList.add('copied');
      setTimeout(function () { btn.textContent = L.copy; btn.classList.remove('copied'); }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, done);
    } else { done(); }
  });
});

// ---- example tabs ----
var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    tabs.forEach(function (t) {
      var active = t === tab;
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
  });
});

// ---- paginator demo ----
var PAGES = {
  en: [
    { title: 'Help — General', items: [
      ['!ping', 'check the bot is alive'],
      ['!help', 'this paginated help'],
      ['!userinfo', 'show a member card'],
      ['!avatar', 'enlarge an avatar']
    ]},
    { title: 'Help — Voice', items: [
      ['!join', 'join your voice channel'],
      ['!play', 'play the queued audio file'],
      ['!leave', 'disconnect from voice'],
      ['!queue', 'show the playback queue']
    ]},
    { title: 'Help — Moderation', items: [
      ['!purge', 'bulk-delete, filterable by author'],
      ['!event', 'create a scheduled event'],
      ['!poll', 'start a poll in this channel'],
      ['!webhook', 'post through a webhook']
    ]}
  ],
  vi: [
    { title: 'Trợ giúp — Chung', items: [
      ['!ping', 'kiểm tra bot còn sống'],
      ['!help', 'bản trợ giúp chia trang này'],
      ['!userinfo', 'hiển thị thẻ thành viên'],
      ['!avatar', 'phóng to avatar']
    ]},
    { title: 'Trợ giúp — Voice', items: [
      ['!join', 'vào kênh voice của bạn'],
      ['!play', 'phát file âm thanh trong hàng đợi'],
      ['!leave', 'ngắt kết nối voice'],
      ['!queue', 'xem hàng đợi phát']
    ]},
    { title: 'Trợ giúp — Kiểm duyệt', items: [
      ['!purge', 'xoá hàng loạt, lọc theo tác giả'],
      ['!event', 'tạo sự kiện đã lên lịch'],
      ['!poll', 'bắt đầu bình chọn trong kênh này'],
      ['!webhook', 'đăng qua webhook']
    ]}
  ]
};
var pages = PAGES.en;
var pgIndex = 0;
var pgList = document.getElementById('pg-list');
var pgTitle = document.getElementById('pg-title');
var pgInfo = document.getElementById('pg-info');
var pgPrev = document.getElementById('pg-prev');
var pgNext = document.getElementById('pg-next');
function renderPage() {
  var p = pages[pgIndex];
  pgTitle.textContent = p.title;
  pgList.innerHTML = p.items.map(function (it) {
    return '<li><b>' + it[0] + '</b> — ' + it[1] + '</li>';
  }).join('');
  pgInfo.textContent = L.page(pgIndex + 1, pages.length);
  pgPrev.disabled = pgIndex === 0;
  pgNext.disabled = pgIndex === pages.length - 1;
}
pgPrev.addEventListener('click', function () { if (pgIndex > 0) { pgIndex--; renderPage(); } });
pgNext.addEventListener('click', function () { if (pgIndex < pages.length - 1) { pgIndex++; renderPage(); } });
document.addEventListener('langchange', function (e) {
  pages = PAGES[e.detail] || PAGES.en;
  if (pgIndex >= pages.length) pgIndex = 0;
  renderPage();
});
renderPage();

// ---- live !ping playground ----
(function () {
  var form = document.getElementById('dc-form');
  if (!form) return;
  var input = document.getElementById('dc-input');
  var sendBtn = document.getElementById('dc-send');
  var userText = document.getElementById('dc-user-text');
  var typing = document.getElementById('dc-typing');
  var botMsg = document.getElementById('dc-bot-msg');
  var embed = document.getElementById('dc-embed');
  var helpMsg = document.getElementById('dc-help-msg');
  var helpEmbed = document.getElementById('dc-help-embed');
  var latEl = document.getElementById('dc-latency');
  var statusEl = document.getElementById('dc-status');
  var range = document.getElementById('dc-range');
  var rangeOut = document.getElementById('dc-range-out');
  var presets = Array.prototype.slice.call(document.querySelectorAll('.preset'));
  var busy = false;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, THOUSANDS); }
  function currentLatency() { return parseInt(range.value, 10) || 0; }
  function syncRange() {
    rangeOut.textContent = fmt(currentLatency()) + ' ms';
    presets.forEach(function (p) {
      p.setAttribute('aria-pressed', parseInt(p.getAttribute('data-latency'), 10) === currentLatency() ? 'true' : 'false');
    });
  }
  range.addEventListener('input', syncRange);
  presets.forEach(function (p) {
    p.addEventListener('click', function () {
      range.value = p.getAttribute('data-latency');
      syncRange();
      runCommand(input.value.trim() || '!ping');
    });
  });

  var lastMs = 874;
  function showResult(ms) {
    lastMs = ms;
    var lag = ms >= 1000;
    latEl.textContent = fmt(ms);
    embed.classList.toggle('is-lag', lag);
    statusEl.textContent = lag ? L.lagging : L.healthy;
    statusEl.className = 'dc-status ' + (lag ? 'lag' : 'ok');
    embed.classList.remove('pop');
    void embed.offsetWidth;
    if (!reduceMotion) embed.classList.add('pop');
  }

  function showHelp() {
    helpEmbed.classList.remove('pop');
    void helpEmbed.offsetWidth;
    if (!reduceMotion) helpEmbed.classList.add('pop');
  }

  function runCommand(raw) {
    if (busy) return;
    var cmd = (raw || '').trim();
    var isPing = /^!ping$/i.test(cmd) || /^\/ping$/i.test(cmd);
    var isHelp = /^!help$/i.test(cmd) || /^\/help$/i.test(cmd);
    userText.textContent = cmd || ' ';
    if (!isPing && !isHelp) {
      botMsg.classList.add('is-hidden');
      helpMsg.classList.add('is-hidden');
      typing.classList.remove('show');
      return;
    }
    busy = true;
    sendBtn.disabled = true;
    sendBtn.textContent = L.sending;
    botMsg.classList.add('is-hidden');
    helpMsg.classList.add('is-hidden');
    typing.classList.add('show');
    var ms = currentLatency();
    var wait = reduceMotion ? 60 : 620;
    setTimeout(function () {
      typing.classList.remove('show');
      if (isHelp) {
        helpMsg.classList.remove('is-hidden');
        showHelp();
      } else {
        botMsg.classList.remove('is-hidden');
        showResult(ms);
      }
      busy = false;
      sendBtn.disabled = false;
      sendBtn.textContent = L.send;
    }, wait);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    runCommand(input.value);
  });
  document.addEventListener('langchange', function () {
    syncRange();
    showResult(lastMs);
    if (!busy) sendBtn.textContent = L.send;
  });
  syncRange();
  showResult(874);
})();

// ---- scroll reveal (style lab 05: staggered rise) ----
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var rvEls = document.querySelectorAll('.rv');
// stagger each element by its position among its .rv siblings
rvEls.forEach(function (el) {
  if (!el.parentElement) return;
  var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('rv'); });
  var i = sibs.indexOf(el);
  el.style.setProperty('--rvd', (Math.min(Math.max(i, 0), 5) * 0.1) + 's');
});
if (reduce || !('IntersectionObserver' in window)) {
  rvEls.forEach(function (el) { el.classList.add('in'); el.classList.add('rv-done'); });
} else {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var el = e.target;
        el.classList.add('in');
        // once the rise finishes, drop the animation so hover springs work
        el.addEventListener('animationend', function h() {
          el.classList.add('rv-done');
          el.removeEventListener('animationend', h);
        });
        io.unobserve(el);
      }
    });
  }, { threshold: 0.12 });
  rvEls.forEach(function (el) { io.observe(el); });
}
