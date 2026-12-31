// ĐỒ VẬT chen vào phim, vẽ bằng mã, gốc ở giữa, cao khoảng 420. chu: chữ ghi trên đồ vật (có thể bỏ)
const chuVua = (g, s, x, y, rong, co_, f, w = 900) => { g.font = CHU(co_, w); const d = g.measureText(s).width; if (d > rong) g.font = CHU(co_ * rong / d, w); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = f; g.fillText(s, x, y); };
const rectDo = (g, x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
const DO = {
  'điện thoại': (g, c, t) => { const s_ = c || '', pin = s_.match(/(\d{1,3})\s*%/), nong = /NÓNG|nóng/.test(s_), op = /ỐP|ốp/.test(s_);
    if (op) duong(g, 'M-128 -248Q-128 -272 -104 -272L104 -272Q128 -272 128 -248L128 248Q128 272 104 272L-104 272Q-128 272 -128 248Z', '#e07b39', 13);
    duong(g, 'M-112 -232Q-112 -258 -86 -258L86 -258Q112 -258 112 -232L112 232Q112 258 86 258L-86 258Q-112 258 -112 232Z', '#23242b', 11);
    duong(g, 'M-94 -222L94 -222L94 216L-94 216Z', nong ? '#fff1e2' : '#f7fbff', 5);
    if (/GHI ÂM/i.test(s_)) { const k = .5 + .5 * Math.sin(t * 6); elip(g, 0, -90, 46, 46, '#d3222f', 7); g.globalAlpha = .25 + .3 * k; elip(g, 0, -90, 62 + 12 * k, 62 + 12 * k, '#d3222f'); g.globalAlpha = 1; for (let i = -6; i <= 6; i++) { const h = 12 + 40 * Math.abs(Math.sin(t * 9 + i * 1.7)); g.fillStyle = '#d3222f'; g.fillRect(i * 13 - 4, 40 - h, 8, h * 2); } }
    else if (pin) { const v = Math.min(100, +pin[1]), mau = v < 25 ? '#d3222f' : v < 60 ? '#e8a13a' : '#2f9e5f';
      duong(g, 'M-58 -168h116v190h-116z', '#fff', 9); duong(g, 'M-24 -196h48v28h-48z', '#3a4654', 7);
      g.fillStyle = mau; g.fillRect(-46, 10 - 166 * v / 100, 92, 166 * v / 100);
      duong(g, 'M8 -150L-26 -58h34L-12 8L40 -96H6Z', '#ffd93b', 7);
      chuVua(g, v + '%', 0, 84, 170, 72, mau); chuVua(g, 'PIN', 0, 150, 150, 40, '#5a7690'); }
    else if (/KIỂU MUỐN THỬ/i.test(s_)) { duong(g, 'M-62 -168L62 -168L68 6L40 6L36 -70L-36 -70L-40 6L-68 6Z', '#a9713f', 7); elip(g, 0, -92, 46, 58, '#fdf3e6', 6); duong(g, 'M-62 -116Q-52 -176 0 -174Q52 -176 62 -116Q30 -142 0 -140Q-30 -142 -62 -116Z', '#a9713f', 6); elip(g, -18, -96, 6, 8, DEN); elip(g, 18, -96, 6, 8, DEN); co(g, -18, -58, 0, -46, 18, -58, 7, '#b3162a'); duong(g, 'M-52 6L52 6L64 108L-64 108Z', '#2f6fbf', 6); chuVua(g, '2 NĂM TRƯỚC', 0, 138, 168, 34, '#c8202c'); }
    else { elip(g, 0, -80, 48, 48, '#cfe3f5', 6); elip(g, 0, -92, 17, 17, '#5a7690'); g.fillStyle = '#5a7690'; g.beginPath(); g.arc(0, -46, 29, Math.PI, 0); g.fill(); elip(g, -48, 60, 27, 27, '#d3222f', 5); elip(g, 48, 60, 27, 27, '#3aa35b', 5); }
    if (nong) for (const x of [-64, 0, 64]) { const yy = -286 - ((t * 46 + x) % 30); co(g, x, yy + 34, x - 14, yy + 16, x, yy, 9, '#e0485a'); }
    if (/SẠC/.test(s_)) { duong(g, 'M-34 252h68v14h-68z', '#111', 4); duong(g, 'M-26 262h52v58h-52z', '#23283a', 7); co(g, 0, 320, -60, 380, -130, 400, 20, '#3a4654'); } // đầu cắm cáp vào cổng đáy máy khi đang sạc
    if (/ƯỚT|ướt/.test(s_)) for (const [x,y] of [[-64,-120],[58,-60],[-40,60],[70,130]]) duong(g, `M${x} ${y}q16 28 0 42q-16 -14 0 -42Z`, '#35b6e8', 5); // giọt nước trên thân máy ướt
    if (/MÁT|mát/.test(s_)) { elip(g, 66, -196, 34, 34, '#2f9e5f', 6); chuVua(g, '✓', 66, -194, 52, 48, '#fff'); }
    if (s_ && !pin) chuVua(g, s_, 0, 168, 172, 32, DEN); },
  'ti vi': (g, c, t) => { duong(g, 'M-250 -165h500v320h-500z', '#4b4f58', 12); duong(g, 'M-222 -138h390v266h-390z', '#9fd6ee', 8); elip(g, 209, -90, 19, 19, '#c9ced8', 6); elip(g, 209, -36, 19, 19, '#c9ced8', 6); duong(g, 'M-90 -165L-150 -240M60 -165L120 -240', 0, 9); duong(g, 'M-170 155L-190 200M170 155L190 200', 0, 13); duong(g, 'M-222 66h390v62h-390z', '#d3222f', 6); chuVua(g, c || 'TIN NÓNG', -27, 98, 360, 44, '#fff'); elip(g, -27, -44, 50, 48, '#fdf3e6', 6); elip(g, -45, -50, 6, 6, DEN); elip(g, -9, -50, 6, 6, DEN); elip(g, -27, -22, 12, 5 + 7 * Math.abs(Math.sin(t * 11)), '#5d1420', 4); duong(g, 'M-94 66Q-88 16 -27 12Q34 16 40 66Z', '#23283a', 6); },
  'tiền': (g, c, t) => { for (const [x, y, r] of [[-120, 70, -.2], [105, 82, .16], [-10, 20, -.05]]) { g.save(); g.translate(x, y); g.rotate(r); for (let i = 5; i >= 0; i--) duong(g, `M-140 ${-60 + i * 11}h280v110h-280z`, i ? '#a8d3a0' : '#c9e8bf', 6); elip(g, 0, -5, 34, 34, '#7cba74', 5); g.restore(); } if (c) { g.save(); g.translate(0, -140); g.rotate(-.05); g.font = CHU(74); vien(g, c, 0, 0, Math.min(74, 74 * 480 / g.measureText(c).width), '#ffd93b', 20); g.restore(); } },
  'giấy tờ': (g, c) => { duong(g, 'M-160 -225L110 -225L165 -170L165 225L-160 225Z', '#fffdf6', 10); duong(g, 'M110 -225L110 -170L165 -170Z', '#e8dfcd', 8); chuVua(g, c || 'HỢP ĐỒNG', 0, -128, 280, 46, '#c8202c'); for (let i = 0; i < 6; i++) co(g, -122, -70 + i * 34, 0, -73 + i * 34, i % 3 === 2 ? 40 : 122, -70 + i * 34, 8, '#8b8578'); elip(g, 88, 165, 42, 42, 0, 0); g.lineWidth = 7; g.strokeStyle = '#c8202c'; g.beginPath(); g.arc(88, 160, 40, 0, TAU); g.stroke(); co(g, -118, 176, -80, 130, -30, 176, 8, '#2f4a7a'); },
  'giấy xé': (g, c, t) => { const k = Math.min(1, t * 2.4); for (const s of [-1, 1]) { g.save(); g.translate(s * (14 + 86 * k), 30 * k); g.rotate(s * .22 * k); duong(g, s < 0 ? 'M-165 -215L-6 -215L-22 -150L4 -90L-20 -20L6 40L-16 110L2 160L-10 215L-165 215Z' : 'M165 -215L-6 -215L-22 -150L4 -90L-20 -20L6 40L-16 110L2 160L-10 215L165 215Z', '#fffdf6', 10); for (let i = 0; i < 6; i++) co(g, s * 130, -110 + i * 44, s * 80, -112 + i * 44, s * 34, -110 + i * 44, 8, '#8b8578'); g.restore(); } },
  'gói hàng': (g, c) => { duong(g, 'M-185 -120h370v250h-370z', '#c99a5b', 11); duong(g, 'M-185 -120L-120 -185h370L185 -120Z', '#dcb57e', 11); duong(g, 'M185 -120L250 -185v250L185 130Z', '#b5854a', 11); duong(g, 'M-28 -185h56v315h-56z', '#e8dcc4', 6); duong(g, 'M-150 -60h150v105h-150z', '#fffdf6', 7); chuVua(g, c || 'GIAO HÀNG', -75, -18, 138, 34, '#c8202c'); for (let i = 0; i < 3; i++) co(g, -132, 12 + i * 14, -75, 10 + i * 14, -20, 12 + i * 14, 6, '#8b8578'); },
  'hộp quà': g => { duong(g, 'M-160 -60h320v240h-320z', '#c8202c', 11); duong(g, 'M-184 -118h368v66h-368z', '#e0394a', 11); duong(g, 'M-32 -118h64v298h-64z', '#ffd24a', 8); duong(g, 'M0 -122C-50 -220 -150 -214 -128 -156C-112 -124 -50 -120 0 -122C50 -220 150 -214 128 -156C112 -124 50 -120 0 -122Z', '#ffd24a', 9); },
  'nhẫn': (g, c, t) => { g.lineWidth = 50; g.strokeStyle = DEN; g.beginPath(); g.arc(0, 70, 118, 0, TAU); g.stroke(); g.lineWidth = 30; g.strokeStyle = '#ffcf33'; g.stroke(); duong(g, 'M-72 -118L-42 -168L42 -168L72 -118L0 -34Z', '#bfeaff', 9); duong(g, 'M-72 -118L72 -118M-26 -118L0 -34L26 -118L0 -168Z', 0, 6); const k = 26 + 12 * Math.sin(t * 7); duong(g, `M104 -200L112 ${-200 - k}L120 -200L${120 + k} -192L120 -184L112 ${-184 + k}L104 -184L${104 - k} -192Z`, '#fff', 4); },
  'thẻ đen': (g, c) => { g.save(); g.rotate(-.1); duong(g, 'M-230 -140Q-230 -160 -210 -160L210 -160Q230 -160 230 -140L230 130Q230 150 210 150L-210 150Q-230 150 -230 130Z', '#1b1b20', 11); duong(g, 'M-190 -70h72v54h-72z', '#ffcf33', 6); chuVua(g, c || 'THẺ VIP', 40, 88, 330, 56, '#ffcf33'); g.restore(); },
  'ô tô': g => { duong(g, 'M-270 40C-280 -20 -220 -36 -170 -44L-104 -118Q-90 -132 -60 -132L70 -132Q96 -132 114 -114L172 -46C240 -40 276 -20 270 40L262 78L-262 78Z', '#1f2126', 11); duong(g, 'M-138 -46L-86 -106L-8 -106L-8 -46ZM14 -106L66 -106Q80 -106 90 -94L134 -46L14 -46Z', '#a9d4ea', 7); [-150, 154].forEach(x => { elip(g, x, 80, 56, 56, '#17130f', 8); elip(g, x, 80, 28, 28, '#cfd4dc', 6); }); elip(g, 250, 4, 15, 18, '#ffe27a', 5); duong(g, 'M-262 -6h22v26h-24z', '#d3222f', 5); },
  'cốc nước': (g, c) => { duong(g, 'M-104 -170L104 -170L78 200L-78 200Z', '#e8f6fc', 11); duong(g, 'M-94 -70L94 -70L74 188L-74 188Z', c === 'cam' || /CAM/i.test(c || '') ? '#ffab3d' : '#8fd0f5', 7); co(g, -66, -120, -62, 20, -50, 140, 13, 'rgba(255,255,255,.85)'); if (c) chuVua(g, c, 0, 60, 140, 40, DEN); },
  'thuốc': (g, c) => { duong(g, 'M-86 -120h172v300q0 24 -24 24h-124q-24 0 -24 -24z', '#e58a2e', 11); duong(g, 'M-104 -190h208v72h-208z', '#fff', 11); duong(g, 'M-86 -40h172v150h-172z', '#fffdf6', 7); chuVua(g, c || 'THUỐC', 0, 36, 150, 42, '#c8202c'); },
  'lịch': (g, c) => { duong(g, 'M-190 -200h380v400h-380z', '#fffdf6', 11); duong(g, 'M-190 -200h380v110h-380z', '#c8202c', 11); [-100, 100].forEach(x => duong(g, `M${x} -226v52`, 0, 16)); chuVua(g, 'LỊCH', 0, -142, 200, 60, '#fff'); chuVua(g, c || 'HÔM NAY', 0, 50, 330, 120, DEN); },
  'đồng hồ': (g, c, t) => { elip(g, 0, 0, 200, 200, '#fffdf6', 14); for (let i = 0; i < 12; i++) { const k = i * TAU / 12; elip(g, Math.sin(k) * 164, Math.cos(k) * 164, i % 3 ? 6 : 12, i % 3 ? 6 : 12, DEN); } g.lineCap = 'round'; for (const [k, l, w] of [[t * 9, 128, 11], [t * .75 + 1, 84, 17]]) { g.lineWidth = w; g.strokeStyle = DEN; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(k) * l, -Math.cos(k) * l); g.stroke(); } elip(g, 0, 0, 14, 14, '#c8202c', 5); },
  'tim vỡ': (g, c, t) => { const k = Math.min(1, t * 2); for (const s of [-1, 1]) { g.save(); g.translate(s * 26 * k, 10 * k); g.rotate(s * .1 * k); duong(g, s < 0 ? 'M0 -96C-40 -190 -190 -180 -190 -50C-190 60 -70 130 0 200L-22 120L18 60L-24 0L14 -50Z' : 'M0 -96C40 -190 190 -180 190 -50C190 60 70 130 0 200L-22 120L18 60L-24 0L14 -50Z', '#d3222f', 11); g.restore(); } },
  'vé tàu': (g, c) => { g.save(); g.rotate(-.06); duong(g, 'M-240 -110h480v220h-480z', '#fff6df', 11); duong(g, 'M-240 -110h480v62h-480z', '#2f6f8f', 8); chuVua(g, 'VÉ TÀU', -110, -79, 220, 42, '#fff'); for (let y = -88; y <= 88; y += 22) elip(g, 128, y, 8, 8, '#f4ead2', 4); chuVua(g, c || 'CHUYẾN CUỐI', -58, 2, 330, 52, '#c8202c'); co(g, -200, 52, -58, 48, 84, 52, 7, '#8b8578'); co(g, -200, 82, -58, 78, 40, 82, 7, '#8b8578'); elip(g, 188, 0, 34, 34, 0, 0); g.lineWidth = 7; g.strokeStyle = '#2f6f8f'; g.beginPath(); g.arc(188, 0, 32, 0, TAU); g.stroke(); chuVua(g, 'GA', 188, 0, 52, 34, '#2f6f8f'); g.restore(); },
  'tấm ảnh': (g, c) => { g.save(); g.rotate(-.04); duong(g, 'M-170 -210h340v420h-340z', '#fffdf6', 11); duong(g, 'M-142 -182h284v300h-284z', '#bfe0f2', 7); elip(g, -70, -118, 34, 34, '#ffd93b', 5); duong(g, 'M-142 118L-50 -20L30 70L84 -6L142 118Z', '#7fb069', 6); elip(g, -44, 18, 30, 30, '#fdf3e6', 6); elip(g, 42, 30, 24, 24, '#fdf3e6', 6); duong(g, 'M-82 118Q-76 56 -44 52Q-12 56 -6 118ZM12 118Q16 70 42 66Q68 70 72 118Z', '#2f62b0', 6); chuVua(g, c || 'ẢNH CŨ', 0, 166, 280, 44, DEN); g.restore(); },
  'nửa ảnh': (g, c) => { g.save(); g.rotate(.05); duong(g, 'M-60 -210h230v420h-230L-34 120L-66 40L-30 -40L-62 -120Z', '#fffdf6', 11); duong(g, 'M-34 -182h176v300h-176L-12 96L-38 30L-8 -46L-36 -118Z', '#bfe0f2', 7); elip(g, 92, -118, 30, 30, '#ffd93b', 5); duong(g, 'M-20 118L52 6L96 62L142 118Z', '#7fb069', 6); elip(g, 42, 30, 24, 24, '#fdf3e6', 6); duong(g, 'M12 118Q16 70 42 66Q68 70 72 118Z', '#c65b6b', 6); chuVua(g, c || 'NỬA ẢNH', 52, 166, 190, 40, DEN); g.restore(); },
  'thẻ nhớ': (g, c, t) => { g.save(); g.rotate(-.08); duong(g, 'M-130 -190h190l70 70v310h-260z', '#23283a', 11); duong(g, 'M60 -190v70h70Z', '#3a4654', 8); for (let i = 0; i < 5; i++) duong(g, `M${-96 + i * 42} -150h26v64h-26z`, '#ffcf33', 5); elip(g, 0, 20, 52, 52, '#2f8f7a', 8); chuVua(g, 'AI', 0, 20, 80, 52, '#fff'); chuVua(g, c || 'KÝ ỨC', 0, 126, 220, 48, '#5ff2c8'); const k = .5 + .5 * Math.sin(t * 6); g.globalAlpha = .3 + .4 * k; elip(g, 92, -132, 13, 13, '#5ff2c8'); g.globalAlpha = 1; g.restore(); },
  'cuốn sách': (g, c) => { duong(g, 'M-170 -200h300q40 0 40 40v330q0 30 -30 30h-310z', '#2f62b0', 11); duong(g, 'M-140 -170h280v340h-280z', '#fffdf6', 7); duong(g, 'M-170 -200h34v400h-34z', '#24458c', 8); chuVua(g, c || 'SÁCH', 0, -92, 240, 58, '#c8202c'); for (let i = 0; i < 5; i++) co(g, -104, -24 + i * 38, 0, -28 + i * 38, 104, -24 + i * 38, 8, '#8b8578'); elip(g, 0, 132, 30, 30, '#ffcf33', 6); },
  'sách mở': (g, c, t) => { duong(g, 'M0 -170C-70 -196 -160 -196 -226 -168L-226 158C-160 130 -70 130 0 158C70 130 160 130 226 158L226 -168C160 -196 70 -196 0 -170Z', '#2f62b0', 11); duong(g, 'M0 -152C-64 -176 -146 -176 -204 -152L-204 140C-146 116 -64 116 0 140C64 116 146 116 204 140L204 -152C146 -176 64 -176 0 -152Z', '#fffdf6', 7); duong(g, 'M0 -152L0 140', 0, 7, '#cbbf9f'); for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) co(g, sd * 34, -104 + i * 38, sd * 104, -112 + i * 38, sd * 172, -100 + i * 38, 7, '#8b8578'); const k = (t % 2.6) / 2.6, ph = k < .5 ? mem(k * 2) : 1 - mem((k - .5) * 2), w = Math.cos(ph * Math.PI) * 196; duong(g, `M0 -152C${w * .35} -176 ${w * .75} -176 ${w} -152L${w} 140C${w * .75} 116 ${w * .35} 116 0 140Z`, 'rgba(255,250,230,.92)', 6); chuVua(g, c || 'ĐANG ĐỌC', 0, 196, 340, 42, '#c8202c'); },
  'kính lúp': (g, c, t) => { g.save(); g.rotate(-.5); elip(g, 0, -70, 150, 150, 'rgba(191,234,255,.55)', 16); elip(g, -52, -122, 34, 20, 'rgba(255,255,255,.8)'); duong(g, 'M-26 66h52l14 190q2 30 -28 30h-24q-30 0 -28 -30z', '#6b4a2f', 10); g.restore(); if (c) chuVua(g, c, 0, 196, 300, 42, DEN); },
  'chìa khóa': (g, c, t) => { g.save(); g.rotate(.5); elip(g, 0, -130, 84, 84, 0, 0); g.lineWidth = 30; g.strokeStyle = '#c9a227'; g.beginPath(); g.arc(0, -130, 70, 0, TAU); g.stroke(); g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -62); g.lineTo(0, 190); g.stroke(); duong(g, 'M0 110h74v36h-74zM0 168h56v34h-56z', '#c9a227', 7); g.restore(); if (c) chuVua(g, c, 0, 216, 300, 40, DEN); },
  'lá thư': (g, c) => { g.save(); g.rotate(-.05); duong(g, 'M-230 -140h460v300h-460z', '#fff6df', 11); duong(g, 'M-230 -140L0 40L230 -140', 0, 9); elip(g, 0, 44, 42, 42, '#c8202c', 7); chuVua(g, '✉', 0, 44, 60, 44, '#fff'); chuVua(g, c || 'THƯ', 0, 128, 340, 42, '#7a4a2a'); g.restore(); },
  'ngọc mưa': (g, c, t) => { const k = .5 + .5 * Math.sin(t * 5); g.globalAlpha = .22 + .2 * k; elip(g, 0, 0, 168 + 16 * k, 168 + 16 * k, '#8fd0f5'); g.globalAlpha = 1; elip(g, 0, 0, 132, 132, '#bfeaff', 11); elip(g, -42, -48, 34, 22, 'rgba(255,255,255,.9)', 0, -.5); duong(g, 'M-70 30C-30 -26 34 -30 74 18C38 8 -28 14 -70 30ZM-52 74C-16 34 42 34 66 66C28 52 -22 56 -52 74Z', '#5fa8d8', 6); for (const [x, y] of [[-96, -118], [104, -92], [88, 118]]) duong(g, `M${x} ${y}l8 26l26 8l-26 8l-8 26l-8 -26l-26 -8l26 -8z`, '#ffd93b', 4); if (c) chuVua(g, c, 0, 196, 320, 44, '#2f62b0'); },
  'bình nước': (g, c) => { duong(g, 'M-52 -190h104v44h-104z', '#8a6a45', 10); duong(g, 'M-118 -146C-150 -40 -128 120 -70 196Q0 224 70 196C128 120 150 -40 118 -146Q0 -176 -118 -146Z', '#b56545', 11); duong(g, 'M-118 -120Q0 -150 118 -120L112 -72Q0 -100 -112 -72Z', '#8fd0f5', 7); co(g, -70, -20, -84, 70, -52, 150, 12, 'rgba(255,255,255,.45)'); if (c) chuVua(g, c, 0, 84, 220, 44, '#fff6df'); },
  'sáo tre': (g, c, t) => { g.save(); g.rotate(-.7); duong(g, 'M-34 -220h68v440h-68z', '#d9b36a', 10); [-150, -40, 70, 180].forEach(y => duong(g, `M-34 ${y}h68`, 0, 8, '#a67c3a')); [-96, -8, 82].forEach(y => elip(g, 0, y, 13, 13, '#5a3d1e', 5)); duong(g, 'M34 150C96 176 116 226 96 272C76 232 52 206 34 196Z', '#c8202c', 7); g.restore(); if (c) chuVua(g, c, 0, 216, 320, 42, DEN); },
  'lá sen': (g, c) => { duong(g, 'M0 150C-170 120 -238 -20 -196 -150C-110 -196 -40 -128 0 -196C44 -128 116 -196 198 -148C240 -16 168 122 0 150Z', '#3f9e57', 11); for (let i = -3; i <= 3; i++) co(g, 0, 128, i * 44, 10, i * 58, -118 + Math.abs(i) * 22, 6, '#2f7a44'); elip(g, -72, -28, 22, 14, '#bfeaff', 5, -.4); elip(g, 66, 30, 16, 11, '#bfeaff', 5, .3); if (c) chuVua(g, c, 0, 196, 320, 42, '#2f7a44'); },
  'hộp nhạc': (g, c, t) => { duong(g, 'M-190 40h380v150h-380z', '#6b3a2a', 11); duong(g, 'M-190 40L-120 -110h300l-10 150z', '#8a5a3a', 10); elip(g, 30, -32, 62, 62, '#ffcf33', 8); for (let i = 0; i < 8; i++) { const k = t * 2 + i * TAU / 8; elip(g, 30 + Math.cos(k) * 44, -32 + Math.sin(k) * 44, 9, 9, '#6b3a2a'); } elip(g, 30, -32, 16, 16, '#6b3a2a', 5); duong(g, 'M190 90h70v26h-70zM252 76v54', '#c9a227', 9); chuVua(g, c || 'VT-404', 0, 116, 320, 52, '#ffd93b'); for (const [x, y, ph] of [[-150, -150, 0], [-60, -196, 2], [130, -170, 4]]) { const yy = y + Math.sin(t * 3 + ph) * 14; elip(g, x, yy, 17, 13, '#bfe0f2', 5, -.4); duong(g, `M${x + 15} ${yy - 4}v-56q26 4 30 26`, 0, 8, '#bfe0f2'); } },
  'đèn pin': (g, c, t) => { g.save(); g.rotate(-.5); const k = .5 + .5 * Math.sin(t * 4); g.globalAlpha = .16 + .1 * k; duong(g, 'M-46 -150L-170 -330h340L46 -150Z', '#ffe9a8', 0); g.globalAlpha = 1; duong(g, 'M-58 -150h116l-18 66h-80z', '#33414f', 10); elip(g, 0, -150, 58, 18, '#fff3c4', 8); duong(g, 'M-40 -84h80v250q0 26 -26 26h-28q-26 0 -26 -26z', '#23283a', 10); for (let i = 0; i < 4; i++) duong(g, `M-40 ${-30 + i * 46}h80`, 0, 7, '#4a5568'); elip(g, 0, -52, 13, 13, '#d3222f', 5); g.restore(); if (c) chuVua(g, c, 0, 216, 320, 42, DEN); },
  'hồ sơ quản thúc': (g, c) => { g.save(); g.rotate(-.05); duong(g, 'M-160 -210h320v420h-320z', '#23283a', 11); duong(g, 'M-160 -210h320v64h-320z', '#d3222f', 8); chuVua(g, 'QUẢN THÚC', 0, -178, 300, 44, '#fff'); elip(g, 0, -40, 74, 74, 0, 0); g.lineWidth = 9; g.strokeStyle = '#ffcf33'; g.beginPath(); g.arc(0, -40, 70, 0, TAU); g.stroke(); chuVua(g, '!', 0, -40, 60, 96, '#ffcf33'); chuVua(g, c || 'VT-404', 0, 76, 300, 56, '#fff'); for (let i = 0; i < 3; i++) co(g, -104, 132 + i * 34, 0, 128 + i * 34, 104, 132 + i * 34, 8, '#8a94a6'); g.restore(); },
  'ô che mưa': (g, c, t) => { g.save(); g.rotate(-.12); duong(g, 'M-240 30C-210 -150 -90 -230 0 -230C90 -230 210 -150 240 30C190 -6 150 -6 120 30C86 -8 42 -8 0 30C-42 -8 -86 -8 -120 30C-150 -6 -190 -6 -240 30Z', '#ffd93b', 11); duong(g, 'M0 -230L-120 30M0 -230L0 30M0 -230L120 30', 0, 7, '#d9a41e'); duong(g, 'M-8 -262h16v34h-16z', '#6b4a2f', 7); duong(g, 'M-7 28h14v150q0 44 -44 44q-40 0 -40 -38', 0, 15, '#6b4a2f'); for (const [x, y] of [[-196, 96], [-120, 140], [150, 110], [206, 64]]) { const yy = y + ((t * 90 + x) % 46); duong(g, `M${x} ${yy}q14 24 0 36q-14 -12 0 -36Z`, '#8fd0f5', 5); } g.restore(); if (c) chuVua(g, c, 0, 216, 320, 42, '#a67c1a'); },
  'hộp bút màu': (g, c) => { g.save(); g.rotate(-.05); const mau = ['#d3222f', '#e07b39', '#ffd93b', '#3aa35b', '#2f62b0', '#7a4a8c']; mau.forEach((m, i) => { const x = -125 + i * 50; duong(g, `M${x} -150L${x + 18} -206L${x + 36} -150v110h-36z`, m, 7); duong(g, `M${x + 8} -168h20l-10 -30z`, '#f4ead2', 5); }); duong(g, 'M-190 -60h380v230h-380z', '#2f8f7a', 11); duong(g, 'M-190 -60h380v56h-380z', '#25705e', 8); chuVua(g, c || 'BÚT MÀU', 0, 66, 330, 56, '#fff6df'); elip(g, 0, 136, 30, 30, '#ffd93b', 6); g.restore(); },
  'tờ phao': (g, c) => { g.save(); g.rotate(-.08); duong(g, 'M-150 -190h300v380h-300z', '#fff3c4', 10); chuVua(g, c || 'PHAO', 0, -128, 260, 54, '#c8202c'); for (let i = 0; i < 7; i++) co(g, -112, -66 + i * 36, 0, -69 + i * 36, i % 2 ? 60 : 112, -66 + i * 36, 7, '#7a6a45'); g.restore(); },
  'tờ giấy nháp': (g, c) => { g.save(); g.rotate(.04); duong(g, 'M-175 -205h350v410h-350z', '#fffdf6', 10); chuVua(g, c || 'GIẤY NHÁP', 0, -152, 310, 46, '#2f62b0'); for (let i = 0; i < 3; i++) { duong(g, `M-145 ${-104 + i * 96}h290v78h-290z`, 0, 6, '#8fd0f5'); co(g, -112, -66 + i * 96, -40, -72 + i * 96, 20, -62 + i * 96, 7, '#5a7690'); elip(g, 96, -66 + i * 96, 26, 26, 0, 0); g.lineWidth = 6; g.strokeStyle = '#c8202c'; g.beginPath(); g.arc(96, -66 + i * 96, 24, 0, TAU); g.stroke(); } g.restore(); },
  'thẻ dự thi': (g, c) => { g.save(); g.rotate(-.06); duong(g, 'M-220 -140h440v280h-440z', '#fffdf6', 11); duong(g, 'M-220 -140h440v64h-440z', '#2f62b0', 8); chuVua(g, 'THẺ DỰ THI', 0, -108, 380, 46, '#fff'); duong(g, 'M-190 -48h110v140h-110z', '#cfe3f5', 7); elip(g, -135, -6, 30, 30, '#fdf3e6', 6); duong(g, 'M-172 92Q-166 44 -135 40Q-104 44 -98 92Z', '#2f62b0', 6); chuVua(g, c || 'PHÒNG THI', 66, -16, 250, 48, '#c8202c'); for (let i = 0; i < 3; i++) co(g, -40, 40 + i * 34, 66, 36 + i * 34, 172, 40 + i * 34, 8, '#8b8578'); g.restore(); },
  'máy tính cầm tay': (g, c, t) => { g.save(); g.rotate(-.05); duong(g, 'M-120 -215h240v430h-240z', '#23283a', 11); duong(g, 'M-92 -182h184v92h-184z', '#cfe8c9', 7); chuVua(g, c || '12345', 0, -136, 170, 44, '#2b3a2b'); const mau = ['#e8ecf2', '#e8ecf2', '#e8ecf2', '#ffd93b']; for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) duong(g, `M${-92 + i * 50} ${-58 + r * 52}h38v36h-38z`, mau[i], 5); g.restore(); },
  'bài thi': (g, c) => { g.save(); g.rotate(.03); duong(g, 'M-165 -220h330v440h-330z', '#fffdf6', 10); chuVua(g, c || 'ĐỀ THI', 0, -162, 290, 54, '#c8202c'); duong(g, 'M-165 -118h330', 0, 7, '#c8202c'); for (let i = 0; i < 8; i++) co(g, -126, -72 + i * 36, 0, -75 + i * 36, i % 3 === 2 ? 30 : 126, -72 + i * 36, 8, '#8b8578'); elip(g, 104, 168, 38, 38, 0, 0); g.lineWidth = 7; g.strokeStyle = '#2f8f55'; g.beginPath(); g.arc(104, 168, 36, 0, TAU); g.stroke(); chuVua(g, '✓', 104, 168, 50, 48, '#2f8f55'); g.restore(); },
  'tờ đề thi': (g, c) => { g.save(); g.rotate(-.03); duong(g, 'M-170 -225h340v450h-340z', '#fffdf6', 10); duong(g, 'M-170 -225h340v78h-340z', '#c8202c', 8); chuVua(g, c || 'ĐÁP ÁN MÃ A', 0, -186, 310, 50, '#fff'); duong(g, 'M-170 -128h340', 0, 7, '#c8202c'); for (let i = 0; i < 7; i++) { chuVua(g, String(i + 1) + '.', -138, -78 + i * 42, 44, 34, '#2b3a55'); co(g, -104, -78 + i * 42, -20, -81 + i * 42, i % 3 === 2 ? 10 : 74, -78 + i * 42, 8, '#8b8578'); elip(g, 122, -78 + i * 42, 24, 24, 0, 0); g.lineWidth = 6; g.strokeStyle = '#2f8f55'; g.beginPath(); g.arc(122, -78 + i * 42, 22, 0, TAU); g.stroke(); chuVua(g, 'ABCD'[i % 4], 122, -78 + i * 42, 34, 32, '#2f8f55'); } g.restore(); },
  'phong bì đề dự phòng': (g, c) => { g.save(); g.rotate(-.04); duong(g, 'M-230 -145h460v290h-460z', '#e8c98a', 11); duong(g, 'M-230 -145L0 30L230 -145', 0, 9, '#8a6a3b'); duong(g, 'M-230 145L-70 10M230 145L70 10', 0, 7, '#b89468'); elip(g, 0, 18, 52, 52, '#c8202c', 7); elip(g, 0, 18, 26, 26, '#e85a6a', 4); chuVua(g, c || 'ĐỀ DỰ PHÒNG', 0, 112, 400, 48, '#6a4526'); g.restore(); },
  'thẻ công thức': (g, c) => { g.save(); g.rotate(-.05); duong(g, 'M-235 -150h470v300h-470z', '#fffdf6', 11); duong(g, 'M-235 -150h470v72h-470z', '#2f8f7a', 8); chuVua(g, c || 'ĐỌC - VẼ - KIỂM', 0, -114, 430, 50, '#fff'); const buoc = [['1', 'ĐỌC', '#2f62b0'], ['2', 'VẼ', '#e07b39'], ['3', 'KIỂM', '#2f8f55']]; buoc.forEach((b, i) => { const x = -148 + i * 148; duong(g, `M${x - 62} -48h124v168h-124z`, '#f4f8f4', 6, b[2]); elip(g, x, -6, 34, 34, b[2], 5); chuVua(g, b[0], x, -6, 44, 42, '#fff'); chuVua(g, b[1], x, 62, 110, 44, b[2]); }); g.restore(); },
  'thẻ mượn sách': (g, c) => { g.save(); g.rotate(-.06); duong(g, 'M-220 -140h440v280h-440z', '#fffdf6', 11); duong(g, 'M-220 -140h440v64h-440z', '#2f8f7a', 8); chuVua(g, 'THẺ MƯỢN SÁCH', 0, -108, 400, 44, '#fff'); duong(g, 'M-190 -48h104v140h-104z', '#d9f0e4', 7); duong(g, 'M-172 76l22 -84l22 84M-160 34h44', 0, 10, '#2f8f7a'); chuVua(g, c || 'MƯỢN TRUYỆN', 62, -18, 260, 46, '#c8202c'); for (let i = 0; i < 3; i++) co(g, -38, 38 + i * 34, 62, 34 + i * 34, 178, 38 + i * 34, 8, '#8b8578'); g.restore(); },
  'chồng truyện tranh': (g, c) => { const mau = ['#2f62b0', '#c8202c', '#2f8f7a', '#e07b39', '#7a4a8c']; mau.forEach((m, i) => { const y = 150 - i * 62, x = (i % 2 ? 16 : -16); duong(g, `M${x - 190} ${y}h380v56h-380z`, m, 9); duong(g, `M${x - 190} ${y}h44v56h-44z`, 'rgba(0,0,0,.22)', 6); duong(g, `M${x + 96} ${y + 10}h76v36h-76z`, '#fffdf6', 5); }); chuVua(g, c || 'TRUYỆN TRANH', 0, -196, 380, 52, '#2f62b0'); },
  'poster truyện': (g, c) => { g.save(); g.rotate(-.03); duong(g, 'M-180 -230h360v460h-360z', '#fff6df', 11); duong(g, 'M-180 -230h360v84h-360z', '#c8202c', 8); chuVua(g, c || 'TRUYỆN MỚI', 0, -188, 320, 52, '#fff'); elip(g, -66, -78, 34, 34, '#ffd93b', 6); duong(g, 'M-150 130L-58 -6L16 84L76 6L150 130Z', '#7fb069', 7); duong(g, 'M-120 130h240v66h-240z', '#2f62b0', 7); chuVua(g, 'ĐỌC THỬ NHÉ', 0, 163, 220, 40, '#fff'); g.restore(); },
  'thẻ thông tin truyện': (g, c) => { g.save(); g.rotate(-.04); duong(g, 'M-240 -155h480v310h-480z', '#fffdf6', 11); duong(g, 'M-240 -155h480v74h-480z', '#e07b39', 8); chuVua(g, 'THÔNG TIN TRUYỆN', 0, -118, 440, 48, '#fff'); chuVua(g, c || '1984 - 1995', 0, -38, 400, 58, '#c8202c'); for (let i=0;i<3;i++) co(g,-176,28+i*42,0,24+i*42,176,28+i*42,8,'#8b8578'); elip(g,-176,112,26,26,'#ffd93b',6); chuVua(g,'42 TẬP',30,112,300,48,'#2f62b0'); g.restore(); },
  'bản đồ hành trình': (g, c) => { g.save(); g.rotate(.03); duong(g, 'M-260 -175h520v350h-520z', '#f7e8bd', 11); duong(g,'M-260 -175l86 44l86 -44v350l-86 -44l-86 44zM86 -175l86 44l88 -44v350l-88 -44l-86 44z',0,6,'#c9a86a'); elip(g,-178,-92,42,42,'#ffd93b',6); duong(g,'M-230 110L-150 -10L-70 82L10 -42L92 66L178 -88L230 40L230 150L-230 150Z','#8fbf6f',7); co(g,-196,96,-110,10,-24,58,10,'#c8202c'); co(g,-24,58,62,-28,158,-70,10,'#c8202c'); for(const [x,y] of [[-196,96],[-24,58],[158,-70]]){elip(g,x,y,17,17,'#fff',6);elip(g,x,y,8,8,'#c8202c');} chuVua(g,c||'HÀNH TRÌNH',0,196,380,46,'#6a4526'); g.restore(); },
  'ốp điện thoại dày': (g, c) => { g.save(); g.rotate(-.06); duong(g, 'M-122 -238Q-122 -264 -96 -264L96 -264Q122 -264 122 -238L122 238Q122 264 96 264L-96 264Q-122 264 -122 238Z', '#e07b39', 13); duong(g, 'M-92 -208Q-92 -230 -70 -230L70 -230Q92 -230 92 -208L92 208Q92 230 70 230L-70 230Q-92 230 -92 208Z', '#c65b2a', 8); elip(g, -52, -172, 30, 30, '#8a3d16', 7); elip(g, -52, -172, 16, 16, '#3a4654', 5); for (let i = 0; i < 4; i++) duong(g, `M-92 ${-70 + i * 62}h184`, 0, 8, 'rgba(0,0,0,.18)'); chuVua(g, c || 'ỐP DÀY', 0, 92, 180, 46, '#fff6df'); g.restore(); },
  'củ sạc nhanh': (g, c, t) => { duong(g, 'M-52 -238h34v74h-34zM18 -238h34v74h-34z', '#8a94a6', 8); duong(g, 'M-118 -166Q-118 -196 -88 -196L88 -196Q118 -196 118 -166L118 6Q118 36 88 36L-88 36Q-118 36 -118 6Z', '#f4f6f8', 11); duong(g, 'M14 -150L-34 -62h40L-16 6L52 -104H10Z', '#ffd93b', 8); chuVua(g, c || 'SẠC NHANH', 0, -128, 210, 36, '#14546e'); const k = .5 + .5 * Math.sin(t * 6); g.globalAlpha = .35 + .4 * k; elip(g, 78, -156, 12, 12, '#2f9e5f'); g.globalAlpha = 1; co(g, 0, 36, -70, 96, -34, 168, 17, '#3a4654'); co(g, -34, 168, 30, 226, 92, 196, 17, '#3a4654'); duong(g, 'M78 168h58v44h-58z', '#23283a', 8); duong(g, 'M136 180h30v20h-30z', '#8a94a6', 6); },
  'cáp sạc': (g, c) => { co(g, -120, -170, 90, -230, 120, -60, 20, '#3a4654'); co(g, 120, -60, -90, 30, -60, 150, 20, '#3a4654'); co(g, -60, 150, 40, 220, 118, 176, 20, '#3a4654'); duong(g, 'M-176 -206h84v62h-84z', '#23283a', 9); duong(g, 'M-176 -192h-34v34h34z', '#8a94a6', 7); duong(g, 'M92 140h76v58h-76z', '#23283a', 9); duong(g, 'M168 154h36v30h-36z', '#8a94a6', 7); if (c) chuVua(g, c, 0, 250, 340, 44, '#c8202c'); },
  'nhiệt kế': (g, c, t) => { g.save(); g.rotate(.1); duong(g, 'M-44 -250h88v360q0 44 -44 44q-44 0 -44 -44z', '#fffdf6', 10); for (let i = 0; i < 7; i++) { const y = -196 + i * 44; duong(g, `M18 ${y}h${i % 2 ? 16 : 26}`, 0, 6, '#8a94a6'); } const k = .72 + .06 * Math.sin(t * 3); duong(g, `M-14 ${110 - 300 * k}h28v${300 * k}h-28z`, '#d3222f', 5); elip(g, 0, 142, 52, 52, '#d3222f', 9); elip(g, -16, 126, 13, 13, 'rgba(255,255,255,.75)'); g.restore(); if (c) chuVua(g, c, 0, 252, 320, 46, '#c8202c'); },
  'sổ nợ': (g, c) => { g.save(); g.rotate(-.04); duong(g, 'M-160 -205h290q36 0 36 36v320q0 28 -28 28h-298z', '#8a5a2e', 11); duong(g, 'M-160 -205h34v384h-34z', '#6b421e', 8); duong(g, 'M-104 -168h232v300h-232z', '#fff6df', 7); chuVua(g, c || 'SỔ NỢ', 12, -108, 220, 54, '#c8202c'); for (let i = 0; i < 5; i++) co(g, -72, -52 + i * 38, 12, -56 + i * 38, 96, -52 + i * 38, 8, '#8b8578'); elip(g, 12, 118, 28, 28, '#ffcf33', 6); g.restore(); },
  'sổ nợ mở': (g, c, t) => { duong(g, 'M0 -170C-70 -196 -160 -196 -226 -168L-226 158C-160 130 -70 130 0 158C70 130 160 130 226 158L226 -168C160 -196 70 -196 0 -170Z', '#8a5a2e', 11); duong(g, 'M0 -152C-64 -176 -146 -176 -204 -152L-204 140C-146 116 -64 116 0 140C64 116 146 116 204 140L204 -152C146 -176 64 -176 0 -152Z', '#fffdf6', 7); duong(g, 'M0 -152L0 140', 0, 7, '#cbbf9f'); chuVua(g, 'SỔ NỢ', -104, -116, 170, 42, '#c8202c'); for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) co(g, sd * 34, -66 + i * 38, sd * 104, -74 + i * 38, sd * 172, -62 + i * 38, 7, '#8b8578'); duong(g, 'M34 96C84 84 140 84 182 96L182 132C140 120 84 120 34 132Z', '#ffe9a8', 6); chuVua(g, c || 'EM KHÔNG TRỐN', 108, 112, 150, 30, '#c8202c'); },
  'mũ bảo hiểm': (g, c) => { duong(g, 'M-190 60C-196 -90 -110 -196 0 -196C110 -196 196 -90 190 60L150 60C146 -20 96 -78 30 -96L-120 -70C-150 -34 -158 10 -156 60Z', '#2f62b0', 11); duong(g, 'M-190 60h380v44q0 26 -26 26h-328q-26 0 -26 -26z', '#24458c', 9); duong(g, 'M-120 -70L30 -96C96 -78 146 -20 150 60L96 60C84 -6 44 -44 -20 -56L-96 -40Z', '#bfeaff', 8); co(g, -120, -120, -70, -162, -6, -172, 13, 'rgba(255,255,255,.75)'); duong(g, 'M-40 130q40 44 96 30l-8 44q-72 12 -116 -38z', '#3a4654', 7); elip(g, 62, 168, 15, 15, '#ffcf33', 5); if (c) chuVua(g, c, 0, 76, 300, 40, '#fff6df'); },
  'đĩa cơm': (g, c, t) => { elip(g, 0, 96, 196, 52, '#f4f6f8', 10); elip(g, 0, 88, 164, 40, '#dbe7ee', 6); elip(g, -58, 40, 86, 58, '#fffdf2', 7); for (let i = 0; i < 8; i++) elip(g, -112 + i * 16, 22 - Math.sin(i * 1.4) * 12, 11, 6, '#fff', 2); elip(g, 74, 52, 66, 40, '#c97b3d', 7); elip(g, 96, 34, 40, 26, '#a85a28', 6); for (const [x, y] of [[30, 78], [66, 86], [108, 78]]) elip(g, x, y, 20, 13, '#5fae5f', 5); duong(g, 'M118 -96L196 44M146 -108L214 30', 0, 11, '#8a5a2e'); for (const x of [-40, 20]) { const yy = -66 - ((t * 34 + x) % 26); co(g, x, yy + 30, x - 12, yy + 14, x, yy, 8, 'rgba(140,170,190,.8)'); } if (c) chuVua(g, c, 0, 176, 340, 42, '#c8202c'); },
  'hộp cơm': (g, c, t) => { duong(g, 'M-170 -40h340v190q0 30 -30 30h-280q-30 0 -30 -30z', '#f4f6f8', 11); duong(g, 'M-186 -104h372v70h-372z', '#2f8f7a', 11); duong(g, 'M-186 -104q186 -54 372 0', 0, 10, '#25705e'); duong(g, 'M-60 -128q60 -40 120 0', 0, 13, '#25705e'); elip(g, -62, 52, 54, 36, '#fffdf2', 6); elip(g, 62, 58, 48, 32, '#c97b3d', 6); elip(g, 8, 96, 30, 18, '#5fae5f', 5); chuVua(g, c || 'HỘP CƠM', 0, -68, 300, 42, '#fff6df'); },
  'váy cưới': (g, c) => { duong(g, 'M0 -220L-14 -160h28z', '#8a6a4a', 8); duong(g, 'M-58 -160h116l30 90H-88z', '#ffffff', 10); duong(g, 'M-88 -70h176l66 300q-154 44 -308 0z', '#ffffff', 10); duong(g, 'M-88 -70h88v330q-77 -8 -154 -30z', '#f3e8f2', 6); for (const y of [10, 90, 170]) co(g, -120, y, 0, y + 26, 120, y, 6, '#e3cfe0'); elip(g, 0, -116, 17, 17, '#e0607a', 5); chuVua(g, c || 'VÁY CƯỚI', 0, 120, 280, 44, '#b04a72'); },
  'hộp kim chỉ': (g, c) => { duong(g, 'M-190 -60h380v190q0 28 -28 28h-324q-28 0 -28 -28z', '#c65b6b', 11); duong(g, 'M-206 -128h412v76h-412z', '#a83f52', 11); for (let i = 0; i < 4; i++) { const x = -126 + i * 84; duong(g, `M${x} -30h44v96h-44z`, ['#e07b39','#2f8f7a','#3f6fbf','#f2c14e'][i], 7); elip(g, x + 22, -38, 26, 12, '#d9b98a', 5); elip(g, x + 22, 74, 26, 12, '#d9b98a', 5); } chuVua(g, c || 'HỘP KIM CHỈ', 0, -88, 330, 42, '#fff6df'); },
  'bàn ủi': (g, c, t) => { duong(g, 'M-200 110L120 110q96 0 96 -44q0 -30 -44 -44L-120 -70q-80 0 -80 70z', '#dfe7ee', 11); duong(g, 'M-200 110h416v34h-416z', '#8a94a6', 9); duong(g, 'M-110 -70q10 -84 96 -84h90q76 0 76 62l-40 8q-4 -34 -44 -34h-82q-48 0 -56 48z', '#c65b6b', 9); elip(g, 30, 22, 30, 22, '#f2c14e', 6); for (const x of [-60, 30, 120]) { const yy = -150 - ((t * 30 + x) % 30); co(g, x, yy + 34, x - 14, yy + 16, x, yy, 8, 'rgba(160,190,215,.85)'); } chuVua(g, c || 'BÀN ỦI', 0, 196, 280, 42, '#8a3a48'); },
  'thẻ sinh viên': (g, c) => { g.save(); g.rotate(-.05); duong(g, 'M-230 -145h460v290h-460z', '#fffdf6', 11); duong(g, 'M-230 -145h460v66h-460z', '#1c6e96', 8); chuVua(g, 'THẺ SINH VIÊN', 0, -112, 420, 46, '#fff'); duong(g, 'M-198 -52h112v152h-112z', '#dceef7', 7); elip(g, -142, -2, 30, 30, '#f2c49b', 6); duong(g, 'M-182 100q40 -52 80 0z', '#3f6fbf', 6); chuVua(g, c || 'SINH VIÊN', 66, -22, 270, 48, '#c8202c'); for (let i = 0; i < 3; i++) co(g, -42, 36 + i * 34, 66, 32 + i * 34, 184, 36 + i * 34, 8, '#8b8578'); duong(g, 'M-198 118h396', 0, 10, '#1c6e96'); g.restore(); },
  'lon nước': (g, c, t) => { duong(g, 'M-92 -210h184v420q0 26 -26 26h-132q-26 0 -26 -26z', '#e87722', 11); elip(g, 0, -210, 92, 26, '#c9d4dc', 8); elip(g, 0, -214, 34, 11, '#8a94a6', 5); duong(g, 'M-92 -96h184v150h-184z', '#fff6df', 7); elip(g, 0, -22, 52, 52, '#f5a623', 7); duong(g, 'M0 -74q14 -26 40 -30q-4 28 -40 30z', '#2f8f55', 6); chuVua(g, c || 'NƯỚC CAM', 0, 96, 170, 40, '#c85a10'); for (let i = 0; i < 5; i++) { const x = -64 + i * 32, y = 150 + ((i * 37) % 60); elip(g, x, y, 7, 10, 'rgba(255,255,255,.8)'); } },
  'xe đạp': (g, c, t) => { for (const x of [-190, 190]) { elip(g, x, 92, 108, 108, 0, 0); g.lineWidth = 17; g.strokeStyle = '#23242b'; g.beginPath(); g.arc(x, 92, 100, 0, TAU); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#aeb8c2'; g.beginPath(); g.arc(x, 92, 84, 0, TAU); g.stroke(); for (let i = 0; i < 6; i++) { const k = i * TAU / 6; co(g, x, 92, x + Math.cos(k) * 48, 92 + Math.sin(k) * 48, x + Math.cos(k) * 84, 92 + Math.sin(k) * 84, 4, '#96a0aa'); } elip(g, x, 92, 13, 13, '#5a646e', 5); }
    const G_ = '#22a054'; co(g, -190, 92, -96, -84, -78, -96, 17, G_); co(g, -78, -96, 60, -88, 148, -82, 17, G_); co(g, 148, -82, 60, 10, -8, 44, 17, G_); co(g, -8, 44, -52, -30, -78, -96, 17, G_); co(g, -8, 44, -100, 70, -190, 92, 15, G_); co(g, 148, -82, 172, 6, 190, 92, 15, G_);
    elip(g, -8, 44, 27, 27, 0, 0); g.lineWidth = 9; g.strokeStyle = '#464c56'; g.beginPath(); g.arc(-8, 44, 25, 0, TAU); g.stroke(); co(g, -8, 44, 18, 66, 38, 82, 9, '#464c56');
    co(g, -78, -96, -84, -118, -86, -128, 11, '#5a646e'); duong(g, 'M-140 -128L-36 -134L-56 -108L-124 -106Z', '#46301e', 7);
    co(g, 148, -82, 158, -108, 162, -126, 11, '#5a646e'); g.lineWidth = 13; g.strokeStyle = '#32363e'; g.beginPath(); g.arc(162, -126, 52, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    duong(g, 'M168 -104h138l-20 104h-98z', '#c49654', 8); for (let i = 1; i < 5; i++) co(g, 168 + i * 28, -104, 182 + i * 24, -52, 188 + i * 22, 0, 5, '#966c38'); co(g, 172, -68, 238, -68, 302, -68, 5, '#966c38'); co(g, 180, -32, 238, -32, 294, -32, 5, '#966c38');
    elip(g, 176, -64, 16, 16, '#ffec96', 5); if (c) chuVua(g, c, 0, 232, 420, 44, '#1e7a44'); },
  'khóa số': (g, c, t) => { elip(g, 0, -66, 104, 150, 0, 0); g.lineWidth = 30; g.strokeStyle = '#242830'; g.beginPath(); g.ellipse(0, -66, 92, 138, 0, 0, TAU); g.stroke(); g.lineWidth = 10; g.strokeStyle = '#606a78'; g.beginPath(); g.ellipse(0, -66, 92, 138, 0, 0, TAU); g.stroke();
    duong(g, 'M-96 66Q-96 42 -72 42L72 42Q96 42 96 66L96 168Q96 192 72 192L-72 192Q-96 192 -96 168Z', '#d84034', 10);
    for (let i = 0; i < 4; i++) { const x = -72 + i * 42; duong(g, `M${x} 74h34v58h-34z`, '#fff8e2', 6); chuVua(g, String((i * 3 + 1) % 10), x + 17, 103, 30, 40, '#28222a'); }
    chuVua(g, c || 'KHÓA SỐ', 0, 162, 170, 34, '#fff6dc'); },
  'tờ giấy ghi chú': (g, c) => { g.save(); g.rotate(-.06); duong(g, 'M-170 -150h340v300h-340z', '#fffdf6', 10); duong(g, 'M-170 -150h340v58h-340z', '#f2c14e', 8); chuVua(g, 'GHI CHÚ', 0, -121, 300, 42, '#7a4a2a'); for (let i = 0; i < 4; i++) co(g, -128, -52 + i * 44, 0, -56 + i * 44, i === 3 ? 40 : 128, -52 + i * 44, 8, '#8b8578'); chuVua(g, c || 'ĐỌC KỸ NHÉ', 0, 196, 360, 42, '#c8202c'); g.restore(); },
  'lá sen xanh': (g, c) => { duong(g, 'M0 170C-190 140 -260 -30 -214 -168C-122 -218 -44 -142 0 -218C48 -142 128 -218 216 -166C262 -18 186 142 0 170Z', '#2fbf5f', 12); for (let i = -3; i <= 3; i++) co(g, 0, 146, i * 48, 12, i * 64, -132 + Math.abs(i) * 24, 7, '#1e7a44'); elip(g, -80, -34, 26, 16, '#bfeaff', 5, -.4); elip(g, 74, 34, 19, 13, '#bfeaff', 5, .3); co(g, 0, 168, -8, 210, -16, 246, 13, '#2f7a44'); if (c) chuVua(g, c, 0, 252, 380, 44, '#1e7a44'); },
  'gáo múc nước': (g, c, t) => { duong(g, 'M-150 -40h300v70q0 120 -150 120q-150 0 -150 -120z', '#8a5a2e', 11); elip(g, 0, -40, 150, 42, '#7fc8ee', 9); for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(-84 + i * 76, -44, 30, 13, 0, .2, Math.PI - .2); g.lineWidth = 6; g.strokeStyle = '#dff4ff'; g.stroke(); } duong(g, 'M120 -30L250 -190', 0, 26, '#6b421e'); duong(g, 'M120 -30L250 -190', 0, 12, '#a9743f'); for (const [x, y] of [[-90, 170], [0, 196], [90, 170]]) { const yy = y + ((t * 60 + x) % 30); duong(g, `M${x} ${yy}q13 22 0 34q-13 -12 0 -34Z`, '#8fd0f5', 5); } if (c) chuVua(g, c, 0, 252, 380, 44, '#14546e'); },
  'cá chép đỏ': (g, c, t) => { const k = Math.sin(t * 6) * .12; g.save(); g.rotate(k); duong(g, 'M-150 0L-250 -78L-232 0L-250 78Z', '#d8402a', 10); elip(g, 0, 0, 168, 82, '#e8502f', 11); duong(g, 'M-30 -72L36 -140L66 -64Z', '#ffb03a', 8); duong(g, 'M-16 66L40 128L70 58Z', '#ffb03a', 8); for (const x of [-70, -6, 58]) { g.beginPath(); g.arc(x, 0, 52, -1.1, 1.1); g.lineWidth = 9; g.strokeStyle = '#ffb03a'; g.stroke(); } elip(g, 96, -26, 22, 22, '#fff', 6); elip(g, 102, -26, 11, 11, DEN); co(g, 132, 22, 150, 34, 164, 18, 8, '#8a2015'); g.restore(); if (c) chuVua(g, c, 0, 196, 380, 46, '#c8202c'); },
  'tập hồ sơ lạ': (g, c) => { g.save(); g.rotate(-.04); duong(g, 'M-170 -200h250l90 70v330h-340z', '#2e3448', 11); duong(g, 'M80 -200v70h90Z', '#454f6e', 8); duong(g, 'M-170 -200h340v62h-340z', '#d3222f', 8); chuVua(g, 'HỒ SƠ LẠ', 0, -169, 300, 44, '#fff'); elip(g, 0, -30, 78, 78, 0, 0); g.lineWidth = 10; g.strokeStyle = '#ffcf33'; g.beginPath(); g.arc(0, -30, 74, 0, TAU); g.stroke(); chuVua(g, '?', 0, -30, 80, 104, '#ffcf33'); chuVua(g, c || 'SỐ 7', 0, 84, 300, 56, '#fff6dc'); for (let i = 0; i < 3; i++) co(g, -104, 132 + i * 34, 0, 128 + i * 34, 104, 132 + i * 34, 8, '#8a94a6'); g.restore(); },
  'hồ sơ lạ mở': (g, c, t) => { duong(g, 'M0 -170C-70 -196 -160 -196 -226 -168L-226 158C-160 130 -70 130 0 158C70 130 160 130 226 158L226 -168C160 -196 70 -196 0 -170Z', '#2e3448', 11); duong(g, 'M0 -152C-64 -176 -146 -176 -204 -152L-204 140C-146 116 -64 116 0 140C64 116 146 116 204 140L204 -152C146 -176 64 -176 0 -152Z', '#fffdf6', 7); duong(g, 'M0 -152L0 140', 0, 7, '#cbbf9f'); chuVua(g, 'HỒ SƠ LẠ SỐ 7', -104, -116, 180, 36, '#c8202c'); for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) co(g, sd * 34, -66 + i * 38, sd * 104, -74 + i * 38, sd * 172, -62 + i * 38, 7, '#8b8578'); duong(g, 'M34 96C84 84 140 84 182 96L182 132C140 120 84 120 34 132Z', '#d9f0e4', 6); chuVua(g, c || 'ĐÃ GIẢI THÍCH', 108, 112, 150, 28, '#1e7a44'); },
  'dụng cụ sửa ống': (g, c, t) => { g.save(); g.rotate(-.5); duong(g, 'M-34 -240h68v330q0 34 -34 34q-34 0 -34 -34z', '#8a94a6', 10); elip(g, 0, -240, 74, 74, 0, 0); g.lineWidth = 44; g.strokeStyle = '#5a646e'; g.beginPath(); g.arc(0, -240, 58, .7, TAU - .7); g.stroke(); g.lineWidth = 30; g.strokeStyle = '#aeb8c2'; g.beginPath(); g.arc(0, -240, 58, .7, TAU - .7); g.stroke(); duong(g, 'M-34 -60h68v40h-68z', '#d84034', 7); g.restore(); elip(g, 118, 150, 66, 66, 0, 0); g.lineWidth = 34; g.strokeStyle = '#2b2b33'; g.beginPath(); g.arc(118, 150, 50, 0, TAU); g.stroke(); g.lineWidth = 16; g.strokeStyle = '#4a4a55'; g.beginPath(); g.arc(118, 150, 50, 0, TAU); g.stroke(); if (c) chuVua(g, c, -40, 230, 360, 42, '#14546e'); },
  'tờ giấy hứa': (g, c) => { g.save(); g.rotate(-.05); duong(g, 'M-190 -210h380v420h-380z', '#fff3d6', 11); duong(g, 'M-190 -70h380M-190 70h380', 0, 6, '#d8c9a8'); duong(g, 'M0 -210v420', 0, 5, '#e8dcc0'); chuVua(g, c || 'LỜI HỨA', 0, -140, 330, 54, '#c8202c'); elip(g, 0, 0, 58, 58, 0, 0); g.lineWidth = 13; g.strokeStyle = '#3aa35b'; g.beginPath(); g.arc(0, 0, 50, 0, TAU); g.stroke(); elip(g, 0, -64, 17, 17, '#ffd93b', 6); for (let i = 0; i < 3; i++) co(g, -128, 116 + i * 36, 0, 112 + i * 36, 128, 116 + i * 36, 8, '#8b8578'); g.restore(); },
  'tờ giấy hứa mở': (g, c, t) => { duong(g, 'M0 -170C-70 -196 -160 -196 -226 -168L-226 158C-160 130 -70 130 0 158C70 130 160 130 226 158L226 -168C160 -196 70 -196 0 -170Z', '#d8b13a', 11); duong(g, 'M0 -152C-64 -176 -146 -176 -204 -152L-204 140C-146 116 -64 116 0 140C64 116 146 116 204 140L204 -152C146 -176 64 -176 0 -152Z', '#fff6df', 7); duong(g, 'M0 -152L0 140', 0, 7, '#e8dcc0'); chuVua(g, '30 TUỔI', -104, -112, 170, 42, '#c8202c'); chuVua(g, 'CƯỚI NHAU', -104, -58, 180, 40, '#c8202c'); elip(g, -104, 34, 44, 44, 0, 0); g.lineWidth = 11; g.strokeStyle = '#3aa35b'; g.beginPath(); g.arc(-104, 34, 38, 0, TAU); g.stroke(); elip(g, -104, -16, 14, 14, '#ffd93b', 5); for (const sd of [1]) for (let i = 0; i < 4; i++) co(g, sd * 34, -108 + i * 42, sd * 104, -116 + i * 42, sd * 172, -104 + i * 42, 7, '#8b8578'); duong(g, 'M34 84C84 72 140 72 182 84L182 126C140 114 84 114 34 126Z', '#ffe9f2', 6); chuVua(g, c || '30 NGÀY HẸN HÒ', 108, 104, 150, 29, '#c2185b'); },
  'hộp nhẫn': (g, c, t) => { duong(g, 'M-170 -40h340v190q0 30 -30 30h-280q-30 0 -30 -30z', '#7a1f3a', 11); duong(g, 'M-170 -150h340v116h-340z', '#9c2a4a', 11); duong(g, 'M-170 -150q170 -46 340 0', 0, 9, '#c2185b'); elip(g, 0, -96, 34, 34, 0, 0); g.lineWidth = 13; g.strokeStyle = '#ffd93b'; g.beginPath(); g.arc(0, -96, 28, 0, TAU); g.stroke(); duong(g, 'M0 -150L-24 -118h48z', '#bfeaff', 6); chuVua(g, c || 'CHO THẢO', 0, 76, 310, 48, '#fff6df'); for (const x of [-120, 120]) elip(g, x, 132, 13, 13, '#ffd93b', 4); },
  'nhẫn cỏ': (g, c, t) => { elip(g, 0, 30, 118, 118, 0, 0); g.lineWidth = 34; g.strokeStyle = '#2f7a44'; g.beginPath(); g.arc(0, 30, 104, 0, TAU); g.stroke(); g.lineWidth = 15; g.strokeStyle = '#5fc46a'; g.beginPath(); g.arc(0, 30, 104, 0, TAU); g.stroke(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; co(g, Math.cos(a) * 92, 30 + Math.sin(a) * 92, Math.cos(a + .3) * 122, 30 + Math.sin(a + .3) * 122, Math.cos(a + .55) * 96, 30 + Math.sin(a + .55) * 96, 8, '#1e7a44'); } for (let i = 0; i < 5; i++) elip(g, Math.cos(i * 1.257) * 20, -108 + Math.sin(i * 1.257) * 20, 17, 17, '#f7a8b8', 4); elip(g, 0, -108, 15, 15, '#ffd93b', 5); if (c) chuVua(g, c, 0, 208, 380, 46, '#1e7a44'); },
  'thẻ chuẩn chống nước': (g, c) => { g.save(); g.rotate(-.04); duong(g, 'M-240 -165h480v330h-480z', '#fffdf6', 11); duong(g, 'M-240 -165h480v78h-480z', '#1c7fa8', 8); chuVua(g, 'CHUẨN CHỐNG NƯỚC', 0, -126, 440, 48, '#fff'); chuVua(g, c || 'IP68', 0, -34, 380, 104, '#c8202c'); duong(g, 'M-196 34h176v104h-176z', '#f4ead2', 6); duong(g, 'M20 34h176v104h-176z', '#d9f0fb', 6); chuVua(g, '6 · BỤI', -108, 86, 160, 46, '#7a4a2a'); chuVua(g, '8 · NƯỚC', 108, 86, 160, 46, '#14546e'); g.restore(); },
  'túi chống nước': (g, c, t) => { g.save(); g.rotate(-.03); co(g, -60, -238, 0, -300, 70, -238, 13, '#14546e'); duong(g, 'M-128 -238h256v76h-256z', '#14546e', 10); duong(g, 'M-128 -200h256', 0, 8, '#ffd93b'); duong(g, 'M-142 -162Q-142 -186 -118 -186L118 -186Q142 -186 142 -162L142 226Q142 252 116 252L-116 252Q-142 252 -142 226Z', 'rgba(180,228,250,.55)', 11); duong(g, 'M-92 -128Q-92 -148 -72 -148L72 -148Q92 -148 92 -128L92 196Q92 216 72 216L-72 216Q-92 216 -92 196Z', '#23242b', 9); duong(g, 'M-76 -112h152v292h-152z', '#bfeaff', 5); duong(g, 'M-76 96C-30 66 30 126 76 92L76 180L-76 180Z', '#35b6e8', 6); elip(g, 34, -52, 30, 30, '#ffd93b', 5); for (const [x,y] of [[-116,-60],[118,20],[-112,150],[116,190]]) duong(g, `M${x} ${y}q13 24 0 36q-13 -12 0 -36Z`, '#35b6e8', 5); chuVua(g, c || 'TÚI CHỐNG NƯỚC', 0, -218, 240, 30, '#fff6df'); g.restore(); },
  'khăn khô': (g, c) => { g.save(); g.rotate(-.05); duong(g, 'M-210 -120h420v240q0 30 -30 30h-360q-30 0 -30 -30z', '#fff6df', 11); duong(g, 'M-210 -120h420v64h-420z', '#35b6e8', 8); duong(g, 'M-210 56h420M-210 104h420', 0, 7, '#d9c9a8'); for (let i=0;i<7;i++) duong(g, `M${-180+i*60} 150v44`, 0, 9, '#d9c9a8'); chuVua(g, c || 'KHĂN KHÔ', 0, -8, 360, 56, '#14546e'); g.restore(); },
  'hộp thuốc giao': (g, c, t) => { duong(g, 'M-190 -130h380v260q0 28 -28 28h-324q-28 0 -28 -28z', '#ffffff', 11); duong(g, 'M-190 -130h380v64h-380z', '#2f9e8f', 9); rectDo(g, -24, -40, 48, 118, '#d3222f'); rectDo(g, -59, -5, 118, 48, '#d3222f'); chuVua(g, c || 'THUỐC', 0, 116, 330, 46, '#14546e'); for (const x of [-148, 148]) elip(g, x, -98, 13, 13, '#ffd93b', 4); },
  'điều khiển drone': (g, c, t) => { g.save(); g.rotate(-.04); duong(g, 'M-240 -120Q-240 -146 -214 -146L214 -146Q240 -146 240 -120L240 110Q240 136 214 136L-214 136Q-240 136 -240 110Z', '#23283a', 11); duong(g, 'M-150 -112h300v150h-300z', '#123a4a', 7); co(g, -120, 14, -30, -52, 44, -16, 8, '#5ff2c8'); co(g, 44, -16, 84, -70, 128, -84, 8, '#5ff2c8'); elip(g, -120, 14, 11, 11, '#ffd93b', 4); const k = .5 + .5 * Math.sin(t * 6); g.globalAlpha = .4 + .5 * k; elip(g, 128, -84, 14, 14, '#2fbf5f'); g.globalAlpha = 1; chuVua(g, c || 'ĐANG BAY', 0, 66, 280, 38, '#5ff2c8'); for (const x of [-192, 192]) { duong(g, `M${x} 96L${x} 30`, 0, 15, '#8a94a6'); elip(g, x, 20, 24, 24, '#d84034', 7); } g.restore(); },
  'biểu đồ': (g, c, t) => { duong(g, 'M-220 -180h440v360h-440z', '#fffdf6', 11); duong(g, 'M-170 -120V130H180', 0, 9); const len = !/GIẢM|LỖ|SẬP/i.test(c || ''), Y = len ? [90, 40, 60, -20, -90] : [-90, -30, -50, 40, 110], k = Math.min(1, t * 1.6) * 4; g.lineWidth = 17; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = len ? '#2f8f55' : '#d3222f'; g.beginPath(); Y.forEach((y, i) => { if (i <= k) i ? g.lineTo(-150 + i * 78, y) : g.moveTo(-150, y); }); const i = Math.floor(k); if (i < 4) g.lineTo(-150 + k * 78, tron(Y[i], Y[i + 1], k - i)); g.stroke(); if (c) chuVua(g, c, 0, -148, 400, 40, DEN); },
  'vali vàng thẻ đỏ': (g, c, t) => { const k = Math.sin(t * 7) * .06; g.save(); g.rotate(k); duong(g, 'M-70 -250h140v54h-140z', 0, 15, '#33414f'); duong(g, 'M-190 -196Q-190 -224 -162 -224L162 -224Q190 -224 190 -196L190 196Q190 224 162 224L-162 224Q-190 224 -190 196Z', '#f2c14e', 12); for (const x of [-110, 0, 110]) duong(g, `M${x} -224L${x} 224`, 0, 9, '#d9a62e'); duong(g, 'M-190 -30h380v60h-380z', '#e07b39', 7); for (const x of [-130, 130]) { elip(g, x, 252, 34, 34, '#17130f', 7); elip(g, x, 252, 14, 14, '#cfd4dc', 4); } g.save(); g.translate(150, -168); g.rotate(.18 + Math.sin(t * 9) * .12); duong(g, 'M0 0L44 34', 0, 8, '#8a6a1a'); elip(g, 58, 52, 34, 34, '#ffd93b', 7); duong(g, 'M34 66Q58 84 82 66', 0, 7, '#8a6a1a'); elip(g, 58, 78, 9, 9, DEN); g.restore(); duong(g, 'M-168 -196h150v76h-150z', '#d3222f', 7); chuVua(g, c || 'THẺ ĐỎ', -93, -158, 140, 42, '#fff'); g.restore(); },
  'vali vàng thẻ xanh': (g, c, t) => { g.save(); g.rotate(-.02); duong(g, 'M-70 -250h140v54h-140z', 0, 15, '#33414f'); duong(g, 'M-190 -196Q-190 -224 -162 -224L162 -224Q190 -224 190 -196L190 196Q190 224 162 224L-162 224Q-190 224 -190 196Z', '#f2c14e', 12); for (const x of [-110, 0, 110]) duong(g, `M${x} -224L${x} 224`, 0, 9, '#d9a62e'); duong(g, 'M-190 -30h380v60h-380z', '#e07b39', 7); for (const x of [-130, 130]) { elip(g, x, 252, 34, 34, '#17130f', 7); elip(g, x, 252, 14, 14, '#cfd4dc', 4); } duong(g, 'M18 -196h150v76h-150z', '#1c7fa8', 7); chuVua(g, c || 'THẺ XANH', 93, -158, 140, 42, '#fff'); g.restore(); },
  'vé xe khách': (g, c) => { g.save(); g.rotate(-.06); duong(g, 'M-240 -110h480v220h-480z', '#fff6df', 11); duong(g, 'M-240 -110h480v62h-480z', '#e07b39', 8); chuVua(g, 'VÉ XE', -110, -79, 220, 42, '#fff'); for (let y = -88; y <= 88; y += 22) elip(g, 128, y, 8, 8, '#f4ead2', 4); chuVua(g, c || 'CHUYẾN 9 GIỜ', -58, 2, 330, 52, '#c8202c'); co(g, -200, 52, -58, 48, 84, 52, 7, '#8b8578'); co(g, -200, 82, -58, 78, 40, 82, 7, '#8b8578'); elip(g, 188, 0, 34, 34, 0, 0); g.lineWidth = 7; g.strokeStyle = '#e07b39'; g.beginPath(); g.arc(188, 0, 32, 0, TAU); g.stroke(); chuVua(g, 'BẾN', 188, 0, 52, 34, '#e07b39'); g.restore(); },
  'khăn buộc vali': (g, c, t) => { const k = Math.sin(t * 6) * 10; duong(g, `M-40 -190C-150 -230 -210 -120 -150 -60C-110 -20 -40 -50 -10 -110Z`, '#e0607a', 9); duong(g, `M40 -190C150 -230 210 -120 150 -60C110 -20 40 -50 10 -110Z`, '#f28bab', 9); elip(g, 0, -150, 52, 44, '#c65b8c', 8); duong(g, `M-24 -116C-70 -20 -60 ${90 + k} -96 190L-10 160L26 210C50 100 30 -20 24 -116Z`, '#e0607a', 9); chuVua(g, c || 'KHĂN HỒNG', 0, 96, 300, 44, '#7a1f3a'); },
  'bản đồ tuyến đường': (g, c, t) => { const vong = /VÒNG/.test(c || ''); g.save(); g.rotate(-.03); duong(g, 'M-260 -190h520v380h-520z', '#fffdf6', 11); duong(g, 'M-260 -190h520v66h-520z', '#175c3d', 8); chuVua(g, c || 'TUYẾN ĐƯỜNG MỚI', 0, -157, 480, 46, '#fff6df'); for (let i = 0; i < 4; i++) duong(g, `M-260 ${-60 + i * 70}h520`, 0, 5, '#d9e8d2'); for (let i = 0; i < 5; i++) duong(g, `M${-200 + i * 100} -124v314`, 0, 5, '#d9e8d2'); duong(g, 'M-230 150C-90 60 90 -10 230 -90', 0, vong ? 10 : 18, vong ? '#b8b0a0' : '#d3222f'); if (vong) co(g, -230, 150, -40, 190, 150, 60, 18, '#2f8f55'), co(g, 150, 60, 210, -10, 230, -90, 18, '#2f8f55'); elip(g, 0, 26, 74, 62, '#3d9455', 8); duong(g, 'M0 30L0 110', 0, 22, '#6b4a2f'); for (const [x, y] of [[-230, 150], [230, -90]]) elip(g, x, y, 17, 17, '#ffd93b', 6); chuVua(g, vong ? 'VÒNG QUA GỐC ĐA' : 'ĐƯỜNG THẲNG QUA GỐC ĐA', 0, 162, 460, 38, vong ? '#1e7a44' : '#c8202c'); g.restore(); },
  'cọc mốc đỏ': (g, c, t) => { const k = Math.sin(t * 6) * .05; g.save(); g.rotate(k); duong(g, 'M-16 -240h32v430h-32z', '#8a5a34', 9); duong(g, 'M0 -240L190 -180L0 -112Z', '#d3222f', 9); duong(g, 'M-70 190h140l-24 54h-92z', '#6b4a2f', 8); chuVua(g, c || 'CỌC MỐC', 0, 96, 300, 46, '#c8202c'); g.restore(); },
  'cuốn sổ chuyện làng': (g, c, t) => { g.save(); g.rotate(-.04); duong(g, 'M-190 -230h380v460h-380z', '#7a3a2a', 11); duong(g, 'M-190 -230h64v460h-64z', '#5a2a1e', 8); duong(g, 'M-92 -160h220v150h-220z', '#f4ead2', 7); elip(g, 18, -112, 52, 42, '#3d9455', 6); duong(g, 'M18 -104L18 -38', 0, 16, '#6b4a2f'); chuVua(g, c || 'CHUYỆN LÀNG', 18, 44, 300, 52, '#fff6df'); co(g, -70, 116, 18, 108, 106, 116, 7, '#e8c9a0'); co(g, -70, 156, 18, 148, 106, 156, 7, '#e8c9a0'); g.restore(); },
  'nhãn tên': (g, c, t) => { g.save(); g.rotate(-.08); duong(g, 'M-230 -130h460v260h-460z', '#fffdf6', 10); duong(g, 'M-230 -130h460v64h-460z', '#2f8f7a', 8); chuVua(g, 'NHÃN TÊN', 0, -98, 360, 42, '#fff6df'); chuVua(g, c || 'NGỌC', 0, 18, 400, 84, '#7a9ab0'); for (const [x, y, r] of [[-170, 86, 30], [-60, 104, 22], [90, 92, 34], [180, 70, 20]]) elip(g, x, y, r, r * .55, 'rgba(120,180,220,.55)', 4); co(g, -180, 118, 0, 138, 180, 116, 6, '#b8d4e2'); g.restore(); },
  'hộp cơm cà ri': (g, c, t) => { duong(g, 'M-170 -40h340v190q0 30 -30 30h-280q-30 0 -30 -30z', '#fff6e6', 11); duong(g, 'M-186 -104h372v70h-372z', '#e07b39', 11); duong(g, 'M-186 -104q186 -54 372 0', 0, 10, '#b85a24'); duong(g, 'M-60 -128q60 -40 120 0', 0, 13, '#b85a24'); elip(g, -62, 52, 54, 36, '#fffdf2', 6); elip(g, 62, 58, 52, 34, '#d98a2b', 6); elip(g, 8, 98, 30, 18, '#c0392b', 5); chuVua(g, c || 'CÀ RI', 0, -68, 300, 42, '#fff6df'); },
  'giấy cảm ơn': (g, c, t) => { g.save(); g.rotate(.05); duong(g, 'M-210 -250h420v500h-420z', '#fff8e6', 10); duong(g, 'M-210 -250h420v78h-420z', '#e0607a', 8); chuVua(g, c || 'CẢM ƠN', 0, -210, 360, 52, '#fff6df'); elip(g, -52, -86, 58, 52, '#e0607a', 7); elip(g, 52, -86, 58, 52, '#e0607a', 7); duong(g, 'M-104 -62L0 62L104 -62Z', '#e0607a', 7); co(g, -130, 118, 0, 106, 130, 118, 7, '#c9b896'); co(g, -130, 162, 0, 150, 130, 162, 7, '#c9b896'); chuVua(g, 'CA ĐÊM', 0, 216, 300, 44, '#8a6a4a'); g.restore(); },
  'khay cá': (g, c, t) => { elip(g, 0, 96, 240, 62, '#2f8f7a', 11); elip(g, 0, 86, 205, 48, '#bfe8dc', 7); elip(g, -30, 78, 110, 34, '#f4e2c0', 6); duong(g, 'M-110 78L-190 40L-178 78L-190 116Z', '#e8a13a', 8); elip(g, 8, 78, 92, 36, '#e8a13a', 8); elip(g, 62, 70, 11, 11, DEN); co(g, -10, 58, 26, 78, -10, 98, 6, '#a86a1a'); for (const x of [-120, 0, 120]) { const yy = 20 - ((t * 30 + x + 200) % 34); co(g, x, yy + 26, x - 12, yy + 12, x, yy, 7, 'rgba(120,170,190,.7)'); } chuVua(g, c || 'CÁ', 0, 186, 300, 52, '#1d5a4c'); },
  'khăn phủ piano': (g, c, t) => { g.save(); g.rotate(-.04); duong(g, 'M-210 -190h420v300q0 90 -70 120q-70 -50 -140 0q-70 50 -140 0q-70 -30 -70 -120z', '#7a1f3a', 11); duong(g, 'M-210 -190h420v76h-420z', '#93284a', 8); chuVua(g, c || 'PIANO', 0, -152, 360, 54, '#ffd93b'); chuVua(g, '♪ ♫', 0, -20, 300, 84, '#f4d8e2'); for (let i = 0; i < 7; i++) { const x = -180 + i * 60; duong(g, `M${x} 196v44`, 0, 9, '#ffd93b'); } g.restore(); },
  'ly chè đậu đỏ': (g, c, t) => { duong(g, 'M-104 -170L104 -170L80 196L-80 196Z', '#e8f6fc', 11); duong(g, 'M-94 -96L94 -96L76 182L-76 182Z', '#a83226', 7); elip(g, 0, -170, 104, 30, '#fff6e6', 8); for (const [x, y] of [[-52, -52], [6, -30], [54, -60], [-28, 34], [34, 52], [-6, 104], [52, 118]]) elip(g, x, y, 26, 18, '#d8402a', 5); duong(g, 'M62 -168L132 -272', 0, 15, '#8a94a6'); elip(g, 142, -288, 34, 24, '#c9d4dc', 7, -.6); for (const x of [-44, 36]) { const yy = -218 - ((t * 30 + x + 100) % 30); co(g, x, yy + 28, x - 12, yy + 13, x, yy, 8, 'rgba(140,170,190,.75)'); } duong(g, 'M-88 62h176v66h-176z', '#fff6df', 7); chuVua(g, c || 'ÍT ĐƯỜNG', 0, 96, 168, 42, '#c8202c'); },
  'sổ công thức': (g, c, t) => { g.save(); g.rotate(-.04); duong(g, 'M-158 -208h284q36 0 36 36v318q0 28 -28 28h-292z', '#8a3a2a', 11); duong(g, 'M-158 -208h34v382h-34z', '#5f2418', 8); duong(g, 'M-102 -170h232v302h-232z', '#fff6df', 7); chuVua(g, c || 'CHÈ ĐẬU ĐỎ', 14, -112, 224, 50, '#c8202c'); chuVua(g, 'ba muỗng đường', 14, -48, 220, 42, '#7a4a2a'); for (let i = 0; i < 4; i++) co(g, -70, 6 + i * 36, 14, 2 + i * 36, 98, 6 + i * 36, 8, '#b8a888'); elip(g, 14, 158, 30, 30, '#ffcf33', 6); elip(g, 2, 150, 13, 9, '#d8402a', 4); elip(g, 28, 166, 13, 9, '#d8402a', 4); g.restore(); },
  'bảng hiệu': (g, c, t) => { const k = Math.sin(t * 3) * .02; g.save(); g.rotate(k); duong(g, 'M-120 -238L-190 -150M120 -238L190 -150', 0, 11, '#6b4a2f'); elip(g, 0, -244, 20, 20, '#c9a227', 6); duong(g, 'M-262 -156h524v252q0 28 -28 28h-468q-28 0 -28 -28z', '#c8202c', 12); duong(g, 'M-262 -156h524v64h-524z', '#a3121e', 8); chuVua(g, 'CHÈ NGON', 0, -124, 420, 44, '#ffd93b'); chuVua(g, c || 'QUÁN CHÈ BÀ TƯ', 0, 8, 500, 74, '#fff6df'); for (const x of [-150, -52, 52, 150]) elip(g, x, 82, 24, 16, '#7a1f14', 5); g.restore(); },
  'kéo cắt tóc': (g, c, t) => { const k = Math.sin(t * 7) * .13; for (const [x, y] of [[-128, -196], [-96, -228], [-60, -202]]) co(g, x, y + 44, x + 18, y + 18, x + 6, y, 9, '#211a18'); g.save(); g.rotate(-.34 + k); duong(g, 'M-16 30L-58 -252Q-30 -266 -6 -236L22 18Z', '#d7e2ea', 9); elip(g, -72, 140, 44, 64, 0, 15, .35); g.restore(); g.save(); g.rotate(.34 - k); duong(g, 'M16 30L58 -252Q30 -266 6 -236L-22 18Z', '#eef4f8', 9); elip(g, 72, 140, 44, 64, 0, 15, -.35); g.restore(); elip(g, 0, 26, 24, 24, '#c9a227', 7); elip(g, 0, 26, 8, 8, '#7a4a1a'); duong(g, 'M-150 196h300v66h-300z', '#fff6df', 7); chuVua(g, c || 'TÓC NGANG VAI', 0, 230, 284, 42, '#175c5a'); },
  'kẹp tóc hoa cúc': (g, c, t) => { const k = Math.sin(t * 3) * .03; g.save(); g.rotate(k); co(g, -150, 96, 0, 150, 150, 96, 20, '#c9a227'); co(g, -150, 96, 0, 126, 150, 96, 9, '#8a6a1a'); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; elip(g, Math.cos(a) * 104, -58 + Math.sin(a) * 104, 62, 42, '#ffffff', 8, a); } elip(g, 0, -58, 66, 66, '#ffd93b', 9); for (const [x, y] of [[-24, -76], [20, -84], [0, -36], [30, -48], [-32, -44]]) elip(g, x, y, 9, 9, '#c98a1a'); duong(g, 'M-116 168h232v62h-232z', '#fff6df', 7); chuVua(g, c || 'HOA CÚC', 0, 200, 216, 46, '#c8202c'); g.restore(); },
  'hộp xôi': (g, c, t) => { for (const x of [-70, 0, 70]) { const yy = -238 - ((t * 30 + x + 100) % 30); co(g, x, yy + 28, x - 12, yy + 13, x, yy, 8, 'rgba(140,170,190,.75)'); } duong(g, 'M-176 -108L176 -108L148 196L-148 196Z', '#fff6df', 11); duong(g, 'M-176 -108L176 -108L166 -158L-166 -158Z', '#f2c14e', 9); for (const [x, y] of [[-110, -134], [-40, -142], [36, -132], [104, -140], [0, -122]]) elip(g, x, y, 22, 13, '#5fae5f', 4); duong(g, 'M96 -150L196 -252M126 -146L226 -232', 0, 13, '#8a5a2e'); duong(g, 'M-148 -28h296v104h-296z', '#e9f7ee', 7); chuVua(g, 'HỘP XÔI', 0, 2, 270, 52, '#7a4a1a'); chuVua(g, c || 'CHÚC MAY MẮN', 0, 52, 280, 40, '#c8202c'); elip(g, -104, 128, 26, 26, '#ffd93b', 5); elip(g, 104, 128, 26, 26, '#ffd93b', 5); },
  'ly giấy': (g, c, t) => { const k = Math.sin(t * 3) * .02; g.save(); g.rotate(k); duong(g, 'M-118 -190L118 -190L88 196L-88 196Z', '#ffffff', 11); elip(g, 0, -190, 118, 30, '#bfe6f7', 8); duong(g, 'M-108 -96L108 -96L96 30L-96 30Z', '#2f8fbf', 7); duong(g, 'M-100 -70L100 -70L92 6L-92 6Z', '#8fd0f5', 5); co(g, -70, -150, -64, -20, -54, 120, 13, 'rgba(160,190,210,.7)'); duong(g, 'M-92 66h184v72h-184z', '#fff6df', 7); chuVua(g, c || 'LY GIẤY', 0, 102, 172, 44, '#175c7a'); g.restore(); },
  'tờ phân công': (g, c, t) => { g.save(); g.rotate(-.03); duong(g, 'M-190 -250h380v500h-380z', '#fffdf6', 11); duong(g, 'M-190 -250h380v92h-380z', '#c8202c', 8); chuVua(g, c || 'PHÂN CÔNG', 0, -202, 340, 58, '#ffffff'); chuVua(g, 'CHÂM NƯỚC', 0, -118, 300, 44, '#c8202c'); for (let i = 0; i < 4; i++) { const y = -52 + i * 56; chuVua(g, ['T2 · PHÒNG 3', 'T3 · PHÒNG 4', 'T4 · PHÒNG 5', 'T5 · PHÒNG 6'][i], 0, y, 320, 40, '#33414f'); co(g, -150, y + 26, 0, y + 23, 150, y + 26, 6, '#d8cfba'); } duong(g, 'M-158 178h316v58h-316z', '#fff3f3', 7); chuVua(g, 'CA ĐÊM: ?', 0, 207, 290, 44, '#c8202c'); elip(g, -150, -228, 13, 13, '#ffd93b', 5); elip(g, 150, -228, 13, 13, '#ffd93b', 5); g.restore(); },
  'sổ trực ca đêm': (g, c, t) => { g.save(); g.rotate(-.04); duong(g, 'M-168 -222h300q36 0 36 36v344q0 30 -30 30h-306z', '#1e6e4a', 11); duong(g, 'M-168 -222h38v410h-38z', '#14503a', 8); duong(g, 'M-104 -178h236v320h-236z', '#fff6df', 7); chuVua(g, c || 'TRỰC CA ĐÊM', 14, -118, 224, 46, '#1e6e4a'); chuVua(g, '1:45 KIỂM TRA', 14, -54, 220, 40, '#c8202c'); chuVua(g, 'CHÂM NƯỚC', 14, -2, 210, 40, '#33414f'); chuVua(g, 'ĐỂ LY GIẤY', 14, 50, 210, 40, '#33414f'); for (let i = 0; i < 2; i++) co(g, -72, 98 + i * 36, 14, 94 + i * 36, 100, 98 + i * 36, 7, '#b8a888'); elip(g, 14, 156, 24, 24, '#ffd93b', 6); g.restore(); },
  'hộp bánh': (g, c, t) => { duong(g, 'M-196 -96h392v292h-392z', '#fff0f4', 11); duong(g, 'M-220 -164h440v76h-440z', '#e0607a', 11); duong(g, 'M-30 -164h60v360h-60z', '#ffd93b', 8); duong(g, 'M0 -168C-54 -262 -156 -254 -134 -198C-118 -168 -52 -164 0 -168C52 -262 156 -254 134 -198C118 -168 52 -164 0 -168Z', '#ffd93b', 9); for (const [x, y] of [[-128, -28], [128, -28], [-128, 128], [128, 128]]) { elip(g, x, y, 40, 40, '#e8b06a', 7); for (const [dx, dy] of [[-14, -10], [12, -14], [0, 12]]) elip(g, x + dx, y + dy, 7, 7, '#7a4a1a'); } duong(g, 'M-150 18h300v78h-300z', '#ffffff', 7); chuVua(g, c || 'CẢM ƠN BÁC BẢY', 0, 57, 286, 42, '#c8202c'); },
  'dấu trang lá bàng': (g, c, t) => { const k = Math.sin(t * 3) * .03; g.save(); g.rotate(-.12 + k); duong(g, 'M0 -250C130 -170 168 -40 128 92C96 198 40 252 0 268C-40 252 -96 198 -128 92C-168 -40 -130 -170 0 -250Z', '#3f9e57', 11); co(g, 0, -226, 4, 0, 0, 238, 9, '#1e6e3a'); for (let i = 0; i < 5; i++) { const y = -160 + i * 74; co(g, 0, y, 58, y + 22, 102, y + 52, 7, '#2f7a44'); co(g, 0, y, -58, y + 22, -102, y + 52, 7, '#2f7a44'); } duong(g, 'M0 -196l17 36l40 5l-29 27l7 39l-35 -19l-35 19l7 -39l-29 -27l40 -5Z', '#ffd93b', 6); duong(g, 'M-108 118h216v74h-216z', '#fff6df', 7); chuVua(g, c || 'LÁ BÀNG', 0, 155, 200, 46, '#1e6e3a'); g.restore(); },
  'đèn lồng giấy': (g, c, t) => { const k = Math.sin(t * 2.2) * .05; g.save(); g.rotate(k);
    const hao = .5 + .5 * Math.sin(t * 3.4); g.globalAlpha = .16 + .1 * hao; elip(g, 0, -30, 196, 196, '#ffd65a'); g.globalAlpha = .22 + .12 * hao; elip(g, 0, -30, 152, 152, '#ffe28a'); g.globalAlpha = 1;
    duong(g, 'M0 -238L0 -168', 0, 8, '#3a2a1e');
    elip(g, 0, -30, 148, 138, '#ffd93b', 11);
    for (const q of [-.66, -.33, 0, .33, .66]) { g.save(); g.beginPath(); g.ellipse(q * 74, -30, 148 - Math.abs(q) * 74, 138, 0, 0, TAU); g.clip(); duong(g, `M${q * 148} -168L${q * 148} 108`, 0, 5, 'rgba(160,90,20,.55)'); g.restore(); }
    elip(g, 0, -30, 62, 58, 'rgba(255,246,200,.85)');
    duong(g, 'M-64 -186h128v34h-128z', '#a83226', 8); duong(g, 'M-64 92h128v34h-128z', '#a83226', 8);
    duong(g, 'M0 -118l21 43l47 6l-34 33l8 47l-42 -22l-42 22l8 -47l-34 -33l47 -6Z', '#c8202c', 7);
    chuVua(g, c || 'ĐÈN RẰM', 0, 58, 210, 44, '#c8202c');
    co(g, 0, 126, 26, 176, 6, 226, 9, '#c8202c'); elip(g, 6, 232, 15, 15, '#ffd93b', 5);
    for (const dx of [-24, -12, 0, 12, 24]) duong(g, `M6 244L${6 + dx} 306`, 0, 7, '#e0394a');
    g.restore(); },
  'khung đèn tre': (g, c, t) => { const k = Math.sin(t * 2.6) * .04; g.save(); g.rotate(-.06 + k);
    duong(g, 'M0 -244L0 -176', 0, 8, '#3a2a1e');
    for (const y of [-140, -70, 0, 70, 140]) { const rx = 148 * Math.sqrt(Math.max(.06, 1 - (y / 158) ** 2)); g.lineWidth = 11; g.strokeStyle = DEN; g.beginPath(); g.ellipse(0, y, rx, 24, 0, 0, TAU); g.stroke(); g.lineWidth = 6; g.strokeStyle = '#c9a86a'; g.beginPath(); g.ellipse(0, y, rx, 24, 0, 0, TAU); g.stroke(); }
    for (const q of [-.8, -.4, 0, .4, .8]) { let pth = ''; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; pth += (i ? 'L' : 'M') + (q * 148 * Math.sin(a)).toFixed(1) + ' ' + (-140 * Math.cos(a)).toFixed(1); } duong(g, pth, 0, 9, '#8a6a3a'); }
    duong(g, 'M-62 -186h124v34h-124z', '#8a6a45', 8); duong(g, 'M-62 140h124v34h-124z', '#8a6a45', 8);
    for (const [x, y] of [[-92, -96], [80, -128], [-46, 112], [98, 52]]) elip(g, x, y, 26, 13, 'rgba(220,210,190,.55)');
    if (c) chuVua(g, c, 0, 216, 260, 40, '#8a6a3a'); g.restore(); },
  'sào tre': (g, c, t) => { const k = Math.sin(t * 3) * .03; g.save(); g.rotate(-.72 + k);
    duong(g, 'M-16 -300h32v600h-32z', '#c9a86a', 9);
    for (let y = -240; y <= 240; y += 96) duong(g, `M-20 ${y}h40v14h-40z`, '#8a6a3a', 5);
    duong(g, 'M0 -300C70 -330 96 -292 62 -252', 0, 15, '#8a6a3a');
    elip(g, 58, -248, 13, 13, '#c8202c', 5);
    if (c) chuVua(g, c, 0, 344, 240, 40, '#8a6a3a'); g.restore(); },
  'giỏ đồ giặt': (g, c, t) => { const k = Math.sin(t * 2.4) * .03; g.save(); g.rotate(k);
    co(g, -168, -96, 0, -238, 168, -96, 15, '#2c5a72');
    for (const [x, mau] of [[-104, '#e0607a'], [0, '#2f9e8f'], [104, '#f2c14e']]) elip(g, x, -92, 78, 56, mau, 7);
    duong(g, 'M-196 -84h392l-36 238q-4 30 -34 30h-252q-30 0 -34 -30z', 'rgba(120,190,220,.88)', 10);
    for (let i = 0; i < 7; i++) duong(g, `M${-164 + i * 55} -78L${-146 + i * 49} 176`, 0, 6, 'rgba(44,90,114,.55)');
    for (let i = 0; i < 3; i++) duong(g, `M${-186 + i * 12} ${-18 + i * 66}h${372 - i * 24}`, 0, 6, 'rgba(44,90,114,.5)');
    duong(g, 'M-196 -84h392v34h-392z', '#2c5a72', 7);
    chuVua(g, c || 'ĐỒ GIẶT', 0, 96, 300, 52, '#0d3547'); g.restore(); },
  'chiếc tất đỏ': (g, c, t) => { const k = Math.sin(t * 3) * .06; g.save(); g.rotate(.32 + k);
    duong(g, 'M-62 -196h124v196l96 72q44 34 30 86q-12 46 -66 50l-122 8q-62 4 -62 -58z', '#d3222f', 11);
    duong(g, 'M-62 -196h124v52h-124z', '#fff6dc', 8);
    duong(g, 'M-62 -132h124v26h-124z', '#ffd93b', 6);
    elip(g, 128, 168, 52, 40, 'rgba(255,180,180,.55)');
    if (c) { g.save(); g.rotate(-.32); duong(g, 'M-104 232h208v76h-208z', '#fff6dc', 7); chuVua(g, c, 0, 270, 190, 48, '#c8202c'); g.restore(); }
    g.restore(); },
  'kẹp dài': (g, c, t) => { const k = Math.sin(t * 2.8) * .03; g.save(); g.rotate(-.62 + k);
    duong(g, 'M-14 -292h28l10 470q2 34 -24 34q-26 0 -24 -34z', '#8fa3b8', 8);
    duong(g, 'M34 -292h28l-16 470q-2 34 -28 30q-24 -4 -18 -38z', '#5a6b7d', 8);
    elip(g, 12, 196, 30, 30, '#39424e', 7);
    duong(g, 'M-52 208h128v104q0 28 -28 28h-72q-28 0 -28 -28z', '#e07b39', 9);
    for (let i = 0; i < 3; i++) duong(g, `M${-28 + i * 40} 214v52`, 0, 7, '#8a4a16');
    chuVua(g, 'GĂNG', 12, 300, 110, 34, '#fff6dc');
    if (c) chuVua(g, c, 12, -338, 260, 42, '#14546e'); g.restore(); },
  'hộp dụng cụ': (g, c, t) => { const k = Math.sin(t * 2.4) * .03; g.save(); g.rotate(k);
    co(g, -110, -104, 0, -212, 110, -104, 20, '#39424e');
    duong(g, 'M-210 -104h420v250q0 30 -30 30h-360q-30 0 -30 -30z', '#c0392b', 11);
    duong(g, 'M-210 -104h420v58h-420z', '#8f2a20', 8);
    duong(g, 'M-210 22h420', 0, 8, 'rgba(60,16,12,.5)');
    for (const x of [-128, 128]) { duong(g, `M${x - 30} -58h60v74h-60z`, '#ffd93b', 7); elip(g, x, -20, 13, 13, '#39424e', 5); }
    duong(g, 'M-118 52h236v84h-236z', '#fff6dc', 7);
    chuVua(g, c || 'DỤNG CỤ', 0, 94, 220, 46, '#c8202c'); g.restore(); },
  'sổ trực': (g, c, t) => { g.save(); g.rotate(-.04);
    duong(g, 'M-168 -222h300q36 0 36 36v344q0 30 -30 30h-306z', '#14546e', 11);
    duong(g, 'M-168 -222h38v410h-38z', '#0d3547', 8);
    duong(g, 'M-104 -178h236v320h-236z', '#fff6dc', 7);
    chuVua(g, c || 'SỔ TRỰC', 14, -126, 224, 50, '#14546e');
    chuVua(g, '1H17 · MÁY 4', 14, -62, 220, 42, '#c8202c');
    chuVua(g, '3 ĐÊM TỰ CHẠY', 14, -8, 220, 38, '#33414f');
    for (let i = 0; i < 3; i++) co(g, -72, 48 + i * 38, 14, 42 + i * 38, 100, 48 + i * 38, 7, '#b8a888');
    elip(g, 14, 158, 24, 24, '#ffd93b', 6); g.restore(); },
  'hộp bút chì màu': (g, c, t) => { const k = Math.sin(t * 2.4) * .03; g.save(); g.rotate(k);
    ['#d3222f', '#e07b39', '#ffd93b', '#3aa35b', '#2f62b0', '#7a4a8c'].forEach((m, i) => { const x = -150 + i * 60;
      duong(g, `M${x} -118L${x + 20} -196L${x + 40} -118v62h-40z`, m, 7);
      duong(g, `M${x + 9} -146h22l-11 -34z`, '#f4ead2', 5); });
    duong(g, 'M-208 -72h416v238q0 28 -28 28h-360q-28 0 -28 -28z', '#1f6fb2', 11);
    duong(g, 'M-208 -72h416v54h-416z', '#17517f', 8);
    co(g, -168, 132, -30, 96, 168, 124, 15, '#35c4e8');
    duong(g, 'M-150 8h300v78h-300z', '#fff6dc', 7);
    chuVua(g, c || 'BÚT CHÌ MÀU', 0, 47, 292, 50, '#17517f'); g.restore(); },
  'bảng trực nhật': (g, c, t) => { const k = Math.sin(t * 2.2) * .025; g.save(); g.rotate(-.03 + k);
    duong(g, 'M-196 -252h392v504h-392z', '#fff6dc', 11);
    duong(g, 'M-196 -252h392v92h-392z', '#175c3d', 8);
    chuVua(g, c || 'TRỰC NHẬT', 0, -206, 360, 58, '#fff6dc');
    chuVua(g, 'CHIỀU QUA', 0, -104, 300, 44, '#5a4632');
    chuVua(g, 'Phúc', -82, -6, 150, 62, '#33414f');
    co(g, -158, 24, -82, -6, -6, -36, 13, '#c8202c');
    chuVua(g, '→ Yến', 104, -6, 170, 62, '#c8202c');
    chuVua(g, 'ĐỔI CA', 0, 92, 260, 56, '#c8202c');
    chuVua(g, 'SÁNG: YẾN QUÉT SÂN', 0, 178, 360, 40, '#33414f'); g.restore(); },
  'sổ đồ dùng chung': (g, c, t) => { g.save(); g.rotate(-.04);
    duong(g, 'M-190 -218h320q34 0 34 34v330q0 28 -28 28h-326z', '#2f8f5b', 11);
    duong(g, 'M-190 -218h38v392h-38z', '#175c3d', 8);
    duong(g, 'M-118 -172h224v306h-224z', '#fff6dc', 7);
    chuVua(g, c || 'ĐỒ DÙNG CHUNG', -6, -112, 216, 44, '#175c3d');
    chuVua(g, 'AI CẤT → GHI SỔ', -6, -48, 212, 36, '#c8202c');
    for (let i = 0; i < 3; i++) co(g, -88, 16 + i * 40, -6, 10 + i * 40, 76, 16 + i * 40, 7, '#b8a888');
    elip(g, -6, 150, 24, 24, '#ffd93b', 6); g.restore(); },
  'điện thoại ứng dụng thang máy': (g, c, t) => { const k = Math.sin(t * 2.4) * .02; g.save(); g.rotate(k);
    duong(g, 'M-112 -258Q-112 -282 -86 -282L86 -282Q112 -282 112 -258L112 258Q112 282 86 282L-86 282Q-112 282 -112 258Z', '#23242b', 11);
    duong(g, 'M-94 -246L94 -246L94 240L-94 240Z', '#eef6fb', 5);
    duong(g, 'M-94 -246h188v64h-188z', '#17517f', 6);
    chuVua(g, c || 'THANG MÁY', 0, -214, 176, 36, '#fff6dc');
    chuVua(g, '6:30', 0, -128, 150, 62, '#17517f');
    chuVua(g, 'NHẬN DIỆN ÔNG TƯ', 0, -76, 164, 27, '#5a7690');
    [[7, -34], [4, 34], [1, 102]].forEach(([n, y]) => { elip(g, 0, y, 34, 30, n === 4 ? '#e8a13a' : '#dfe6ee', 6); chuVua(g, String(n), 0, y, 56, 40, n === 4 ? '#7a2a12' : '#33414f'); });
    for (const dx of [-24, -6, 14]) co(g, dx, 12, dx + 8, 34, dx + 16, 56, 4, '#8c4a1e');
    chuVua(g, 'TỰ THÊM TẦNG 4', 0, 172, 176, 34, '#c8202c');
    chuVua(g, 'nhắc: thứ bảy thăm', 0, 214, 176, 28, '#175c3d'); g.restore(); },
  'lịch trực bảo vệ': (g, c, t) => { g.save(); g.rotate(-.04);
    duong(g, 'M-176 -238h330q36 0 36 36v374q0 30 -30 30h-336z', '#17517f', 11);
    duong(g, 'M-176 -238h40v440h-40z', '#0d3547', 8);
    duong(g, 'M-108 -196h252v356h-252z', '#fff6dc', 7);
    chuVua(g, c || 'LỊCH TRỰC', 18, -142, 240, 50, '#17517f');
    chuVua(g, '6:30 · TẦNG 4', 18, -78, 240, 40, '#c8202c');
    chuVua(g, 'mấy tháng liền', 18, -28, 240, 36, '#33414f');
    chuVua(g, 'SĐT bà Liên', 18, 28, 240, 38, '#175c3d');
    chuVua(g, 'THỨ BẢY: THĂM', 18, 86, 240, 38, '#c8202c');
    elip(g, 18, 148, 24, 24, '#ffd93b', 6); g.restore(); },
  'thuyền giấy': (g, c, t) => { const k = Math.sin(t * 2.2) * .03; g.save(); g.rotate(k);
    elip(g, 0, 168, 215, 34, 'rgba(87,182,217,.55)', 5);
    duong(g, 'M-228 42L228 42L142 142L-142 142Z', '#ffffff', 11);
    duong(g, 'M-228 42L0 -118L0 42Z', '#f2f7fb', 10);
    duong(g, 'M228 42L0 -118L0 42Z', '#e3eef7', 10);
    duong(g, 'M-82 42L0 -168L82 42Z', '#ffffff', 10);
    for (let i = -3; i <= 3; i++) co(g, i * 38, 52, i * 34, 96, i * 28, 136, 3, 'rgba(90,140,190,.65)');
    co(g, -188, 78, 0, 84, 188, 78, 3, 'rgba(90,140,190,.65)');
    co(g, -160, 110, 0, 116, 160, 110, 3, 'rgba(90,140,190,.65)');
    elip(g, 0, 18, 20, 15, '#8a6a3a', 5);
    chuVua(g, c || 'BÀ ƠI', 0, 96, 250, 46, '#33414f');
    chuVua(g, 'giấy vở ô ly · bút chì', 0, -196, 300, 30, '#17517f'); g.restore(); },
  'giỏ hoa sen': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .02);
    duong(g, 'M-168 -36Q0 -348 168 -36', null, 18, '#8a5a34');
    for (const [x, y, r] of [[-128, -92, 58], [0, -132, 68], [128, -92, 58], [-64, -58, 50], [64, -58, 50]]) {
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5;
        elip(g, x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .45, r * .52, r * .34, '#f49ac1', 6, a); }
      elip(g, x, y, r * .3, r * .26, '#ffd93b', 5); }
    elip(g, -196, -18, 76, 30, '#3fae5f', 7, -.35); elip(g, 196, -18, 76, 30, '#3fae5f', 7, .35);
    duong(g, 'M-196 -28L196 -28L152 196L-152 196Z', '#c98a4b', 11);
    for (const y of [28, 82, 136]) co(g, -182 + (y - 28) * .18, y, 0, y + 8, 182 - (y - 28) * .18, y, 7, '#8a5a34');
    for (let i = -3; i <= 3; i++) co(g, i * 52, -22, i * 46, 86, i * 40, 190, 6, 'rgba(122,74,34,.75)');
    chuVua(g, c || 'SEN HỒNG', 0, 108, 270, 48, '#7a2a12'); g.restore(); },
  'vợt lưới': (g, c, t) => { g.save(); g.rotate(-.12 + Math.sin(t * 1.8) * .02);
    co(g, -28, 252, -6, 70, 22, -58, 30, '#8a5a34');
    co(g, -28, 252, -6, 70, 22, -58, 12, '#c98a4b');
    elip(g, 62, -168, 168, 126, 'rgba(190,232,248,.45)', 16);
    for (let i = -3; i <= 3; i++) { co(g, 62 + i * 42, -282, 62 + i * 46, -168, 62 + i * 42, -54, 4, 'rgba(70,88,108,.8)');
      co(g, -92, -168 + i * 34, 62, -158 + i * 36, 216, -168 + i * 34, 4, 'rgba(70,88,108,.8)'); }
    duong(g, 'M-140 168h250v64h-250z', '#17517f', 8);
    chuVua(g, c || 'VỢT RÁC', -15, 200, 232, 40, '#fff6dc'); g.restore(); },
  'tờ giấy nhắn': (g, c, t) => { g.save(); g.rotate(-.04 + Math.sin(t * 2) * .015);
    duong(g, 'M-150 -190L150 -190L150 210L-150 210Z', '#ffffff', 10);
    duong(g, 'M150 -190L150 -120L82 -190Z', '#e8eef4', 7);
    elip(g, 0, -162, 17, 17, '#c8202c', 5);
    for (const y of [-96, -58, 92, 130, 168]) co(g, -112, y, 0, y + 5, 112, y, 5, 'rgba(90,140,190,.6)');
    chuVua(g, c || 'SỬA GIÚP', 0, 22, 272, 54, '#c8202c');
    chuVua(g, 'giấy kẹp dưới yên', 0, -132, 250, 29, '#5a7690'); g.restore(); },
  'cờ lê': (g, c, t) => { g.save(); g.rotate(-.55 + Math.sin(t * 2) * .02);
    co(g, 0, 235, 0, 40, 0, -105, 52, '#8fa3b8');
    co(g, 0, 235, 0, 40, 0, -105, 30, '#c9d4de');
    g.save(); g.translate(0, -150); g.rotate(.7);
    duong(g, 'M-72 -72A102 102 0 1 0 72 -72L28 -18L-28 -18Z', '#aebfd0', 11); g.restore();
    elip(g, 0, 205, 30, 30, '#46586c', 7);
    duong(g, 'M-96 78h192v62h-192z', '#17517f', 8);
    chuVua(g, c || 'SỬA XE', 0, 110, 176, 40, '#fff6dc'); g.restore(); },
  'sổ giao hàng': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .02);
    duong(g, 'M-155 -195L155 -195L155 205L-155 205Z', '#2f8f7a', 11);
    duong(g, 'M-118 -160L128 -160L128 172L-118 172Z', '#fff6dc', 7);
    for (let i = 0; i < 7; i++) elip(g, -140, -150 + i * 52, 14, 14, '#ffd93b', 4);
    for (const y of [-58, -18, 22, 62]) co(g, -82, y, 8, y + 4, 98, y, 5, 'rgba(90,140,190,.65)');
    chuVua(g, c || 'GIAO NẾP', 5, -112, 230, 46, '#175c3d');
    chuVua(g, 'số điện thoại cô Lệ', 5, 128, 220, 30, '#c8202c'); g.restore(); },
  'giỏ xôi bắp': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .02);
    duong(g, 'M-165 -30Q0 -340 165 -30', null, 18, '#8a5a34');
    for (const x of [-105, 0, 105]) { elip(g, x, -92, 42, 88, '#ffd93b', 7);
      for (const yy of [-145, -108, -72, -36]) for (const xx of [-20, 0, 20]) elip(g, x + xx, yy, 11, 11, '#ffe98a', 3);
      duong(g, 'M' + (x - 14) + ' -18L' + (x - 72) + ' 42L' + (x - 4) + ' 8Z', '#3f9e4d', 5);
      duong(g, 'M' + (x + 14) + ' -18L' + (x + 72) + ' 42L' + (x + 4) + ' 8Z', '#57b368', 5); }
    for (const x of [-70, 0, 70]) { const yy = -238 - ((t * 30 + x + 100) % 30); co(g, x, yy + 28, x - 12, yy + 13, x, yy, 8, 'rgba(140,170,190,.75)'); }
    duong(g, 'M-198 -28L198 -28L155 200L-155 200Z', '#c98a4b', 11);
    for (const y of [30, 86, 142]) co(g, -184 + (y - 30) * .2, y, 0, y + 8, 184 - (y - 30) * .2, y, 7, '#8a5a34');
    for (let i = -3; i <= 3; i++) co(g, i * 53, -22, i * 47, 88, i * 41, 194, 6, 'rgba(122,74,34,.75)');
    chuVua(g, c || 'XÔI BẮP', 0, 112, 270, 50, '#7a2a12'); g.restore(); },
  'khay bánh mì': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .015);
    const chay = (c || '').includes('CHÁY');
    for (let i = 0; i < 3; i++) { const y = -118 + i * 62;
      duong(g, `M-196 ${y}Q-150 ${y - 44} -60 ${y - 40}L130 ${y - 40}Q205 ${y - 36} 196 ${y}Q205 ${y + 34} 120 ${y + 38}L-80 ${y + 38}Q-196 ${y + 34} -196 ${y}Z`, '#e8a13a', 8);
      for (const x of [-110, -30, 55]) co(g, x, y - 18, x + 22, y - 4, x + 44, y - 20, 8, '#fff3d6'); }
    if (chay) { duong(g, 'M118 -158Q205 -152 196 -118Q205 -84 122 -80L96 -118Z', '#4a2c17', 7);
      chuVua(g, 'cháy xém một góc', 96, -196, 240, 34, '#7a2a12'); }
    duong(g, 'M-232 -8L232 -8L196 168L-196 168Z', '#8fa3b8', 10);
    duong(g, 'M-232 -8L232 -8L222 44L-222 44Z', '#c9d4de', 7);
    chuVua(g, c || 'BÁNH MÌ', 0, 108, 360, 50, '#7a2a12');
    chuVua(g, 'khay bánh mì', 0, 152, 220, 28, '#46586c'); g.restore(); },
  'khăn ướt': (g, c, t) => { g.save(); g.rotate(-.05 + Math.sin(t * 2) * .02);
    duong(g, 'M-150 -180Q-60 -215 30 -188Q120 -162 152 -196L138 150Q60 188 -30 158Q-118 130 -140 162Z', '#bfe8dc', 10);
    for (const y of [-96, -30, 36, 100]) co(g, -128, y, 0, y + 14, 130, y - 6, 7, 'rgba(47,143,122,.55)');
    for (const [x, y] of [[-88, -140], [52, -118], [-30, 128], [96, 66]]) { elip(g, x, y, 17, 24, '#5fb8d8', 5); elip(g, x - 5, y - 7, 5, 7, '#fff'); }
    duong(g, 'M-150 18h300v66h-300z', '#ffffff', 7);
    chuVua(g, c || 'KHĂN ƯỚT', 0, 52, 280, 44, '#175c3d'); g.restore(); },
  'chậu nước': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .015);
    duong(g, 'M-215 -60L215 -60L168 190L-168 190Z', '#2f8f7a', 11);
    elip(g, 0, -60, 215, 52, '#8fd8f2', 9);
    elip(g, -60, -66, 92, 22, 'rgba(255,255,255,.75)', 4);
    for (const x of [-120, 30, 130]) { const yy = -150 - ((t * 26 + x + 200) % 30); co(g, x, yy + 26, x - 10, yy + 12, x, yy, 7, 'rgba(95,184,216,.8)'); }
    duong(g, 'M118 -96Q196 -110 208 -52L186 96Q140 116 116 84Z', '#bfe8dc', 8);
    chuVua(g, 'khăn ướt', 162, 18, 120, 30, '#175c3d');
    chuVua(g, c || 'CHẬU NƯỚC', -28, 96, 300, 50, '#fff6dc'); g.restore(); },
  'túi bột mì': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .02);
    duong(g, 'M-120 -196Q0 -238 120 -196L168 168Q0 212 -168 168Z', '#f3e2c2', 11);
    duong(g, 'M-120 -196Q0 -158 120 -196L132 -128Q0 -92 -132 -128Z', '#e3cfa3', 8);
    elip(g, 0, -196, 86, 30, '#ffffff', 7);
    for (const [x, y] of [[-88, -40], [74, -64], [-52, 118], [92, 96]]) elip(g, x, y, 26, 15, 'rgba(255,255,255,.85)', 3);
    duong(g, 'M-150 -6h300v76h-300z', '#c65b3a', 8);
    chuVua(g, c || 'BỘT MÌ', 0, 33, 280, 54, '#fff6dc');
    chuVua(g, 'bột mì giao sáng', 0, 132, 260, 32, '#7a4a22'); g.restore(); },
  'máy thu tín hiệu': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .015);
    duong(g, 'M120 -150L232 -268', 0, 10); elip(g, 238, -274, 16, 16, '#ffcf33', 6);
    for (let i = 0; i < 3; i++) { const k = .5 + .5 * Math.sin(t * 5 - i * 1.2); g.globalAlpha = .35 + .55 * k;
      elip(g, 238, -274, 34 + i * 30, 34 + i * 30, 0, 7); g.globalAlpha = 1; }
    duong(g, 'M-230 -150h460v320h-460z', '#2b3a4f', 11);
    duong(g, 'M-196 -116h300v168h-300z', '#0d2233', 8);
    for (let i = 0; i < 3; i++) { const x = -150 + i * 96, k = .6 + .4 * Math.sin(t * 6 - i * 2);
      duong(g, `M${x} 22L${x + 18} ${22 - 96 * k}L${x + 38} 22`, 0, 11, '#5ff2c8'); elip(g, x + 19, 22 - 96 * k, 10, 10, '#ffcf33', 4); }
    chuVua(g, '21:07 · BA NHỊP', -46, -84, 270, 36, '#5ff2c8');
    elip(g, 162, -62, 34, 34, '#c9d4de', 8); duong(g, 'M162 -62L184 -84', 0, 9);
    elip(g, 162, 26, 22, 22, '#e0485a', 6);
    duong(g, 'M-230 76h460v94h-460z', '#ffcf33', 8);
    chuVua(g, c || 'TÍN HIỆU', 0, 124, 400, 52, '#7a2a12'); g.restore(); },
  'sổ nhật ký trạm': (g, c, t) => { g.save(); g.rotate(-.04 + Math.sin(t * 2) * .015);
    duong(g, 'M-170 -220h320q30 0 30 30v380q0 30 -30 30h-320z', '#5a3d6b', 11);
    duong(g, 'M-138 -188h286v376h-286z', '#fff6dc', 7);
    duong(g, 'M-170 -220h36v440h-36z', '#41294f', 8);
    elip(g, 5, -118, 52, 52, '#2b6cb0', 7); elip(g, -12, -132, 20, 13, '#7fb069'); elip(g, 24, -102, 17, 11, '#7fb069');
    duong(g, 'M-62 -168L-96 -202M72 -168L106 -202', 0, 8);
    chuVua(g, c || 'NHẬT KÝ', 5, -28, 270, 56, '#41294f');
    chuVua(g, 'TRẠM THU · 20 NĂM', 5, 26, 270, 34, '#7a5a8c');
    for (let i = 0; i < 3; i++) co(g, -104, 78 + i * 36, 5, 74 + i * 36, 112, 78 + i * 36, 8, '#9a8aa8');
    g.restore(); },
  'la bàn đo góc': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .02);
    elip(g, 0, -30, 196, 196, '#c98a2e', 12); elip(g, 0, -30, 168, 168, '#fff6dc', 7);
    for (let i = 0; i < 24; i++) { const k = i * Math.PI / 12, r1 = i % 6 ? 140 : 122;
      duong(g, `M${Math.sin(k) * r1} ${-30 - Math.cos(k) * r1}L${Math.sin(k) * 158} ${-30 - Math.cos(k) * 158}`, 0, i % 6 ? 5 : 9); }
    chuVua(g, 'B', 0, -172, 60, 44, '#c8202c'); chuVua(g, 'Đ', 140, -30, 60, 40, '#33414f');
    chuVua(g, 'N', 0, 112, 60, 40, '#33414f'); chuVua(g, 'T', -140, -30, 60, 40, '#33414f');
    g.save(); g.translate(0, -30); g.rotate(.035 + Math.sin(t * 3) * .012);
    duong(g, 'M0 -138L24 0L0 30L-24 0Z', '#c8202c', 6); duong(g, 'M0 138L24 0L0 -30L-24 0Z', '#33414f', 6); g.restore();
    elip(g, 0, -30, 18, 18, '#ffcf33', 6);
    duong(g, 'M-150 196h300v64h-300z', '#2b4a7a', 8);
    chuVua(g, c || 'LA BÀN', 0, 228, 280, 44, '#fff6dc');
    chuVua(g, 'lệch đúng 2 độ', 0, -262, 280, 36, '#7a2a12'); g.restore(); },
  'hộp pin dự phòng': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .015);
    duong(g, 'M-70 -218h140v44h-140z', '#33414f', 9);
    duong(g, 'M-196 -174h392v352h-392z', '#2f7a5a', 11);
    duong(g, 'M-196 -174h392v66h-392z', '#256347', 8);
    for (let i = 0; i < 4; i++) { const on = i < 3 || Math.sin(t * 6) > 0;
      duong(g, `M${-150 + i * 82} -84h62v44h-62z`, on ? '#5ff2c8' : '#9fc8b8', 6); }
    duong(g, 'M28 -18L-52 92h58L-24 168L86 44h-62L66 -18Z', '#ffcf33', 8);
    duong(g, 'M-196 96h392v82h-392z', '#fff6dc', 8);
    chuVua(g, c || 'PIN DỰ PHÒNG', 0, 138, 370, 46, '#175c3d'); g.restore(); },
  'ảnh trái đất': (g, c, t) => { g.save(); g.rotate(-.03 + Math.sin(t * 2) * .012);
    duong(g, 'M-210 -240h420v480h-420z', '#fffdf6', 11);
    duong(g, 'M-182 -212h364v372h-364z', '#0d2a4a', 7);
    for (const [x, y] of [[-140, -180], [130, -196], [-158, 110], [150, 96], [92, -160]]) elip(g, x, y, 5, 5, '#ffffff');
    elip(g, 0, -26, 148, 148, '#2b7fd4', 8);
    elip(g, -58, -82, 58, 34, '#5aa85a'); elip(g, 52, -30, 66, 42, '#7fb069'); elip(g, -28, 58, 48, 28, '#5aa85a');
    for (let i = 0; i < 4; i++) co(g, -120 + i * 18, -120 + i * 56, 0, -150 + i * 56, 118 - i * 14, -112 + i * 56, 15, 'rgba(255,255,255,.9)');
    chuVua(g, c || 'TRÁI ĐẤT', 0, 198, 340, 52, '#0d2a4a'); g.restore(); },
  'vé phà giấy': (g, c, t) => { g.save(); g.rotate(-.05 + Math.sin(t * 2) * .015);
    duong(g, 'M-250 -130h500v260h-500z', '#f2dfae', 11);
    duong(g, 'M-250 -130h500v66h-500z', '#2f7a6b', 8);
    chuVua(g, c || 'VÉ PHÀ', -142, -97, 185, 44, '#fff6dc');
    chuVua(g, 'SỐ 12 · 15 NĂM', 62, -97, 170, 32, '#ffcf33');
    for (let y = -104; y <= 104; y += 26) elip(g, 158, y, 8, 8, '#e8dcc4', 4);
    duong(g, 'M-218 -28Q-160 -64 -104 -30Q-48 -66 8 -30Q64 -64 118 -30L118 34Q64 2 8 34Q-48 0 -104 34Q-160 2 -218 34Z', '#7ec8d8', 7);
    duong(g, 'M-150 6L-96 -38h96l34 44Z', '#8a5a2e', 7);
    duong(g, 'M-58 -38v-34M-58 -72h44l-12 16 12 16h-44', 0, 8, '#5a3d1e');
    chuVua(g, 'khi nào Chi về, Sơn chèo phà qua đón', -40, 76, 360, 31, '#6b5a3a');
    chuVua(g, 'vé vàng ố giữ trong ví', -40, 112, 300, 28, '#9a7a4a');
    elip(g, 204, 62, 36, 36, 0, 0); g.lineWidth = 7; g.strokeStyle = '#2f7a6b';
    g.beginPath(); g.arc(204, 62, 34, 0, TAU); g.stroke();
    chuVua(g, 'BẾN', 204, 62, 56, 32, '#2f7a6b'); g.restore(); },
  'chìa khóa nhà cũ': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .02);
    elip(g, -118, -128, 58, 58, 0, 0); g.lineWidth = 17; g.strokeStyle = DEN;
    g.beginPath(); g.arc(-118, -128, 56, 0, TAU); g.stroke();
    g.lineWidth = 11; g.strokeStyle = '#c98a2e'; g.beginPath(); g.arc(-118, -128, 56, 0, TAU); g.stroke();
    duong(g, 'M-76 -86L96 86', 0, 30, '#c98a2e');
    duong(g, 'M58 48l52 -8M88 78l46 -4', 0, 24, '#c98a2e');
    duong(g, 'M-52 -168Q30 -196 74 -128L34 -66Q-30 -92 -52 -168Z', '#c65b3a', 8);
    elip(g, -28, -142, 12, 12, '#fff6dc', 5);
    duong(g, 'M-196 62h392v118h-392z', '#7a4a22', 9);
    chuVua(g, c || 'NHÀ BÀ NGOẠI', 0, 106, 370, 46, '#fff6dc');
    chuVua(g, 'nhà mái ngói cạnh cây bàng', 0, 152, 340, 29, '#ffcf33'); g.restore(); },
  'hộp thiếc cuống vé': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .015);
    for (let i = 0; i < 4; i++) { g.save(); g.translate(-132 + i * 86, -178 - (i % 2) * 22); g.rotate(-.14 + i * .09);
      duong(g, 'M-52 -72h104v144h-104z', i % 2 ? '#f2dfae' : '#fff6dc', 7);
      duong(g, 'M-52 -72h104v34h-104z', '#2f7a6b', 6);
      chuVua(g, 'VÉ', 0, -55, 80, 28, '#fff6dc');
      for (let j = 0; j < 3; j++) co(g, -34, -8 + j * 26, 0, -11 + j * 26, 34, -8 + j * 26, 6, '#9a8a6a');
      g.restore(); }
    duong(g, 'M-216 -96h432v58h-432z', '#8fa3a8', 10);
    duong(g, 'M-196 -38h392v224h-392z', '#5f7a7d', 11);
    duong(g, 'M-196 -38h392v52h-392z', '#4a6366', 8);
    elip(g, 0, -8, 24, 24, '#ffcf33', 7);
    chuVua(g, c || 'CUỐNG VÉ', 0, 58, 340, 56, '#fff6dc');
    chuVua(g, 'xếp theo từng năm · khớp số 12', 0, 116, 360, 31, '#ffcf33');
    chuVua(g, 'giữ ở nhà chờ bến phà', 0, 154, 320, 28, '#d8e8e4'); g.restore(); },
  'hợp đồng bán nhà': (g, c, t) => { g.save(); g.rotate(-.03 + Math.sin(t * 2) * .012);
    duong(g, 'M-170 -232L116 -232L176 -172L176 232L-170 232Z', '#fffdf6', 11);
    duong(g, 'M116 -232L116 -172L176 -172Z', '#e8dfcd', 8);
    duong(g, 'M-170 -232h346v74h-346z', '#7a2a12', 8);
    chuVua(g, c || 'HỢP ĐỒNG', 0, -195, 310, 50, '#fff6dc');
    chuVua(g, 'bán nhà cũ · phá làm kho', 0, -122, 320, 34, '#7a2a12');
    for (let i = 0; i < 5; i++) co(g, -128, -70 + i * 36, 0, -73 + i * 36, i % 3 === 2 ? 44 : 128, -70 + i * 36, 8, '#8b8578');
    duong(g, 'M-128 128h112M44 128h96', 0, 7, '#5a6b7a');
    chuVua(g, 'chưa ký', -86, 164, 120, 34, '#c8202c');
    chuVua(g, 'sáng mai người mua tới', 62, 164, 165, 25, '#5a6b7a');
    elip(g, 118, 196, 30, 30, 0, 0); g.lineWidth = 6; g.strokeStyle = '#c8202c';
    g.beginPath(); g.arc(118, 196, 28, 0, TAU); g.stroke();
    chuVua(g, '✕', 118, 196, 40, 40, '#c8202c'); g.restore(); },
  'biển phòng đọc': (g, c, t) => { g.save(); g.rotate(Math.sin(t * 2) * .012);
    duong(g, 'M-262 -142h524v248h-524z', '#8a5a2e', 12);
    duong(g, 'M-232 -112h464v188h-464z', '#a9713f', 7);
    for (const y of [-52, 8, 66]) co(g, -220, y, 0, y - 6, 220, y, 5, 'rgba(90,61,30,.55)');
    duong(g, 'M-96 -86Q-48 -108 0 -84Q48 -108 96 -86V-6Q48 -28 0 -4Q-48 -28 -96 -6Z', '#fff6dc', 8);
    duong(g, 'M0 -84V-4', 0, 7, '#8a5a2e');
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++)
      co(g, s * 78, -62 + i * 20, s * 40, -72 + i * 20, s * 14, -60 + i * 20, 6, '#9a8a6a');
    chuVua(g, c || 'PHÒNG ĐỌC SÁCH', 0, 40, 440, 56, '#fff6dc');
    chuVua(g, 'cuối tuần mở cửa cho trẻ trong xóm', 0, 86, 420, 29, '#ffcf33');
    duong(g, 'M-150 106v86M150 106v86', 0, 20, '#5a3d1e'); g.restore(); },
};
const TEN_DO = Object.keys(DO), DO_KHAC = { 'điện thoại': ['dien thoai', 'ghi âm', 'tin nhắn', 'cuộc gọi'], 'ti vi': ['tivi', 'tv', 'bản tin'], 'giấy tờ': ['hợp đồng', 'giấy nợ', 'giấy', 'đơn'], 'giấy xé': ['xé giấy', 'giấy rách'], 'ô tô': ['xe hơi', 'xe sang', 'xe'], 'cốc nước': ['ly nước', 'cốc'], 'thẻ đen': ['thẻ'], 'tim vỡ': ['tan vỡ'], 'tiền': ['tiền mặt', 'cọc tiền'], 'gói hàng': ['gói', 'hộp hàng', 'bưu kiện', 'kiện hàng'], 'hộp quà': ['quà', 'hộp'], 'biểu đồ': ['cổ phiếu'], 'vé tàu': ['vé xe', 'vé'], 'tấm ảnh': ['ảnh cũ', 'bức ảnh', 'hình cũ'], 'nửa ảnh': ['mảnh ảnh'], 'thẻ nhớ': ['thẻ lưu trữ', 'ổ nhớ'], 'cuốn sách': ['sách', 'quyển sách'], 'sách mở': ['sách đang mở', 'trang sách mở'], 'kính lúp': ['kính phóng đại'], 'chìa khóa': ['chìa'], 'lá thư': ['phong bì', 'bức thư'], 'ngọc mưa': ['viên ngọc', 'ngọc'], 'bình nước': ['bình gốm', 'chum nước'], 'sáo tre': ['sáo', 'ống sáo'], 'lá sen': ['sen'], 'hộp nhạc': ['hộp phát nhạc'], 'đèn pin': ['đèn'], 'hồ sơ quản thúc': ['hồ sơ đen', 'hồ sơ'], 'ô che mưa': ['chiếc ô', 'ô vàng', 'dù che mưa'], 'hộp bút màu': ['hộp bút', 'bút màu'], 'tờ phao': ['phao thi', 'phao'], 'tờ giấy nháp': ['giấy nháp', 'bản nháp'], 'thẻ dự thi': ['thẻ học sinh', 'thẻ thi'], 'máy tính cầm tay': ['máy tính bỏ túi', 'máy tính'], 'bài thi': ['đề thi', 'tờ đề'], 'thẻ mượn sách': ['thẻ mượn truyện', 'thẻ mượn'], 'chồng truyện tranh': ['chồng truyện', 'xấp truyện tranh', 'chồng sách'], 'poster truyện': ['poster sách', 'áp phích truyện', 'poster'], 'ốp điện thoại dày': ['ốp dày', 'ốp điện thoại', 'vỏ ốp'], 'củ sạc nhanh': ['củ sạc', 'bộ sạc nhanh', 'bộ sạc'], 'cáp sạc': ['dây sạc', 'cáp'], 'nhiệt kế': ['máy đo nhiệt'], 'sổ nợ': ['sổ ghi nợ', 'sổ ghi sổ', 'cuốn sổ nợ'], 'sổ nợ mở': ['sổ nợ đang mở', 'trang sổ nợ'], 'mũ bảo hiểm': ['mũ bảo hiểm cũ', 'nón bảo hiểm', 'mũ'], 'đĩa cơm': ['phần cơm', 'dĩa cơm', 'đĩa cơm sườn'], 'hộp cơm': ['hộp cơm mang về', 'cơm hộp'], 'thẻ sinh viên': ['thẻ sinh viên quẹt', 'thẻ quẹt'], 'lon nước': ['lon nước cam', 'nước cam lon', 'lon'], 'xe đạp': ['xe đạp sơn xanh', 'chiếc xe đạp', 'xe đạp xanh'], 'khóa số': ['khóa số xe đạp', 'ổ khóa số', 'khóa xe đạp'], 'tờ giấy ghi chú': ['giấy ghi chú', 'tờ giấy chú', 'giấy chú'], 'lá sen xanh': ['lá sen còn xanh', 'lá sen mướt'], 'gáo múc nước': ['gáo nước', 'gáo'], 'cá chép đỏ': ['cá chép', 'con cá chép'], 'tập hồ sơ lạ': ['hồ sơ lạ số 7', 'tập hồ sơ', 'hồ sơ lạ'], 'hồ sơ lạ mở': ['hồ sơ đang mở', 'trang hồ sơ lạ'], 'dụng cụ sửa ống': ['cờ lê sửa ống', 'cờ lê', 'dụng cụ tòa nhà'], 'tờ giấy hứa': ['giấy hứa', 'tờ hứa', 'lời hứa năm mười hai tuổi'], 'tờ giấy hứa mở': ['giấy hứa mở', 'trang giấy hứa'], 'hộp nhẫn': ['hộp đựng nhẫn', 'nhẫn cầu hôn'], 'nhẫn cỏ': ['chiếc nhẫn cỏ', 'vòng cỏ'], 'tờ đề thi': ['đề thi mặt sau đáp án', 'tờ đề in đáp án', 'đề in đáp án'], 'phong bì đề dự phòng': ['phong bì dự phòng', 'phong bì niêm phong', 'đề dự phòng niêm phong'], 'thẻ công thức': ['thẻ ba bước', 'thẻ đọc vẽ kiểm', 'thẻ ôn tập'], 'thẻ thông tin truyện': ['thẻ thông tin', 'thẻ giới thiệu truyện'], 'bản đồ hành trình': ['bản đồ phiêu lưu', 'bản đồ'], 'thẻ chuẩn chống nước': ['thẻ IP68', 'thẻ chống nước', 'bảng chuẩn IP'], 'túi chống nước': ['túi đựng điện thoại chống nước', 'túi bơi', 'bao chống nước'], 'khăn khô': ['khăn lau khô', 'khăn lau', 'khăn'], 'váy cưới': ['váy cưới trắng', 'chiếc váy cưới', 'váy cô dâu'], 'hộp kim chỉ': ['hộp chỉ', 'hộp kim', 'kim chỉ'], 'bàn ủi': ['bàn là', 'ủi đồ'], 'hộp thuốc giao': ['hộp thuốc', 'thuốc giao', 'hộp giao thuốc'], 'điều khiển drone': ['tay điều khiển', 'điều khiển bay', 'màn hình điều khiển'], 'vali vàng thẻ đỏ': ['vali thẻ đỏ', 'vali có chuông', 'vali của linh'], 'vali vàng thẻ xanh': ['vali thẻ xanh', 'vali của nam'], 'vé xe khách': ['vé xe', 'vé chuyến chín giờ'], 'khăn buộc vali': ['khăn hồng', 'khăn buộc tay kéo'], 'bản đồ tuyến đường': ['bản đồ đường mới', 'bản đồ tuyến', 'tuyến đường mới'], 'cọc mốc đỏ': ['cọc đỏ', 'cọc mốc tim đường', 'cọc mốc'], 'cuốn sổ chuyện làng': ['sổ chuyện làng', 'cuốn sổ làng', 'sổ chuyện'], 'nhãn tên': ['nhãn giấy ghi tên', 'nhãn giấy ướt', 'nhãn ướt', 'mẩu giấy ướt'], 'giấy cảm ơn': ['tờ giấy cảm ơn', 'giấy cám ơn', 'thư cảm ơn'], 'hộp cơm cà ri': ['hộp cà ri gà', 'hộp cà ri', 'cà ri gà'], 'khay cá': ['khay cá cho mèo', 'đĩa cá', 'khay thức ăn mèo'], 'khăn phủ piano': ['khăn phủ đàn', 'khăn piano', 'tấm khăn phủ'], 'ly chè đậu đỏ': ['ly chè', 'ly đậu đỏ', 'chè đậu đỏ'], 'sổ công thức': ['sổ ghi công thức', 'cuốn sổ công thức', 'sổ chè'], 'bảng hiệu': ['bảng hiệu quán chè', 'bảng quán chè', 'tấm bảng hiệu'], 'kéo cắt tóc': ['kéo cắt', 'cây kéo cắt tóc', 'chiếc kéo'], 'kẹp tóc hoa cúc': ['kẹp hoa cúc', 'kẹp tóc', 'chiếc kẹp hoa'], 'hộp xôi': ['hộp xôi còn ấm', 'hộp xôi sáng', 'xôi hộp'], 'ly giấy': ['chồng ly giấy', 'ly giấy mới', 'chiếc ly giấy'], 'tờ phân công': ['phân công châm nước', 'tờ phân công châm nước', 'bảng phân công'], 'sổ trực ca đêm': ['sổ trực', 'cuốn sổ trực', 'sổ bìa xanh'], 'hộp bánh': ['hộp bánh cảm ơn', 'bánh hộp', 'hộp bánh ngọt'], 'dấu trang lá bàng': ['dấu trang của na', 'lá bàng ép', 'dấu trang'], 'đèn lồng giấy': ['đèn lồng', 'đèn giấy', 'đèn của mây', 'đèn của cụ'], 'khung đèn tre': ['khung đèn tre cũ', 'khung đèn cũ', 'khung đèn'], 'sào tre': ['cây sào tre', 'cây sào'], 'giỏ đồ giặt': ['giỏ đồ', 'giỏ giặt', 'giỏ quần áo'], 'chiếc tất đỏ': ['tất đỏ', 'chiếc tất', 'tất lạc'], 'kẹp dài': ['kẹp gắp dài', 'chiếc kẹp dài', 'kẹp gắp'], 'hộp dụng cụ': ['hộp đồ nghề', 'hộp kỹ thuật'], 'sổ trực': ['cuốn sổ trực', 'sổ trực đêm'], 'hộp bút chì màu': ['hộp bút chì', 'hộp màu chung', 'hộp thiếc xanh'], 'bảng trực nhật': ['bảng phân công trực nhật', 'bảng đổi ca'], 'sổ đồ dùng chung': ['sổ ghi đồ dùng chung', 'cuốn sổ đồ dùng chung'], 'điện thoại ứng dụng thang máy': ['ứng dụng thang máy', 'điện thoại thang máy', 'nhật ký thang máy'], 'lịch trực bảo vệ': ['cuốn lịch trực', 'sổ lịch trực', 'lịch trực chung cư'], 'thuyền giấy': ['chiếc thuyền giấy', 'thuyền giấy trắng', 'thuyền của mận'], 'giỏ hoa sen': ['giỏ sen hồng', 'bó hoa sen', 'giỏ sen'], 'vợt lưới': ['vợt vớt rác', 'vợt rác trên kênh', 'chiếc vợt lưới'], 'tờ giấy nhắn': ['giấy nhắn', 'tờ giấy kẹp dưới yên', 'giấy giữ hộ xe', 'tờ giấy giữ hộ'], 'cờ lê': ['chiếc cờ lê', 'cờ lê sửa xe'], 'sổ giao hàng': ['cuốn sổ giao hàng', 'sổ giao nếp'], 'giỏ xôi bắp': ['giỏ xôi', 'giỏ bắp ngô', 'giỏ xôi nóng'], 'khay bánh mì': ['khay bánh', 'khay bánh đầu tiên'], 'khăn ướt': ['chiếc khăn ướt', 'khăn mát'], 'chậu nước': ['chậu nước mát', 'cái chậu nước'], 'túi bột mì': ['bao bột mì', 'túi bột', 'bao bột'], 'máy thu tín hiệu': ['máy thu', 'máy thu sóng'], 'sổ nhật ký trạm': ['sổ nhật ký', 'cuốn sổ nhật ký'], 'la bàn đo góc': ['la bàn', 'la bàn góc'], 'hộp pin dự phòng': ['hộp pin', 'pin dự phòng'], 'ảnh trái đất': ['ảnh trái đất in lớn', 'bức ảnh Trái Đất'], 'vé phà giấy': ['chiếc vé phà giấy', 'vé phà cũ', 'vé phà mười lăm năm'], 'chìa khóa nhà cũ': ['chìa khóa nhà bà ngoại', 'chùm chìa khóa nhà cũ'], 'hộp thiếc cuống vé': ['hộp thiếc', 'hộp cuống vé'], 'hợp đồng bán nhà': ['bản hợp đồng bán nhà', 'hợp đồng chưa ký'], 'biển phòng đọc': ['biển phòng đọc sách', 'tấm biển gỗ phòng đọc sách', 'biển gỗ phòng đọc'] };
const maDo = s => { s = s.normalize('NFC').toLowerCase().trim(); return TEN_DO.find(k => k === s) || TEN_DO.find(k => (DO_KHAC[k] || []).includes(s)) || TEN_DO.find(k => s.includes(k)) || TEN_DO.find(k => (DO_KHAC[k] || []).some(x => x.length > 3 && (' ' + s + ' ').includes(' ' + x + ' '))); };
const MO_DO = { 'cuốn sách': 'sách mở', 'sổ nợ': 'sổ nợ mở', 'tập hồ sơ lạ': 'hồ sơ lạ mở', 'tờ giấy hứa': 'tờ giấy hứa mở' }, DONG_DO = { 'sách mở': 'cuốn sách', 'sổ nợ mở': 'sổ nợ', 'hồ sơ lạ mở': 'tập hồ sơ lạ', 'tờ giấy hứa mở': 'tờ giấy hứa' }; // lệnh MỞ/ĐÓNG đổi trạng thái đồ vật đang cầm
