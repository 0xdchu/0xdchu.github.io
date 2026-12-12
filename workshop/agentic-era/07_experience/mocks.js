/* THE AGENTIC ERA — bản dựng minh họa cho các ô ví dụ.
 *
 * Mỗi hàm trả về chuỗi HTML (HTML/CSS/SVG thuần, không ảnh ngoài, không mạng). Gắn vào slot bằng
 *   media: { type: 'mock', id: '<mã>' }, evidence: 'illustration'
 * Đây là bản dựng minh họa do người làm chương trình vẽ, KHÔNG phải đầu ra thật của hệ thống.
 * Tên thương hiệu, công ty, người và con số đều là hư cấu. Kiểu dáng nằm trong mocks.css (dưới .slot.mock).
 */
(function () {
  'use strict';

  var M = window.MOCKS = {};
  var uid = 0;

  /* ---------------- Tiện ích dựng ---------------- */

  function mx(cls, inner, style) {
    return '<div class="mx ' + (cls || '') + '"' + (style ? ' style="' + style + '"' : '') + '>' + inner + '</div>';
  }
  function chrome(url) { return '<div class="chrome"><i></i><i></i><i></i><u>' + url + '</u></div>'; }
  function av(t, c, s) { return '<span class="av' + (s ? ' s' : '') + '" style="background:' + c + '">' + t + '</span>'; }
  function pill(t, c) { return '<span class="pill ' + (c || '') + '">' + t + '</span>'; }
  function svg(vb, inner, par, style) {
    return '<svg viewBox="0 0 ' + vb + '" preserveAspectRatio="' + (par || 'xMidYMid slice') + '" style="width:100%;height:100%;' + (style || '') + '">' + inner + '</svg>';
  }
  function lines(n, w) {
    var h = '';
    for (var i = 0; i < n; i++) h += '<div class="ln" style="width:' + (i === n - 1 ? (w || 60) : 100) + '%"></div>';
    return h;
  }
  // Đường biểu đồ trong khung 0..100 x 0..40; stretch bằng preserveAspectRatio="none".
  function pts(vals, min, max, W, H, pad) {
    var out = [];
    for (var i = 0; i < vals.length; i++) {
      out.push([pad + (W - 2 * pad) * i / (vals.length - 1), H - pad - (H - 2 * pad) * (vals[i] - min) / (max - min)]);
    }
    return out;
  }
  function pathOf(p) { return p.map(function (q, i) { return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' '); }
  function lineChart(vals, color, W, H, opts) {
    opts = opts || {};
    var id = 'lc' + (++uid);
    var mn = opts.min != null ? opts.min : Math.min.apply(null, vals) * 0.9;
    var mxv = opts.max != null ? opts.max : Math.max.apply(null, vals) * 1.05;
    var p = pts(vals, mn, mxv, W, H, 2);
    var d = pathOf(p);
    var area = d + ' L' + p[p.length - 1][0].toFixed(1) + ' ' + H + ' L' + p[0][0].toFixed(1) + ' ' + H + ' Z';
    var grid = '';
    for (var g = 1; g < 4; g++) grid += '<line x1="0" x2="' + W + '" y1="' + (H * g / 4) + '" y2="' + (H * g / 4) + '" stroke="#eceef3" stroke-width="1" vector-effect="non-scaling-stroke"/>';
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + color + '" stop-opacity=".22"/><stop offset="1" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>' +
      grid + '<path d="' + area + '" fill="url(#' + id + ')"/><path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' +
      (opts.after || '');
  }

  /* ---------------- Hình vẽ dùng chung ---------------- */

  // Lọ serum LUMÉ, gốc tọa độ ở giữa đáy, cao khoảng 250.
  function serum(k) {
    var g = 'sg' + k;
    return '<defs><linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="#8a4f14"/><stop offset=".32" stop-color="#e9ab4c"/><stop offset=".62" stop-color="#c47c22"/><stop offset="1" stop-color="#6e3d0e"/></linearGradient>' +
      '<linearGradient id="' + g + 'b" x1="0" x2="1"><stop offset="0" stop-color="#26231f"/><stop offset=".4" stop-color="#4a443d"/><stop offset="1" stop-color="#1b1916"/></linearGradient></defs>' +
      '<ellipse cx="0" cy="3" rx="64" ry="9" fill="#2b1a0a" opacity=".28"/>' +
      '<rect x="-46" y="-168" width="92" height="168" rx="18" fill="url(#' + g + ')"/>' +
      '<rect x="-38" y="-120" width="76" height="92" rx="6" fill="#fbf4ea"/>' +
      '<text x="0" y="-92" text-anchor="middle" font-family="Playfair Display,Times New Roman,serif" font-size="14" font-weight="700" fill="#3a2a1d" letter-spacing="3">LUMÉ</text>' +
      '<rect x="-14" y="-84" width="28" height="1.4" fill="#b4553a"/>' +
      '<text x="0" y="-70" text-anchor="middle" font-family="Arial,sans-serif" font-size="6.2" fill="#6b5a4b" letter-spacing=".8">VITAMIN C 15%</text>' +
      '<text x="0" y="-58" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.4" fill="#8b7a6b">SERUM SÁNG DA · 30ML</text>' +
      '<rect x="-34" y="-158" width="9" height="140" rx="4.5" fill="#fff" opacity=".34"/>' +
      '<rect x="-17" y="-188" width="34" height="24" rx="3" fill="url(#' + g + 'b)"/>' +
      '<rect x="-17" y="-188" width="34" height="3" rx="1.5" fill="#d9b87a"/>' +
      '<path d="M-12 -188 V-224 Q-12 -246 0 -246 Q12 -246 12 -224 V-188 Z" fill="url(#' + g + 'b)"/>' +
      '<rect x="-8" y="-236" width="3.5" height="40" rx="1.7" fill="#fff" opacity=".22"/>';
  }
  // Nến thơm EMBER; lit = đã thắp.
  function candle(k, lit) {
    var g = 'cg' + k;
    return '<defs><linearGradient id="' + g + '" x1="0" x2="1"><stop offset="0" stop-color="#d6d9d7" stop-opacity=".85"/><stop offset=".2" stop-color="#f4f6f4" stop-opacity=".55"/><stop offset=".8" stop-color="#cfd3d1" stop-opacity=".4"/><stop offset="1" stop-color="#9ea3a1" stop-opacity=".8"/></linearGradient>' +
      '<linearGradient id="' + g + 'w" x1="0" x2="1"><stop offset="0" stop-color="#e2d3b8"/><stop offset=".5" stop-color="#f6ecd8"/><stop offset="1" stop-color="#cdb98f"/></linearGradient>' +
      '<radialGradient id="' + g + 'f" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#ffb347"/><stop offset="1" stop-color="#e2561b" stop-opacity="0"/></radialGradient></defs>' +
      '<rect x="-84" y="-206" width="168" height="206" rx="24" fill="url(#' + g + ')"/>' +
      '<rect x="-74" y="-168" width="148" height="160" rx="16" fill="url(#' + g + 'w)"/>' +
      '<rect x="-48" y="-116" width="96" height="78" rx="3" fill="#2a2420"/>' +
      '<text x="0" y="-84" text-anchor="middle" font-family="Playfair Display,Times New Roman,serif" font-size="19" fill="#e8d6b0" letter-spacing="5">EMBER</text>' +
      '<rect x="-14" y="-74" width="28" height="1.3" fill="#c9a96b"/>' +
      '<text x="0" y="-58" text-anchor="middle" font-family="Arial,sans-serif" font-size="7" fill="#b9a583" letter-spacing="1.4">NẾN THƠM · 220G</text>' +
      '<rect x="-1.6" y="-186" width="3.2" height="22" rx="1.5" fill="#3a2f27"/>' +
      (lit ? '<ellipse cx="0" cy="-206" rx="30" ry="40" fill="url(#' + g + 'f)" opacity=".85"/><path d="M0 -240 C9 -222 11 -206 0 -190 C-11 -206 -9 -222 0 -240 Z" fill="#ffd86b"/><path d="M0 -222 C4 -212 4 -203 0 -195 C-4 -203 -4 -212 0 -222Z" fill="#fff"/>' : '') +
      '<rect x="-72" y="-198" width="9" height="184" rx="4.5" fill="#fff" opacity="' + (lit ? '.42' : '.3') + '"/>';
  }
  // Chai nước hoa AURÉLIE, gốc ở giữa đáy, cao ~240.
  function perfume(k) {
    var g = 'pf' + k;
    return '<defs><linearGradient id="' + g + 'g" x1="0" x2="1"><stop offset="0" stop-color="#8a6422"/><stop offset=".3" stop-color="#f3dc9a"/><stop offset=".55" stop-color="#c79a3f"/><stop offset="1" stop-color="#6d4d17"/></linearGradient>' +
      '<linearGradient id="' + g + 'l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4c978"/><stop offset=".55" stop-color="#c0692f"/><stop offset="1" stop-color="#7b2d1a"/></linearGradient>' +
      '<linearGradient id="' + g + 's" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
      '<ellipse cx="0" cy="4" rx="96" ry="11" fill="#000" opacity=".55"/>' +
      '<rect x="-64" y="-172" width="128" height="170" rx="16" fill="#1a1320" stroke="#c9a14a" stroke-opacity=".55" stroke-width="1.4"/>' +
      '<rect x="-55" y="-163" width="110" height="152" rx="10" fill="url(#' + g + 'l)"/>' +
      '<polygon points="-55,-163 -22,-163 -55,-96" fill="#fff" opacity=".2"/><polygon points="55,-163 30,-163 55,-60" fill="#fff" opacity=".1"/>' +
      '<rect x="-36" y="-106" width="72" height="56" rx="3" fill="#120d17" stroke="#c9a14a" stroke-width=".9"/>' +
      '<text x="0" y="-80" text-anchor="middle" font-family="Playfair Display,Times New Roman,serif" font-size="12.5" fill="#e8c878" letter-spacing="3.4">AURÉLIE</text>' +
      '<rect x="-16" y="-72" width="32" height="1" fill="#c9a14a"/>' +
      '<text x="0" y="-60" text-anchor="middle" font-family="Arial,sans-serif" font-size="5" fill="#c9a96b" letter-spacing="1.2">EAU DE PARFUM</text>' +
      '<rect x="-47" y="-160" width="8" height="144" rx="4" fill="url(#' + g + 's)"/>' +
      '<rect x="-17" y="-196" width="34" height="26" fill="url(#' + g + 'g)"/>' +
      '<rect x="-31" y="-246" width="62" height="54" rx="7" fill="url(#' + g + 'g)"/>' +
      '<rect x="-24" y="-240" width="7" height="42" rx="3.5" fill="#fff" opacity=".35"/>';
  }
  var STARS = [[8, 14], [21, 62], [33, 22], [47, 80], [58, 9], [66, 48], [79, 70], [88, 18], [93, 86], [14, 90], [72, 30], [40, 52], [52, 36], [84, 54]];
  function perfumeAd(kind) {
    var W = kind === 'w' ? 1600 : kind === 's' ? 1000 : 900;
    var H = kind === 'w' ? 900 : kind === 's' ? 1000 : 1600;
    var k = 'a' + kind + (++uid), sp = '', i;
    var bx = kind === 'w' ? 1150 : W / 2, by = kind === 'w' ? 790 : kind === 's' ? 650 : 980, sc = kind === 'w' ? 3.0 : kind === 's' ? 2.1 : 3.1;
    for (i = 0; i < STARS.length; i++) {
      sp += '<circle cx="' + (STARS[i][0] / 100 * W) + '" cy="' + (STARS[i][1] / 100 * H) + '" r="' + (1.5 + (i % 3) * 1.4) + '" fill="#f1d58d" opacity="' + (.25 + (i % 4) * .15) + '"/>';
    }
    var txt;
    var sans = 'font-family="Arial,Helvetica,sans-serif"';
    var ser = 'font-family="Playfair Display,Times New Roman,serif"';
    if (kind === 'w') {
      txt = '<text x="110" y="150" ' + sans + ' font-size="30" fill="#d7b25f" letter-spacing="12">AURÉLIE</text>' +
        '<text x="110" y="400" ' + ser + ' font-size="118" fill="#fff" letter-spacing="-2">Hương của</text>' +
        '<text x="110" y="530" ' + ser + ' font-size="118" font-style="italic" fill="#f1d58d" letter-spacing="-2">đêm đầu tiên.</text>' +
        '<text x="112" y="610" ' + sans + ' font-size="30" fill="#cdbfd9">Eau de Parfum · 50ml · Phiên bản giới hạn</text>' +
        '<rect x="110" y="680" width="360" height="86" rx="43" fill="#e0b85a"/><text x="290" y="735" text-anchor="middle" ' + sans + ' font-size="30" font-weight="700" fill="#1a1320">Khám phá ngay →</text>';
    } else if (kind === 's') {
      txt = '<text x="500" y="100" text-anchor="middle" ' + sans + ' font-size="26" fill="#d7b25f" letter-spacing="11">AURÉLIE</text>' +
        '<text x="500" y="780" text-anchor="middle" ' + ser + ' font-size="84" fill="#fff" letter-spacing="-1.5">Hương của <tspan font-style="italic" fill="#f1d58d">đêm đầu tiên.</tspan></text>' +
        '<rect x="340" y="840" width="320" height="76" rx="38" fill="#e0b85a"/><text x="500" y="889" text-anchor="middle" ' + sans + ' font-size="27" font-weight="700" fill="#1a1320">Khám phá ngay →</text>';
    } else {
      txt = '<text x="450" y="170" text-anchor="middle" ' + sans + ' font-size="30" fill="#d7b25f" letter-spacing="13">AURÉLIE</text>' +
        '<text x="450" y="1210" text-anchor="middle" ' + ser + ' font-size="104" fill="#fff" letter-spacing="-2">Hương của</text>' +
        '<text x="450" y="1330" text-anchor="middle" ' + ser + ' font-size="104" font-style="italic" fill="#f1d58d" letter-spacing="-2">đêm đầu tiên.</text>' +
        '<rect x="260" y="1410" width="380" height="88" rx="44" fill="#e0b85a"/><text x="450" y="1466" text-anchor="middle" ' + sans + ' font-size="31" font-weight="700" fill="#1a1320">Khám phá ngay →</text>';
    }
    return svg(W + ' ' + H,
      '<defs><radialGradient id="' + k + 'bg" cx="' + (kind === 'w' ? '.72' : '.5') + '" cy="' + (kind === 'w' ? '.55' : '.42') + '" r=".75"><stop offset="0" stop-color="#4a2a5c"/><stop offset=".5" stop-color="#1e1228"/><stop offset="1" stop-color="#0a0710"/></radialGradient>' +
      '<radialGradient id="' + k + 'gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f1c76b" stop-opacity=".5"/><stop offset="1" stop-color="#f1c76b" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#' + k + 'bg)"/>' + sp +
      '<ellipse cx="' + bx + '" cy="' + (by - 330 * sc / 3) + '" rx="' + (330 * sc / 3) + '" ry="' + (380 * sc / 3) + '" fill="url(#' + k + 'gl)"/>' +
      '<g transform="translate(' + bx + ' ' + by + ') scale(' + sc + ')">' + perfume(k) + '</g>' + txt);
  }

  /* ---------------- Landing page LUMÉ ---------------- */

  function landing(compact) {
    var nav = '<div class="r ac jb nosh" style="padding:' + (compact ? '.7em 1.6em' : '.85em 2.2em') + '">' +
      '<div class="serif b" style="letter-spacing:.28em;font-size:1.25em;color:#3a2a1d">LUMÉ</div>' +
      (compact ? '' : '<div class="r g3 sm" style="color:#6b5a4b"><span>Sản phẩm</span><span>Thành phần</span><span>Câu chuyện</span><span>Đánh giá</span></div>') +
      '<div class="r ac g2"><span class="sm" style="color:#6b5a4b">' + (compact ? '' : 'Tìm kiếm') + '</span><span class="pill k">Giỏ · 2</span></div></div>';
    var hero = '<div class="r f1 ac" style="padding:0 2.2em;gap:2em;position:relative;min-height:0">' +
      '<div class="c f1 g2" style="z-index:2;min-width:0">' +
      '<div class="up xs" style="color:#b4553a">Bộ sưu tập mùa xuân 2027</div>' +
      '<div class="serif" style="font-size:' + (compact ? '2.7em' : '2.6em') + ';line-height:1.02;color:#2b1d16;letter-spacing:-.025em">Làn da sáng khỏe,<br><i style="color:#b4553a">từ bên trong.</i></div>' +
      (compact ? '' : '<div class="sm" style="color:#6b5a4b;max-width:24em;line-height:1.5">Serum Vitamin C 15% ổn định, dịu nhẹ cho da nhạy cảm. Thấy da đều màu hơn sau 4 tuần.</div>') +
      '<div class="r g2 ac"><span class="btn" style="background:#3d4a36;padding:.7em 1.4em">Mua ngay · 890.000đ</span>' + (compact ? '' : '<span class="btn ghost" style="color:#3d4a36">Xem thành phần</span>') + '</div>' +
      (compact ? '' : '<div class="r ac g1 xs" style="color:#6b5a4b"><span style="color:#e0a02a;letter-spacing:.1em;font-size:1.3em">★★★★★</span><b style="color:#2b1d16">4,8</b> · 2.314 đánh giá đã xác minh</div>') +
      '</div>' +
      '<div class="rel f1" style="height:100%;min-width:0">' + svg('420 480',
        '<defs><radialGradient id="lh1" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f5c9a8"/><stop offset="1" stop-color="#efd9c7" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="lh2" x1="0" x2="1"><stop offset="0" stop-color="#e9dfd0"/><stop offset=".5" stop-color="#fbf6ee"/><stop offset="1" stop-color="#cfc2ae"/></linearGradient></defs>' +
        '<circle cx="215" cy="240" r="190" fill="url(#lh1)"/><circle cx="215" cy="248" r="150" fill="#f3d2b8" opacity=".75"/>' +
        '<path d="M60 380 C40 300 70 230 120 200 C110 260 120 320 150 380Z" fill="#7d8f6a" opacity=".85"/><path d="M360 400 C390 320 350 250 300 230 C300 290 290 340 270 400Z" fill="#9aab86" opacity=".9"/>' +
        '<path d="M92 372 C86 320 100 270 124 232" stroke="#5e6f4d" stroke-width="2" fill="none"/>' +
        '<ellipse cx="235" cy="400" rx="140" ry="16" fill="#8a6a4a" opacity=".25"/>' +
        '<g transform="translate(160 396) scale(.98)">' + serum('L') + '</g>' +
        '<g transform="translate(284 396)"><ellipse cx="0" cy="3" rx="58" ry="8" fill="#2b1a0a" opacity=".25"/><rect x="-50" y="-70" width="100" height="70" rx="12" fill="url(#lh2)"/><rect x="-54" y="-98" width="108" height="34" rx="9" fill="#d8b98c"/><rect x="-54" y="-98" width="108" height="6" rx="3" fill="#e9d1ac"/><text x="0" y="-32" text-anchor="middle" font-family="Playfair Display,Times New Roman,serif" font-size="13" font-weight="700" fill="#3a2a1d" letter-spacing="3">LUMÉ</text><text x="0" y="-18" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.5" fill="#8b7a6b" letter-spacing=".8">KEM DƯỠNG ẨM</text></g>' +
        '<path d="M330 110 C340 130 350 140 350 154 A20 20 0 1 1 310 154 C310 140 322 130 330 110Z" fill="#f2b97d" opacity=".9"/><path d="M130 90 C136 102 142 108 142 118 A12 12 0 1 1 118 118 C118 108 124 102 130 90Z" fill="#f2b97d" opacity=".6"/>',
        'xMidYMid meet') + '</div></div>';
    var strip = compact ? '' : '<div class="r g2 nosh" style="padding:0 2.2em 1em">' +
      [['Vitamin C 15%', 'Làm sáng và đều màu da'], ['Không paraben', 'Công thức thuần chay'], ['Dịu cho da nhạy cảm', 'Đã kiểm nghiệm da liễu']].map(function (b) {
        return '<div class="f1 r ac g2" style="background:rgba(255,255,255,.7);border-radius:.8em;padding:.6em .9em"><span class="dot" style="color:#b4553a;width:.9em;height:.9em"></span><div><div class="sm b" style="color:#2b1d16">' + b[0] + '</div><div class="xs" style="color:#6b5a4b">' + b[1] + '</div></div></div>';
      }).join('') + '</div>';
    var foot = compact ? '' : '<div class="r ac jb nosh" style="padding:.7em 2.2em;background:#3d4a36;color:#fff"><div class="sm"><b>Nhận ưu đãi 15%</b> cho đơn đầu tiên</div><div class="r g1 ac"><span class="sm" style="background:rgba(255,255,255,.16);border-radius:2em;padding:.35em 1.6em .35em 1em;color:rgba(255,255,255,.75)">email@cua-ban.vn</span><span class="btn sm" style="background:#f3d2b8;color:#3a2a1d">Đăng ký</span></div></div>';
    return mx('', chrome('lume-skin.vn') + '<div class="c f1" style="background:linear-gradient(135deg,#f9f1e8 0%,#f3e2d3 100%);min-height:0">' + nav + hero + strip + foot + '</div>');
  }
  M.w01 = function () { return landing(false); };
  M.coldLanding = function () { return landing(true); };

  /* ---------------- W02 · ảnh sản phẩm trước / sau ---------------- */

  M.w02 = function () {
    var before = svg('400 600',
      '<defs><linearGradient id="b2a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b7ad9b"/><stop offset=".55" stop-color="#a39a89"/><stop offset=".56" stop-color="#8c7b63"/><stop offset="1" stop-color="#6e5e48"/></linearGradient>' +
      '<filter id="b2n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter></defs>' +
      '<rect width="400" height="600" fill="url(#b2a)"/>' +
      '<path d="M-10 330 L120 300 L170 340 L90 400 L-10 380Z" fill="#d8d2c6" opacity=".7"/><path d="M290 310 L420 290 L430 380 L330 400Z" fill="#cbc5b8" opacity=".55"/>' +
      '<rect x="40" y="60" width="90" height="70" fill="#8b8576" opacity=".5"/><rect x="290" y="90" width="60" height="110" fill="#7b7568" opacity=".45"/>' +
      '<path d="M0 360 H400 V600 H0Z" fill="#7a6a54" opacity=".35"/>' +
      '<ellipse cx="205" cy="468" rx="130" ry="18" fill="#000" opacity=".28"/>' +
      '<g transform="translate(200 466) rotate(-4) scale(.98)" opacity=".92">' + candle('B', false) + '</g>' +
      '<rect width="400" height="600" fill="#c9a24a" opacity=".16"/><rect width="400" height="600" filter="url(#b2n)" opacity=".5"/>' +
      '<circle cx="332" cy="520" r="16" fill="#e9e5db" opacity=".7"/><rect x="40" y="504" width="62" height="14" rx="3" fill="#5b4e3d" opacity=".6" transform="rotate(8 70 510)"/>');
    var after = svg('400 600',
      '<defs><radialGradient id="a2a" cx=".5" cy=".5" r=".65"><stop offset="0" stop-color="#40305e"/><stop offset=".55" stop-color="#1a1226"/><stop offset="1" stop-color="#07050c"/></radialGradient>' +
      '<radialGradient id="a2b" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb347" stop-opacity=".6"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="a2f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2038"/><stop offset="1" stop-color="#0a0710"/></linearGradient>' +
      '<linearGradient id="a2r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '</defs>' +
      '<rect width="400" height="600" fill="url(#a2a)"/><rect y="440" width="400" height="160" fill="url(#a2f)"/><line x1="0" x2="400" y1="440" y2="440" stroke="#6a5584" stroke-opacity=".5"/>' +
      '<ellipse cx="200" cy="300" rx="190" ry="210" fill="url(#a2b)" opacity=".7"/>' +
      '<circle cx="70" cy="140" r="26" fill="#ffb347" opacity=".14"/><circle cx="330" cy="110" r="38" fill="#a48be0" opacity=".16"/><circle cx="350" cy="260" r="18" fill="#ffd86b" opacity=".16"/><circle cx="48" cy="300" r="14" fill="#a48be0" opacity=".2"/><circle cx="288" cy="190" r="9" fill="#ffd86b" opacity=".2"/>' +
      '<g transform="translate(200 442) scale(1.14 -.7)" opacity=".34">' + candle('R', true) + '</g>' +
      '<rect y="442" width="400" height="158" fill="url(#a2f)" opacity=".78"/>' +
      '<ellipse cx="200" cy="444" rx="150" ry="14" fill="#000" opacity=".6"/>' +
      '<g transform="translate(200 440) scale(1.14)">' + candle('A', true) + '</g>' +
      '<path d="M100 600 L160 440 L240 440 L300 600Z" fill="#fff" opacity=".02"/>');
    return mx('', '<div class="cmp">' +
      '<div class="h">' + before + '<span class="tg l">Trước</span><div class="cap-b">Ảnh gốc từ điện thoại · ánh sáng vàng, nền bàn làm việc</div></div>' +
      '<div class="h">' + after + '<span class="tg r">Sau</span><div class="cap-b">Ảnh sản phẩm · nền studio, đổ sáng viền, sẵn đăng</div></div>' +
      '<div class="dv"></div></div>');
  };

  /* ---------------- W04 · quảng cáo ba tỷ lệ ---------------- */

  function adFrame(kind, label, style) {
    return '<div class="rel nosh" style="' + style + ';border-radius:.6em;overflow:hidden;box-shadow:0 .5em 1.6em rgba(0,0,0,.5)">' + perfumeAd(kind) +
      '<span class="abs xs b" style="left:.6em;top:.6em;background:rgba(0,0,0,.6);color:#fff;border-radius:2em;padding:.15em .7em">' + label + '</span></div>';
  }
  M.w04 = function () {
    return mx('', '<div class="r f1 g2" style="background:#0d0b12;padding:1.1em">' +
      adFrame('t', '9:16 · Story', 'height:100%;aspect-ratio:9/16') +
      '<div class="c f1 g2" style="min-width:0">' +
      adFrame('w', '16:9 · Video', 'width:100%;aspect-ratio:16/9') +
      '<div class="r f1 g2" style="min-height:0">' + adFrame('s', '1:1 · Feed', 'height:100%;aspect-ratio:1') +
      '<div class="c jc g1 f1" style="color:#e8e0f2;min-width:0"><div class="up xs" style="color:#d7b25f">Một thông điệp</div><div class="serif" style="font-size:1.25em;line-height:1.15">Hương của đêm đầu tiên.</div>' +
      '<div class="r wrap g1" style="margin-top:.3em"><span class="pill" style="background:#2a2036;color:#e8c878">3 tỷ lệ</span><span class="pill" style="background:#2a2036;color:#e8c878">Cùng bố cục</span></div></div></div></div></div>');
  };
  M.coldAd = function () { return mx('', '<div class="f1 rel" style="background:#0d0b12">' + perfumeAd('w') + '</div>'); };

  /* ---------------- W03 · mặt bằng → phòng mẫu ---------------- */

  M.w03 = function () {
    var plan = svg('400 600',
      '<defs><pattern id="p3g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#fff" stroke-opacity=".09"/></pattern></defs>' +
      '<rect width="400" height="600" fill="#1b3358"/><rect width="400" height="600" fill="url(#p3g)"/>' +
      '<rect x="60" y="120" width="280" height="390" fill="none" stroke="#fff" stroke-width="6"/>' +
      '<path d="M60 460 V510 H110" fill="none" stroke="#1b3358" stroke-width="9"/><path d="M110 510 A50 50 0 0 0 60 460" fill="none" stroke="#9fc2ff" stroke-width="1.4"/><line x1="110" y1="510" x2="60" y2="510" stroke="#9fc2ff" stroke-width="1.4"/>' +
      '<rect x="334" y="190" width="12" height="140" fill="#1b3358"/><line x1="337" y1="190" x2="337" y2="330" stroke="#9fc2ff" stroke-width="1.4"/><line x1="343" y1="190" x2="343" y2="330" stroke="#9fc2ff" stroke-width="1.4"/>' +
      '<g fill="none" stroke="#9fc2ff" stroke-width="1.6" stroke-dasharray="5 4"><rect x="86" y="140" width="200" height="62" rx="9"/><rect x="132" y="290" width="110" height="64" rx="8"/><ellipse cx="190" cy="340" rx="104" ry="64" stroke-opacity=".4"/><rect x="82" y="408" width="30" height="30" rx="15"/><rect x="300" y="430" width="30" height="62" rx="5"/></g>' +
      '<g font-family="Arial,sans-serif" fill="#cfe0ff" font-size="11" text-anchor="middle"><text x="186" y="176">Sofa</text><text x="187" y="326">Bàn trà</text><text x="97" y="427">Cây</text><text x="315" y="466">Kệ</text><text x="205" y="412" opacity=".55">Thảm</text></g>' +
      '<g stroke="#fff" stroke-width="1.2" fill="none"><line x1="60" y1="96" x2="340" y2="96"/><line x1="60" y1="90" x2="60" y2="102"/><line x1="340" y1="90" x2="340" y2="102"/><line x1="34" y1="120" x2="34" y2="510"/><line x1="28" y1="120" x2="40" y2="120"/><line x1="28" y1="510" x2="40" y2="510"/></g>' +
      '<g font-family="Arial,sans-serif" fill="#fff" font-size="14" font-weight="700"><text x="200" y="88" text-anchor="middle">4,2 m</text><text transform="translate(22 320) rotate(-90)" text-anchor="middle">5,6 m</text></g>' +
      '<text x="200" y="560" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#fff" letter-spacing="2">PHÒNG KHÁCH · 23,5 M²</text>' +
      '<text x="200" y="66" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" fill="#9fc2ff" letter-spacing="3">BẢN VẼ MẶT BẰNG · TỶ LỆ 1:50</text>');
    var room = svg('400 600',
      '<defs><linearGradient id="r3w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe3d3"/><stop offset="1" stop-color="#dcc9b2"/></linearGradient>' +
      '<linearGradient id="r3f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98a5c"/><stop offset="1" stop-color="#8e6238"/></linearGradient>' +
      '<linearGradient id="r3s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6f5"/><stop offset="1" stop-color="#f7efe0"/></linearGradient>' +
      '<linearGradient id="r3r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6dc" stop-opacity=".7"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></linearGradient></defs>' +
      '<rect width="400" height="340" fill="url(#r3w)"/><rect y="336" width="400" height="264" fill="url(#r3f)"/><rect y="330" width="400" height="9" fill="#f6efe4"/>' +
      '<g stroke="#7e5430" stroke-opacity=".35" stroke-width="1.2"><line x1="0" y1="372" x2="400" y2="372"/><line x1="0" y1="418" x2="400" y2="418"/><line x1="0" y1="476" x2="400" y2="476"/><line x1="0" y1="548" x2="400" y2="548"/><line x1="200" y1="339" x2="130" y2="600"/><line x1="200" y1="339" x2="270" y2="600"/><line x1="200" y1="339" x2="20" y2="600"/><line x1="200" y1="339" x2="380" y2="600"/><line x1="200" y1="339" x2="-60" y2="600"/><line x1="200" y1="339" x2="460" y2="600"/></g>' +
      '<rect x="244" y="60" width="116" height="170" rx="4" fill="#fff"/><rect x="250" y="66" width="104" height="158" fill="url(#r3s)"/><line x1="302" y1="66" x2="302" y2="224" stroke="#fff" stroke-width="4"/><line x1="250" y1="145" x2="354" y2="145" stroke="#fff" stroke-width="4"/><path d="M262 224 q10 -38 22 -22 q8 -34 24 -10 q12 -26 20 4 L338 224Z" fill="#8fb08a" opacity=".55"/>' +
      '<path d="M226 54 H252 V236 Q240 244 226 236Z" fill="#c8b59c"/><path d="M382 54 H356 V236 Q368 244 382 236Z" fill="#c8b59c"/>' +
      '<polygon points="250,224 360,224 300,420 130,420" fill="url(#r3r)"/>' +
      '<rect x="56" y="84" width="74" height="96" fill="#fff" stroke="#3b2a1f" stroke-width="3"/><rect x="64" y="92" width="58" height="80" fill="#e4b98c"/><circle cx="93" cy="126" r="18" fill="#c2593a"/><path d="M64 172 L90 140 L122 172Z" fill="#6f8c6a"/>' +
      '<rect x="146" y="84" width="40" height="56" fill="#fff" stroke="#3b2a1f" stroke-width="3"/><rect x="152" y="90" width="28" height="44" fill="#314a3a"/>' +
      '<line x1="110" y1="0" x2="110" y2="42" stroke="#3b2a1f" stroke-width="1.5"/><path d="M86 42 H134 Q132 66 110 70 Q88 66 86 42Z" fill="#c9a24a"/>' +
      '<ellipse cx="190" cy="470" rx="178" ry="50" fill="#e8d6ba"/><ellipse cx="190" cy="470" rx="150" ry="38" fill="none" stroke="#c6a778" stroke-width="2" stroke-dasharray="3 6"/>' +
      '<ellipse cx="195" cy="368" rx="150" ry="14" fill="#000" opacity=".16"/>' +
      '<rect x="46" y="284" width="46" height="100" rx="20" fill="#718a66"/><rect x="298" y="284" width="46" height="100" rx="20" fill="#718a66"/>' +
      '<rect x="70" y="240" width="250" height="100" rx="26" fill="#7d9871"/><rect x="62" y="304" width="266" height="70" rx="20" fill="#8fa982"/>' +
      '<rect x="88" y="262" width="62" height="56" rx="14" fill="#a9c09c"/><rect x="156" y="262" width="62" height="56" rx="14" fill="#a9c09c"/><rect x="224" y="262" width="62" height="56" rx="14" fill="#a9c09c"/>' +
      '<rect x="100" y="256" width="46" height="46" rx="10" fill="#d99a54" transform="rotate(-8 123 279)"/><rect x="250" y="256" width="46" height="46" rx="10" fill="#f3e6cf" transform="rotate(6 273 279)"/>' +
      '<rect x="80" y="374" width="10" height="16" fill="#4a3220"/><rect x="298" y="374" width="10" height="16" fill="#4a3220"/>' +
      '<ellipse cx="200" cy="500" rx="76" ry="19" fill="#000" opacity=".2"/><ellipse cx="200" cy="486" rx="78" ry="20" fill="#6e4528"/><ellipse cx="200" cy="480" rx="78" ry="20" fill="#92613a"/><rect x="190" y="490" width="6" height="22" fill="#4a3220"/>' +
      '<path d="M178 470 q-6 -26 4 -34 q10 8 6 34Z" fill="#e9e5db"/><rect x="204" y="458" width="26" height="14" rx="3" fill="#2f3d33"/><circle cx="217" cy="454" r="7" fill="#c9a24a"/>' +
      '<rect x="357" y="150" width="4" height="260" fill="#3b2a1f"/><path d="M340 150 H378 L370 196 H348Z" fill="#f3e6cf"/><ellipse cx="359" cy="414" rx="22" ry="6" fill="#3b2a1f"/>' +
      '<ellipse cx="46" cy="540" rx="34" ry="9" fill="#000" opacity=".2"/><path d="M30 540 L36 504 H64 L70 540Z" fill="#c9714a"/>' +
      '<path d="M50 504 C20 470 20 440 40 410 C46 440 56 466 50 504Z" fill="#4d7a4a"/><path d="M50 504 C70 466 82 446 64 412 C52 444 48 470 50 504Z" fill="#5f9a5a"/><path d="M50 504 C56 460 52 430 56 394 C70 430 66 470 50 504Z" fill="#3f6b3f"/>');
    return mx('', '<div class="cmp">' +
      '<div class="h">' + plan + '<span class="tg l">Trước</span><div class="cap-b" style="color:#cfe0ff">Mặt bằng 2D · kích thước và vị trí cửa</div></div>' +
      '<div class="h">' + room + '<span class="tg r">Sau</span><div class="cap-b">Phối cảnh phòng khách · phong cách Nhật - Scandinavian</div></div>' +
      '<div class="dv"></div></div>');
  };

  /* ---------------- W05 · menu song ngữ ---------------- */

  M.w05 = function () {
    function dish(vi, en, price, isNew) {
      return '<div style="margin-bottom:.95em"><div class="r ac jb g1"><div class="r ac g1 serif b" style="font-size:1.12em;color:#2b2118;line-height:1.15">' + vi +
        (isNew ? '<span class="pill" style="background:#b4553a;color:#fff;font-size:.55em">Món mới</span>' : '') + '</div><div class="serif b num" style="color:#b4553a">' + price + '</div></div>' +
        '<div class="sm" style="font-style:italic;color:#7a6a58;margin-top:.1em">' + en + '</div></div>';
    }
    function sec(t, en) { return '<div class="r ac g2" style="margin:0 0 .75em"><div class="up xs" style="color:#3d4a36;white-space:nowrap">' + t + ' · <span style="font-weight:500">' + en + '</span></div><div class="f1" style="height:1px;background:#cdbba0"></div></div>'; }
    var plate = svg('100 100', '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#d9c7a9" stroke-width="2"/><circle cx="50" cy="50" r="34" fill="#f1e5cf"/><path d="M30 52 q10 -22 22 -10 q16 -14 20 10 q-14 16 -42 0Z" fill="#c9714a"/><path d="M34 54 q8 -8 18 -2" stroke="#fff" stroke-width="2" fill="none"/><circle cx="64" cy="40" r="5" fill="#7d9871"/><circle cx="36" cy="40" r="4" fill="#9aab86"/><circle cx="52" cy="62" r="4.5" fill="#e6b24a"/>', 'xMidYMid meet');
    return mx('', '<div class="c f1" style="background:#f6efe2;padding:1.2em;min-height:0"><div class="c f1" style="border:1.5px solid #cdbba0;padding:.35em;min-height:0"><div class="c f1" style="border:1px solid #cdbba0;padding:1.1em 1.6em;min-height:0;font-size:1em">' +
      '<div class="r ac jb nosh" style="margin-bottom:1em"><div style="width:4.2em;height:4.2em">' + plate + '</div><div class="ctr"><div class="up xs" style="color:#6b5a4b">Tre &amp; Lửa · Bếp Việt đương đại</div><div class="serif" style="font-size:2.35em;line-height:1.02;color:#2b2118;letter-spacing:-.02em">Thực đơn <i style="color:#b4553a">Mùa Thu</i></div><div class="serif sm" style="font-style:italic;color:#7a6a58">Autumn Menu · 09 – 11/2026</div></div><div style="width:4.2em;height:4.2em">' + plate.replace(/#c9714a/g, '#7d9871') + '</div></div>' +
      '<div class="r f1 g3" style="min-height:0"><div class="f1">' + sec('Khai vị', 'Starters') +
      dish('Gỏi bưởi tôm nõn', 'Pomelo salad with river prawns', '125', true) + dish('Chả giò hải sản', 'Crispy seafood spring rolls', '98') + dish('Súp bí đỏ hạt sen', 'Pumpkin and lotus seed soup', '85') +
      sec('Tráng miệng', 'Desserts') + dish('Chè hạt sen long nhãn', 'Lotus seed &amp; longan sweet soup', '72') + dish('Bánh flan cà phê muối', 'Salted coffee crème caramel', '68', true) + '</div>' +
      '<div class="f1">' + sec('Món chính', 'Mains') + dish('Cá lăng om chuối đậu', 'Catfish braised with green banana and tofu', '245') +
      dish('Bò lúc lắc sốt tiêu xanh', 'Shaking beef, green peppercorn sauce', '265', true) + dish('Cơm lam gà nướng sả', 'Bamboo sticky rice, lemongrass chicken', '185') + dish('Lẩu nấm chay', 'Wild mushroom hotpot (vegan)', '210') + dish('Cá hồi nướng lá chuối', 'Banana-leaf grilled salmon', '295') + '</div></div>' +
      '<div class="r jb xs nosh" style="color:#7a6a58;border-top:1px solid #cdbba0;padding-top:.6em;margin-top:.2em"><span>Giá tính bằng nghìn đồng · Prices in thousand VND</span><span>Chưa gồm VAT · Có thực đơn chay</span></div>' +
      '</div></div></div>');
  };

  /* ---------------- W07 · video dọc + storyboard ---------------- */

  M.w07 = function () {
    var scene = svg('180 320',
      '<defs><linearGradient id="v7a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1b3f"/><stop offset=".6" stop-color="#6a3a52"/><stop offset="1" stop-color="#d98a52"/></linearGradient><radialGradient id="v7g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd59a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd59a" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="180" height="320" fill="url(#v7a)"/><circle cx="90" cy="150" r="100" fill="url(#v7g)"/>' +
      '<path d="M0 270 Q90 240 180 270 V320 H0Z" fill="#1d1226" opacity=".55"/>' +
      '<path d="M90 28 C97 44 104 52 104 62 A14 14 0 1 1 76 62 C76 52 84 44 90 28Z" fill="#ffd8a0" opacity=".95"/>' +
      '<g transform="translate(90 258) scale(.62)">' + serum('V') + '</g>');
    var phone = '<div class="rel nosh" style="height:100%;aspect-ratio:9/16;border-radius:1.4em;overflow:hidden;background:#000;box-shadow:0 0 0 .3em #1d1d26,0 1em 2em rgba(0,0,0,.4)">' + scene +
      '<div class="abs r jb xs b" style="left:.9em;right:.9em;top:.8em;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.6)"><span>Đang theo dõi · Dành cho bạn</span><span>●</span></div>' +
      '<div class="abs c g2 ac" style="right:.6em;bottom:7.5em;color:#fff;font-size:.7em">' + ['♥', '✦', '↗'].map(function (t) { return '<div class="c ac"><span style="width:2.3em;height:2.3em;border-radius:50%;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:1.1em">' + t + '</span></div>'; }).join('') + '</div>' +
      '<div class="abs ctr" style="left:6%;right:14%;bottom:4.4em;font-weight:800;font-size:1.28em;line-height:1.18;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.7)">Một giọt.<br><span style="background:#ffd86b;color:#1d1226;padding:0 .25em;border-radius:.25em">Cả buổi sáng</span> rạng rỡ.</div>' +
      '<div class="abs xs" style="left:.9em;bottom:2.1em;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.7)"><b>@lume.skin</b> · #serumvitaminc</div>' +
      '<div class="abs" style="left:.9em;right:.9em;bottom:1em;height:.28em;border-radius:.2em;background:rgba(255,255,255,.3)"><i style="display:block;width:46%;height:100%;background:#fff;border-radius:.2em"></i></div></div>';
    var shots = [['0:00', 'Cận cảnh nắp mở', '#2b1b3f', '#a14d63'], ['0:02', 'Giọt serum rơi', '#1d2a4a', '#4f78b8'], ['0:04', 'Thoa lên da', '#5a2f3c', '#e0a07a'], ['0:07', 'Da sau 4 tuần', '#37464a', '#d7c1a2'],
      ['0:09', 'Thành phần', '#1f3a2c', '#7d9a6a'], ['0:11', 'Đánh giá 4,8★', '#3b2a1c', '#e0a95a'], ['0:13', 'Bộ ba sản phẩm', '#2b1b3f', '#c27a52'], ['0:14', 'Mua ngay', '#17171f', '#a48be0']];
    var grid = shots.map(function (s, i) {
      var art = i % 3 === 0 ? '<g transform="translate(40 150) scale(.42)">' + serum('S' + i) + '</g>' : i % 3 === 1 ? '<circle cx="40" cy="80" r="22" fill="#fff" opacity=".22"/><path d="M40 52 C44 62 50 68 50 76 A10 10 0 1 1 30 76 C30 68 36 62 40 52Z" fill="#fff" opacity=".8"/>' : '<circle cx="40" cy="72" r="26" fill="#fff" opacity=".16"/><rect x="14" y="116" width="52" height="30" rx="14" fill="#fff" opacity=".2"/>';
      return '<div class="c g1 f1" style="min-width:0;min-height:0"><div class="rel f1" style="border-radius:.55em;overflow:hidden;min-height:0">' + svg('80 160', '<defs><linearGradient id="vs' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s[2] + '"/><stop offset="1" stop-color="' + s[3] + '"/></linearGradient></defs><rect width="80" height="160" fill="url(#vs' + i + ')"/>' + art) +
        '<span class="abs xs mono b" style="left:.4em;top:.3em;color:#fff;opacity:.85">' + s[0] + '</span></div><div class="xs sb" style="color:#2b2b38;line-height:1.15;min-height:2.3em">' + s[1] + '</div></div>';
    }).join('');
    return mx('', '<div class="r f1 g3" style="padding:1.1em 1.3em;background:#f4f2f8;min-height:0">' + phone +
      '<div class="c f1 g2" style="min-width:0"><div class="r ac jb nosh"><div><div class="up xs" style="color:#6b5fd0">Kịch bản hình ảnh</div><div class="h2">Storyboard · 8 cảnh</div></div>' + pill('15 giây · 9:16', 'k') + '</div>' +
      '<div class="f1 r g2" style="min-height:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:1fr 1fr">' + grid + '</div>' +
      '<div class="r ac g2 xs nosh" style="color:#6c6c7d"><span class="pill">Phụ đề tự động</span><span class="pill">Nhạc nền không bản quyền</span></div></div></div>');
  };

  /* ---------------- W29 · cửa hàng theo bộ sưu tập ---------------- */

  function prod(kind, c1, c2) {
    var art = {
      vase: '<path d="M38 14 H62 Q60 28 70 44 Q82 66 62 86 H38 Q18 66 30 44 Q40 28 38 14Z" fill="' + c1 + '"/><path d="M42 20 Q38 44 34 56" stroke="#fff" stroke-opacity=".4" stroke-width="4" fill="none" stroke-linecap="round"/>',
      lamp: '<path d="M30 18 H70 L80 48 H20Z" fill="' + c1 + '"/><rect x="48" y="48" width="4" height="30" fill="' + c2 + '"/><ellipse cx="50" cy="82" rx="18" ry="5" fill="' + c2 + '"/>',
      mug: '<path d="M24 28 H66 V62 Q66 80 45 80 Q24 80 24 62Z" fill="' + c1 + '"/><path d="M66 36 H74 Q86 36 86 50 Q86 62 70 62" fill="none" stroke="' + c1 + '" stroke-width="6"/><ellipse cx="45" cy="28" rx="21" ry="5" fill="' + c2 + '"/>',
      cushion: '<rect x="18" y="22" width="64" height="58" rx="14" fill="' + c1 + '"/><path d="M26 34 L74 70 M26 52 L60 78 M40 28 L76 54" stroke="' + c2 + '" stroke-width="3" opacity=".55"/>',
      bowl: '<path d="M14 40 H86 Q84 76 50 78 Q16 76 14 40Z" fill="' + c1 + '"/><ellipse cx="50" cy="40" rx="36" ry="8" fill="' + c2 + '"/><ellipse cx="50" cy="82" rx="16" ry="3" fill="#000" opacity=".15"/>',
      tray: '<ellipse cx="50" cy="60" rx="40" ry="14" fill="' + c1 + '"/><ellipse cx="50" cy="56" rx="34" ry="10" fill="' + c2 + '"/><rect x="40" y="30" width="20" height="26" rx="3" fill="#fff" opacity=".85"/><circle cx="68" cy="50" r="6" fill="' + c1 + '"/>'
    }[kind];
    return svg('100 100', art, 'xMidYMid meet');
  }
  M.w29 = function () {
    var items = [['vase', '#c9a07a', '#a07a58', 'Bình gốm Sương', '420.000đ'], ['lamp', '#e9d9bd', '#8d6e4f', 'Đèn bàn Nấm', '690.000đ'], ['mug', '#8fa982', '#6d8663', 'Ly gốm Rêu', '180.000đ'],
      ['cushion', '#d99a54', '#f3e6cf', 'Gối vải Dệt', '320.000đ'], ['bowl', '#e8dcc6', '#cbb48f', 'Tô sứ Men Kem', '260.000đ'], ['tray', '#b98a5c', '#d8bf9a', 'Khay gỗ Óc Chó', '540.000đ']];
    var bgs = ['#f1e7d8', '#e7ede2', '#efe1da', '#e4e8ef', '#f3ecdc', '#e9e1d6'];
    var cards = items.map(function (it, i) {
      return '<div class="c" style="min-width:0;min-height:0"><div class="f1 rel" style="background:' + bgs[i] + ';border-radius:.7em;padding:.4em;min-height:0">' + prod(it[0], it[1], it[2]) +
        (i === 1 ? '<span class="pill abs" style="left:.5em;top:.5em;background:#3d4a36;color:#fff">Bán chạy</span>' : '') + '</div>' +
        '<div class="r jb ac" style="padding:.4em .1em 0"><div class="sm sb">' + it[3] + '</div><div class="sm num b">' + it[4] + '</div></div></div>';
    }).join('');
    return mx('', chrome('hahome.vn/bo-suu-tap/go-va-gom') +
      '<div class="r ac jb nosh" style="padding:.7em 1.4em;border-bottom:1px solid #eee7da"><div class="serif b" style="font-size:1.2em;letter-spacing:.14em;color:#3a2a1d">HẠ HOME</div><div class="r g3 sm" style="color:#6b5a4b"><span>Phòng khách</span><span>Bàn ăn</span><span>Quà tặng</span></div><span class="pill k">Giỏ · 2</span></div>' +
      '<div class="r f1 g2" style="padding:.9em 1.4em;background:#fdfaf4;min-height:0"><div class="c nosh g1" style="width:26%"><div class="up xs" style="color:#6b5a4b">Bộ sưu tập</div>' +
      ['Gốm &amp; Gỗ · Xuân 12', 'Tối giản trắng · 9', 'Quà Tết 2027 · 14'].map(function (t, i) { return '<div class="sm sb" style="padding:.55em .8em;border-radius:.6em;' + (i === 0 ? 'background:#3d4a36;color:#fff' : 'background:#f3ecdc;color:#3a2a1d') + '">' + t + '</div>'; }).join('') +
      '<div class="c g1" style="margin-top:.5em"><div class="up xs" style="color:#6b5a4b">Lọc</div><div class="r wrap g1">' + pill('Dưới 500k', 'gr') + pill('Còn hàng', 'gr') + pill('Thủ công', 'gr') + '</div></div>' +
      '<div class="c g1" style="margin-top:.5em"><div class="up xs" style="color:#6b5a4b">Màu sắc</div><div class="r g1">' + ['#c9a07a', '#8fa982', '#e8dcc6', '#2f3d33', '#b4553a'].map(function (c) { return '<i style="width:1.6em;height:1.6em;border-radius:50%;background:' + c + ';box-shadow:0 0 0 2px #fdfaf4,0 0 0 3px #d9cdb8"></i>'; }).join('') + '</div></div><div class="f1"></div><div class="card sm" style="background:#f3ecdc;border:0"><b>Giao 2 ngày</b><div class="xs mu">Miễn phí từ 800.000đ</div></div></div>' +
      '<div class="c f1" style="min-width:0;min-height:0"><div class="r ac jb nosh" style="margin-bottom:.6em"><div><div class="serif h2" style="color:#2b1d16">Gốm &amp; Gỗ · Xuân</div><div class="xs mu">12 sản phẩm · chọn một bộ để xem trọn dàn</div></div><span class="btn sq" style="background:#3d4a36">Mua cả bộ −10%</span></div>' +
      '<div class="f1" style="display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:.7em .8em;min-height:0">' + cards + '</div></div></div>');
  };

  /* ---------------- Dashboard (W14 và mở màn) ---------------- */

  function dash(compact) {
    var vals = [62, 65, 63, 68, 71, 74, 72, 76, 47, 66, 78, 86];
    var prevYr = [55, 57, 58, 60, 62, 63, 65, 66, 67, 68, 70, 72];
    var p = pts(vals, 30, 95, 100, 40, 2);
    var dx = p[8][0], dy = p[8][1];
    var chart = '<div class="rel f1" style="min-height:0"><svg viewBox="0 0 100 40" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%">' +
      '<rect x="' + (dx - 4.2) + '" y="0" width="8.4" height="40" fill="#fde5e2" opacity=".9"/>' +
      lineChart(prevYr, '#b8bccb', 100, 40, { min: 30, max: 95 }).replace(/stroke-width="2.4"/, 'stroke-width="1.4" stroke-dasharray="3 3"').replace(/<path d="M[^"]*Z" fill="url\([^)]*\)"\/>/, '') +
      lineChart(vals, '#5b4bdb', 100, 40, { min: 30, max: 95 }) + '</svg>' +
      '<div class="abs" style="left:' + dx + '%;top:' + (dy / 40 * 100) + '%;width:1.1em;height:1.1em;margin:-.55em 0 0 -.55em;border-radius:50%;background:#d6372c;box-shadow:0 0 0 .35em rgba(214,55,44,.25)"></div>' +
      '<div class="abs xs b" style="right:calc(' + (100 - dx) + '% + 1.1em);top:' + Math.min(70, dy / 40 * 100 - 8) + '%;background:#17171f;color:#fff;padding:.5em .8em;border-radius:.6em;line-height:1.25;white-space:nowrap">Tuần 9 · <span style="color:#ff9b92">−37%</span><div style="font-weight:500;opacity:.8">SKU bán chạy hết hàng 5 ngày</div></div></div>';
    var wk = '<div class="r jb xs mu nosh" style="padding-top:.4em">' + ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'].map(function (t, i) { return '<span' + (i === 8 ? ' style="color:#d6372c;font-weight:700"' : '') + '>' + t + '</span>'; }).join('') + '</div>';
    var kpis = [['Doanh thu', '4,82 tỷ', '▲ 6,2%', 'up-g'], ['Đơn hàng', '12.480', '▲ 3,8%', 'up-g'], ['Giá trị đơn TB', '386k', '▲ 2,1%', 'up-g'], ['Tỉ lệ hoàn', '3,1%', '▼ 0,4đ', 'up-g']];
    if (compact) kpis = kpis.slice(0, 3);
    var kp = '<div class="r g2 nosh">' + kpis.map(function (k) { return '<div class="kpi"><div class="xs mu b up" style="letter-spacing:.06em">' + k[0] + '</div><div class="v num">' + k[1] + '</div><div class="xs b ' + k[3] + '">' + k[2] + ' so với kỳ trước</div></div>'; }).join('') + '</div>';
    var chan = [['Website', 46, '#5b4bdb'], ['Sàn TMĐT', 31, '#8d7be8'], ['Cửa hàng', 15, '#b8abf3'], ['Zalo OA', 8, '#d8d1f8']].map(function (c) {
      return '<div class="c g1"><div class="r jb xs"><span class="sb">' + c[0] + '</span><span class="num b">' + c[1] + '%</span></div><div class="bar"><i style="width:' + (c[1] * 2) + '%;background:' + c[2] + '"></i></div></div>';
    }).join('');
    var side = compact ? '' : '<div class="card c g2 nosh" style="width:30%"><div class="h3">Theo kênh</div>' + chan + '<div class="h3" style="margin-top:.2em">Top SKU</div>' + [['SKU-204', '312 tr'], ['SKU-118', '268 tr'], ['SKU-077', '190 tr']].map(function (k) { return '<div class="r jb xs"><span class="mono sb">' + k[0] + '</span><b class="num">' + k[1] + '</b></div>'; }).join('') + '<div class="f1"></div><div class="xs mu" style="line-height:1.4"><b style="color:#d6372c">Cần xem:</b> kênh Website giảm mạnh nhất ở tuần 9.</div></div>';
    return mx('', '<div class="c f1" style="background:#f6f6fb;padding:' + (compact ? '.8em 1em' : '1em 1.2em') + ';gap:.8em;min-height:0">' +
      '<div class="r ac jb nosh"><div><div class="up xs mu">Northwind · Bảng điều khiển</div><div class="h2">Doanh thu quý 4</div></div><div class="r g1 ac">' + pill('12 tuần gần nhất', 'gr') + (compact ? '' : pill('Tất cả kênh', 'gr')) + '</div></div>' + kp +
      '<div class="r f1 g2" style="min-height:0"><div class="card c f1" style="min-width:0;min-height:0;padding:.8em 1em"><div class="r ac jb nosh"><div class="h3">Doanh thu theo tuần</div><div class="r g2 xs mu"><span class="r ac g1"><i style="width:1.4em;height:.25em;background:#5b4bdb;border-radius:.2em;display:inline-block"></i>Quý 4</span><span class="r ac g1"><i style="width:1.4em;height:.25em;background:#b8bccb;border-radius:.2em;display:inline-block"></i>Cùng kỳ năm trước</span></div></div>' + chart + wk + '</div>' + side + '</div></div>');
  }
  M.w14 = function () { return dash(false); };
  M.coldDash = function () { return dash(true); };

  /* ---------------- W13 · bản đồ đối thủ có nguồn ---------------- */

  M.w13 = function () {
    function bub(x, y, r, name, c, you, cite) {
      return '<div class="abs c ac jc" style="left:' + x + '%;top:' + y + '%;width:' + r + 'em;height:' + r + 'em;margin:' + (-r / 2) + 'em 0 0 ' + (-r / 2) + 'em;border-radius:50%;background:' + c + (you ? ';box-shadow:0 0 0 .3em #fff,0 0 0 .5em #5b4bdb' : '') + ';color:#fff;text-align:center;line-height:1.1"><div class="sm b">' + name + '</div>' + (cite ? '<div class="xs" style="opacity:.85">[' + cite + ']</div>' : '') + '</div>';
    }
    var map = '<div class="card rel f1" style="padding:0;background:#fafaff;min-height:0;overflow:hidden">' +
      '<div class="abs" style="left:50%;top:6%;bottom:12%;width:1px;background:#dcdce8"></div><div class="abs" style="top:50%;left:6%;right:4%;height:1px;background:#dcdce8"></div>' +
      '<div class="abs xs up mu" style="left:8%;top:5%">Giá thấp · Dịch vụ cao</div><div class="abs xs up mu" style="right:4%;top:5%">Giá cao · Dịch vụ cao</div><div class="abs xs up mu" style="left:8%;bottom:14%">Giá thấp · Dịch vụ thấp</div><div class="abs xs up mu" style="right:4%;bottom:14%">Giá cao · Dịch vụ thấp</div>' +
      bub(74, 30, 7.4, 'Northwind', '#2d6be0', false, 1) + bub(24, 28, 5.8, 'Nexa', '#e0592d', false, 2) + bub(72, 72, 5, 'Orbit', '#7f8a99', false, 3) + bub(22, 74, 4.2, 'Kiln', '#2da07a', false) + bub(48, 55, 6.2, 'Bạn', '#5b4bdb', true) +
      '<div class="abs xs mu c ac" style="left:0;right:0;bottom:1.2%;text-align:center">Giá bán trung bình / 250g →</div></div>';
    function find(n, t, cites) { return '<div class="card r g2 nosh" style="padding:.6em .75em"><span class="num b" style="color:#5b4bdb;font-size:1.4em;line-height:1">' + n + '</span><div class="sm" style="line-height:1.4">' + t + ' ' + cites + '</div></div>'; }
    function cite(n) { return '<span class="pill" style="font-size:.72em;padding:.05em .5em;vertical-align:.1em">' + n + '</span>'; }
    var src = '<div class="card c g1 nosh" style="background:#fafaff"><div class="up xs mu">Nguồn đã đối chiếu · mở [2]</div>' +
      '<div class="r ac g1 sm"><span class="pill g">✓ khớp</span><b>Bảng giá Nexa 11/2026</b></div><div class="xs mu" style="line-height:1.35">nexa-coffee.vn/bang-gia · truy cập 12/12/2026</div>' +
      '<div class="xs" style="background:#fff7d6;padding:.4em .6em;border-radius:.4em;line-height:1.35">“Combo 2 gói 250g: <b>329.000đ</b>, miễn phí giao từ 2 gói.”</div></div>';
    return mx('', '<div class="c f1" style="background:#fff;padding:1em 1.2em;gap:.7em;min-height:0"><div class="r ac jb nosh"><div><div class="up xs mu">Phân tích ngày 12/12/2026</div><div class="h2">Đối thủ cà phê rang xay</div></div><div class="r g1">' + pill('8 nguồn', 'gr') + pill('3 đã đối chiếu', 'g') + '</div></div>' +
      '<div class="r f1 g2" style="min-height:0"><div class="c f3" style="min-width:0;min-height:0">' + map + '</div><div class="c f2 g2" style="min-width:0;min-height:0">' +
      find('1', 'Northwind dẫn về thị phần nhưng giá cao hơn bạn 18%.', cite('[1]')) + find('2', 'Nexa đang giảm giá theo combo, chưa giảm giá lẻ.', cite('[2]')) + find('3', 'Orbit mạnh kênh sàn, yếu chăm sóc sau bán.', cite('[3]')) + find('4', 'Chưa ai bán gói đăng ký theo tháng: khoảng trống cho bạn.', cite('[4]')) + '<div class="f1"></div>' + src + '</div></div></div>');
  };


  /* ---------------- W19 · lý do hoàn hàng theo SKU ---------------- */

  M.w19 = function () {
    var rows = [['AK-204', 'Áo khoác gió Aeon', '96 / 520', 18.5, 'Khác mô tả', 'rd', 1], ['VD-410', 'Váy dạ hội Mây', '35 / 280', 12.5, 'Khác mô tả', 'rd'], ['QJ-077', 'Quần jean ống suông', '58 / 690', 8.4, 'Sai size', 'y'],
      ['GD-031', 'Giày da Lumen', '22 / 410', 5.4, 'Lỗi giao hàng', 'bl'], ['TS-118', 'Áo thun Cotton Basic', '41 / 1.240', 3.3, 'Sai size', 'y'], ['BL-302', 'Balo Trail 20L', '12 / 380', 3.2, 'Đổi ý', 'gr']];
    var trs = rows.map(function (r) {
      return '<tr' + (r[6] ? ' class="hot"' : '') + '><td class="mono b" style="font-size:.78em">' + r[0] + '</td><td class="sb">' + r[1] + '</td><td class="num mu">' + r[2] + '</td>' +
        '<td style="width:24%"><div class="r ac g1"><div class="bar f1"><i style="width:' + Math.min(100, r[3] * 4.5) + '%;background:' + (r[3] > 10 ? '#e0592d' : r[3] > 5 ? '#e3b85a' : '#b8bccb') + '"></i></div><b class="num" style="min-width:3.2em;text-align:right">' + String(r[3]).replace('.', ',') + '%</b></div></td><td>' + pill(r[4], r[5]) + '</td></tr>';
    }).join('');
    return mx('', '<div class="c f1" style="background:#fff;padding:1em 1.2em;gap:.7em;min-height:0"><div class="r ac jb nosh"><div><div class="up xs mu">Hoàn hàng · tháng 11/2026</div><div class="h2">Lý do hoàn theo SKU</div></div>' +
      '<div class="r g2"><div class="kpi" style="padding:.4em .8em"><div class="xs mu">Tổng đơn hoàn</div><div class="b num" style="font-size:1.3em">264</div></div><div class="kpi" style="padding:.4em .8em"><div class="xs mu">Tỉ lệ chung</div><div class="b num" style="font-size:1.3em">6,1%</div></div></div></div>' +
      '<div class="card f1" style="padding:0;overflow:hidden;min-height:0"><table style="height:100%"><tr style="height:2.2em"><th>SKU</th><th>Sản phẩm</th><th>Hoàn / Đơn</th><th>Tỉ lệ hoàn</th><th>Lý do chính</th></tr>' + trs + '</table></div>' +
      '<div class="r ac g2 nosh" style="background:#fff4e2;border:1px solid #f4cf93;border-radius:.8em;padding:.7em .9em"><span style="font-size:1.4em">💡</span><div class="f1 sm" style="line-height:1.35"><b>AK-204:</b> 71% lý do “Khác mô tả” nhắc tới màu và chất liệu. Đề xuất sửa mô tả, thêm ảnh thật và bảng size.</div><span class="btn a sq">Soạn lại mô tả</span></div></div>');
  };

  /* ---------------- W22 · họp → việc ---------------- */

  M.w22 = function () {
    function say(who, c, t, hl) { return '<div class="r g1" style="margin-bottom:.7em">' + av(who, c, true) + '<div class="sm" style="line-height:1.4">' + t.replace(hl, '<mark style="background:#fff0a8;padding:0 .15em;border-radius:.2em">' + hl + '</mark>') + '</div></div>'; }
    function task(t, who, c, due, urgent, dec) {
      return '<div class="r ac g2 f1" style="border-bottom:1px solid #efeff4"><span class="ck' + (dec ? ' on' : '') + '">' + (dec ? '✓' : '') + '</span><div class="f1 sm sb" style="line-height:1.25">' + t + '</div>' +
        '<span class="r ac g1 xs sb" style="white-space:nowrap">' + av(who[0], c, true) + who + '</span>' + pill(due, urgent ? 'rd' : 'gr') + '</div>';
    }
    return mx('', '<div class="r f1 g2" style="background:#f5f5f9;padding:1em;min-height:0">' +
      '<div class="card c f2" style="min-width:0;min-height:0;overflow:hidden"><div class="up xs mu">Biên bản họp · 45 phút</div><div class="h3" style="margin:.2em 0 .7em">Triển khai chiến dịch Tết</div>' +
      say('L', '#7b6cf0', 'Mình chốt ngân sách 120 triệu, ưu tiên video ngắn.', '120 triệu') + say('M', '#e0592d', 'Minh sẽ gửi ba kịch bản trước ngày 15.', 'ngày 15') +
      say('H', '#2da07a', 'Hà đặt studio quay giúp mình, ưu tiên cuối tuần sau.', 'cuối tuần sau') + say('B', '#2d6be0', 'Bảo báo giá lại cho đối tác trước thứ Sáu.', 'thứ Sáu') + say('T', '#c27a52', 'Trang cập nhật bảng KPI mỗi tuần, gửi vào thứ Hai.', 'thứ Hai') + say('L', '#7b6cf0', 'Ok, vậy chốt. Mọi người xác nhận việc của mình nhé.', 'chốt') +
      '<div class="f1"></div><div class="r ac g1 xs mu nosh"><span class="dot" style="color:#7b6cf0"></span>Bản ghi 3.214 từ · 4 người nói</div></div>' +
      '<div class="c ac jc nosh" style="color:#7b6cf0;font-size:1.8em;font-weight:700">→</div>' +
      '<div class="c f3" style="min-width:0;min-height:0"><div class="card nosh" style="background:#17171f;color:#fff;border:0;margin-bottom:.7em"><div class="up xs" style="color:#a48be0">Quyết định</div><div class="sb" style="line-height:1.3;margin-top:.15em">Ngân sách 120 triệu, ưu tiên video ngắn.</div></div>' +
      '<div class="card f1 c" style="padding:.4em .9em;min-height:0;overflow:hidden"><div class="r ac jb nosh" style="padding:.45em 0"><div class="h3">Việc cần làm · 5</div><span class="xs mu">Người · Hạn</span></div>' +
      task('Chốt kịch bản video 3 bản', 'Minh', '#e0592d', '15/12', 1) + task('Đặt lịch quay với studio', 'Hà', '#2da07a', '17/12') + task('Gửi báo giá cho đối tác', 'Bảo', '#2d6be0', '18/12') +
      task('Duyệt ngân sách 120 triệu', 'Lan', '#7b6cf0', '16/12', 0, 1) + task('Cập nhật bảng KPI tuần', 'Trang', '#c27a52', '19/12') + '</div></div></div>');
  };

  /* ---------------- W25 · máy tính báo giá ---------------- */

  M.w25 = function () {
    function opt(t, p, on) { return '<div class="r ac g2" style="padding:.55em .8em;border-radius:.7em;border:1.5px solid ' + (on ? '#5b4bdb' : '#e6e6ee') + ';background:' + (on ? '#f1efff' : '#fff') + '"><span class="ck' + (on ? ' on' : '') + '" style="' + (on ? 'background:#5b4bdb;border-color:#5b4bdb' : '') + '">' + (on ? '✓' : '') + '</span><span class="f1 sm sb">' + t + '</span><span class="sm num mu">' + p + '</span></div>'; }
    function line(t, v, neg) { return '<div class="r jb sm" style="padding:.3em 0;' + (neg ? 'color:#8fe0b0' : '') + '"><span style="opacity:.8">' + t + '</span><span class="num sb">' + v + '</span></div>'; }
    return mx('', '<div class="r f1" style="min-height:0">' +
      '<div class="c f3 g2" style="padding:1.1em 1.3em;min-width:0;min-height:0;background:#fff"><div><div class="up xs mu">Northwind Studio</div><div class="h2">Báo giá thiết kế website</div></div>' +
      '<div class="c g1 nosh"><div class="xs mu up">Gói dịch vụ</div><div class="r" style="background:#f0f0f6;border-radius:.8em;padding:.25em">' +
      ['Cơ bản', 'Chuẩn', 'Cao cấp'].map(function (t, i) { return '<div class="f1 ctr sm sb" style="padding:.5em 0;border-radius:.6em;' + (i === 1 ? 'background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.14);color:#5b4bdb' : 'color:#6c6c7d') + '">' + t + '</div>'; }).join('') + '</div></div>' +
      '<div class="c g1 nosh"><div class="r jb xs"><span class="mu up">Số trang</span><b class="num" style="font-size:1.2em;color:#5b4bdb">12 trang</b></div><div class="rel" style="height:.5em;border-radius:.3em;background:#e6e6ee"><i style="position:absolute;left:0;top:0;bottom:0;width:52%;background:#5b4bdb;border-radius:.3em"></i><i style="position:absolute;left:52%;top:50%;width:1.4em;height:1.4em;margin:-.7em 0 0 -.7em;border-radius:50%;background:#fff;box-shadow:0 1px 6px rgba(0,0,0,.35),0 0 0 .22em #5b4bdb"></i></div><div class="r jb xs mu"><span>4</span><span>30</span></div></div>' +
      '<div class="c g1 nosh"><div class="xs mu up">Thời gian giao</div><div class="r g1">' + ['2 tuần · +20%', '3 tuần', '4 tuần', '6 tuần · −5%'].map(function (t, i) { return '<div class="f1 ctr xs sb" style="padding:.5em .2em;border-radius:.6em;' + (i === 1 ? 'background:#5b4bdb;color:#fff' : 'background:#f0f0f6;color:#6c6c7d') + '">' + t + '</div>'; }).join('') + '</div></div>' +
      '<div class="c g1 f1" style="min-height:0"><div class="xs mu up">Tùy chọn thêm</div>' + opt('Đa ngôn ngữ (VI + EN)', '+6.000.000đ', 1) + opt('SEO nền tảng', '+4.500.000đ', 1) + opt('Nội dung do AI soạn', '+3.000.000đ', 1) + opt('Bảo trì 12 tháng', '+7.200.000đ', 0) + '</div></div>' +
      '<div class="c f2 g1" style="padding:1.1em 1.2em;background:#17171f;color:#fff;min-width:0;min-height:0"><div class="up xs" style="color:#a48be0">Báo giá tạm tính</div>' +
      '<div class="c" style="margin-top:.4em">' + line('Gói Chuẩn', '25.000.000đ') + line('+4 trang', '3.200.000đ') + line('Đa ngôn ngữ', '6.000.000đ') + line('SEO nền tảng', '4.500.000đ') + line('Nội dung AI', '3.000.000đ') + '<div style="height:1px;background:rgba(255,255,255,.18);margin:.4em 0"></div>' + line('Ưu đãi gói −5%', '−2.085.000đ', 1) + '</div>' +
      '<div class="f1"></div><div class="r g1 xs" style="margin-bottom:.5em"><span class="f1 ctr sb" style="background:rgba(255,255,255,.1);border-radius:.6em;padding:.45em">Đợt 1 · 50% khi ký</span><span class="f1 ctr sb" style="background:rgba(255,255,255,.1);border-radius:.6em;padding:.45em">Đợt 2 · 50% khi giao</span></div><div class="xs" style="opacity:.7">Tổng cộng (chưa VAT)</div><div class="num" style="font-size:2.35em;font-weight:700;letter-spacing:-.03em;line-height:1.05">39.615.000đ</div><div class="xs" style="opacity:.7;margin:.2em 0 .7em">Giao trong 3 tuần · hiệu lực 14 ngày</div>' +
      '<span class="btn a ctr" style="justify-content:center">Gửi báo giá PDF</span></div></div>');
  };

  /* ---------------- W26 · CRM ---------------- */

  M.w26 = function () {
    function lead(n, sub, st, c, val, on) {
      return '<div class="r g1 ac" style="padding:.65em .7em;border-radius:.7em;' + (on ? 'background:#f1efff;box-shadow:inset 0 0 0 1.5px #5b4bdb' : 'background:#fff;border:1px solid #ececf3') + '">' + av(n[0], c, false) + '<div class="f1" style="min-width:0"><div class="sm b ell">' + n + '</div><div class="xs mu ell">' + sub + '</div></div><div class="c ae"><div class="xs b num">' + val + '</div>' + pill(st, on ? '' : 'gr') + '</div></div>';
    }
    var steps = ['Mới', 'Liên hệ', 'Báo giá', 'Thương lượng', 'Chốt'];
    var stp = steps.map(function (s, i) { return '<div class="f1 c g1"><div style="height:.45em;border-radius:.3em;background:' + (i <= 2 ? '#5b4bdb' : '#e6e6ee') + '"></div><div class="xs ' + (i === 2 ? 'b' : 'mu') + '" style="' + (i === 2 ? 'color:#5b4bdb' : '') + '">' + s + '</div></div>'; }).join('');
    function ev(t, d, c) { return '<div class="r g2"><div class="c ac nosh" style="width:.9em"><span class="dot" style="color:' + c + '"></span><i style="flex:1;width:2px;background:#e6e6ee;margin-top:.2em"></i></div><div style="padding-bottom:.55em"><div class="sm sb" style="line-height:1.25">' + t + '</div><div class="xs mu">' + d + '</div></div></div>'; }
    return mx('', '<div class="r f1" style="background:#f5f5f9;min-height:0">' +
      '<div class="c nosh g1" style="width:36%;padding:.9em;border-right:1px solid #e6e6ee;min-height:0;overflow:hidden"><div class="r ac jb"><div class="h3">Khách tiềm năng</div>' + pill('24', 'gr') + '</div><div class="sm mu" style="background:#fff;border:1px solid #e6e6ee;border-radius:.7em;padding:.4em .8em">Tìm theo tên, công ty…</div>' +
      lead('Kiln Coffee', 'Trần Minh Anh', 'Báo giá', '#2da07a', '86 tr', 1) + lead('Orbit Fitness', 'Phạm Quốc Bảo', 'Liên hệ', '#7f8a99', '42 tr') + lead('Nexa Studio', 'Lê Thu Hà', 'Mới', '#e0592d', '18 tr') + lead('Brewline', 'Đặng Khánh Linh', 'Thương lượng', '#2d6be0', '120 tr') + lead('Sora Dental', 'Hoàng Gia Huy', 'Mới', '#d6409f', '35 tr') + lead('Mộc Furniture', 'Ngô Bích Ngọc', 'Liên hệ', '#c27a52', '64 tr') + '</div>' +
      '<div class="c f1 g2" style="padding:1em 1.2em;min-width:0;min-height:0;background:#fff"><div class="r ac g2">' + av('TM', '#2da07a') + '<div class="f1"><div class="h2" style="font-size:1.35em">Trần Minh Anh</div><div class="xs mu">Giám đốc vận hành · Kiln Coffee</div></div><div class="rt"><div class="xs mu">Giá trị cơ hội</div><div class="b num" style="font-size:1.3em">86.000.000đ</div></div></div>' +
      '<div class="r g1 nosh">' + stp + '</div>' +
      '<div class="card c g1" style="background:#fff7e0;border-color:#f4cf93;border-width:1.5px"><div class="r ac g1"><span class="pill y">Việc tiếp theo</span><span class="xs b" style="color:#946a00">Hôm nay · 15:00</span></div><div class="b" style="line-height:1.25">Gọi xác nhận báo giá v2 và điều khoản thanh toán 2 đợt</div><div class="r g1" style="margin-top:.2em"><span class="btn sq">Hoàn thành</span><span class="btn sq ghost">Dời lịch</span></div></div>' +
      '<div class="up xs mu nosh">Hoạt động gần đây</div><div class="c f1" style="min-height:0;overflow:hidden">' + ev('Đã gửi báo giá v2 qua email', 'Hôm qua · 16:20', '#5b4bdb') + ev('Họp demo 30 phút', '10/12 · 14:00', '#2da07a') + ev('Khách để lại thông tin trên landing page', '08/12 · 09:12', '#b8bccb') + '</div>' +
      '<div class="r g2 ac nosh" style="background:#f1efff;border-radius:.8em;padding:.6em .8em">' + av('N', '#5b4bdb', true) + '<div class="sm" style="line-height:1.35"><b>Gợi ý của agent:</b> khách hỏi hai lần về điều khoản thanh toán, nên nêu rõ phương án 2 đợt khi gọi.</div></div></div></div>');
  };

  /* ---------------- W30 · lịch nội dung có duyệt ---------------- */

  M.w30 = function () {
    var ST = { d: ['Nháp', '#eeeef3', '#5b5b6c'], p: ['Chờ duyệt', '#fdf0d0', '#946a00'], a: ['Đã duyệt', '#e2f5e8', '#1d7a3c'], s: ['Đã lên lịch', '#e1edfd', '#1f58b0'] };
    var PL = { F: '#2d6be0', I: '#d6409f', T: '#17171f', Z: '#1d9ae0' };
    var posts = { 14: [['s', 'F', 'Ra mắt serum mới']], 15: [['a', 'I', 'Hậu trường studio']], 16: [['p', 'I', 'Bí quyết dưỡng da mùa lạnh']], 17: [['a', 'T', 'Video 15s: một giọt'], ['s', 'Z', 'Tin nhắn ưu đãi']], 18: [['d', 'F', 'Câu chuyện khách hàng']], 19: [['s', 'I', 'Giveaway cuối tuần']], 20: [['d', 'T', 'Thử thách 7 ngày']],
      21: [['p', 'F', 'Bộ quà Giáng sinh']], 22: [['a', 'I', 'Carousel thành phần']], 23: [['d', 'T', 'Unboxing quà tặng']], 24: [['s', 'F', 'Lời chúc Giáng sinh'], ['s', 'Z', 'Mã ưu đãi 24/12']], 25: [['a', 'I', 'Ảnh khách hàng']], 27: [['d', 'F', 'Tổng kết tuần']], 29: [['p', 'T', 'Điểm lại năm 2026']], 31: [['d', 'I', 'Chào năm mới']] };
    var days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    var nums = [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 1, 2, 3];
    var cells = nums.map(function (n, i) {
      var other = i >= 18, ps = posts[n] || [];
      return '<div class="c g1" style="background:' + (other ? '#fafafc' : '#fff') + ';border:1px solid #ececf3;border-radius:.6em;padding:.35em .4em;min-width:0;min-height:0;overflow:hidden;' + (n === 16 && !other ? 'box-shadow:0 0 0 2px #5b4bdb' : '') + '"><div class="xs b ' + (other ? 'mu' : '') + '">' + n + '</div>' + ps.map(function (p) {
        return '<div class="r ac g1" style="background:' + ST[p[0]][1] + ';color:' + ST[p[0]][2] + ';border-radius:.4em;padding:.28em .4em;min-width:0"><span style="flex:none;width:.85em;height:.85em;border-radius:50%;background:' + PL[p[1]] + ';color:#fff;font-size:.55em;display:flex;align-items:center;justify-content:center;font-weight:700">' + p[1] + '</span><span style="font-size:.7em;font-weight:600;line-height:1.15;min-width:0">' + p[2] + '</span></div>';
      }).join('') + '</div>';
    }).join('');
    var legend = Object.keys(ST).map(function (k) { return '<span class="r ac g1 xs sb"><i style="width:.8em;height:.8em;border-radius:.25em;background:' + ST[k][1] + ';box-shadow:inset 0 0 0 1.5px ' + ST[k][2] + '"></i>' + ST[k][0] + '</span>'; }).join('');
    return mx('', '<div class="c f1" style="background:#f5f5f9;padding:.9em 1em;gap:.6em;min-height:0"><div class="r ac jb nosh"><div><div class="up xs mu">Lịch nội dung</div><div class="h2">14/12 – 03/01</div></div><div class="r g2 ac">' + legend + '</div></div>' +
      '<div class="r nosh" style="display:grid;grid-template-columns:repeat(7,1fr);gap:.35em">' + days.map(function (d) { return '<div class="xs up mu ctr">' + d + '</div>'; }).join('') + '</div>' +
      '<div class="rel f1" style="min-height:0"><div style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:repeat(3,1fr);gap:.35em">' + cells + '</div>' +
      '<div class="abs card c g1" style="left:30%;top:46%;width:40%;box-shadow:0 .8em 2.2em rgba(23,23,31,.28);border:1.5px solid #5b4bdb;z-index:3"><div class="r ac g1"><span class="pill y">Chờ duyệt</span><span class="xs mu">Instagram · 16/12 · 19:00</span></div><div class="sm b" style="line-height:1.25">Bí quyết dưỡng da mùa lạnh</div><div class="xs mu" style="line-height:1.35">Carousel 6 ảnh · caption 120 từ · đã kiểm giá và liên kết</div><div class="r g1" style="margin-top:.2em"><span class="btn sq" style="background:#1d9a52;padding:.4em .9em">Duyệt</span><span class="btn sq ghost" style="padding:.4em .9em">Yêu cầu sửa</span></div></div></div></div>');
  };

  /* ---------------- W38 · giao brief qua Telegram ---------------- */

  M.w38 = function () {
    function bub(me, t, time, extra) {
      return '<div class="r ' + (me ? 'je' : '') + '"><div style="max-width:84%;background:' + (me ? '#2b5278' : '#182533') + ';color:#e9eef3;padding:.55em .8em;border-radius:' + (me ? '1em 1em .25em 1em' : '1em 1em 1em .25em') + ';line-height:1.35"><div class="sm">' + t + '</div>' + (extra || '') +
        '<div class="xs rt" style="color:#7d96ad;margin-top:.15em">' + time + (me ? ' ✓✓' : '') + '</div></div></div>';
    }
    var wave = '';
    var hs = [4, 9, 6, 12, 8, 14, 7, 11, 5, 13, 9, 6, 12, 8, 4, 10, 7, 5, 9, 4];
    for (var i = 0; i < hs.length; i++) wave += '<i style="display:block;width:.22em;height:' + hs[i] * 0.09 + 'em;border-radius:.1em;background:' + (i < 11 ? '#8bc4f0' : '#4d7a9e') + '"></i>';
    var mask = '<span style="display:inline-block;width:6.5em;height:.9em;border-radius:.3em;background:repeating-linear-gradient(90deg,#4a5b6c 0 .35em,#3b4a59 .35em .7em);vertical-align:-.1em"></span>';
    return mx('', '<div class="c f1" style="background:#0e1621;color:#e9eef3;min-height:0">' +
      '<div class="r ac g2 nosh" style="padding:.7em 1em;background:#17212b;border-bottom:1px solid #0b121a"><span class="av" style="background:linear-gradient(135deg,#a48be0,#5b4bdb);width:2.4em;height:2.4em">N</span><div class="f1"><div class="b">Nexa Agent</div><div class="xs" style="color:#7d96ad">bot · đang trực tuyến</div></div><span class="pill" style="background:#223344;color:#8bc4f0">Đã ẩn định danh</span></div>' +
      '<div class="c f1 g2" style="padding:.9em 1em;justify-content:flex-end;min-height:0;overflow:hidden;background:radial-gradient(circle at 20% 0,#14202d,#0e1621 60%)">' +
      '<div class="ctr xs" style="color:#7d96ad"><span style="background:#182533;padding:.2em .8em;border-radius:2em">Hôm nay · ' + mask.replace('6.5em', '5em') + ' · 08:02</span></div>' +
      bub(1, 'Làm giúp mình landing cho serum mới nhé. Khách nữ 25–35 tuổi, ngân sách 20 triệu, cần xong trước thứ Sáu.', '08:02') +
      bub(0, '<b>Đã nhận brief ✅</b><div style="margin-top:.2em;line-height:1.5">• Mục tiêu: bán serum mới<br>• Khách: nữ 25–35<br>• Hạn: thứ Sáu 12:00<br>Dùng ảnh sản phẩm có sẵn hay tạo mới?</div><div class="r g1" style="margin-top:.5em"><span class="f1 ctr xs b" style="background:#223a52;color:#8bc4f0;padding:.45em;border-radius:.5em">Dùng ảnh có sẵn</span><span class="f1 ctr xs b" style="background:#223a52;color:#8bc4f0;padding:.45em;border-radius:.5em">Tạo mới</span></div>', '08:02') +
      bub(1, '<div class="r ac g1"><span style="width:2em;height:2em;border-radius:50%;background:#5ba4dd;display:flex;align-items:center;justify-content:center;font-size:.8em">▶</span><div class="r ac" style="gap:.14em;height:1.4em">' + wave + '</div><span class="xs">0:08</span></div>', '08:03') +
      bub(0, '<div class="r ac jb"><b>Đang làm · 3/5 bước</b><span class="xs" style="color:#8bc4f0">60%</span></div><div style="height:.4em;border-radius:.3em;background:#223344;margin:.35em 0"><i style="display:block;height:100%;width:60%;border-radius:.3em;background:#5ba4dd"></i></div><div class="xs" style="color:#9fb4c8;line-height:1.5">✓ Viết nội dung · ✓ Dựng bố cục · ✓ Tạo ảnh<br>… Kiểm giá và liên kết · … Gửi bản xem thử 11:30</div>', '08:05') + '</div></div>');
  };

  /* ---------------- W41 · hỏi đáp có nguồn ---------------- */

  M.w41 = function () {
    function cite(n) { return '<span style="display:inline-flex;align-items:center;justify-content:center;min-width:1.5em;height:1.5em;padding:0 .3em;border-radius:.45em;background:#5b4bdb;color:#fff;font-size:.68em;font-weight:700;vertical-align:.18em">' + n + '</span>'; }
    function srcCard(n, f, where, on, body) {
      return '<div class="card c g1" style="' + (on ? 'border:1.5px solid #5b4bdb;background:#faf9ff' : '') + '"><div class="r ac g1"><span class="mono b" style="font-size:.7em;color:#5b4bdb">[' + n + ']</span><span class="sm b ell f1">' + f + '</span><span class="pill gr">' + where + '</span></div>' + body + '</div>';
    }
    return mx('', '<div class="r f1" style="background:#f5f5f9;min-height:0">' +
      '<div class="c f3 g2" style="padding:1em 1.2em;min-width:0;min-height:0"><div class="r ac g1 nosh"><span class="dot" style="color:#1d9a52"></span><span class="xs b up mu">Trợ lý kho kiến thức · cửa hàng Hạ Home</span></div>' +
      '<div class="r je nosh"><div class="sm sb" style="background:#17171f;color:#fff;padding:.6em .95em;border-radius:1em 1em .2em 1em;max-width:85%">Chính sách đổi trả với hàng khuyến mãi là gì?</div></div>' +
      '<div class="card c g2 f1" style="padding:1em;min-height:0;overflow:hidden"><div class="r ac g1">' + av('N', '#5b4bdb', true) + '<span class="xs b mu">Nexa trả lời · 2 nguồn</span></div>' +
      '<div style="line-height:1.6;font-size:1.02em">Hàng khuyến mãi được <b>đổi size hoặc màu trong 7 ngày</b> kể từ khi nhận ' + cite(1) + ', và <b>không hoàn tiền</b> trừ khi lỗi do nhà sản xuất ' + cite(2) + '. Hàng giảm trên 50% xếp vào nhóm thanh lý, chỉ được bảo hành ' + cite(2) + '.</div>' +
      '<div class="r g2 f1 ac" style="min-height:0">' + [['7 ngày', 'đổi size hoặc màu'], ['0đ', 'hoàn tiền hàng KM'], ['> 50%', 'chỉ bảo hành']].map(function (k) { return '<div class="f1 c jc" style="background:#f5f5f9;border-radius:.8em;padding:.6em .8em;height:100%;max-height:6em"><div class="b num" style="font-size:1.6em;color:#5b4bdb;line-height:1.1">' + k[0] + '</div><div class="xs mu" style="line-height:1.3">' + k[1] + '</div></div>'; }).join('') + '</div><div class="r wrap g1 nosh">' + pill('✓ Đã đối chiếu 2 nguồn', 'g') + pill('Cập nhật 02/2026', 'gr') + '</div></div>' +
      '<div class="r g1 nosh">' + pill('Quy trình đổi trả gồm mấy bước?', '') + pill('Ai duyệt hoàn tiền?', '') + '</div></div>' +
      '<div class="c f2 g2" style="padding:1em 1em 1em 0;min-width:0;min-height:0"><div class="up xs mu nosh">Nguồn đã dùng</div>' +
      srcCard(1, 'chinh-sach-doi-tra-v3.2.pdf', 'Trang 4', 1, '<div class="xs mu">Mục 4.2 · Hàng khuyến mãi</div><div class="sm" style="line-height:1.45;color:#2b2b38">…khách được đổi size hoặc màu <mark style="background:#fff0a8;padding:.05em .2em;border-radius:.2em">trong vòng 7 ngày kể từ ngày nhận hàng</mark>, sản phẩm còn nguyên tem. Quá thời hạn, yêu cầu được chuyển cho bộ phận chăm sóc khách hàng xem xét.</div>') +
      srcCard(2, 'quy-dinh-hang-khuyen-mai.docx', 'Mục 2.3', 0, '<div class="xs mu">Hoàn tiền và thanh lý</div><div class="sm" style="line-height:1.45;color:#2b2b38">Không hoàn tiền hàng khuyến mãi, trừ lỗi nhà sản xuất…</div>') + '</div></div>');
  };


  /* ---------------- W43 · một webinar → ba đầu ra ---------------- */

  M.w43 = function () {
    var wave = '', i;
    for (i = 0; i < 34; i++) wave += '<i style="display:block;flex:1;height:' + (14 + Math.abs(Math.sin(i * 1.7) * 60 + Math.cos(i * .6) * 22)) + '%;border-radius:.15em;background:' + (i < 17 ? '#a48be0' : '#4a3f6b') + '"></i>';
    var input = '<div class="c f2 g2" style="min-width:0;min-height:0"><div class="up xs mu nosh">Đầu vào</div><div class="rel c f1" style="background:linear-gradient(160deg,#241a3a,#0f0c18);border-radius:.9em;overflow:hidden;color:#fff;min-height:0">' +
      '<div class="f1 rel" style="min-height:0">' + svg('200 140', '<defs><radialGradient id="w43g" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#6a4fb0" stop-opacity=".7"/><stop offset="1" stop-color="#6a4fb0" stop-opacity="0"/></radialGradient></defs><rect width="200" height="140" fill="url(#w43g)"/><circle cx="100" cy="56" r="20" fill="#d9c7ee"/><path d="M52 140 Q52 90 100 90 Q148 90 148 140Z" fill="#4a3f6b"/><path d="M88 92 L100 116 L112 92Z" fill="#f3ecfb"/><path d="M100 116 L96 140 L104 140Z" fill="#a48be0"/>') +
      '<span class="abs" style="left:50%;top:50%;width:3em;height:3em;margin:-1.5em 0 0 -1.5em;border-radius:50%;background:rgba(255,255,255,.9);color:#17171f;display:flex;align-items:center;justify-content:center;padding-left:.2em">▶</span>' +
      '<span class="abs pill rd" style="left:.7em;top:.7em">● Webinar</span><span class="abs xs b mono" style="right:.8em;bottom:.5em">58:12</span></div>' +
      '<div class="nosh" style="padding:.6em .8em"><div class="sm b" style="line-height:1.2">Bán hàng đa kênh 2026</div><div class="r" style="gap:.12em;height:1.6em;margin-top:.4em">' + wave + '</div><div class="xs" style="opacity:.7;margin-top:.3em">Bản ghi lời · 9.842 từ · 3 người nói</div></div></div></div>';
    var thumbs = '';
    for (i = 0; i < 5; i++) thumbs += '<div class="f1" style="border-radius:.4em;background:linear-gradient(170deg,' + ['#3b2a5c', '#2a4a5c', '#5c3a4a', '#3a5c3f', '#5c4a2a'][i] + ',#17171f);aspect-ratio:9/16;max-height:100%;position:relative"><span class="abs xs mono" style="left:.3em;top:.2em;color:#fff;opacity:.8;font-size:.55em">0:' + (20 + i * 3) + '</span></div>';
    function out(t, sub, body) { return '<div class="card r g2 f1" style="min-height:0;min-width:0;padding:.7em .85em;overflow:hidden"><div class="c f1" style="min-width:0"><div class="r ac jb nosh"><div class="h3">' + t + '</div><span class="xs mu">' + sub + '</span></div><div class="f1 c jc" style="min-height:0">' + body + '</div></div></div>'; }
    var outs = '<div class="c f3 g2" style="min-width:0;min-height:0"><div class="up xs mu nosh">3 đầu ra</div>' +
      out('Bài blog', '1.280 từ', '<div class="b sm" style="line-height:1.2;margin:.1em 0 .2em">5 bước bán hàng đa kênh mà không loạn tồn kho</div>' + lines(3, 55)) +
      out('5 clip dọc', '15–30 giây', '<div class="r g1 f1" style="min-height:0;padding:.35em 0">' + thumbs + '</div>') +
      out('Email tổng kết', 'gửi 09:00 mai', '<div class="sm b" style="line-height:1.2">Tiêu đề: 3 điều bạn bỏ lỡ ở webinar hôm qua</div>' + lines(2, 70) + '<span class="btn sq" style="align-self:flex-start;font-size:.7em">Xem bản ghi</span>') + '</div>';
    return mx('', '<div class="r f1 g2 ac" style="background:#f5f5f9;padding:1em;min-height:0;align-items:stretch">' + input + '<div class="c jc ac nosh" style="color:#7b6cf0;font-size:1.7em;font-weight:700">→</div>' + outs + '</div>');
  };

  /* ---------------- W46 · kiểm lỗi trước công bố ---------------- */

  M.w46 = function () {
    function chk(ok, t, d) {
      return '<div class="r g2" style="padding:.5em .6em;border-radius:.7em;' + (ok ? '' : 'background:#fff1f0;box-shadow:inset 0 0 0 1.5px #f3b5b0') + '"><span class="ck ' + (ok ? 'on' : 'no') + '">' + (ok ? '✓' : '✕') + '</span><div class="f1"><div class="sm sb" style="line-height:1.25">' + t + '</div>' + (d ? '<div class="xs" style="color:#b3261e;line-height:1.35;margin-top:.1em">' + d + '</div>' : '') + '</div></div>';
    }
    var err = 'background:#fde5e2;color:#b3261e;border-radius:.3em;padding:0 .25em;box-shadow:0 .14em 0 #d6372c;font-weight:700';
    return mx('', '<div class="r f1" style="background:#f5f5f9;min-height:0">' +
      '<div class="c f3 g2" style="padding:1em 1.1em;min-width:0;min-height:0"><div class="r ac jb nosh"><div class="r ac g1"><span class="pill gr">Bản nháp</span><span class="xs mu">Email khuyến mãi · gửi 08:00 mai</span></div>' + pill('v3', 'gr') + '</div>' +
      '<div class="card c f1" style="padding:0;overflow:hidden;min-height:0"><div class="c ac jc ctr nosh" style="background:linear-gradient(135deg,#f9f1e8,#f3d2b8);padding:.9em"><div class="serif b" style="letter-spacing:.24em;color:#3a2a1d">LUMÉ</div><div class="serif" style="font-size:1.7em;line-height:1.05;color:#2b1d16;margin-top:.2em">Sale 12.12<br><i style="color:#b4553a">Serum Vitamin C</i></div></div>' +
      '<div class="c f1 g2" style="padding:.9em 1.1em;min-height:0"><div class="r ac g2"><span class="sm">Giá chỉ</span><span class="num" style="font-size:1.5em;' + err + '">980.000đ</span><span class="sm mu" style="text-decoration:line-through">1.290.000đ</span></div>' + '<div class="sm" style="line-height:1.55;color:#4a3d33">• Miễn phí giao hàng toàn quốc<br>• Đổi trả trong 30 ngày<br>• Tặng mẫu thử 5ml cho đơn đầu tiên</div><div class="f1"></div>' +
      '<div class="r ac g2"><span class="btn" style="background:#3d4a36">Mua ngay</span><span class="xs mono" style="' + err + '">lume-skin.vn/sale1212</span></div></div></div></div>' +
      '<div class="c f2 g1" style="padding:1em 1em 1em 0;min-width:0;min-height:0"><div class="up xs mu nosh">Kiểm tra trước công bố</div>' +
      chk(1, 'Chính tả và ngữ pháp') + chk(1, 'Logo và màu thương hiệu') + chk(0, 'Giá không khớp bảng giá', 'Nháp ghi 980.000đ, bảng giá là 890.000đ') + chk(0, 'Liên kết lỗi 404', 'lume-skin.vn/sale1212 không mở được') + chk(1, 'Ngày hiệu lực') + '<div class="f1"></div>' +
      '<div class="card c g1 nosh" style="background:#17171f;color:#fff;border:0"><div class="r ac g1"><span class="dot" style="color:#ff7b70"></span><b class="sm">Đã chặn · chưa công bố</b></div><div class="xs" style="opacity:.75;line-height:1.35">2 lỗi cần xử lý. Chỉ người duyệt mới được bỏ qua.</div><div class="r g1 wrap" style="margin-top:.25em"><span class="btn a sq" style="padding:.45em .8em">Sửa và kiểm lại</span><span class="btn sq ghost" style="padding:.45em .8em;color:#fff">Chuyển người duyệt</span></div></div></div></div>');
  };

  /* ---------------- W59 · một chiến dịch, nhiều chi nhánh (ô rộng) ---------------- */

  function cup(c, k) {
    return svg('100 140', '<defs><linearGradient id="cu' + k + '" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient></defs>' +
      '<ellipse cx="50" cy="132" rx="30" ry="5" fill="#000" opacity=".22"/><path d="M26 30 H74 L68 122 Q50 128 32 122Z" fill="url(#cu' + k + ')" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"/>' +
      '<path d="M29.5 62 H70.5 L68 122 Q50 128 32 122Z" fill="' + c + '"/><path d="M30 78 H70" stroke="#fff" stroke-opacity=".5"/><rect x="36" y="50" width="12" height="12" rx="2" fill="#fff" opacity=".7" transform="rotate(-14 42 56)"/><rect x="52" y="44" width="12" height="12" rx="2" fill="#fff" opacity=".7" transform="rotate(12 58 50)"/>' +
      '<rect x="22" y="26" width="56" height="6" rx="3" fill="#fff" opacity=".85"/><line x1="56" y1="4" x2="62" y2="46" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>', 'xMidYMid meet');
  }
  function poster(k, c1, c2, c3, city, offer, big) {
    return '<div class="c rel f1" style="background:linear-gradient(165deg,' + c1 + ',' + c2 + ');border-radius:.8em;overflow:hidden;padding:.9em;color:#fff;min-height:0;box-shadow:0 .5em 1.4em rgba(0,0,0,.18)">' +
      '<div class="r jb ac nosh"><span class="up xs" style="opacity:.9">Brewline</span><span class="xs" style="opacity:.8">' + city + '</span></div>' +
      '<div class="serif" style="font-size:' + (big ? '2.5em' : '1.75em') + ';line-height:1;margin-top:.3em;letter-spacing:-.02em">Mùa hè<br><i style="color:' + c3 + '">mát lịm.</i></div>' +
      '<div class="f1" style="min-height:0;padding:.3em 0">' + cup(c3, k) + '</div>' +
      '<div class="r ac jb nosh"><span class="sb" style="background:' + c3 + ';color:#17171f;padding:.35em .9em;border-radius:2em;font-size:.8em;white-space:nowrap">' + offer + '</span><span class="xs" style="opacity:.8;white-space:nowrap">Từ 15/12</span></div></div>';
  }
  M.w59 = function () {
    var br = [['Hà Nội', 'Trà sen đá · giờ vàng 14–17h', '#1f4b43', '#0e2a26', '#f2d58a', '−20% 14–17h'], ['Đà Nẵng', 'Cà phê dừa · mang đi bờ biển', '#0f5b7a', '#082d44', '#ffd49a', 'Mua 2 tặng 1'], ['TP.HCM', 'Cold brew cam · giao 30 phút', '#b24a1d', '#5c1d0a', '#ffe08a', 'Freeship 0đ'], ['Cần Thơ', 'Trà vải · combo chợ nổi', '#6d2a6a', '#2f0e33', '#ffc2d9', 'Combo 59k']];
    var cards = br.map(function (b, i) {
      return '<div class="c f1 g1" style="min-width:0;min-height:0">' + poster('B' + i, b[2], b[3], b[4], b[0], b[5], false) + '<div class="nosh"><div class="sm b">Chi nhánh ' + b[0] + '</div><div class="xs mu" style="line-height:1.3">' + b[1] + '</div></div></div>';
    }).join('');
    return mx('wide', '<div class="r f1 g2 ac" style="background:#f5f5f9;padding:1.1em 1.4em;min-height:0;align-items:stretch">' +
      '<div class="c g1 nosh" style="width:22%;min-height:0"><div class="up xs mu">Chiến dịch gốc</div>' + poster('M', '#c24b2a', '#7a1f12', '#ffd9a0', 'Toàn hệ thống', 'Giảm 15%', true) + '<div class="nosh"><div class="sm b">Mùa hè mát lịm</div><div class="xs mu">1 thông điệp · 1 bộ nhận diện</div></div></div>' +
      '<div class="c jc ac nosh" style="width:4.6em;color:#7b6cf0"><div style="font-size:2em;font-weight:700;line-height:1">→</div><div class="xs b ctr" style="margin-top:.4em;line-height:1.25">Điều chỉnh theo từng nơi</div></div>' +
      '<div class="c f1 g1" style="min-width:0;min-height:0"><div class="r ac jb nosh"><div class="up xs mu">4 chi nhánh · giữ nguyên bố cục, đổi ưu đãi, món và địa phương</div>' + pill('Đã kiểm giá', 'g') + '</div><div class="r f1 g2" style="min-height:0">' + cards + '</div></div></div>');
  };

  /* ---------------- W51 · lead → lịch hẹn (ô rộng) ---------------- */

  M.w51 = function () {
    function card(n, c, src, t, hot, note) {
      return '<div class="c g1" style="background:#fff;border:' + (hot ? '2px solid #5b4bdb' : '1px solid #e6e6ee') + ';border-radius:.8em;padding:.6em .7em;' + (hot ? 'box-shadow:0 .5em 1.6em rgba(91,75,219,.28)' : '') + '"><div class="r ac g1">' + av(n[0], c, true) + '<span class="sm b f1 ell">' + n + '</span><span class="xs mu">' + t + '</span></div><div class="r ac g1">' + pill(src, 'gr') + (note ? '<span class="xs sb" style="color:#5b4bdb">' + note + '</span>' : '') + '</div></div>';
    }
    var cols = [['Lead mới', 3, [card('Vũ Thị Lan', '#d6409f', 'Facebook Ads', '08:41'), card('Trịnh Quốc Việt', '#2d6be0', 'Website', '08:35'), card('Mai Ngọc Hân', '#2da07a', 'Zalo OA', '08:20')]],
      ['Đã liên hệ', 2, [card('Nguyễn T. Hà', '#7b6cf0', 'Facebook Ads', '08:02', 1, 'Trả lời sau 28 giây'), card('Đỗ Văn Khoa', '#e0592d', 'Giới thiệu', '07:50'), card('Tạ Quỳnh Như', '#2d6be0', 'Website', '07:41')]],
      ['Xác nhận lịch', 2, [card('Phan Minh Thư', '#c27a52', 'Website', '07:30', 0, 'Chờ khách chọn giờ'), card('Lý Gia Bảo', '#2d6be0', 'Zalo OA', '07:12'), card('Ông Bảo Châu', '#7f8a99', 'Zalo OA', '07:05')]],
      ['Đã hẹn', 3, [card('Nguyễn T. Hà', '#7b6cf0', 'Thứ Năm 09:30', '08:40', 1, '✓ Đã gửi nhắc lịch'), card('Bùi Thanh Tâm', '#2da07a', 'Thứ Năm 14:00', 'Hôm qua'), card('Hồ Mỹ Linh', '#d6409f', 'Thứ Sáu 10:30', 'Hôm qua')]],
      ['Đã đến', 2, [card('Cao Đức Anh', '#7f8a99', 'Khám tổng quát', 'Hôm qua'), card('Lưu Hải Yến', '#d6409f', 'Tẩy trắng răng', 'Hôm qua')]]];
    var col = cols.map(function (c, i) {
      return '<div class="c f1 g1" style="background:#ececf5;border-radius:.9em;padding:.6em;min-width:0;min-height:0;overflow:hidden"><div class="r ac jb nosh"><span class="xs up b" style="color:#4a3fb4">' + c[0] + '</span><span class="pill gr">' + c[1] + '</span></div>' + c[2].join('') + '</div>';
    }).join('');
    var stepper = ['08:02 · Form gửi vào', '08:02 · Trả lời tự động sau 28 giây', '08:40 · Khách xác nhận giờ', 'T5 09:30 · Lịch hẹn'].map(function (t, i) {
      return '<div class="r ac g1"><span class="dot" style="color:#5b4bdb"></span><span class="xs b">' + t + '</span></div>' + (i < 3 ? '<span class="f1" style="height:2px;background:#cfc8f5;min-width:1em"></span>' : '');
    }).join('');
    return mx('wide', '<div class="c f1" style="background:#fff;padding:.9em 1.3em;gap:.7em;min-height:0">' +
      '<div class="r ac jb nosh"><div><div class="up xs mu">Nha khoa Bình An · Bàn điều phối</div><div class="h2">Từ lead đến lịch hẹn</div></div><div class="r g3">' +
      [['Lead hôm nay', '24'], ['Phản hồi TB', '42 giây'], ['Tỉ lệ đặt hẹn', '38%']].map(function (k) { return '<div class="rt"><div class="xs mu">' + k[0] + '</div><div class="b num" style="font-size:1.5em;line-height:1.1">' + k[1] + '</div></div>'; }).join('') + '</div></div>' +
      '<div class="r ac g2 nosh" style="background:#f1efff;border-radius:2em;padding:.4em 1em"><span class="xs b up" style="color:#4a3fb4;white-space:nowrap">Lead mẫu</span>' + stepper + '</div>' +
      '<div class="r f1 g2" style="min-height:0">' + col + '</div></div>');
  };

  /* ---------------- W52 · bàn hỗ trợ có chuyển tuyến ---------------- */

  M.w52 = function () {
    function tk(id, t, who, sla, pr, on) {
      return '<div class="r g1" style="padding:.55em .6em;border-radius:.7em;background:' + (on ? '#f1efff' : '#fff') + ';border:1px solid ' + (on ? '#5b4bdb' : '#ececf3') + '"><i style="flex:none;width:.3em;border-radius:.2em;background:' + pr + '"></i><div class="f1" style="min-width:0"><div class="r jb"><span class="xs mono mu">#' + id + '</span><span class="xs b" style="color:' + (pr === '#d6372c' ? '#d6372c' : '#6c6c7d') + '">' + sla + '</span></div><div class="sm b ell">' + t + '</div><div class="xs mu ell">' + who + '</div></div></div>';
    }
    return mx('', '<div class="r f1" style="background:#f5f5f9;min-height:0">' +
      '<div class="c nosh g1" style="width:34%;padding:.9em;border-right:1px solid #e6e6ee;min-height:0;overflow:hidden"><div class="r ac jb"><div class="h3">Hàng chờ</div>' + pill('12 ca', 'gr') + '</div>' +
      tk('2841', 'Hoàn tiền đơn 3,4 triệu', 'Khách VIP · Phạm Thu Trang', 'còn 12 phút', '#d6372c', 1) + tk('2840', 'Đổi size áo khoác', 'Võ Hoàng Nam', 'còn 2 giờ', '#e3b85a') + tk('2839', 'Hỏi thời gian giao', 'Lâm Bảo Ngọc', 'còn 4 giờ', '#1d9a52') + tk('2838', 'Mã giảm giá lỗi', 'Đinh Quang Huy', 'còn 5 giờ', '#1d9a52') + tk('2837', 'Cập nhật địa chỉ nhận', 'Tô Ngọc Mai', 'còn 6 giờ', '#1d9a52') + tk('2836', 'Hỏi bảo hành đèn bàn', 'Châu Việt Dũng', 'còn 7 giờ', '#1d9a52') + '</div>' +
      '<div class="c f1 g2" style="padding:1em 1.1em;min-width:0;min-height:0;background:#fff"><div class="r ac g2 nosh"><div class="f1"><div class="h2" style="font-size:1.3em">Hoàn tiền đơn 3,4 triệu</div><div class="xs mu">#2841 · Phạm Thu Trang · Khách VIP</div></div>' + pill('Khẩn', 'rd') + '</div>' +
      '<div class="r g1 nosh">' + av('T', '#c27a52', false) + '<div style="background:#f0f0f6;border-radius:.2em 1em 1em 1em;padding:.55em .8em;line-height:1.4" class="sm">Mình nhận áo bị lỗi đường may, nhờ hoàn lại toàn bộ tiền. Mình đã gửi ảnh ở trên.</div></div>' +
      '<div class="card c g1 nosh" style="border:1.5px dashed #b8abf3;background:#faf9ff"><div class="r ac g1"><span class="pill">Nháp do agent soạn</span><span class="xs mu">đã tóm tắt 6 tin nhắn</span></div><div class="sm" style="line-height:1.4">Chào chị Trang, em xin lỗi vì sự cố. Em đã ghi nhận lỗi đường may và chuyển yêu cầu hoàn tiền tới người phụ trách…</div></div>' +
      '<div class="r g1 nosh">' + ['#c9a07a', '#9b7a5a', '#b88c6a'].map(function (c, i) { return '<div class="rel" style="width:4.2em;height:3.2em;border-radius:.6em;background:linear-gradient(135deg,' + c + ',#6d5239);overflow:hidden"><i class="abs" style="left:20%;right:20%;top:46%;height:2px;background:#fff;opacity:.7;transform:rotate(-8deg)"></i><span class="abs xs b" style="left:.3em;bottom:.2em;color:#fff;font-size:.55em">ảnh ' + (i + 1) + '</span></div>'; }).join('') + '<div class="f1 card sm c jc" style="padding:.4em .7em;line-height:1.3"><b>Đơn VN-88213 · 3.420.000đ</b><span class="xs mu">Giao 08/12 · thanh toán thẻ</span></div></div>' +
      '<div class="c g1 nosh" style="padding:.2em 0">' + ['Đã kiểm tra đơn hàng và lịch sử giao', 'Đã xác minh ảnh lỗi đường may', 'Đã đối chiếu chính sách đổi trả'].map(function (t) { return '<div class="r ac g1 sm"><span class="ck on" style="width:1.1em;height:1.1em;font-size:.7em">✓</span>' + t + '</div>'; }).join('') + '</div>' +
      '<div class="f1"></div><div class="card c g1 nosh" style="background:#fff7e0;border:1.5px solid #f4cf93"><div class="r ac g1"><span style="font-size:1.1em">⚠️</span><b class="sm" style="color:#946a00">Cần người có quyền quyết định</b></div><div class="xs" style="line-height:1.4;color:#5b4a1a">Hoàn tiền trên 2.000.000đ và khách VIP vượt quyền của agent.</div>' +
      '<div class="r ac g2" style="margin-top:.2em">' + av('LT', '#2da07a', true) + '<div class="f1 xs"><b>Lê Thu</b> · Trưởng CSKH · đang trực</div><span class="btn a sq">Chuyển ca khó →</span></div></div></div></div>');
  };

  /* ---------------- W55 · buồng duyệt ưu đãi ---------------- */

  M.w55 = function () {
    function q(t, sub, st, c, on) {
      return '<div class="c g1" style="padding:.55em .65em;border-radius:.7em;background:' + (on ? '#f1efff' : '#fff') + ';border:1px solid ' + (on ? '#5b4bdb' : '#ececf3') + '"><div class="sm b ell">' + t + '</div><div class="r ac jb"><span class="xs mu">' + sub + '</span>' + pill(st, c) + '</div></div>';
    }
    function rule(ok, t, v) { return '<div class="r ac g2" style="padding:.32em 0"><span class="ck ' + (ok ? 'on' : 'no') + '" style="width:1.1em;height:1.1em;font-size:.8em">' + (ok ? '✓' : '✕') + '</span><span class="f1 sm">' + t + '</span><b class="sm num" style="color:' + (ok ? '#1d7a3c' : '#b3261e') + '">' + v + '</b></div>'; }
    function stepn(t, st) { var c = st === 'ok' ? '#1d9a52' : st === 'cur' ? '#5b4bdb' : '#c5c5d2'; return '<div class="f1 c g1"><div style="height:.4em;border-radius:.3em;background:' + c + '"></div><div class="xs b" style="color:' + c + '">' + t + '</div></div>'; }
    return mx('', '<div class="r f1" style="background:#f5f5f9;min-height:0">' +
      '<div class="c nosh g1" style="width:34%;padding:.9em;border-right:1px solid #e6e6ee;min-height:0;overflow:hidden"><div class="r ac jb"><div class="h3">Chờ duyệt</div>' + pill('3', 'y') + '</div>' +
      q('Combo Tết −30%', 'Marketing · 20–31/12', 'Chờ duyệt', 'y', 1) + q('Mua 2 tặng 1 serum', 'Online · 15–20/12', 'Chờ duyệt', 'y') + q('Freeship cuối tuần', 'Toàn hệ thống', 'Đã duyệt', 'g') + q('Voucher 200k', 'Khách cũ', 'Đã trả lại', 'rd') + q('Flash sale 12.12', 'Sàn TMĐT', 'Đã duyệt', 'g') + q('Quà sinh nhật', 'Hội viên', 'Đã duyệt', 'g') + '</div>' +
      '<div class="c f1 g2" style="padding:1em 1.1em;min-width:0;min-height:0;background:#fff"><div class="r ac jb nosh"><div><div class="up xs mu">Ưu đãi #O-188</div><div class="h2" style="font-size:1.35em">Combo Tết −30%</div></div>' + pill('Chờ Tài chính', 'y') + '</div>' +
      '<div class="r g2 f1" style="min-height:0"><div class="c f1" style="min-width:0">' +
      '<div class="r nosh g1" style="margin-bottom:.6em">' + stepn('Marketing', 'ok') + stepn('Tài chính', 'cur') + stepn('Giám đốc', 'wait') + '</div>' +
      rule(0, 'Biên lợi nhuận (cần ≥ 20%)', '14%') + rule(1, 'Ngân sách khuyến mãi', '80 / 120 tr') + rule(1, 'Thời gian hiệu lực', '20–31/12') + rule(1, 'Không trùng ưu đãi khác', 'Đạt') + rule(1, 'Giới hạn 1 lần mỗi khách', 'Đạt') + rule(1, 'Tồn kho đủ cho 1.200 combo', 'Đạt') + rule(1, 'Kênh áp dụng', 'Web, Zalo') + '<div class="r g2 xs mu" style="padding-top:.3em"><span>Dự kiến doanh thu <b style="color:#17171f">412 tr</b></span><span>Lợi nhuận <b style="color:#b3261e">58 tr</b></span></div>' +
      '<div class="f1"></div><div class="card c g1 nosh" style="background:#fffaf0;border-color:#f4cf93"><div class="xs mu up">Ghi chú gửi lại</div><div class="sm" style="line-height:1.4">Biên thấp hơn ngưỡng. Giảm còn 25% hoặc giới hạn 500 combo.</div></div></div>' +
      '<div class="c f1 g1" style="min-width:0;min-height:0"><div class="rel f1" style="background:linear-gradient(160deg,#c24b2a,#7a1f12);border-radius:.9em;overflow:hidden;color:#fff;padding:.9em;min-height:0"><div class="up xs" style="opacity:.85">Combo Tết</div><div class="serif" style="font-size:2.6em;line-height:.95;margin-top:.15em">−30%</div><div class="xs" style="opacity:.85;margin-top:.3em;max-width:12em;line-height:1.35">Bộ quà 3 sản phẩm · quà tặng kèm</div><div class="abs" style="right:.7em;bottom:.7em;width:36%;aspect-ratio:1">' + svg('120 120', '<circle cx="60" cy="60" r="50" fill="#ffd9a0" opacity=".25"/><rect x="32" y="50" width="56" height="48" rx="6" fill="#ffd9a0"/><rect x="28" y="38" width="64" height="16" rx="4" fill="#f2b872"/><rect x="56" y="38" width="8" height="60" fill="#b4553a"/><path d="M60 38 C44 22 34 34 50 38Z M60 38 C76 22 86 34 70 38Z" fill="#b4553a"/>', 'xMidYMid meet') + '</div></div></div></div>' +
      '<div class="r g2 nosh"><span class="btn sq ghost f1" style="color:#1d7a3c;opacity:.5">Duyệt</span><span class="btn a sq f1">Trả lại để sửa</span></div></div></div>');
  };

  /* ---------------- W44 · bản tin sáng theo lịch (ô rộng) ---------------- */

  M.w44 = function () {
    function row(t, v, d, c, vals) {
      return '<div class="r ac jb g2" style="padding:.55em 0;border-bottom:1px solid #efeff4"><div class="f1"><div class="xs mu">' + t + '</div><div class="b num" style="font-size:1.35em;line-height:1.1">' + v + '</div></div><div style="width:5.5em;height:2em">' + svg('100 40', lineChart(vals, c, 100, 40, { min: Math.min.apply(null, vals) - 4, max: Math.max.apply(null, vals) + 4 }).replace(/<line[^>]*\/>/g, ''), 'none') + '</div><b class="sm num" style="color:' + c + ';min-width:3.8em;text-align:right">' + d + '</b></div>';
    }
    function news(t, src, time) { return '<div style="padding:.55em 0;border-bottom:1px solid #efeff4"><div class="sm sb" style="line-height:1.35">' + t + '</div><div class="r ac g1 xs mu" style="margin-top:.2em"><span class="pill gr">' + src + '</span>' + time + '</div></div>'; }
    return mx('wide', '<div class="c f1" style="background:#fff;padding:.9em 1.4em;gap:.7em;min-height:0">' +
      '<div class="r ac jb nosh"><div><div class="up xs mu">Northwind · Bản tin sáng</div><div class="h2">Thứ Sáu, 12/12/2026</div></div><div class="r ac g2"><span class="r ac g1 xs b" style="background:#e2f5e8;color:#1d7a3c;padding:.4em .9em;border-radius:2em"><span class="dot"></span>Chạy theo lịch 07:00 hằng ngày</span><div class="xs mu rt" style="line-height:1.35">Lần chạy #214<br>Tạo lúc 07:00:12 · 7 nguồn</div></div></div>' +
      '<div class="r f1 g3" style="min-height:0"><div class="c f1" style="min-width:0;min-height:0"><div class="up xs mu nosh">Số liệu hôm qua</div>' + row('Doanh thu', '412 triệu', '▲ 6,2%', '#1d8a4c', [30, 34, 32, 38, 41, 44]) + row('Đơn hàng', '1.086', '▲ 3,1%', '#1d8a4c', [20, 22, 21, 25, 24, 27]) + row('Khách quay lại', '31%', '▼ 1,4đ', '#d6372c', [40, 38, 41, 37, 35, 33]) + row('Tồn kho SKU-204', '38 cái', '▼ 62%', '#d6372c', [60, 52, 44, 30, 22, 12]) + row('Chi phí quảng cáo', '38 triệu', '▲ 9,4%', '#1d8a4c', [20, 24, 23, 27, 29, 31]) + '</div>' +
      '<div class="c f1" style="min-width:0;min-height:0"><div class="up xs mu nosh">Tin đáng chú ý</div>' + news('Đối thủ Nexa tung combo 2 gói giá 329.000đ từ hôm nay', 'nexa-coffee.vn', '06:40') + news('Phí giao hàng nhanh nội thành tăng 8% từ 15/12', 'Báo logistics', '06:15') + news('Từ khóa “cà phê rang xay” tăng 22% lượt tìm trong tuần', 'Search Console', '07:00') + news('Đơn hoàn tăng nhẹ ở nhóm áo khoác, 3 SKU cần xem', 'Hệ thống đơn hàng', '06:58') + news('Lịch khuyến mãi sàn: 15/12 mở đăng ký ưu đãi cuối năm', 'Thông báo sàn', '06:30') + '</div>' +
      '<div class="c f1 g2" style="min-width:0;min-height:0;background:linear-gradient(160deg,#2b2160,#17171f);color:#fff;border-radius:1em;padding:1em 1.1em"><div class="up xs" style="color:#b8abf3">Cần bạn quyết định · trước 10:00</div><div class="b" style="font-size:1.15em;line-height:1.25">SKU-204 chỉ còn đủ bán 1 ngày. Có nên tạm dừng quảng cáo?</div><div class="xs" style="opacity:.75;line-height:1.4">Nếu giữ nguyên, hết hàng lúc 14:00 và tuần trước đã mất 37% doanh thu vì cùng lý do.</div><div class="f1 rel" style="min-height:0"><div class="abs" style="inset:0;display:flex;align-items:flex-end;gap:.35em">' + [90, 78, 66, 52, 38, 24, 12].map(function (h, i) { return '<div class="f1 c ae" style="height:100%"><i style="display:block;height:' + h + '%;border-radius:.2em .2em 0 0;background:' + (i > 4 ? '#ff7b70' : '#8d7be8') + '"></i></div>'; }).join('') + '</div></div><div class="xs" style="opacity:.6">Tồn kho 7 ngày gần nhất · nguồn: kho hàng, 06:58</div><div class="r g1"><span class="btn sq a f1" style="justify-content:center">Tạm dừng quảng cáo</span><span class="btn sq ghost f1" style="color:#fff;justify-content:center">Giữ nguyên</span></div></div></div></div>');
  };

  /* ---------------- W37 · giao việc bằng giọng nói → phiếu nhận việc (ô rộng) ---------------- */

  M.w37 = function () {
    var wave = '', i;
    for (i = 0; i < 46; i++) wave += '<i style="display:block;width:.28em;height:' + (14 + Math.abs(Math.sin(i * 1.3) * 52 + Math.cos(i * .5) * 26)) + '%;border-radius:.15em;background:' + (i < 30 ? '#a48be0' : '#4a3f6b') + '"></i>';
    function crit(t, on) { return '<div class="r ac g2" style="padding:.34em 0"><span class="ck on">✓</span><span class="sm sb">' + t + '</span></div>'; }
    function fld(k, v) { return '<div style="min-width:0"><div class="xs mu up">' + k + '</div><div class="sb" style="line-height:1.25">' + v + '</div></div>'; }
    return mx('wide', '<div class="r f1 g3" style="background:#f5f5f9;padding:1.2em 1.5em;min-height:0;align-items:stretch">' +
      '<div class="c g2" style="width:38%;min-width:0;min-height:0"><div class="up xs mu nosh">Giọng nói của bạn</div><div class="c f1 jc g2" style="background:#17171f;color:#fff;border-radius:1.1em;padding:1.1em;min-height:0">' +
      '<div class="r ac g2"><span style="width:3em;height:3em;border-radius:50%;background:#a48be0;color:#17171f;display:flex;align-items:center;justify-content:center;padding-left:.15em">▶</span><div class="r ac f1" style="gap:.14em;height:3em">' + wave + '</div><span class="xs mono">0:09</span></div>' +
      '<div class="serif" style="font-size:1.35em;line-height:1.3">“Làm landing cho serum mới, khách nữ 25–35, ngân sách 20 triệu, xong trước thứ Sáu.”</div><div class="r wrap g1" style="margin-top:.2em">' + ['Mục tiêu: bán serum', 'Khách: nữ 25–35', 'Ngân sách: 20 triệu', 'Hạn: thứ Sáu'].map(function (t) { return '<span class="pill" style="background:#2a2036;color:#d9c7ee">' + t + '</span>'; }).join('') + '</div><div class="xs" style="opacity:.6">Chuyển thành văn bản và trích thông tin tự động · 08:02</div></div></div>' +
      '<div class="c jc ac nosh" style="color:#7b6cf0"><div style="font-size:2.4em;font-weight:700;line-height:1">→</div></div>' +
      '<div class="card c f1 g2" style="min-width:0;min-height:0;padding:1.1em 1.3em;box-shadow:0 .8em 2.4em rgba(23,23,31,.12)"><div class="r ac jb nosh"><div><div class="up xs" style="color:#5b4bdb">Phiếu nhận việc</div><div class="h2">#T-0412 · Landing serum mới</div></div>' + pill('Đã nhận 08:02', 'g') + '</div>' +
      '<div class="r g3 nosh" style="display:grid;grid-template-columns:repeat(4,1fr);padding:.5em 0;border-top:1px solid #efeff4;border-bottom:1px solid #efeff4">' + fld('Mục tiêu', 'Bán serum mới') + fld('Khách hàng', 'Nữ 25–35 tuổi') + fld('Ngân sách', '20.000.000đ') + fld('Hạn', 'Thứ Sáu 12:00') + '</div>' +
      '<div class="f1 c" style="min-height:0"><div class="xs mu up" style="margin-bottom:.2em">Tiêu chí nhận kết quả</div>' + crit('Landing chạy được trên điện thoại') + crit('Giá và liên kết khớp bảng giá') + crit('Có nút mua và biểu mẫu để lại thông tin') + crit('Bạn xem và duyệt trước khi công bố') + '</div>' +
      '<div class="r ac g1 nosh">' + ['Nhận brief', 'Soạn nội dung', 'Dựng trang', 'Kiểm lỗi', 'Bạn duyệt'].map(function (t, i) { return '<div class="f1 c g1"><div style="height:.4em;border-radius:.3em;background:' + (i < 1 ? '#1d9a52' : i < 4 ? '#b8abf3' : '#17171f') + '"></div><div class="xs sb">' + t + '</div></div>'; }).join('') + '</div>' +
      '<div class="r ac jb xs mu nosh"><span class="r ac g1">' + av('N', '#5b4bdb', true) + 'Phụ trách: <b style="color:#17171f">Nexa Agent</b></span><span>Duyệt: <b style="color:#17171f">Bạn</b></span></div></div></div>');
  };


  /*__MORE__*/
})();
