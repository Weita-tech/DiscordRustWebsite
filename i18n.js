// ---- language (EN / VI) + theme (light / dark) ----
var I18N = {
  en: {
    "meta.title": "DiscordRust — a Discord bot framework for Rust",
    "meta.desc": "DiscordRust — an async Discord bot framework for Rust with a discord.py accent: prefix and slash commands from one handler, cogs, UI components, voice, tasks and more.",
    "nav.examples": "Examples", "nav.ping": "Live !ping", "nav.features": "Features", "nav.paginator": "Paginator", "nav.install": "Install",
    "hero.status": "v0.1.0 — actively developed",
    "hero.title": "Discord bots in Rust, with a <span class=\"accent\">discord.py</span> accent.",
    "hero.sub": "DiscordRust is an async bot framework built on <strong>serenity</strong> and <strong>songbird</strong>. Write one handler and it answers to both <strong>!prefix</strong> and <strong>/slash</strong> — with cogs, components, voice and scheduled tasks, all declared with attributes instead of boilerplate.",
    "hero.star": "Star on GitHub", "hero.start": "Get started ↓",
    "hero.tag": "one handler · two surfaces",
    "hero.aria": "Rust code: a minimal DiscordRust bot where one ping handler serves both the !ping prefix command and the /ping slash command",
    "ex.title": "Three examples, zero ceremony",
    "ex.sub": "The repo ships runnable examples, not snippets that almost compile. Set <code>DISCORD_TOKEN</code>, enable the Message Content Intent, and run one.",
    "ex.basic.small": "prefix + slash ping", "ex.cog.small": "commands in cogs",
    "ping.title": "Try it live: <span class=\"signal-hi\">!ping</span> + <span class=\"signal-hi\">!help</span>",
    "ping.sub": "This is the exact moment every bot is judged by — a user types <code>!ping</code> and waits. Press Send, drag the latency, and watch the reply embed change colour: <strong class=\"ink\">green under 1,000&nbsp;ms, red at 1,000&nbsp;ms and over</strong>. Try <code>/ping</code> too — same handler. Or type <code>!help</code> (or <code>/help</code>) and Bronie answers with the command list.",
    "ping.topic": "say !ping or !help", "ping.live": "LIVE PREVIEW",
    "ping.time": "today", "ping.typing": "Bronie is typing…",
    "ping.input.label": "Message #general — type !ping, /ping, !help or /help",
    "ping.input.ph": "Message #general — try !ping, /ping or !help",
    "ping.preset.fast": "Fast · 84 ms", "ping.preset.normal": "Normal · 874 ms", "ping.preset.lag": "Lag spike · 1,474 ms",
    "ping.latency": "Latency",
    "ping.hint": "Only <code>!ping</code>, <code>/ping</code>, <code>!help</code> and <code>/help</code> do anything here — anything else gets ignored, just like a real prefix parser.",
    "ping.tag": "the code behind the preview",
    "ping.rule1": "<b>&lt; 1,000 ms — green</b>Shard is healthy. The embed stays calm and so does everyone else.",
    "ping.rule2": "<b>≥ 1,000 ms — red</b>Something is lagging. The colour says it before anyone reads the number.",
    "ping.note": "One function per command, both surfaces: the preview accepts <code>!ping</code>, <code>/ping</code>, <code>!help</code> and <code>/help</code> because each handler is registered once with <code>#[command]</code> + <code>#[slash]</code> — no duplicate logic to keep in sync.",
    "help.title": "Help",
    "help.ping": "check latency — green under 1,000 ms, red at 1,000 ms and over",
    "help.self": "show this list of commands",
    "help.foot": "Prefix ! or slash / — same handlers either way",
    "feat.title": "What's in the box",
    "feat.sub": "A full port of the discord.py working style — not just commands, but the machinery around them: checks, cooldowns, hooks, error handlers, converters and help.",
    "feat.1.t": "Commands",
    "feat.1.b": "<strong>Prefix and slash from a single handler.</strong> Nested slash groups (group → sub-group → command), per-command <code>check</code>, cooldowns, before/after hooks and error handlers — declared with <code>#[command]</code>, <code>#[slash]</code> and <code>#[param(choices = …)]</code> attributes, no derive boilerplate.",
    "feat.2.t": "Cogs",
    "feat.2.b": "Organise a growing bot into <strong>cogs</strong> — self-contained command groups you register or drop independently, the Rust answer to discord.py extensions.",
    "feat.3.t": "UI components",
    "feat.3.b": "Buttons, select menus and modals in persistent <strong>Views</strong>, plus <strong>Components V2</strong> layouts. Dynamic <code>custom_id</code> routing matches handlers by regex pattern and hands the captures to your handler.",
    "feat.4.t": "Voice",
    "feat.4.b": "Songbird playback with a queue, file/URL <strong>and streaming reader</strong> sources — and full voice <strong>receive</strong>: decoded per-speaker PCM with SSRC-to-user mapping, ready for recording or transcription.",
    "feat.5.t": "Tasks",
    "feat.5.b": "Repeating loops on an interval, or at <strong>fixed times of day with IANA time zones</strong> — DST behaviour is defined explicitly, not left to chance. Plus a general <code>wait_for</code> for events with filters and timeouts.",
    "feat.6.t": "And the rest",
    "feat.6.b": "Scheduled events, webhooks (threads + file uploads), polls with result reading, filtered purge, a paginated help command, dynamic localization via a Translator, shard latency and session-limit introspection, and a <code>discord::utils</code> module — <code>escape_markdown</code>, snowflake ↔ time conversion and friends.",
    "pg.title": "Help that pages itself",
    "pg.sub": "Discord caps a message at 2,000 characters. The built-in Paginator splits long output at the limit and navigates with buttons — one message, edited in place. Try the buttons:",
    "pg.aria": "Simulated Discord chat showing a paginated help message with previous and next buttons",
    "pg.sim": "— simulated preview", "pg.time": "today",
    "pg.prev": "Previous page", "pg.next": "Next page",
    "pg.copy1": "The same paginator powers the default <code>!help</code> and is public API — hand it any list of lines and it respects Discord's character limit, never splitting a line in half.",
    "pg.copy2": "Pages expire on a timeout, just like a View, and only the user who ran the command drives the buttons.",
    "pg.comment": "// split once, navigate anywhere",
    "map.title": "Coming from discord.py?",
    "map.sub": "The concepts translate one-to-one. If you can read the left column, you already know how to drive the right one.",
    "map.r1": "<span class=\"arr\">→</span>&nbsp; <code>#[command]</code> on an async fn",
    "map.r2": "<span class=\"arr\">→</span>&nbsp; <code>#[slash]</code> — same handler, both surfaces",
    "map.r3": "<span class=\"arr\">→</span>&nbsp; <code>#[cog]</code> structs registered on the bot",
    "map.r4": "<span class=\"arr\">→</span>&nbsp; task loops with fixed times + time zones",
    "map.r5": "<span class=\"arr\">→</span>&nbsp; <code>View</code> and component builders in <code>discord::ui</code>",
    "map.r6": "<span class=\"arr\">→</span>&nbsp; regex-matched dynamic <code>custom_id</code> handlers",
    "map.r7": "<span class=\"arr\">→</span>&nbsp; general <code>wait_for</code> with check + timeout",
    "inst.title": "Running in two minutes",
    "inst.sub": "DiscordRust is consumed straight from git — pin it with a branch, revision or tag in your bot's <code>Cargo.toml</code>. The <code>discord_macros</code> crate comes along automatically; you never declare it yourself.",
    "inst.step1": "STEP 1", "inst.step2": "STEP 2", "inst.step3": "STEP 3",
    "inst.s1.t": "Add the dependency",
    "inst.s1.b": "Paste the line below into your <code>Cargo.toml</code>. Update later with <code>cargo update -p discord</code>.",
    "inst.s2.t": "Set your token",
    "inst.s2.b": "Create an app in the Discord Developer Portal, enable the <strong>Message Content Intent</strong>, and export <code>DISCORD_TOKEN</code>.",
    "inst.s3.t": "Run an example",
    "inst.s3.b": "<code>cargo run -p discord --example basic_bot</code> — then type <code>!ping</code> or <code>/ping</code> in your server.",
    "inst.req1": "# Rust 1.89 or newer (verified MSRV)",
    "inst.req2": "+ · tokio runtime · a Discord application token",
    "foot.brand": "An async Discord bot framework for Rust, written in the discord.py style. Built on serenity 0.12.5 and songbird 0.6.1.",
    "foot.project": "PROJECT", "foot.author": "AUTHOR",
    "foot.repo": "GitHub repository", "foot.support": "Support", "foot.fixbug": "Fix bug", "foot.start": "Get started", "foot.songjag": "Songjag on GitHub",
    "foot.base": "Not affiliated with Discord Inc. or the serenity / songbird projects.",
    "js.copy": "COPY", "js.copied": "COPIED ✓", "js.healthy": "Healthy", "js.lagging": "Lagging",
    "js.send": "Send ↵", "js.sending": "Sending…", "js.page": "Page {i} of {n}", "js.thousands": ","
  },
  vi: {
    "meta.title": "DiscordRust — framework bot Discord cho Rust",
    "meta.desc": "DiscordRust — framework bot Discord bất đồng bộ cho Rust mang phong cách discord.py: lệnh prefix và slash từ một handler, cog, UI component, voice, task và hơn nữa.",
    "nav.examples": "Ví dụ", "nav.ping": "Thử !ping", "nav.features": "Tính năng", "nav.paginator": "Paginator", "nav.install": "Cài đặt",
    "hero.status": "v0.1.0 — đang phát triển tích cực",
    "hero.title": "Bot Discord bằng Rust, mang phong cách <span class=\"accent\">discord.py</span>.",
    "hero.sub": "DiscordRust là một framework bot bất đồng bộ xây trên <strong>serenity</strong> và <strong>songbird</strong>. Viết một handler và nó trả lời cả <strong>!prefix</strong> lẫn <strong>/slash</strong> — với cog, component, voice và task theo lịch, tất cả khai báo bằng attribute thay vì boilerplate.",
    "hero.star": "Star trên GitHub", "hero.start": "Bắt đầu ↓",
    "hero.tag": "một handler · hai bề mặt",
    "hero.aria": "Code Rust: một bot DiscordRust tối thiểu, nơi một handler ping phục vụ cả lệnh prefix !ping lẫn lệnh slash /ping",
    "ex.title": "Ba ví dụ, không rườm rà",
    "ex.sub": "Repo đi kèm các ví dụ chạy được thật, không phải snippet gần như biên dịch được. Đặt <code>DISCORD_TOKEN</code>, bật Message Content Intent, rồi chạy một ví dụ.",
    "ex.basic.small": "ping prefix + slash", "ex.cog.small": "lệnh nằm trong cog",
    "ping.title": "Thử ngay: <span class=\"signal-hi\">!ping</span> + <span class=\"signal-hi\">!help</span>",
    "ping.sub": "Đây là khoảnh khắc mọi bot đều bị soi — người dùng gõ <code>!ping</code> rồi chờ. Bấm Gửi, kéo thanh độ trễ và xem embed trả lời đổi màu: <strong class=\"ink\">xanh khi dưới 1.000&nbsp;ms, đỏ từ 1.000&nbsp;ms trở lên</strong>. Thử cả <code>/ping</code> — cùng một handler. Hoặc gõ <code>!help</code> (hay <code>/help</code>) để Bronie trả về danh sách lệnh.",
    "ping.topic": "gõ !ping hoặc !help", "ping.live": "TRỰC TIẾP",
    "ping.time": "hôm nay", "ping.typing": "Bronie đang gõ…",
    "ping.input.label": "Nhắn vào #general — gõ !ping, /ping, !help hoặc /help",
    "ping.input.ph": "Nhắn vào #general — thử !ping, /ping hoặc !help",
    "ping.preset.fast": "Nhanh · 84 ms", "ping.preset.normal": "Thường · 874 ms", "ping.preset.lag": "Lag đột biến · 1.474 ms",
    "ping.latency": "Độ trễ",
    "ping.hint": "Ở đây chỉ <code>!ping</code>, <code>/ping</code>, <code>!help</code> và <code>/help</code> có tác dụng — gõ gì khác sẽ bị bỏ qua, đúng như một prefix parser thật.",
    "ping.tag": "code đứng sau bản preview",
    "ping.rule1": "<b>&lt; 1.000 ms — xanh lá</b>Shard đang khoẻ. Embed giữ vẻ bình tĩnh và mọi người cũng vậy.",
    "ping.rule2": "<b>≥ 1.000 ms — đỏ</b>Có thứ đang lag. Màu sắc nói lên điều đó trước khi ai kịp đọc con số.",
    "ping.note": "Mỗi lệnh một hàm, cả hai bề mặt: bản preview nhận <code>!ping</code>, <code>/ping</code>, <code>!help</code> và <code>/help</code> vì mỗi handler được đăng ký một lần với <code>#[command]</code> + <code>#[slash]</code> — không có logic trùng lặp phải giữ đồng bộ.",
    "help.title": "Trợ giúp",
    "help.ping": "đo độ trễ — xanh khi dưới 1.000 ms, đỏ từ 1.000 ms trở lên",
    "help.self": "hiển thị danh sách lệnh này",
    "help.foot": "Prefix ! hoặc slash / — cùng một handler",
    "feat.title": "Có gì trong hộp",
    "feat.sub": "Một bản port đầy đủ phong cách làm việc của discord.py — không chỉ lệnh, mà cả bộ máy xung quanh: check, cooldown, hook, error handler, converter và help.",
    "feat.1.t": "Lệnh",
    "feat.1.b": "<strong>Prefix và slash từ một handler duy nhất.</strong> Nhóm slash lồng nhau (group → sub-group → command), <code>check</code> riêng cho từng lệnh, cooldown, hook before/after và error handler — tất cả khai báo bằng attribute <code>#[command]</code>, <code>#[slash]</code> và <code>#[param(choices = …)]</code>, không boilerplate derive.",
    "feat.2.t": "Cogs",
    "feat.2.b": "Tổ chức bot lớn dần thành các <strong>cog</strong> — nhóm lệnh khép kín mà bạn đăng ký hoặc gỡ bỏ độc lập, câu trả lời của Rust cho extension của discord.py.",
    "feat.3.t": "UI components",
    "feat.3.b": "Button, select menu và modal trong <strong>View</strong> bền vững, cùng layout <strong>Components V2</strong>. Định tuyến <code>custom_id</code> động khớp handler bằng regex và trao các capture cho handler của bạn.",
    "feat.4.t": "Voice",
    "feat.4.b": "Phát bằng Songbird với hàng đợi, nguồn từ file/URL <strong>và reader streaming</strong> — cùng khả năng <strong>thu</strong> voice đầy đủ: PCM đã giải mã theo từng người nói, kèm ánh xạ SSRC-tới-user, sẵn sàng để ghi âm hoặc chuyển thành văn bản.",
    "feat.5.t": "Tasks",
    "feat.5.b": "Vòng lặp lặp lại theo khoảng thời gian, hoặc vào <strong>giờ cố định trong ngày với múi giờ IANA</strong> — hành vi DST được định nghĩa rõ ràng, không để mặc cho may rủi. Cộng thêm <code>wait_for</code> tổng quát cho sự kiện, có bộ lọc và timeout.",
    "feat.6.t": "Và phần còn lại",
    "feat.6.b": "Sự kiện đã lên lịch, webhook (thread + tải file lên), bình chọn kèm đọc kết quả, purge có bộ lọc, lệnh help chia trang, bản địa hoá động qua Translator, introspection độ trễ shard và giới hạn session, cùng module <code>discord::utils</code> — <code>escape_markdown</code>, chuyển đổi snowflake ↔ thời gian và nhiều thứ khác.",
    "pg.title": "Help tự chia trang",
    "pg.sub": "Discord giới hạn một tin nhắn ở 2.000 ký tự. Paginator tích hợp sẵn chia đoạn output dài ngay tại giới hạn đó và điều hướng bằng button — một tin nhắn duy nhất, sửa tại chỗ. Thử các nút:",
    "pg.aria": "Khung chat Discord mô phỏng hiển thị tin nhắn trợ giúp chia trang với nút trang trước và trang sau",
    "pg.sim": "— bản mô phỏng", "pg.time": "hôm nay",
    "pg.prev": "Trang trước", "pg.next": "Trang sau",
    "pg.copy1": "Cùng một paginator vận hành <code>!help</code> mặc định và là API công khai — đưa cho nó bất kỳ danh sách dòng nào, nó sẽ tôn trọng giới hạn ký tự của Discord, không bao giờ cắt đôi một dòng.",
    "pg.copy2": "Các trang hết hạn theo timeout, giống như View, và chỉ người chạy lệnh mới điều khiển được các nút.",
    "pg.comment": "// chia một lần, duyệt đến mọi nơi",
    "map.title": "Đến từ discord.py?",
    "map.sub": "Các khái niệm dịch một-một. Đọc được cột trái là bạn đã biết cách lái cột phải.",
    "map.r1": "<span class=\"arr\">→</span>&nbsp; <code>#[command]</code> trên một async fn",
    "map.r2": "<span class=\"arr\">→</span>&nbsp; <code>#[slash]</code> — cùng handler, cả hai bề mặt",
    "map.r3": "<span class=\"arr\">→</span>&nbsp; <code>#[cog]</code> struct đăng ký lên bot",
    "map.r4": "<span class=\"arr\">→</span>&nbsp; task loop với giờ cố định + múi giờ",
    "map.r5": "<span class=\"arr\">→</span>&nbsp; <code>View</code> và component builder trong <code>discord::ui</code>",
    "map.r6": "<span class=\"arr\">→</span>&nbsp; handler <code>custom_id</code> động khớp bằng regex",
    "map.r7": "<span class=\"arr\">→</span>&nbsp; <code>wait_for</code> tổng quát với check + timeout",
    "inst.title": "Chạy trong hai phút",
    "inst.sub": "DiscordRust được dùng thẳng từ git — ghim nó bằng branch, revision hoặc tag trong <code>Cargo.toml</code> của bot. Crate <code>discord_macros</code> đi kèm tự động; bạn không bao giờ phải khai báo nó.",
    "inst.step1": "BƯỚC 1", "inst.step2": "BƯỚC 2", "inst.step3": "BƯỚC 3",
    "inst.s1.t": "Thêm dependency",
    "inst.s1.b": "Dán dòng dưới đây vào <code>Cargo.toml</code> của bạn. Cập nhật sau bằng <code>cargo update -p discord</code>.",
    "inst.s2.t": "Đặt token",
    "inst.s2.b": "Tạo app trong Discord Developer Portal, bật <strong>Message Content Intent</strong>, rồi export <code>DISCORD_TOKEN</code>.",
    "inst.s3.t": "Chạy một ví dụ",
    "inst.s3.b": "<code>cargo run -p discord --example basic_bot</code> — rồi gõ <code>!ping</code> hoặc <code>/ping</code> trong server của bạn.",
    "inst.req1": "# Rust 1.89 trở lên (MSRV đã kiểm chứng)",
    "inst.req2": "+ · tokio runtime · một token ứng dụng Discord",
    "foot.brand": "Một framework bot Discord bất đồng bộ cho Rust, viết theo phong cách discord.py. Xây trên serenity 0.12.5 và songbird 0.6.1.",
    "foot.project": "DỰ ÁN", "foot.author": "TÁC GIẢ",
    "foot.repo": "Repo GitHub", "foot.support": "Hỗ trợ", "foot.fixbug": "Sửa lỗi", "foot.start": "Bắt đầu", "foot.songjag": "Songjag trên GitHub",
    "foot.base": "Không liên kết với Discord Inc. hay các dự án serenity / songbird.",
    "js.copy": "SAO CHÉP", "js.copied": "ĐÃ CHÉP ✓", "js.healthy": "Ổn định", "js.lagging": "Đang lag",
    "js.send": "Gửi ↵", "js.sending": "Đang gửi…", "js.page": "Trang {i} / {n}", "js.thousands": "."
  }
};

var currentLang = 'en';
function setLang(lang) {
  if (!I18N[lang]) lang = 'en';
  currentLang = lang;
  var d = I18N[lang];
  document.documentElement.setAttribute('lang', lang === 'vi' ? 'vi' : 'en');
  document.title = d['meta.title'];
  var md = document.getElementById('meta-desc');
  if (md) md.setAttribute('content', d['meta.desc']);
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
    var v = d[el.getAttribute('data-i18n')];
    if (v != null) el.innerHTML = v;
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'), function (el) {
    var v = d[el.getAttribute('data-i18n-ph')];
    if (v != null) el.setAttribute('placeholder', v);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) {
    var v = d[el.getAttribute('data-i18n-aria')];
    if (v != null) el.setAttribute('aria-label', v);
  });
  // shared strings used by the interactive demos
  L.copy = d['js.copy']; L.copied = d['js.copied'];
  L.healthy = d['js.healthy']; L.lagging = d['js.lagging'];
  L.send = d['js.send']; L.sending = d['js.sending'];
  THOUSANDS = d['js.thousands'];
  var tmpl = d['js.page'];
  L.page = function (i, n) { return tmpl.replace('{i}', i).replace('{n}', n); };
  Array.prototype.forEach.call(document.querySelectorAll('.copy-btn'), function (b) {
    if (!b.classList.contains('copied')) b.textContent = d['js.copy'];
  });
  var coin = document.getElementById('lang-coin');
  if (coin) coin.classList.toggle('is-vi', lang === 'vi');
  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.setAttribute('aria-label', lang === 'vi'
      ? 'Language: Vietnamese — switch to English / Ngôn ngữ: Tiếng Việt — chuyển sang English'
      : 'Language: English — switch to Vietnamese / Ngôn ngữ: Tiếng Anh — chuyển sang Tiếng Việt');
    langBtn.setAttribute('title', lang === 'vi' ? 'VI — switch to EN' : 'EN — switch to VI');
  }
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}
document.getElementById('lang-toggle').addEventListener('click', function () {
  setLang(currentLang === 'vi' ? 'en' : 'vi');
});

// theme toggle — in-session only, starts from the system preference.
// Fires the full circular animation: spin + conic halo + ripple + particle burst.
document.getElementById('theme-btn').addEventListener('click', function () {
  var btn = this;
  btn.classList.remove('is-toggling');
  void btn.offsetWidth; // restart the animation on rapid re-clicks
  btn.classList.add('is-toggling');
  setTimeout(function () { btn.classList.remove('is-toggling'); }, 850);
  var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', cur === 'light' ? 'dark' : 'light');
});

// default language: Vietnamese browsers get VI, everyone else EN
var navLang = (navigator.language || 'en').toLowerCase();
setLang(navLang.indexOf('vi') === 0 ? 'vi' : 'en');
