/* THE AGENTIC ERA — bộ chạy trình chiếu.
 * Không phụ thuộc thư viện ngoài. Hai cửa sổ (khán giả và người trình bày) đồng bộ qua
 * BroadcastChannel và localStorage. Ứng dụng không tự sinh trạng thái nhiệm vụ: mọi trạng thái,
 * giờ khởi chạy và đường dẫn đầu ra đều do người điều phối nhập.
 */
(function () {
  'use strict';

  var SHOW = window.SHOW;
  var SCENES = window.SCENES;
  var KEY = 'agentic-era/v1';
  var params = new URLSearchParams(location.search);
  var VIEW = params.get('view') || 'stage'; // stage | presenter | mirror
  var READONLY = VIEW === 'mirror';

  var STATUS = {
    idle: 'Chưa bắt đầu',
    running: 'Đang chạy',
    review: 'Đang kiểm tra',
    passed: 'Đã duyệt',
    failed: 'Lỗi',
    cut: 'Rút khỏi phạm vi'
  };
  var REVEAL_TEXT = {
    idle: '',
    running: 'Chưa công bố.',
    review: 'Chưa công bố.',
    failed: 'Chưa có đầu ra để công bố.',
    cut: ''
  };
  var EVIDENCE = {
    live: 'Trực tiếp',
    recording: 'Bản ghi chạy thật',
    product: 'Sản phẩm có sẵn',
    simulation: 'Mô phỏng · giả định công khai',
    web: 'Ví dụ công khai',
    illustration: 'Bản dựng minh họa'
  };
  var KIND = { page: 'Trang', image: 'Hình', compare: 'Trước / sau', video: 'Video', table: 'Bảng', recording: 'Bản ghi' };

  /* ---------------- Trạng thái chung ---------------- */

  function blankState() {
    var items = {};
    SHOW.mission.forEach(function (m) { items[m.id] = { status: 'idle', url: '', source: 'live' }; });
    return {
      i: 0, step: 0, black: false,
      startedAt: null,
      brief: '', briefFallback: false, launchedAt: null, extended: false, items: items,
      breakEnd: null,
      arrivals: null
    };
  }

  function load() {
    var s = blankState();
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved) {
        Object.keys(s).forEach(function (k) { if (k in saved) s[k] = saved[k]; });
        SHOW.mission.forEach(function (m) { if (!s.items[m.id]) s.items[m.id] = { status: 'idle', url: '', source: 'live' }; });
      }
    } catch (e) { /* bỏ qua dữ liệu hỏng */ }
    s.i = clamp(s.i, 0, SCENES.length - 1);
    return s;
  }

  var HAD_SAVED = (function () { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } })();
  var state = load();
  var bc = 'BroadcastChannel' in window ? new BroadcastChannel(KEY) : null;

  function commit(patch) {
    if (READONLY) return;
    var prev = state;
    state = Object.assign({}, state, patch);
    var json = JSON.stringify(state);
    try { localStorage.setItem(KEY, json); } catch (e) { /* hết chỗ hoặc bị chặn */ }
    if (bc) bc.postMessage(json);
    react(prev);
  }

  function receive(json) {
    if (!json || json === JSON.stringify(state)) return;
    var prev = state;
    try { state = JSON.parse(json); } catch (e) { return; }
    react(prev);
  }
  if (bc) bc.onmessage = function (e) { receive(e.data); };
  window.addEventListener('storage', function (e) { if (e.key === KEY) receive(e.newValue); });

  /* ---------------- Tiện ích ---------------- */

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }
  function hhmm(t) { var d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(ms) { var s = Math.max(0, Math.round(ms / 1000)); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function actOf(sc) { return SHOW.acts.filter(function (a) { return a.id === sc.act; })[0]; }
  function actLabel(sc) {
    var a = actOf(sc);
    return a.id === 'break' ? a.name : a.id + ' · ' + a.name;
  }
  function missionItems() {
    return SHOW.mission.filter(function (m) { return !m.extended || state.extended; });
  }
  // Đầu ra "Đã duyệt" lấy từ bản ghi tổng duyệt không được trình bày như đầu ra của buổi hôm nay.
  function isRecording(id) { var it = state.items[id] || {}; return it.status === 'passed' && it.source === 'recording'; }
  function statusChip(id) {
    var st = (state.items[id] || {}).status || 'idle';
    if (isRecording(id)) return '<span class="status recording">Bản ghi tổng duyệt</span>';
    return '<span class="status ' + st + '">' + STATUS[st] + '</span>';
  }

  /* ---------------- Dựng cảnh ---------------- */

  function head(sc, right) {
    return '<div class="head"><div class="act-label">' + esc(actLabel(sc)) + '</div><div>' + (right || '') + '</div></div>';
  }

  function evidenceChip(ev) {
    return ev && EVIDENCE[ev]
      ? '<span class="chip ' + ev + '">' + EVIDENCE[ev] + '</span>'
      : '<span class="chip pending">Chờ ví dụ</span>';
  }
  // Ô đã có media nhưng chưa khai nguồn: báo thiếu nhãn thay vì giả là ô trống.
  function slotChip(sl) {
    if (!sl.media || (sl.media.type === 'mock' && !mockFn(sl.media.id))) return '';
    return sl.evidence && EVIDENCE[sl.evidence]
      ? evidenceChip(sl.evidence).replace('</span>', sl.credit ? ' · ' + esc(sl.credit) + '</span>' : '</span>')
      : '<span class="chip unlabeled">Chưa gắn nhãn nguồn</span>';
  }

  // Khung minh họa cho ô chưa có ví dụ: chỉ là phác thảo bố cục, không phải đầu ra thật.
  function bars(n, cls) { var h = ''; for (var i = 0; i < n; i++) h += '<i class="' + (cls || '') + '"></i>'; return h; }
  function mock(kind) {
    if (kind === 'page') {
      return '<div class="mk mk-page"><div class="mk-chrome"><b></b><b></b><b></b><span></span></div>' +
        '<div class="mk-hero"><i class="t"></i><i class="t s"></i><i class="btn"></i></div>' +
        '<div class="mk-cards">' + bars(3, 'card') + '</div></div>';
    }
    if (kind === 'compare') {
      return '<div class="mk mk-compare"><div class="a"><i class="ph"></i><em>Trước</em></div>' +
        '<div class="b"><i class="ph"></i><em>Sau</em></div><div class="cut"></div></div>';
    }
    if (kind === 'video') {
      return '<div class="mk mk-video"><div class="phone"><div class="play"></div>' +
        '<div class="sub"><i></i><i class="s"></i></div><div class="prog"><i></i></div></div></div>';
    }
    if (kind === 'table') {
      var rows = ''; for (var r = 0; r < 6; r++) rows += '<div class="row' + (r === 0 ? ' hd' : '') + (r === 2 ? ' hot' : '') + '">' + bars(4) + '</div>';
      return '<div class="mk mk-table">' + rows + '</div>';
    }
    if (kind === 'recording') {
      return '<div class="mk mk-chat"><div class="msg me"></div><div class="msg"></div>' +
        '<div class="msg me s"></div><div class="msg l"></div><div class="rec">REC</div></div>';
    }
    return '<div class="mk mk-image"><div class="t wide"></div><div class="t sq"></div><div class="t tall"></div></div>';
  }

  function mockFn(id) { return window.MOCKS && typeof window.MOCKS[id] === 'function' ? window.MOCKS[id] : null; }

  function slotBody(sl) {
    var m = sl.media;
    if (m && m.type === 'mock' && !mockFn(m.id)) m = null; // thiếu bản dựng: quay về khung phác thảo
    if (!m) {
      var kind = KIND[sl.kind] && KIND[sl.kind] !== sl.title ? KIND[sl.kind] : '';
      return '<div class="slot empty mock-' + esc(sl.kind || 'image') + '">' + mock(sl.kind) +
        '<div class="mock-foot">' + (kind ? '<div class="kind">' + esc(kind) + '</div>' : '') +
        '<div class="hint">' + esc(sl.hint) + '</div>' +
        '<span class="chip pending">Hình minh họa · chờ ví dụ thật</span></div></div>';
    }
    if (m.type === 'mock') return '<div class="slot mock" data-mock="' + esc(m.id) + '">' + mockFn(m.id)() + '</div>';
    if (m.type === 'compare') {
      return '<div class="slot compare" style="--cut:50%">' +
        '<img src="' + esc(m.before) + '" alt="Trước">' +
        '<img class="after" src="' + esc(m.after) + '" alt="Sau">' +
        '<div class="divider"></div><span class="tag l">Trước</span><span class="tag r">Sau</span>' +
        '<input type="range" min="0" max="100" value="50" aria-label="Kéo để so sánh"></div>';
    }
    if (m.type === 'video') {
      return '<div class="slot"><video src="' + esc(m.src) + '"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : '') +
        ' controls playsinline preload="metadata"></video></div>';
    }
    if (m.type === 'page') {
      return '<div class="slot"><iframe src="' + esc(m.src) + '" loading="lazy" referrerpolicy="no-referrer"></iframe></div>';
    }
    return '<div class="slot"><img src="' + esc(m.src) + '" alt="' + esc(sl.title) + '"></div>';
  }

  function slot(sl, step) {
    return '<div class="slot-wrap" data-step="' + step + '">' +
      '<div class="slot-cap">' + (sl.code ? '<span class="code">' + esc(sl.code) + '</span>' : '') +
      '<span class="title">' + esc(sl.title) + '</span>' +
      (sl.media ? '<span style="margin-left:auto">' + slotChip(sl) + '</span>' : '') + '</div>' +
      slotBody(sl) +
      (sl.media && sl.caption ? '<div class="slot-note">' + esc(sl.caption) + '</div>' : '') +
      '</div>';
  }

  var R = {};

  // Montage: lưới ảnh thật, mỗi bước một trang. per = số ảnh mỗi trang.
  R.gallery = function (sc) {
    var per = sc.per || 6, pages = [];
    for (var i = 0; i < sc.items.length; i += per) pages.push(sc.items.slice(i, i + per));
    return '<h2 class="g-title">' + esc(sc.headline) + '</h2><div class="g-stack">' + pages.map(function (pg, p) {
      return '<div class="g-page n' + pg.length + '" data-span="' + (p * per) + '-' + (p * per + pg.length - 1) + '">' + pg.map(function (it, k) {
        return '<figure class="g-tile" data-step="' + (p * per + k) + '"><img src="' + esc(it.src) + '" alt="' + esc(it.cap) + '" loading="eager">' +
          '<figcaption><b>' + esc(it.cap) + '</b>' + (it.tool ? '<span>' + esc(it.tool) + '</span>' : '') + '</figcaption></figure>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  };

  // Đội agent: bảng Vai trò | Nhiệm vụ | Công cụ, mỗi bước hiện một dòng.
  function logoSet(k, cls) {
    var L = window.LOGOS || {};
    return String(k || '').split('+').map(function (x) { return L[x] || ''; }).join('</span><span class="' + (cls || 'fl-logo') + '">');
  }

  R.team = function (sc) {
    var L = window.LOGOS || {};
    return '<h2 class="g-title">' + esc(sc.headline) + '</h2><table class="tm2"><thead><tr><th>Vai trò</th><th>Nhiệm vụ</th><th>Công cụ</th></tr></thead><tbody>' +
      sc.members.map(function (m, i) {
        return '<tr data-step="' + i + '"><td><span class="tm2-ic">' + icon(m.icon) + '</span><b>' + esc(m.role) + '</b></td>' +
          '<td class="tk">' + esc(m.task) + '</td>' +
          '<td><span class="tm2-logo">' + logoSet(m.logo, 'tm2-logo') + '</span>' + esc(m.tool) + '</td></tr>';
      }).join('') + '</tbody></table>';
  };

  // Sơ đồ tổ chức: host ở trên, mỗi nhánh một việc. Bước 1: người chuyển thành agent.
  R.org = function (sc) {
    var L = window.LOGOS || {};
    var person = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>';
    return '<h2 class="g-title">' + esc(sc.headline) + '</h2><div class="org">' +
      '<div class="org-host"><div class="org-hh"><span class="org-ic">' + person + '</span>' + esc(sc.host) + '</div><div class="org-ha" data-step="2"><span class="org-ic">' + (L[sc.hostLogo] || '') + '</span>' + esc(sc.hostAgent) + '</div></div><div class="org-bus"></div>' +
      '<div class="org-row">' + sc.branches.map(function (b) {
        return '<div class="org-br"><div class="org-job">' + esc(b.job) + '</div><div class="org-card">' +
          '<div class="org-h"><span class="org-ic">' + person + '</span><b>' + esc(b.human) + '</b></div>' +
          '<div class="org-a" data-step="2"><span class="org-ic ag">' + icon(b.icon) + '</span><b>' + esc(b.agent) + '</b><i><span class="fl-logo">' + logoSet(b.logo) + '</span>' + esc(b.tool) + '</i></div>' +
          '</div></div>';
      }).join('') + '</div>' +
      '<div class="org-cap"><span class="org-cb" data-step="1">' + esc(sc.before) + '</span><span class="org-ca" data-step="3">' + esc(sc.after) + '</span></div></div>';
  };

  // Sơ đồ hệ thống: một doanh nghiệp, nhiều luồng việc, mỗi bước một người.
  R.system = function (sc) {
    var person = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>';
    var n = sc.lanes.length;
    return '<h2 class="g-title">' + esc(sc.headline) + '</h2><div class="sys">' +
      '<div class="sys-root"><span>' + esc(sc.root) + '</span></div><div class="sys-lanes">' +
      sc.lanes.map(function (l, i) {
        return '<div class="sys-lane" data-step="' + (i + 1) + '"><div class="sys-name">' + esc(l.name) + '</div>' +
          l.steps.map(function (st, k) {
            return (k ? '<i class="sys-ar">→</i>' : '') + '<div class="sys-p"><span class="sys-ic">' + person + '</span><b>' + esc(st[0]) + '</b><small>' + esc(st[1]) + '</small></div>';
          }).join('') + '</div>';
      }).join('') + '</div></div>' +
      '<div class="sys-cap" data-step="' + (n + 1) + '">' + sc.caption + '</div>';
  };

  // Video mở chương: dọc 9:16 ở giữa, bước 1 thì phát. Chỉ cửa sổ khán giả có tiếng.
  R.film = function (sc) {
    return '<div class="film"><div class="film-side"><div class="film-kicker">' + esc(sc.kicker || '') + '</div><h2>' + esc(sc.headline) + '</h2></div>' +
      '<div class="film-frame"><video src="' + esc(sc.src) + '" playsinline preload="auto"' + (VIEW === 'stage' ? '' : ' muted') + '></video></div>' +
      '<i data-step="1" class="film-go"></i></div>';
  };
  function syncFilm() {
    var v = $('#scene.film video');
    if (!v) return;
    if (state.step >= 1) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else { v.pause(); }
  }

  // Chín level: thang mở khóa dần.
  R.ladder = function (sc) {
    return '<h2 class="g-title">' + esc(sc.headline) + '</h2><ol class="lad">' + sc.levels.map(function (l, i) {
      return '<li data-step="' + i + '"><span>' + (i + 1) + '</span>' + esc(l) + '</li>';
    }).join('') + '</ol>';
  };
  // Một level: cột trái là level và ý chính, cột phải là sơ đồ, mỗi bước một sơ đồ.
  R.level = function (sc) {
    var dots = '';
    for (var i = 1; i <= sc.total; i++) dots += '<i class="' + (i < sc.n ? 'done' : i === sc.n ? 'now' : '') + '"></i>';
    return '<div class="lv"><div class="lv-side"><div class="lv-kicker">Level ' + sc.n + ' / ' + sc.total + ' · ' + esc(sc.en) + '</div>' +
      '<div class="lv-dots">' + dots + '</div><h2>' + esc(sc.headline) + '</h2><p>' + esc(sc.line) + '</p></div>' +
      '<div class="lv-stage">' + sc.items.map(function (it, k) {
        return '<figure class="lv-fig" data-only="' + k + '"><div class="lv-img"><img src="' + esc(it.src) + '" alt="' + esc(it.cap) + '"></div>' +
          '<figcaption><b>' + esc(it.cap) + '</b><span>' + esc(it.credit) + '</span></figcaption></figure>';
      }).join('') + '</div></div>';
  };

  R.flow = function (sc) {
    function node(n) {
      return '<div class="fl-node"><div class="fl-agent">' + esc(n.agent) + '</div><div class="fl-tool"><span class="fl-logo">' + ((window.LOGOS || {})[n.logo] || '') + '</span>' + esc(n.tool) + '</div><div class="fl-out">' + esc(n.out) + '</div></div>';
    }
    var n = sc.stages.length;
    return '<h2 class="g-title">' + esc(sc.headline) + '</h2><div class="fl">' +
      '<div class="fl-end"><b>' + esc(sc.goalNode.name) + '</b><span>' + esc(sc.goalNode.sub) + '</span></div>' +
      sc.stages.map(function (st, i) {
        return '<div class="fl-arrow" data-step="' + i + '">→</div><div class="fl-stage" data-step="' + i + '">' + st.map(node).join('') + '</div>';
      }).join('') +
      '<div class="fl-arrow" data-step="' + n + '">→</div><div class="fl-end result" data-step="' + n + '"><b>' + esc(sc.result.name) + '</b><span>' + esc(sc.result.sub) + '</span></div></div>';
  };

  R.compare = function (sc) {
    return '<h2 class="g-title">' + esc(sc.headline) + '</h2><table class="cmp"><thead><tr>' +
      sc.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      sc.rows.map(function (r, i) {
        return '<tr data-step="' + i + '"><td>' + esc(r[0]) + '</td><td class="h">' + esc(r[1]) + '</td><td class="a">' + esc(r[2]) + '</td></tr>';
      }).join('') + '</tbody><tfoot><tr data-step="' + sc.rows.length + '"><td>' + esc(sc.total[0]) + '</td><td class="h">' + esc(sc.total[1]) + '</td><td class="a">' + esc(sc.total[2]) + '</td></tr></tfoot></table>';
  };

  R.keyword = function (sc) {
    return '<div class="kw">' + esc(sc.word) + '</div>' +
      '<div class="kw-full" data-step="1">' + esc(sc.full) + '</div>' +
      '<div class="kw-vi" data-step="1">' + esc(sc.vi) + '</div>';
  };

  R.stat = function (sc) {
    function side(x, cls, step) {
      return '<div class="st-side ' + cls + '" data-step="' + step + '"><div class="st-when">' + esc(x.when) + '</div>' +
        '<div class="st-val' + (x.value.length > 8 ? ' long' : '') + '">' + esc(x.value) + '</div><div class="st-note">' + esc(x.note) + '</div></div>';
    }
    return '<div class="st-kicker">' + esc(sc.kicker) + '</div>' +
      '<div class="st-row">' + side(sc.before, 'before', 0) + '<div class="st-arrow" data-step="1">→</div>' + side(sc.after, 'after', 1) + '</div>' +
      '<div class="st-src">' + esc(sc.source) + '</div>';
  };

  R.title = function () {
    return '<div class="cover">' +
      '<div class="cv-top"><span class="cv-mark">BYFAT</span></div>' +
      '<div class="cv-main"><h1>Build Your First <span>Agents Team</span></h1><p>Xây dựng đội agent đi cày thay bạn.</p></div>' +
      '<div class="cv-foot"><div class="cv-own"><b>© 0xdchu 2026</b><span>donniechu.com</span></div>' +
      '<div class="cv-thanks"><em>Special thanks to</em><div><span>Hi.Events</span><i></i><span>Badger Inc.</span><i></i><span>AIPub.social</span></div></div></div>' +
      '</div>';
  };

  var ICON = {
    Research: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    Analytics: '<path d="M4 20V14M9 20V10M14 20V12M19 20V6M3 9l6-4 5 3 6-5"/>',
    Design: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
    Content: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
    Development: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    Marketing: '<path d="M3 10v4h4l7 4V6L7 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
    Media: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
    Operations: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    Ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    Mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    Screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>',
    QA: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    owner: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (ICON[k] || '') + '</svg>'; }

  R.workforce = function (sc) {
    return '<div class="line">' + esc(sc.line) + '</div>' +
      '<div class="wf">' +
      '<div class="wf-owner" data-step="0">' + icon('owner') + '<b>' + esc(sc.owner.name) + '</b><span>' + esc(sc.owner.sub) + '</span></div>' +
      '<div class="wf-arrow" data-step="1">→</div>' +
      '<div class="wf-core" data-step="1"><div class="wf-head"><b>' + esc(sc.core.name) + '</b><span>' + esc(sc.core.sub) + '</span></div>' +
      '<div class="wf-grid">' + sc.roles.map(function (r) { return '<div class="wf-role">' + icon(r) + '<span>' + esc(r) + '</span></div>'; }).join('') + '</div></div>' +
      '<div class="wf-arrow" data-step="2">→</div>' +
      '<div class="wf-out" data-step="2"><b>' + esc(sc.output.name) + '</b><span>' + esc(sc.output.sub) + '</span></div>' +
      '</div>';
  };

  R.cold = function (sc) {
    return '<div class="line" data-step="0">' + esc(sc.line) + '</div>' +
      '<div class="outs" data-step="1">' + sc.slots.map(function (s) {
        return '<div class="slot-wrap"><div class="slot-cap"><span class="title">' + esc(s.title) + '</span>' +
          (s.media ? '<span style="margin-left:auto">' + slotChip(s) + '</span>' : '') + '</div>' + slotBody(s) + '</div>';
      }).join('') + '</div>' +
      '<div class="wordmark" data-step="2">THE AGENTIC <span>ERA</span></div>';
  };

  R.act = function (sc) {
    var a = actOf(sc);
    return '<div class="num">CHAPTER ' + esc(a.id) + '</div><h1>' + esc(a.name) + '</h1>' +
      '<div class="vi">' + esc(sc.vi) + '</div>' +
      (sc.question ? '<div class="q" data-step="1">' + esc(sc.question) + '</div>' : '');
  };

  R.statement = function (sc) {
    // Dòng trong scenes.js có thể chứa <em> để nhấn mạnh; đây là dữ liệu tin cậy của dự án.
    return head(sc) + sc.lines.map(function (l, i) {
      return '<p data-step="' + i + '"' + (l.soft ? ' class="soft"' : '') + '>' + l.text + '</p>';
    }).join('');
  };

  // Kiểu Apple: mỗi bước một ví dụ, một dòng tiêu đề, một hình lớn.
  R.example = function (sc) {
    var n = sc.slots.length;
    return '<div class="hero-stack">' + sc.slots.map(function (s, i) {
      return '<div class="hero" data-only="' + i + '">' +
        '<h2 class="hero-title">' + esc(s.title) + '</h2>' +
        '<div class="hero-visual">' + slotBody(s) +
        (s.media ? '<div class="hero-chip">' + slotChip(s) + '</div>' : '') + '</div></div>';
    }).join('') + '</div>' +
      (sc.ask ? '<div class="ask" data-step="' + n + '">' + esc(sc.ask) + '</div>' : '');
  };

  R.prompt = function (sc) {
    return '<h1>' + esc(sc.question) + '</h1>' +
      (sc.sub ? '<div class="sub">' + esc(sc.sub) + '</div>' : '') +
      (sc.criteria ? '<ol class="criteria" data-step="1">' + sc.criteria.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ol>' : '');
  };

  function itemsList() {
    return '<ul class="items">' + missionItems().map(function (m) {
      return '<li><span class="name">' + esc(m.name) + (m.extended ? '<span class="ext">mở rộng</span>' : '') + '</span>' + statusChip(m.id) + '</li>';
    }).join('') + '</ul>';
  }

  function stamp() {
    return state.launchedAt
      ? '<div class="stamp">Khởi chạy lúc <b>' + hhmm(state.launchedAt) + '</b> · giờ người điều phối ghi nhận</div>'
      : '<div class="stamp">Chưa khởi chạy</div>';
  }

  function briefLabel() { return state.briefFallback ? 'Đề bài dự phòng · đã được phép sử dụng' : 'Đề bài từ người tham dự'; }

  R.mission = function (sc) {
    var brief = state.brief
      ? '<div class="brief-box"><small>' + briefLabel() + '</small>' + esc(state.brief) + '</div>'
      : '<div class="brief-box empty"><small>Đề bài</small>Đề bài được chọn sẽ hiện ở đây.</div>';
    if (sc.mode === 'launch') {
      return head(sc) + '<div class="kicker" data-step="0">' + esc(sc.kicker) + '</div>' +
        '<div data-step="0">' + brief + '</div>' +
        '<div data-step="1">' + itemsList() + '</div>' +
        '<div data-step="2">' + stamp() + '</div>';
    }
    return head(sc) + '<div class="kicker">' + esc(sc.kicker) + '</div>' +
      '<h2 class="headline">' + esc(sc.headline) + '</h2>' +
      itemsList() + stamp() +
      (sc.ask ? '<div class="ask" data-step="1">' + esc(sc.ask) + '</div>' : '');
  };

  R.reveal = function (sc) {
    var cards = [{ n: '01', title: 'Đề bài', brief: true }].concat(
      SHOW.mission.filter(function (m) { return !m.extended; }).map(function (m, i) {
        return { n: pad(i + 2), title: m.name, id: m.id };
      }));
    var ext = SHOW.mission.filter(function (m) { return m.extended && state.extended; });
    return head(sc) + '<div class="kicker">' + esc(sc.kicker) + '</div>' +
      '<h2 class="headline" data-step="0">' + esc(sc.headline) + '</h2>' +
      '<div class="reveal-grid">' + cards.map(function (c, i) {
        var body;
        if (c.brief) {
          body = (state.brief ? '<span class="chip ' + (state.briefFallback ? 'recording' : 'live') + '">' + (state.briefFallback ? 'Đề bài dự phòng' : 'Từ người tham dự') + '</span>' : '') +
            '<div class="body brief">' + (state.brief ? esc(state.brief) : 'Chưa có đề bài.') + '</div>';
          return '<div class="rcard" data-step="' + i + '"><div class="step-n">' + c.n + '</div><h3>' + esc(c.title) + '</h3>' + body + '</div>';
        }
        var it = state.items[c.id] || { status: 'idle' };
        var url = safeUrl(it.url);
        if (it.status === 'passed') {
          var rec = it.source === 'recording';
          body = '<span class="chip ' + (rec ? 'recording' : 'live') + '">' + (rec ? 'Bản ghi tổng duyệt' : 'Chạy trong buổi') + '</span>' +
            '<div class="body">' + (rec ? 'Minh họa từ bản ghi tổng duyệt, không phải đầu ra của đề bài hôm nay.' : 'Đã qua kiểm tra.') + '</div>' +
            (url ? '<a class="open" href="' + esc(url) + '" data-frame="' + esc(url) + '">Mở đầu ra</a>' : '');
        } else {
          body = '<div class="body">' + REVEAL_TEXT[it.status] + '</div>';
        }
        return '<div class="rcard" data-step="' + i + '"><div class="step-n">' + c.n + '</div><h3>' + esc(c.title) + '</h3>' +
          statusChip(c.id) + body + '</div>';
      }).join('') + '</div>' +
      (ext.length ? '<div data-step="' + cards.length + '" style="margin-top:28px">' +
        '<ul class="items">' + ext.map(function (m) {
          var it = state.items[m.id];
          var url = it.status === 'passed' ? safeUrl(it.url) : '';
          return '<li><span class="name">' + esc(m.name) + '<span class="ext">mở rộng</span></span>' +
            (url ? '<a class="open" style="font-size:26px;color:var(--ink);margin-right:24px" href="' + esc(url) + '" data-frame="' + esc(url) + '">Mở</a>' : '') +
            statusChip(m.id) + '</li>';
        }).join('') + '</ul></div>' : '');
  };

  function simRun(cap, arr, rounds) {
    var out = [], b = 0;
    for (var r = 0; r < rounds; r++) { b = Math.max(0, b + arr - cap); out.push(b); }
    return out;
  }
  function simArrivals(sc) { return state.arrivals == null ? sc.arrivals.from : state.arrivals; }

  R.sim = function (sc) {
    return head(sc, evidenceChip('simulation')) +
      '<div class="sim-top"><h2 class="headline" data-step="0">' + esc(sc.headline) + '</h2>' +
      '<div class="sim-ctrl" data-step="2">Việc đến mỗi lượt <button data-sim="-1" aria-label="Giảm">−</button>' +
      '<span class="val" id="sim-val"></span><button data-sim="1" aria-label="Tăng">+</button></div></div>' +
      '<div class="sim-body">' + sc.teams.map(function (t, ti) {
        var bars = '';
        for (var r = 0; r < sc.rounds; r++) bars += '<div class="b"><span></span><i></i></div>';
        return '<div class="team" data-team="' + ti + '"><h3>' + esc(t.name) + '</h3>' +
          '<div class="cap">Xử lý ' + t.capacity + ' việc mỗi lượt</div>' +
          '<div class="bars" data-step="1">' + bars + '</div>' +
          '<div class="end" data-step="1">Tồn sau ' + sc.rounds + ' lượt: <b></b></div></div>';
      }).join('') + '</div>' +
      '<div class="formula">Tồn cuối lượt = max(0, tồn đầu lượt + việc đến − việc xử lý). Năng lực hai đội là giả định minh họa.</div>';
  };

  function updateSim(sc) {
    var arr = simArrivals(sc);
    var val = $('#sim-val');
    if (!val) return;
    val.textContent = arr;
    var runs = sc.teams.map(function (t) { return simRun(t.capacity, arr, sc.rounds); });
    var worstAtTarget = Math.max.apply(null, sc.teams.map(function (t) { return simRun(t.capacity, sc.arrivals.to, sc.rounds).slice(-1)[0]; }));
    var scale = Math.max(worstAtTarget, Math.max.apply(null, runs.map(function (r) { return r[r.length - 1]; })), 1);
    var ends = runs.map(function (r) { return r[r.length - 1]; });
    var top = Math.max.apply(null, ends);
    $$('.team').forEach(function (el, ti) {
      var run = runs[ti];
      $$('.b', el).forEach(function (b, r) {
        $('i', b).style.height = (run[r] / scale * 100) + '%';
        $('span', b).textContent = run[r];
      });
      $('.end b', el).textContent = ends[ti];
      el.classList.toggle('hot', top > 0 && ends[ti] === top);
    });
  }

  function nudgeSim(d) {
    var sc = SCENES[state.i];
    if (sc.type !== 'sim') return;
    commit({ arrivals: clamp(simArrivals(sc) + d, sc.arrivals.min, sc.arrivals.max) });
  }

  R.levels = function (sc) {
    return head(sc) + '<h2 class="headline" data-step="0">' + esc(sc.headline) + '</h2>' +
      '<div class="levels">' + sc.levels.map(function (l, i) {
        return '<div class="level' + (l.target ? ' target' : '') + '" data-step="' + i + '">' +
          '<div class="n">0' + (i + 1) + '</div><h3>' + esc(l.name) + '</h3><dl>' +
          '<div><dt>Ai làm</dt><dd>' + esc(l.make) + '</dd></div>' +
          '<div><dt>Ai duyệt</dt><dd>' + esc(l.approve) + '</dd></div>' +
          '<div><dt>Ai vận hành</dt><dd>' + esc(l.run) + '</dd></div>' +
          '</dl></div>';
      }).join('') + '</div>';
  };

  // Đếm ngược đầu giờ.
  var START_AT = (function () {
    var t = params.get('start') || SHOW.startAt, d = new Date();
    if (t && /^\d{1,2}:\d{2}$/.test(t)) { var p = t.split(':'); d.setHours(+p[0], +p[1], 0, 0); return d.getTime(); }
    var m = +(params.get('min') || SHOW.countdownMinutes || 10);
    return Date.now() + m * 60000;
  })();
  function countText() { var l = START_AT - Date.now(); return l > 0 ? mmss(l) : '00:00'; }
  R.countdown = function () {
    return '<div class="cd"><div class="cd-top"><span class="cv-mark">BYFAT</span></div>' +
      '<div class="cd-mid"><div class="cd-lbl">Chương trình bắt đầu sau</div><div class="cd-num" data-start>' + countText() + '</div>' +
      '<div class="cd-at">Build Your First Agents Team · bắt đầu lúc ' + hhmm(START_AT) + '</div></div>' +
      '<div class="cd-foot">Bật loa, giữ Zoom mở. Hẹn gặp bạn trong ít phút.</div></div>';
  };

  R.break = function () {
    var passed = missionItems().filter(function (m) { return state.items[m.id].status === 'passed' && !isRecording(m.id); }).length;
    return '<div class="lbl">Nghỉ giải lao</div>' +
      '<div class="count" data-count>' + (state.breakEnd ? mmss(state.breakEnd - Date.now()) : pad(SHOW.breakMinutes) + ':00') + '</div>' +
      '<div class="back" data-back>' + (state.breakEnd ? 'Quay lại lúc ' + hhmm(state.breakEnd) : '') + '</div>' +
      (state.launchedAt ? '<div class="stamp">Signature Challenge · ' + passed + '/' + missionItems().length + ' đầu ra đã duyệt</div>' : '');
  };

  // Cỗ máy Agent: mỗi bước hé thêm một bộ phận, từ cơ bản nhất. Bộ phận key được nhấn màu.
  R.machine = function (sc) {
    var n = sc.parts.length;
    return head(sc) + '<h2 class="headline">' + esc(sc.headline) + '</h2>' +
      '<div class="mc-grid">' + sc.parts.map(function (p, i) {
        return '<div class="mc-part' + (p.key ? ' key' : '') + '" data-step="' + i + '">' +
          '<div class="mc-n">' + pad(i + 1) + '</div>' +
          '<h3>' + esc(p.name) + '<span>' + esc(p.vi) + '</span></h3>' +
          '<p>' + esc(p.does) + '</p>' + (p.tag ? '<em>' + esc(p.tag) + '</em>' : '') + '</div>';
      }).join('') + '</div>' +
      (sc.line ? '<div class="mc-line" data-step="' + n + '">' + esc(sc.line) + '</div>' : '');
  };

  // Lộ trình tự xây: bậc thang đi lên, mỗi bước một bậc.
  R.path = function (sc) {
    var n = sc.steps.length;
    return head(sc) + '<h2 class="headline">' + esc(sc.headline) + '</h2>' +
      '<ol class="pt-ladder">' + sc.steps.map(function (s, i) {
        return '<li data-step="' + i + '" style="--k:' + i + '"><div class="pt-n">' + (i + 1) + '</div><b>' + esc(s) + '</b></li>';
      }).join('') + '</ol>' +
      (sc.note ? '<div class="pt-note" data-step="' + n + '">' + esc(sc.note) + '</div>' : '');
  };

  R.promise = function (sc) {
    var c = SHOW.contact;
    var lines = sc.lines || SHOW.promise;
    return '<div class="p1" data-step="0">' + esc(lines[0]) + '</div>' +
      '<div class="p2" data-step="1">' + esc(lines[1]) + '</div>' +
      (sc.invite || c ? '<div data-step="2">' + (sc.invite ? '<div class="inv">' + esc(sc.invite) + '</div>' : '') +
        (c ? '<div class="contact">' + esc(c) + '</div>' : '') + '</div>' : '');
  };

  /* ---------------- Sân khấu ---------------- */

  var maxStep = 0;

  function renderStage(animate) {
    var sc = SCENES[state.i];
    var el = $('#scene');
    if (!el) return;
    el.className = sc.type;
    el.innerHTML = (R[sc.type] || R.statement)(sc);
    if (animate) { void el.offsetWidth; el.classList.add('enter'); }
    maxStep = $$('[data-step],[data-only]', el).reduce(function (m, n) { return Math.max(m, +(n.dataset.step || n.dataset.only)); }, 0);
    if (state.step > maxStep) state.step = maxStep;
    applySteps();
    if (sc.type === 'sim') updateSim(sc);
    renderRail(sc);
    if (VIEW === 'stage') history.replaceState(null, '', '#' + sc.id + '/' + state.step);
  }

  function applySteps() {
    $$('#scene [data-step]').forEach(function (n) { n.classList.toggle('later', +n.dataset.step > state.step); });
    $$('#scene [data-span]').forEach(function (n) { var r = n.dataset.span.split('-'); n.classList.toggle('off', state.step < +r[0] || state.step > +r[1]); });
    $$('#scene [data-only]').forEach(function (n) { var k = +n.dataset.only, last = $$('#scene [data-only]').length - 1; n.classList.toggle('off', k !== Math.min(state.step, last)); });
    syncFilm();
  }

  function renderRail(sc) {
    var rail = $('#rail');
    var ai = SHOW.acts.indexOf(actOf(sc));
    rail.classList.toggle('hide', sc.type === 'cold' || sc.type === 'promise');
    rail.innerHTML = SHOW.acts.map(function (a, k) {
      var inAct = SCENES.filter(function (s) { return s.act === a.id; });
      var pos = inAct.indexOf(sc);
      var w = k === ai ? ((pos + 1) / inAct.length * 100) : 0;
      return '<div class="seg' + (a.id === 'break' ? ' brk' : '') + (k < ai ? ' done' : '') + (k === ai ? ' on' : '') + '">' +
        '<div class="bar"><i style="width:' + (k < ai ? 100 : w) + '%"></i></div>' + (a.id === 'break' ? a.name : a.id) + '</div>';
    }).join('');
  }

  function stepsOf(i) {
    // Đếm số bước của một cảnh mà không đụng tới DOM đang hiển thị.
    var tmp = document.createElement('div');
    tmp.innerHTML = (R[SCENES[i].type] || R.statement)(SCENES[i]);
    return $$('[data-step],[data-only]', tmp).reduce(function (m, n) { return Math.max(m, +(n.dataset.step || n.dataset.only)); }, 0);
  }

  function next() {
    var patch = {};
    if (!state.startedAt) patch.startedAt = Date.now();
    var max = VIEW === 'stage' ? maxStep : stepsOf(state.i);
    if (state.step < max) patch.step = state.step + 1;
    else if (state.i < SCENES.length - 1) { patch.i = state.i + 1; patch.step = 0; }
    commit(patch);
  }
  function prev() {
    if (state.step > 0) commit({ step: state.step - 1 });
    else if (state.i > 0) commit({ i: state.i - 1, step: stepsOf(state.i - 1) });
  }
  function go(i) { commit({ i: clamp(i, 0, SCENES.length - 1), step: 0 }); }

  function react(prev) {
    var sc = SCENES[state.i];
    var entered = !prev || prev.i !== state.i;
    if (VIEW === 'stage' && entered && sc.type === 'break' && (!state.breakEnd || state.breakEnd < Date.now())) {
      // Chỉ cửa sổ khán giả tự đặt giờ quay lại, khi vừa vào cảnh nghỉ mà chưa có giờ hoặc giờ cũ đã qua.
      setTimeout(function () { commit({ breakEnd: Date.now() + SHOW.breakMinutes * 60000 }); }, 0);
    }
    if (VIEW !== 'presenter') {
      $('#black').classList.toggle('on', !!state.black);
      if (!prev || prev.i !== state.i) renderStage(true);
      else if (prev.step !== state.step) {
        applySteps();
        if (VIEW === 'stage') history.replaceState(null, '', '#' + sc.id + '/' + state.step);
      } else if (sc.type === 'sim' && prev.arrivals !== state.arrivals) updateSim(sc);
      else if (/^(mission|reveal|break)$/.test(sc.type) && JSON.stringify(dyn(prev)) !== JSON.stringify(dyn(state))) renderStage(false);
    }
    if (VIEW === 'presenter') renderPresenter(prev);
  }
  function dyn(s) { return [s.brief, s.briefFallback, s.launchedAt, s.extended, s.items, s.breakEnd]; }

  /* ---------------- Co giãn ---------------- */

  function fit() {
    // #stage neo góc trái trên ở tâm cửa sổ: co theo k rồi lùi nửa kích thước đã co.
    var st = $('#stage');
    var k = Math.min(innerWidth / 1920, innerHeight / 1080);
    st.style.transform = 'translate(' + (-960 * k) + 'px,' + (-540 * k) + 'px) scale(' + k + ')';
  }

  /* ---------------- Màn hình người trình bày ---------------- */

  function renderPresenter(prev) {
    var root = $('#presenter');
    if (!root.dataset.built) { buildPresenter(root); $('#p-brief').value = state.brief || ''; }
    var sc = SCENES[state.i], nx = SCENES[state.i + 1];
    $('#p-now').textContent = sc.title;
    $('#p-meta').textContent = actLabel(sc) + ' · phút ' + sc.at + (sc.goal ? ' · ' + sc.goal : '') + ' · bước ' + (state.step + 1) + '/' + (stepsOf(state.i) + 1);
    $('#p-notes').textContent = sc.notes || '';
    $('#p-next').textContent = nx ? nx.title + ' · phút ' + nx.at : 'Hết chương trình';
    $$('#p-thumbs button').forEach(function (b, k) { b.classList.toggle('cur', k === state.i); });
    $('#p-black').textContent = state.black ? 'Bỏ màn đen' : 'Màn đen';

    // Chỉ ghi đè ô nhập khi nội dung đổi từ cửa sổ khác, để không mất chữ đang gõ.
    $('#p-onscreen').textContent = state.brief ? 'Đang hiện: ' + state.brief : 'Chưa có đề bài trên màn hình.';
    $('#p-fallback').checked = !!state.briefFallback;
    $('#p-launch').textContent = state.launchedAt ? 'Khởi chạy lúc ' + hhmm(state.launchedAt) : 'Chưa ghi giờ khởi chạy';
    var lt = $('#p-launchtime');
    if (document.activeElement !== lt && !lt.dataset.dirty) lt.value = state.launchedAt ? hhmm(state.launchedAt) : '';
    var today = new Date().toDateString();
    var dirty = state.brief || state.launchedAt || SHOW.mission.some(function (m) { return state.items[m.id].status !== 'idle'; });
    var oldDay = function (t) { return t && new Date(t).toDateString() !== today; };
    var stale = (dirty && !state.startedAt) || oldDay(state.startedAt) || oldDay(state.launchedAt);
    $('#p-stale').style.display = stale ? '' : 'none';
    $('#p-ext').checked = !!state.extended;
    SHOW.mission.forEach(function (m) {
      var row = $('[data-mid="' + m.id + '"]');
      row.style.display = m.extended && !state.extended ? 'none' : '';
      $('select.st', row).value = state.items[m.id].status;
      $('select.src', row).value = state.items[m.id].source || 'live';
      var u = $('input', row);
      if (document.activeElement !== u && u.value !== state.items[m.id].url) u.value = state.items[m.id].url;
    });
    $('#p-break').textContent = state.breakEnd ? 'Quay lại lúc ' + hhmm(state.breakEnd) : 'Chưa đặt (cửa sổ khán giả tự đặt ' + SHOW.breakMinutes + ' phút khi vào cảnh nghỉ)';
    var simSc = SCENES.filter(function (s) { return s.type === 'sim'; })[0];
    if (simSc) $('#p-sim').textContent = simArrivals(simSc);
    tickPresenter();
  }

  function buildPresenter(root) {
    root.dataset.built = '1';
    var missionRows = SHOW.mission.map(function (m) {
      return '<div class="mrow" data-mid="' + m.id + '"><div class="mname">' + esc(m.name) + (m.extended ? '<small>mở rộng</small>' : '') + '</div>' +
        '<div><select class="src" title="Nguồn đầu ra khi công bố"><option value="live">Chạy trong buổi</option><option value="recording">Bản ghi tổng duyệt</option></select> ' +
        '<select class="st">' + Object.keys(STATUS).map(function (k) { return '<option value="' + k + '">' + STATUS[k] + '</option>'; }).join('') + '</select></div>' +
        '<input type="url" placeholder="Đường dẫn đầu ra (https://…), chỉ hiện khi Đã duyệt"></div>';
    }).join('');
    root.innerHTML =
      '<div class="pcol">' +
        '<div class="pcard"><h4>Thời gian</h4><div class="clock"><div><div class="big" id="p-wall"></div>Giờ hiện tại</div>' +
          '<div><div class="big" id="p-elapsed"></div>Đã chạy</div><div class="pace" id="p-pace"></div></div>' +
          '<div class="pbtns" style="margin-top:14px"><button id="p-start">Bắt đầu đồng hồ</button><button id="p-reset">Đặt lại toàn bộ</button></div>' +
          '<div class="warn" id="p-stale" style="margin-top:12px">Còn trạng thái từ lần chạy trước (đề bài, giờ khởi chạy hoặc trạng thái đầu ra). Bấm Đặt lại toàn bộ trước buổi diễn.</div></div>' +
        '<div class="pcard"><h4>Đang chiếu</h4><div class="now-title" id="p-now"></div><div class="now-meta" id="p-meta"></div><div class="notes" id="p-notes"></div></div>' +
        '<div class="pcard"><h4>Tiếp theo</h4><div class="next-title" id="p-next"></div>' +
          '<div class="pbtns" style="margin-top:16px"><button id="p-prev">← Lùi</button><button class="primary" id="p-fwd">Tiếp →</button><button id="p-black"></button><button id="p-open">Mở cửa sổ khán giả</button></div></div>' +
        '<div class="pcard"><h4>Xem trước màn hình khán giả</h4><div style="position:relative;aspect-ratio:16/9;border-radius:8px;overflow:hidden;background:#000">' +
          '<iframe src="index.html?view=mirror" style="position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none" tabindex="-1"></iframe></div></div>' +
        '<div class="pcard"><h4>Cảnh</h4><div class="thumbs" id="p-thumbs">' + SCENES.map(function (s, k) { return '<button title="' + esc(s.title) + '">' + (k + 1) + '</button>'; }).join('') + '</div></div>' +
      '</div>' +
      '<div class="pcol">' +
        '<div class="pcard"><h4>Signature Challenge · đề bài</h4><textarea id="p-brief" placeholder="Soạn ở đây. Màn hình khán giả chỉ đổi khi bấm Đưa lên màn hình."></textarea>' +
          '<label><input type="checkbox" id="p-fallback"> Đây là đề bài dự phòng</label>' +
          '<div class="pbtns" style="margin-top:12px"><button class="primary" id="p-push">Đưa lên màn hình</button><button id="p-unpush">Gỡ khỏi màn hình</button></div>' +
          '<div class="now-meta" style="margin-top:10px" id="p-onscreen"></div>' +
          '<div class="pbtns" style="margin-top:12px"><button class="primary" id="p-stamp">Ghi giờ khởi chạy</button><button id="p-unstamp">Xóa giờ</button></div>' +
          '<div style="margin-top:10px" id="p-launch"></div>' +
          '<label>Sửa theo giờ của workflow <input type="time" id="p-launchtime" style="width:auto"> <button id="p-applytime">Áp dụng</button></label></div>' +
        '<div class="pcard"><h4>Signature Challenge · trạng thái đầu ra</h4>' + missionRows +
          '<label><input type="checkbox" id="p-ext"> Bật gói mở rộng (chỉ khi tổng duyệt xác nhận còn dư thời gian)</label></div>' +
        '<div class="pcard"><h4>Nghỉ giải lao</h4><div id="p-break"></div><div class="pbtns" style="margin-top:12px">' +
          '<button data-brk="-1">−1 phút</button><button data-brk="1">+1 phút</button><button data-brk="0">Đặt lại</button></div></div>' +
        '<div class="pcard"><h4>W36 · mô phỏng</h4>Việc đến mỗi lượt: <b id="p-sim"></b>' +
          '<div class="pbtns" style="margin-top:12px"><button data-psim="-1">−</button><button data-psim="1">+</button><button id="p-simreset">Về giá trị đầu</button></div></div>' +
        '<div class="pcard"><h4>Đầu mối liên hệ</h4>' + (SHOW.contact ? esc(SHOW.contact) : '<span class="warn">Chưa chốt. Màn hình khán giả không hiện liên hệ. Sửa SHOW.contact trong scenes.js khi đã chốt.</span>') + '</div>' +
      '</div>';

    $('#p-fwd').onclick = next;
    $('#p-prev').onclick = prev;
    $('#p-black').onclick = function () { commit({ black: !state.black }); };
    $('#p-open').onclick = function () { window.open('index.html', 'agentic-era-stage'); };
    $('#p-start').onclick = function () { commit({ startedAt: Date.now() }); };
    $('#p-reset').onclick = function () {
      if (confirm('Xóa toàn bộ trạng thái (cảnh, đồng hồ, đề bài, trạng thái đầu ra)?')) commit(blankState());
    };
    $$('#p-thumbs button').forEach(function (b, k) { b.onclick = function () { go(k); }; });
    $('#p-push').onclick = function () { commit({ brief: $('#p-brief').value.trim() }); };
    $('#p-unpush').onclick = function () { commit({ brief: '' }); };
    $('#p-fallback').onchange = function (e) { commit({ briefFallback: e.target.checked }); };
    $('#p-applytime').onclick = function () {
      var v = $('#p-launchtime').value;
      if (!v) return;
      var d = new Date(state.launchedAt || Date.now());
      d.setHours(+v.slice(0, 2), +v.slice(3, 5), 0, 0);
      delete $('#p-launchtime').dataset.dirty;
      commit({ launchedAt: d.getTime() });
    };
    $('#p-launchtime').oninput = function (e) { e.target.dataset.dirty = '1'; };
    $('#p-stamp').onclick = function () {
      if (!state.launchedAt || confirm('Đã có giờ khởi chạy. Ghi đè bằng giờ hiện tại?')) commit({ launchedAt: Date.now() });
    };
    $('#p-unstamp').onclick = function () { commit({ launchedAt: null }); };
    $('#p-ext').onchange = function (e) { commit({ extended: e.target.checked }); };
    SHOW.mission.forEach(function (m) {
      var row = $('[data-mid="' + m.id + '"]');
      function setItem(p) {
        var items = JSON.parse(JSON.stringify(state.items));
        Object.assign(items[m.id], p);
        commit({ items: items });
      }
      $('select.st', row).onchange = function (e) { setItem({ status: e.target.value }); };
      $('select.src', row).onchange = function (e) { setItem({ source: e.target.value }); };
      $('input', row).onchange = function (e) { setItem({ url: e.target.value.trim() }); };
    });
    $$('[data-brk]').forEach(function (b) {
      b.onclick = function () {
        var d = +b.dataset.brk;
        if (d === 0) commit({ breakEnd: SCENES[state.i].type === 'break' ? Date.now() + SHOW.breakMinutes * 60000 : null });
        else commit({ breakEnd: (state.breakEnd || Date.now() + SHOW.breakMinutes * 60000) + d * 60000 });
      };
    });
    $$('[data-psim]').forEach(function (b) {
      b.onclick = function () {
        var sc = SCENES.filter(function (s) { return s.type === 'sim'; })[0];
        commit({ arrivals: clamp(simArrivals(sc) + (+b.dataset.psim), sc.arrivals.min, sc.arrivals.max) });
      };
    });
    $('#p-simreset').onclick = function () { commit({ arrivals: null }); };
  }

  function tickPresenter() {
    if (VIEW !== 'presenter') return;
    var now = Date.now();
    $('#p-wall').textContent = hhmm(now);
    if (!state.startedAt) {
      $('#p-elapsed').textContent = '—';
      $('#p-pace').textContent = 'Đồng hồ chạy khi lật cảnh đầu tiên';
      $('#p-pace').className = 'pace even';
      return;
    }
    var min = (now - state.startedAt) / 60000;
    $('#p-elapsed').textContent = Math.floor(min) + '′';
    var d = Math.round(min - SCENES[state.i].at);
    var pace = $('#p-pace');
    if (Math.abs(d) < 1) { pace.textContent = 'Đúng nhịp kịch bản'; pace.className = 'pace even'; }
    else if (d > 0) { pace.textContent = 'Trễ ' + d + '′ so với kịch bản'; pace.className = 'pace behind'; }
    else { pace.textContent = 'Sớm ' + (-d) + '′ so với kịch bản'; pace.className = 'pace ahead'; }
  }

  /* ---------------- Lớp phủ và phím tắt ---------------- */

  function toggleOverlay(id, on) {
    $$('.overlay').forEach(function (o) { if (o.id !== id) o.classList.remove('on'); });
    var o = $('#' + id);
    if (!o) return;
    o.classList.toggle('on', on == null ? !o.classList.contains('on') : on);
    if (id === 'index' && o.classList.contains('on')) {
      $$('#index button').forEach(function (b, k) { b.classList.toggle('cur', k === state.i); });
    }
  }

  function buildOverlays() {
    $('#index').innerHTML = '<h4>Danh sách cảnh</h4><ol>' + SCENES.map(function (s) {
      return '<li><button><span class="t">' + pad(s.at) + '′</span>' + esc(s.title) + '</button></li>';
    }).join('') + '</ol>';
    $$('#index button').forEach(function (b, k) { b.onclick = function () { go(k); toggleOverlay('index', false); }; });
    $('#help').innerHTML = '<h4>Phím tắt</h4><dl>' + [
      ['→ Space PgDn', 'Bước hoặc cảnh tiếp theo'], ['← PgUp', 'Lùi lại'], ['Home / End', 'Cảnh đầu / cuối'],
      ['G', 'Danh sách cảnh'], ['N', 'Mở màn hình người trình bày'], ['B hoặc .', 'Màn đen'],
      ['F', 'Toàn màn hình'], ['↑ ↓', 'Đổi việc đến trong mô phỏng W36'], ['Esc', 'Đóng lớp phủ'], ['?', 'Bảng này']
    ].map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>';
  }

  function onKey(e) {
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(SCENES.length - 1);
    else if (k === 'ArrowUp') { e.preventDefault(); nudgeSim(1); }
    else if (k === 'ArrowDown') { e.preventDefault(); nudgeSim(-1); }
    else if (k === 'b' || k === 'B' || k === '.') commit({ black: !state.black });
    else if (k === 'f' || k === 'F') {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {});
    }
    else if (k === 'g' || k === 'G') toggleOverlay('index');
    else if (k === 'n' || k === 'N') window.open('index.html?view=presenter', 'agentic-era-presenter');
    else if (k === '?') toggleOverlay('help');
    else if (k === 'Escape') { toggleOverlay('none'); closeFrame(); }
  }

  /* Khung xem đầu ra ngay trên sân khấu, để không phải đổi cửa sổ đang chia sẻ */
  function openFrame(url) {
    var f = $('#frame');
    f.innerHTML = '<iframe src="' + esc(url) + '" referrerpolicy="no-referrer"></iframe><button aria-label="Đóng">Esc · Đóng</button>';
    f.classList.add('on');
    $('button', f).onclick = closeFrame;
  }
  function closeFrame() { var f = $('#frame'); if (f) { f.classList.remove('on'); f.innerHTML = ''; } }

  /* ---------------- Khởi động ---------------- */

  function boot() {
    if (VIEW === 'presenter') {
      document.body.classList.add('presenter');
      document.title = 'Người trình bày · ' + SHOW.title;
    } else {
      // Nạp vị trí từ #cảnh/bước nếu có (tải lại trang giữa chừng).
      var h = location.hash.slice(1).split('/');
      var idx = SCENES.map(function (s) { return s.id; }).indexOf(h[0]);
      // Chỉ dùng địa chỉ khi trình duyệt chưa có trạng thái lưu, để một thẻ cũ không kéo cả buổi về cảnh khác.
      var fromHash = VIEW === 'stage' && !HAD_SAVED && idx >= 0;
      if (fromHash) { state.i = idx; state.step = clamp(+h[1] || 0, 0, stepsOf(idx)); }
      buildOverlays();
      fit();
      window.addEventListener('resize', fit);
      $('#scene').addEventListener('input', function (e) {
        if (e.target.matches('.compare input[type=range]')) e.target.parentNode.style.setProperty('--cut', e.target.value + '%');
      });
      $('#scene').addEventListener('click', function (e) {
        var b = e.target.closest('[data-sim]');
        if (b) { nudgeSim(+b.dataset.sim); return; }
        var a = e.target.closest('[data-frame]');
        if (a) { e.preventDefault(); openFrame(a.dataset.frame); }
      });
    }
    if (!READONLY) document.addEventListener('keydown', onKey);
    react(null);
    // Vị trí lấy từ địa chỉ (#cảnh/bước) được gửi sang cửa sổ người trình bày.
    if (fromHash) commit({ i: state.i, step: state.step });
    setInterval(function () {
      if (VIEW === 'presenter') { tickPresenter(); return; }
      var cs = $('[data-start]');
      if (cs) { cs.textContent = countText(); cs.classList.toggle('done', START_AT <= Date.now()); }
      var c = $('[data-count]');
      if (c && state.breakEnd) {
        var left = state.breakEnd - Date.now();
        c.textContent = mmss(left);
        var back = $('[data-back]');
        if (back) back.textContent = left > 0 ? 'Quay lại lúc ' + hhmm(state.breakEnd) : 'Chuẩn bị quay lại';
      }
    }, 1000);
  }

  boot();
})();
