// MÁY ĐỌC KỊCH BẢN: chữ -> cảnh, góc quay, cử chỉ, phụ đề. Dùng nhan_vat.js + kho.js. Khung ngang và dọc dùng chung.
const C = document.getElementById('c'), G = C.getContext('2d', { alpha: false }), BW = 2420, BH = 1351; let W = 1080, H = 1920, NG = 0, VU = 0; // VU: kiểu một người kể, khung dọc, hình nằm giữa hai dải tên phim
const CHU = (s, w = 900) => `${w} ${s}px T`;
const vien = (g, s, x, y, co_, f, w = 14, v = DEN, cn = 'center') => { g.font = CHU(co_); g.textAlign = cn; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = v; g.strokeText(s, x, y); g.fillStyle = f; g.fillText(s, x, y); };
const bo = s => s.normalize('NFC').toLowerCase().trim();
const themNoi = ds => (ds || []).forEach(n => { if (n && /^[a-z0-9_]+$/.test(n.id || '') && n.ten) NOI['cu/' + n.id] = [bo(n.ten)]; }); // hình nền anh tự tải lên (dùng chung kho với Kể chuyện)
const NOI = { // tên gọi trong kịch bản -> hình nền
  phong_tong_tai: ['phòng tổng tài', 'phòng làm việc', 'văn phòng'], biet_thu_trong: ['biệt thự', 'phòng khách biệt thự'], cong_biet_thu_mua: ['cổng biệt thự', 'đêm mưa'], phong_hop: ['phòng họp', 'công ty'],
  le_duong: ['lễ đường', 'đám cưới'], sanh_tiec: ['sảnh tiệc', 'tiệc'], phong_co_dau: ['phòng cô dâu', 'phòng trang điểm'], cua_khach_san: ['khách sạn', 'cửa khách sạn'],
  phong_benh_vip: ['phòng bệnh', 'bệnh viện'], quan_ca_phe: ['quán cà phê', 'cà phê'], tiem_sua_dien_thoai: ['tiệm sửa điện thoại', 'tiệm điện thoại', 'quầy sửa điện thoại', 'cửa hàng điện thoại'], quan_com_dau_hem: ['quán cơm đầu hẻm', 'quán cơm bình dân', 'quán cơm', 'quầy cơm'], hanh_lang_xom_tro: ['hành lang xóm trọ', 'hành lang', 'đầu hành lang', 'máy bán nước'], san_truong: ['sân trường cột khóa xe', 'sân trường', 'cột khóa xe'], san_truong_xe: ['sân trường buổi sáng', 'cột khóa xe buổi sáng'], san_truong_khoa_dung: ['sân trường khóa đúng', 'cột khóa xe khóa đúng'], san_truong_giay: ['sân trường giấy ghi chú', 'cột khóa xe giấy ghi chú'], nha_xe_truong: ['nhà xe trường', 'cửa nhà xe', 'nhà xe'], nha_xe_mo: ['nhà xe đang mở', 'nhà xe mở cửa'], san_gieng_can: ['sân giếng làng mùa khô', 'sân giếng cạn', 'giếng làng cạn'], san_gieng_sen: ['sân giếng bụi sen', 'bụi sen cạnh giếng'], san_gieng_may: ['sân giếng chiều mây kéo', 'miệng giếng hốc đá'], san_gieng_keo_da: ['sân giếng cả làng khơi mạch', 'sân giếng kéo đá'], san_gieng_day: ['sân giếng đầy nước', 'giếng làng đầy nước'], ham_xe: ['hầm xe', 'hầm để xe'], nha_kho_hoang: ['nhà kho hoang', 'nhà kho'],
  dao_quan: ['đạo quán', 'trên núi'], hieu_thuoc_nam: ['hiệu thuốc'], dai_dien: ['đại điện', 'hoàng cung'], ngu_hoa_vien: ['ngự hoa viên'], khue_phong: ['khuê phòng', 'phòng cổ trang'], pho_co: ['phố cổ'], san_hoang_cung: ['sân hoàng cung', 'cổng hoàng cung'], nha_lao_co: ['nhà lao', 'ngục'],
  'cu/nha_que': ['nhà quê'], 'cu/lang_que': ['làng quê', 'cổng làng'], 'cu/cho': ['chợ'], 'cu/cong_truong': ['công trường'], 'cu/xom_tro': ['xóm trọ'], 'cu/pho_viet': ['phố', 'đường phố'], 'cu/san_thuong': ['sân thượng'], 'cu/ruong_lua': ['ruộng lúa'], 'cu/ngan_hang': ['ngân hàng'], 'cu/bep_nha': ['bếp'],
  'cu/san_bay': ['sân bay'], 'cu/ky_tuc_xa': ['ký túc xá'], 'cu/phong_tro_dai': ['phòng trọ'], 'cu/phong_tro_dai_dem': ['phòng trọ đêm', 'phòng trọ, đêm'], 'cu/lop_hoc': ['lớp học'], 'cu/cong_dai_hoc': ['cổng trường', 'trường đại học'], 'cu/thu_vien': ['thư viện', 'tiệm sách', 'tiệm truyện', 'tiệm cho thuê truyện'], 'cu/bep_quan': ['bếp quán', 'bếp nhà hàng'], 'cu/quan_an_dai': ['quán mì', 'quán ăn'], 'cu/quan_tra_sua': ['quán trà sữa'], 'cu/cua_hang': ['cửa hàng tiện lợi', 'siêu thị'], 'cu/kho_dong_hang': ['kho hàng', 'xưởng'], 'cu/cho_dem': ['chợ đêm'], 'cu/pho_dai': ['phố đêm đài loan', 'phố đêm'], 'cu/pho_dai_ngay': ['phố đài loan'], 'cu/san_ga': ['sân ga', 'ga tàu'] };
// VÙNG ĐỨNG của từng nền: [x trái, x phải, y bàn chân, cỡ người]. Chỉ gồm chỗ sàn trống (thảm, đường, sân), không có đồ đạc.
const DUNG = { biet_thu_trong: [660, 1760, 1080, .82], cong_biet_thu_mua: [640, 1780, 1100, .84], cua_khach_san: [730, 1690, 1110, .8], dai_dien: [690, 1730, 1120, .8], dao_quan: [560, 1860, 1120, .82], ham_xe: [640, 1780, 1080, .82], hieu_thuoc_nam: [640, 1800, 1150, .88], khue_phong: [660, 1720, 1140, .88], le_duong: [780, 1640, 1110, .78], ngu_hoa_vien: [600, 1820, 1140, .84], nha_kho_hoang: [640, 1780, 1110, .84], nha_lao_co: [640, 1780, 1100, .84], pho_co: [660, 1600, 1110, .82], phong_benh_vip: [1090, 1690, 1120, .84], phong_co_dau: [640, 1780, 1130, .86], phong_hop: [620, 1780, 1120, .84], phong_tong_tai: [620, 1800, 1120, .86], quan_ca_phe: [640, 1780, 1110, .85], tiem_sua_dien_thoai: [620, 1800, 1150, .84], quan_com_dau_hem: [540, 1880, 1150, .84], hanh_lang_xom_tro: [590, 1210, 1150, .84], san_truong: [560, 1620, 1150, .78], san_truong_xe: [560, 1620, 1150, .78], san_truong_khoa_dung: [560, 1620, 1150, .78], nha_xe_truong: [560, 1620, 1150, .78], nha_xe_mo: [560, 1620, 1150, .78], san_truong_giay: [560, 1620, 1150, .78], san_gieng_can: [620, 1800, 1150, .8], san_gieng_sen: [620, 1800, 1150, .8], san_gieng_may: [620, 1800, 1150, .8], san_gieng_keo_da: [620, 1800, 1150, .8], san_gieng_day: [620, 1800, 1150, .8], san_hoang_cung: [600, 1820, 1130, .78], sanh_tiec: [720, 1700, 1110, .8],
  'cu/nha_que': [900, 1760, 1120, .84], 'cu/lang_que': [560, 1300, 1190, .8], 'cu/cho': [700, 1740, 1130, .84], 'cu/cong_truong': [520, 1800, 1130, .84], 'cu/xom_tro': [980, 1580, 1210, .92], 'cu/pho_viet': [580, 1840, 1130, .84], 'cu/san_thuong': [480, 1880, 1090, .84], 'cu/ruong_lua': [640, 1700, 1140, .8], 'cu/ngan_hang': [520, 1740, 1120, .84], 'cu/bep_nha': [540, 1760, 1130, .92],
  'cu/san_bay': [600, 1820, 1120, .84], 'cu/ky_tuc_xa': [860, 1560, 1200, .86], 'cu/phong_tro_dai': [900, 1800, 1150, .88], 'cu/phong_tro_dai_dem': [900, 1800, 1150, .88], 'cu/lop_hoc': [540, 1880, 1130, .8], 'cu/cong_dai_hoc': [540, 1880, 1140, .8], 'cu/thu_vien': [600, 1820, 1150, .8], 'cu/bep_quan': [640, 1780, 1130, .86], 'cu/quan_an_dai': [760, 1660, 1140, .86], 'cu/quan_tra_sua': [560, 1860, 1150, .86], 'cu/cua_hang': [660, 1700, 1130, .86], 'cu/kho_dong_hang': [700, 1720, 1130, .82], 'cu/cho_dem': [720, 1700, 1130, .82], 'cu/pho_dai': [640, 1780, 1140, .82], 'cu/pho_dai_ngay': [640, 1780, 1140, .82], 'cu/san_ga': [440, 1180, 1140, .82] };
const CHU_NEN = { // bảng hiệu tiếng Việt vẽ đè chữ nước ngoài sẵn trên hình nền: [chữ, x, y, rộng, cao, nền bảng, màu chữ, màu viền] theo hệ 2420x1351
  'cu/lop_hoc': ['Lớp học', 1075, 300, 430, 175, '#124f36', '#ffffff', null],
  'cu/cong_dai_hoc': ['TRƯỜNG HỌC', 985, 122, 450, 132, '#f7ecd2', '#4a2c14', '#8a6a3b'],
  'cu/thu_vien': ['THƯ VIỆN', 1005, 210, 420, 158, '#144d33', '#f7ecd2', '#c9a44a'],
  quan_com_dau_hem: ['QUÁN CƠM BÌNH DÂN', 720, 120, 980, 180, '#b22c24', '#fff6dc', '#ffcf33'],
  hanh_lang_xom_tro: ['HÀNH LANG XÓM TRỌ', 660, 96, 960, 150, '#5a4632', '#fff6dc', '#ffcf33'],
  san_truong: ['SÂN TRƯỜNG', 760, 110, 950, 140, '#f7ecd2', '#4a2c14', '#8a6a3b'],
  san_truong_xe: ['SÂN TRƯỜNG', 760, 110, 950, 140, '#f7ecd2', '#4a2c14', '#8a6a3b'],
  san_truong_khoa_dung: ['SÂN TRƯỜNG', 760, 110, 950, 140, '#f7ecd2', '#4a2c14', '#8a6a3b'],
  nha_xe_truong: ['NHÀ XE TRƯỜNG', 760, 110, 950, 140, '#144d33', '#f7ecd2', '#c9a44a'],
  nha_xe_mo: ['NHÀ XE TRƯỜNG', 760, 110, 950, 140, '#144d33', '#f7ecd2', '#c9a44a'],
  san_truong_giay: ['SÂN TRƯỜNG', 760, 110, 950, 140, '#f7ecd2', '#4a2c14', '#8a6a3b'],
  san_gieng_can: ['GIẾNG LÀNG', 760, 110, 950, 140, '#5a4632', '#fff6dc', '#ffcf33'],
  san_gieng_sen: ['GIẾNG LÀNG', 760, 110, 950, 140, '#5a4632', '#fff6dc', '#ffcf33'],
  san_gieng_may: ['GIẾNG LÀNG', 760, 110, 950, 140, '#5a4632', '#fff6dc', '#ffcf33'],
  san_gieng_keo_da: ['GIẾNG LÀNG', 760, 110, 950, 140, '#5a4632', '#fff6dc', '#ffcf33'],
  san_gieng_day: ['GIẾNG LÀNG', 760, 110, 950, 140, '#5a4632', '#fff6dc', '#ffcf33'],
  tiem_sua_dien_thoai: ['SỬA ĐIỆN THOẠI\nPIN · MÀN HÌNH · PHỤ KIỆN', 775, 100, 870, 160, '#0d4a63', '#fff6dc', '#ffcf33'] };
const TUONG_TAC = { hanh_lang_xom_tro: { vat: ['thẻ sinh viên', 'tiền', 'lon nước'], vung: [1156, 1644] }, san_truong: { vat: [], vung: [700, 1420] }, san_truong_giay: { vat: [], vung: [700, 1420] }, san_truong_xe: { vat: [], vung: [1080, 1680] }, san_truong_khoa_dung: { vat: [], vung: [1080, 1680] }, nha_xe_truong: { vat: [], vung: [930, 1690] }, nha_xe_mo: { vat: [], vung: [930, 1690] } }; // vung: đồ cố định nền (cột/xe/cửa nhà xe) phải thấy trọn khung dọc // đồ cố định trong nền phải thấy trọn + vật cầm chạm vào đồ đó (máy bán nước: thẻ/tiền/lon)
function veChuNen(nen) { const q = CHU_NEN[nen]; if (!q) return; const [chu, x, y, w, h, bg, fg, bd] = q; G.fillStyle = bg; G.beginPath(); G.roundRect(x, y, w, h, 14); G.fill(); if (bd) { G.strokeStyle = bd; G.lineWidth = 7; G.stroke(); } const dong = chu.split('\n'); dong.forEach((d, i) => { let co_ = Math.min(76, h * (dong.length > 1 ? (i ? .26 : .44) : .52)); G.font = CHU(co_); co_ *= Math.min(1, w * .88 / G.measureText(d).width); vien(G, d, x + w / 2, y + h * (dong.length > 1 ? (i ? .78 : .38) : .5) + 2, co_, i ? '#9fd6ee' : fg, .1); }); }
const TOI = { cong_biet_thu_mua: .3, cua_khach_san: .16, ham_xe: .2, nha_kho_hoang: .24, nha_lao_co: .22, 'cu/san_thuong': .28 };
const TIENG = { cong_biet_thu_mua: 'mua', cua_khach_san: 'pho', 'cu/pho_viet': 'pho', pho_co: 'que', ngu_hoa_vien: 'que', dao_quan: 'que', 'cu/nha_que': 'que', 'cu/lang_que': 'que', 'cu/ruong_lua': 'que', 'cu/cho': 'pho', 'cu/cho_dem': 'pho', 'cu/pho_dai': 'pho', 'cu/pho_dai_ngay': 'pho', 'cu/cong_dai_hoc': 'que', san_gieng_can: 'que', san_gieng_sen: 'que', san_gieng_may: 'que', san_gieng_keo_da: 'que', san_gieng_day: 'que', 'cu/phong_tro_dai_dem': 'dem', 'cu/san_thuong': 'dem' };
const MAT = [['soc', ['sốc', 'hoảng', 'giật mình', 'sợ', 'kinh ngạc']], ['gian', ['giận', 'tức', 'quát', 'gằn', 'độc ác']], ['khoc', ['khóc', 'đau', 'nức nở']], ['vua', ['vênh', 'nhếch', 'khinh', 'kiêu', 'mỉa', 'đắc ý']], ['cuoi', ['cười', 'vui']], ['lanh', ['lạnh', 'nghiêm']], ['ngo', ['ngơ', 'khó hiểu', 'ngạc nhiên']], ['thuong', ['ái ngại', 'lo', 'buồn', 'thương']], ['yeu', ['yêu', 'xao xuyến', 'dịu dàng']], ['n', ['bình thường']]];
const S_ = Math.sin;
const CU = { // cử chỉ: hàm theo giờ t, trả về dáng tay, thân
  'chỉ tay': t => ({ tayP: [tron(.3, 1.5, mem(t / .22)) + S_(t * 7) * .05, .08], nghieng: .05 }), 'che miệng': t => ({ tayP: [.75, 2.15], dau: -.04 }), 'nhìn tay': t => ({ tayP: [.75, 1.55], tayT: [.75, 1.55], dau: .07 }), 'đưa tay': t => ({ tayP: [tron(.3, 1.15, mem(t / .3)), .35] }), 'đút túi': t => ({ tayP: [.45, -1.2], tayT: [.45, -1.2] }), 'khoanh tay': t => ({ tayP: [.5, -1.8], tayT: [.5, -1.8], tayTruoc: 1 }), 'chống nạnh': t => ({ tayP: [1, -1.75], tayT: [1, -1.75] }), 'giơ tay': t => ({ tayP: [2.5 + S_(t * 8) * .12, .2], tayT: [2.5 - S_(t * 8) * .12, .2] }), 'ôm đầu': t => ({ tayP: [2.2, 1], tayT: [2.2, 1], dau: S_(t * 22) * .02 }), 'cúi chào': t => ({ nghieng: mem(t / .4) * .27, dau: .1 }), 'quỳ': t => ({ quy: mem(t / .3) }), 'nằm': t => ({ nam: 1 }), 'run': t => ({ rung: 1 }), 'nói': t => ({}) };
function taySinhHoat(x, y, ben) {
  const dx = (x - 50 * ben) * ben, dy = y + 196, d = kep(Math.hypot(dx, dy), 3, 101), b = Math.acos(kep((d * d - 52 * 52 - 50 * 50) / (2 * 52 * 50), -1, 1));
  return [Math.atan2(dx, dy) - Math.atan2(50 * Math.sin(b), 52 + 50 * Math.cos(b)), b];
}
function batCom(g) {
  elip(g, 48, -6, 47, 15, '#fffdf2', 4);
  for (let i = 0; i < 6; i++) elip(g, 15 + i * 13, -9 - Math.sin(i) * 4, 9, 4, '#fff', 1);
  duong(g, 'M0 -3Q6 35 48 35Q90 35 96 -3Q48 13 0 -3Z', '#d9eef7', 4);
  co(g, 22, 22, 48, 33, 74, 22, 3, '#6b9db7');
}
CU['cầm điện thoại'] = t => ({
  tayP: taySinhHoat(105, -204 + Math.sin(t * 2) * 2, 1), dau: .06,
  camTruoc: (g, a, c) => {
    g.fillStyle = '#252a36'; g.strokeStyle = DEN; g.lineWidth = 4; g.beginPath(); g.roundRect(-20, -69, 40, 77, 7); g.fill(); g.stroke();
    g.fillStyle = '#bee4ef'; g.fillRect(-14, -59, 28, 53);
    elip(g, 0, -37, 8, 8, '#5d879b', 0); co(g, -9, -19, 0, -31, 9, -19, 4, '#5d879b');
    elip(g, 0, 5, 10, 7, c.gang || c.da, 3);
  },
});
CU['ăn cơm'] = t => {
  const u = (Math.max(0, t) % 2.8) / 2.8, k = u < .18 ? 0 : u < .48 ? mem((u - .18) / .3) : u < .64 ? 1 : u < .9 ? 1 - mem((u - .64) / .26) : 0;
  return {
    tayT: taySinhHoat(-75, -165, -1), tayP: taySinhHoat(tron(12, 45, k), tron(-171, -262, k), 1), tayTruoc: 1,
    m: k > .92 ? .2 + .08 * Math.sin(t * 18) : 0, camT: batCom,
    camTruoc: (g, a, c) => {
      co(g, 5, 0, -14, -2, -32, 0, 5, '#b9c5cf'); elip(g, -39, 0, 11, 6, '#dce5eb', 3);
      if (k > .06 && u < .64) for (let i = 0; i < 3; i++) elip(g, -44 + i * 5, -4, 4, 3, '#fffdf0', 1);
      elip(g, 0, 0, 10, 8, c.gang || c.da, 3);
    },
  };
};
CU['nấu ăn'] = t => ({
  tayT: taySinhHoat(-75, -160, -1), tayP: taySinhHoat(-10 + Math.sin(t * 3) * 14, -178 + Math.cos(t * 3) * 4, 1), tayTruoc: 1, dau: .08,
  camT: g => {
    g.fillStyle = '#52616b'; g.strokeStyle = DEN; g.lineWidth = 4; g.beginPath(); g.roundRect(9, 42, 116, 23, 5); g.fill(); g.stroke();
    elip(g, 66, 37, 38, 8, '#f3a548', 3);
    duong(g, 'M19 -5L24 24Q66 45 108 24L113 -5Z', '#718896', 4); elip(g, 66, -5, 47, 15, '#394c57', 4);
    elip(g, 66, -5, 39, 10, '#e9b54d', 0);
    for (let i = 0; i < 5; i++) elip(g, 42 + i * 12, -6 + Math.sin(t * 3 + i) * 3, 5, 3, i % 2 ? '#70a354' : '#e68747', 0);
    co(g, 0, 0, 10, -2, 23, 0, 10, '#2d333b');
    for (let i = 0; i < 3; i++) { const y = -26 - ((Math.max(0, t) * 25 + i * 16) % 36); co(g, 45 + i * 21, y, 36 + i * 21 + Math.sin(t * 2 + i) * 6, y - 10, 45 + i * 21, y - 20, 3, 'rgba(235,243,247,.65)'); }
  },
  camTruoc: (g, a, c) => {
    co(g, 0, -12, -2, 8, 0, 25, 5, '#93643e'); elip(g, 0, 27, 9, 6, '#bb8650', 3);
    elip(g, 0, 0, 10, 8, c.gang || c.da, 3);
  },
});

const NOI_TAY = [t => ({ tayP: [.75 + S_(t * 6) * .12, .95 + S_(t * 6 + 1) * .15] }), t => ({ tayP: [.55, 1.25 + S_(t * 5) * .18], tayT: [.45, .6] }), t => ({ tayT: [.7 + S_(t * 5) * .1, .8], tayP: [.7 - S_(t * 5) * .1, .8] })];
const GIONG = { dhs_nam: 'Hải Đăng', dhs_nu: 'Trúc Ly', dhs_nam_nha: 'Hải Đăng', dhs_nu_nha: 'Trúc Ly', ban_cung_phong: 'Quốc Tuấn', tu_van_vien: 'Minh Đức', chu_quan: 'Phạm Tuyên', bo_que: 'Thanh Bình', tong_tai: 'Thiện Minh', thieu_gia: 'Hải Đăng', chang_re: 'Quốc Tuấn', tro_ly: 'Minh Đức', ve_si: 'Phạm Tuyên', quan_gia: 'Xuân Vĩnh', lao_gia: 'Thanh Bình', bac_si: 'Minh Đức', dai_ca: 'Phạm Tuyên', nu_ngheo: 'Ngọc Huyền', nu_lot_xac: 'Ngọc Huyền', co_dau: 'Ngọc Huyền', tra_xanh: 'Trúc Ly', nu_tong_tai: 'Mai Anh', me_chong: 'Đoan Trang', bao_mau: 'Quỳnh Anh', y_ta: 'Quỳnh Anh', me_que: 'Đoan Trang', be_trai: 'Quỳnh Anh', be_gai: 'Quỳnh Anh', than_y: 'Quốc Tuấn', su_phu: 'Thanh Bình', chien_than: 'Thiện Minh', sat_thu: 'Phạm Tuyên', bao_ve: 'Adam bựa', co_hang_xom: 'Trúc Ly', ong_hang_xom: 'Xuân Vĩnh', hoang_de: 'Phạm Tuyên', hoang_hau: 'Mai Anh', vuong_gia: 'Thiện Minh', tieu_thu: 'Ngọc Huyền', quy_phi: 'Đoan Trang', cung_nu: 'Quỳnh Anh', thai_giam: 'Adam bựa', tuong_quan: 'Xuân Vĩnh', thai_tu: 'Hải Đăng', ba_cu: 'Đoan Trang', chau_gai: 'Ngọc Huyền', shipper: 'Quốc Tuấn', chang_trai_que: 'Hải Đăng', co_ban_tra: 'Ngọc Huyền', nhan_vien_ga: 'Mai Anh', robot: 'Minh Đức', ky_su_tre: 'Ngọc Huyền', thu_thu: 'Đoan Trang', ky_thuat_vien: 'Quốc Tuấn', tham_tu: 'Mai Anh', hoa_si: 'Hải Đăng', chu_quan_ca_phe: 'Ngọc Huyền', khach_quen: 'Xuân Vĩnh', rong_con: 'Quốc Tuấn', co_be_lang: 'Quỳnh Anh', truong_lang: 'Thanh Bình', tho_ren: 'Phạm Tuyên', thuc_the_bong: 'Xuân Vĩnh', nhan_vien_luu_tru: 'Ngọc Huyền', doi_truong_quan_thuc: 'Phạm Tuyên', bao_ve_kho: 'Thanh Bình', co_gai_hang_xom: 'Trúc Ly', chang_trai_hang_xom: 'Hải Đăng', ba_hang_xom: 'Đoan Trang', ban_than_nu: 'Quỳnh Anh', hoc_sinh_nam: 'Hải Đăng', hoc_sinh_nu: 'Ngọc Huyền', ban_cung_ban: 'Quốc Tuấn', co_giao: 'Mai Anh', thay_giao: 'Thanh Bình', nhan_vien_tiem_sach: 'Mai Anh', khach_tre_nu: 'Ngọc Huyền', khach_tre_nam: 'Hải Đăng', khach_doc_truyen: 'Quốc Tuấn', ky_thuat_vien_nu: 'Mai Anh', shipper_tre: 'Hải Đăng', khach_mua_dien_thoai: 'Quốc Tuấn', khach_sua_dien_thoai_nu: 'Ngọc Huyền', chu_quan_com: 'Mai Anh', tho_sua_xe: 'Hải Đăng', khach_quan_com: 'Quốc Tuấn', khach_quan_com_nu: 'Ngọc Huyền', co_le_hang_xom: 'Đoan Trang', sinh_vien_nam: 'Hải Đăng', ban_cung_phong_sv: 'Quốc Tuấn', quan_ly_xom_tro: 'Mai Anh', sinh_vien_nu: 'Ngọc Huyền', bao_ve_truong: 'Thanh Bình', be_gai_que: 'Quỳnh Anh', ong_lao_que: 'Xuân Vĩnh', ba_que_lang: 'Đoan Trang', dan_lang_nam: 'Quốc Tuấn', dan_lang_nu: 'Ngọc Huyền' };
const maVai = s => { s = bo(s); let b = null, d = 0; for (const [, L] of KHO) for (const [ma, ten] of L) { const n = bo(ten); if (n === s) return ma; const k = n.startsWith(s) || s.startsWith(n) || n.includes(s) ? s.length : 0; if (k > d) { d = k; b = ma; } } return b; };
const maNoi = s => { s = bo(s); let b = null, d = 0; for (const [ma, L] of Object.entries(NOI)) for (const n of [ma, ...L]) if (s.includes(n) && n.length > d) { d = n.length; b = ma; } return b; };
function ngoac(s) { const r = { cu: [] }; for (const p of (s || '').split(',').map(bo).filter(Boolean)) { const m = MAT.find(([, L]) => L.some(x => p.startsWith(x) || p.includes(x))); if (CU[p]) r.cu.push(p); else if (m) r.e = m[0]; else r.la = r.la ? r.la + ', ' + p : p; } return r; }

const NAM_ = ['Quốc Tuấn', 'Hải Đăng', 'Thiện Minh', 'Minh Đức', 'Xuân Vĩnh', 'Phạm Tuyên', 'Thanh Bình', 'Adam bựa'], NU_ = ['Ngọc Huyền', 'Trúc Ly', 'Mai Anh', 'Quỳnh Anh', 'Ngọc Linh', 'Đoan Trang'];
function doc(s) { // kịch bản chữ -> danh sách cảnh
  s = s.normalize('NFC').replace(/\*\*|__|`{3}\w*|`/g, '').replace(/[“”]/g, '"'); const bd = s.search(/^\s*BÀI ĐĂNG\s*:/im); let bai = ''; if (bd >= 0) { bai = s.slice(bd).replace(/^\s*BÀI ĐĂNG\s*:\s*/i, '').trim(); s = s.slice(0, bd); }
  const giongCua = (ten, ma) => { if (giong[ten]) return giong[ten]; const g = GIONG[ma] || 'Thiện Minh', da = new Set(Object.values(giong)); return giong[ten] = da.has(g) ? (AI[ma].nu ? NU_ : NAM_).find(x => !da.has(x)) || g : g; }; // mỗi vai một giọng, đổi áo vẫn giữ giọng
  const kb = { bai, kieu: /^\s*KIỂU\s*:.*(một|1)\s*người/im.test(s) ? 'ke' : 'thoai', khung: null,  ten: 'Phim', nhac: 'tram_lang', canh: [], loi: [], bao: [] }; let vai = {}, giong = {}, c = null, cho = [], nguoiKe = null, giongKe = null, camDo = {}; // camDo: vật -> người đang cầm (null = đặt xuống), soát lệnh CẦM/TRAO/ĐẶT // cho: dòng CHỮ, XOÁY viết trước CẢNH đầu tiên, để dành cho cảnh đó
  const tim = ten => { ten = ten.trim(); if (!vai[ten]) { const m = maVai(ten); if (!m) { kb.bao.push(`Chưa biết vai "${ten}", tạm dùng Trợ lý`); } vai[ten] = m || 'tro_ly'; } return ten; };
  const them = o => { if (!c && ['chu', 'xoay', 'ke1'].includes(o.k)) { cho.push(o); return; } if (!c) { kb.bao.push('Có câu nằm trước dòng CẢNH'); c = { nen: 'biet_thu_trong', muc: [], vai: { ...vai }, co: {} }; kb.canh.push(c); } c.muc.push(o); };
  const noi = (o, loi) => { o.i = kb.loi.length; kb.loi.push({ ai: o.ai || 'ke', ke: o.k === 'ke' ? 1 : 0, giong: o.ai ? giongCua(o.ai, vai[o.ai]) : 'Minh Đức', loi: loi.replace(/\.\.\./g, ',').replace(/^\s*,/, '').trim(), hien: loi }); them(o); };
  s.split(/\r?\n/).forEach((l, n) => {
    l = l.trim().replace(/^(?:[-•–]|\d+[.)])\s+/, ''); if (!l || l.startsWith('#') || /^[-=_]{3,}$/.test(l)) return; let m;
    if (m = l.match(/^TÊN\s*:\s*(.+)/i)) kb.ten = m[1]; else if (m = l.match(/^NHẠC\s*:\s*(.+)/i)) kb.nhac = m[1].trim();
    else if (/^KIỂU\s*:/i.test(l)) ; else if (m = l.match(/^KHUNG\s*:\s*(.+)/i)) kb.khung = m[1].split('|').map(x => x.trim());
    else if (m = l.match(/^NGƯỜI KỂ\s*:\s*(.+)/i)) { const g = m[1].match(/giọng\s+(.+)/i); nguoiKe = g ? null : m[1].trim(); if (g) giongKe = g[1].trim(); }
    else if (kb.kieu === 'ke' && (m = l.match(/^KỂ\s*(?:\([^)]*\))?\s*:\s*([^|]+?)\s*(?:\|\s*(.+))?$/i))) {
      const o = { k: 'ke1', maKe: nguoiKe && vai[nguoiKe], i: kb.loi.length }, h = m[2] || ''; let z;
      if (m[1].split(/\s+/).length > 20) kb.bao.push(`Dòng ${n + 1}: câu kể dài quá, nên tách làm hai để đổi hình`);
      if (nguoiKe) tim(nguoiKe); kb.loi.push({ ai: nguoiKe || 'ke', ke: 1, giong: giongKe || (nguoiKe ? giongCua(nguoiKe, vai[nguoiKe]) : 'Minh Đức'), loi: m[1].replace(/\.\.\./g, ',').trim(), hien: m[1] });
      const nguoi_ = t => t.split(/;|,(?![^(]*\))/).map(p => p.match(/^\s*([^(]+?)\s*(?:\((.+)\))?\s*$/)).filter(Boolean).map(z => { const g = ngoac(z[2]); if (g.la) kb.bao.push(`Dòng ${n + 1}: chưa hiểu "${g.la}"`); tim(z[1]); return { ten: z[1].trim(), ma: vai[z[1].trim()], e: g.e, cu: g.cu }; });
      if (z = h.match(/^HÌNH\s*:\s*([^(]+?)\s*(?:\((.+)\))?$/i)) { o.hinh = maDo(z[1]); o.chu = z[2]; if (!o.hinh) { kb.bao.push(`Dòng ${n + 1}: chưa có hình "${z[1]}"`); o.hinh = 'giấy tờ'; } }
      else if (z = h.match(/^XOÁY\s*:\s*(.+)$/i)) o.xoay = z[1]; else if (z = h.match(/^NỔI BẬT\s*:\s*(.+)$/i)) { o.nguoi = nguoi_(z[1]).slice(0, 1); o.tia = 1; }
      else if (z = h.match(/^VÀO\s*:\s*(.+)$/i)) { o.nguoi = nguoi_(z[1]); o.vao = 1; } else if (z = h.match(/^\*?\s*(.+?)\s+tát\s+(.+)$/i)) { o.nguoi = [...nguoi_(z[1]), ...nguoi_(z[2])]; o.tat = 1; } else if (h) o.nguoi = nguoi_(h);
      if (o.nguoi && o.nguoi.length > 3) kb.bao.push(`Dòng ${n + 1}: ${o.nguoi.length} người trong một hình, chỉ nên tối đa 3`);
      them(o); }
    else if (m = l.match(/^VAI\s*:\s*(.+)/i)) m[1].split(';').forEach(p => { const [a, b = a] = p.split('=').map(x => x.trim()); if (!a) return; const gi = b.match(/giọng\s+([^,]+)/i), k = maVai(b.replace(/,?\s*giọng.*/i, '')); if (!k) kb.bao.push(`Dòng ${n + 1}: chưa có kiểu nhân vật "${b}"`); vai[a] = k || 'tro_ly'; if (gi) giong[a] = gi[1].trim(); });
    else if (m = l.match(/^CẢNH\s*:\s*(.+)/i)) { const q = maNoi(m[1]); if (!q) kb.bao.push(`Dòng ${n + 1}: chưa có bối cảnh "${m[1]}"`); c = { nen: q || 'biet_thu_trong', muc: cho, vai: { ...vai }, co: {} }; cho = []; kb.canh.push(c); }
    else if (m = l.match(/^CÓ\s*:\s*(.+)/i)) m[1].split(/;|,(?![^(]*\))/).forEach(p => { const z = p.match(/^\s*([^(]+?)\s*(?:\((.+)\))?\s*$/); if (z && c) { c.co[tim(z[1])] = ngoac(z[2]); c.vai[z[1].trim()] = vai[z[1].trim()]; } });
    else if (m = l.match(/^(CẦM|TRAO|ĐẶT|CẤT|MỞ|ĐÓNG)\s*:\s*(.+)/i)) { // trao nhận đồ vật: CẦM: Tên | vật | chữ ; TRAO: A -> B | vật | giây | chữ ; ĐẶT/CẤT/MỞ/ĐÓNG: Tên | vật
      const ph = m[2].split('|').map(x => x.trim()), lenh = bo(m[1]).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
      if (kb.kieu === 'ke') kb.bao.push(`Dòng ${n + 1}: lệnh ${m[1].toUpperCase()} chỉ dùng ở kiểu thoại nhiều vai`);
      const vat = maDo(ph[1] || ''); if (!vat) kb.bao.push(`Dòng ${n + 1}: chưa có đồ vật "${ph[1] || ''}" (có: ${TEN_DO.join(', ')})`);
      const chu = ph.slice(2).find(x => x && !/^[\d.]+$/.test(x)), giay = parseFloat(ph.slice(2).find(x => /^[\d.]+$/.test(x)));
      if (lenh === 'trao') { const ab = ph[0].split(/->|→| trao cho | đưa cho /i).map(x => x.trim());
        if (ab.length < 2 || !ab[0] || !ab[1]) kb.bao.push(`Dòng ${n + 1}: TRAO phải viết "TRAO: Người đưa -> Người nhận | đồ vật"`);
        else { const tu = tim(ab[0]), den = tim(ab[1]);
          if (tu === den) kb.bao.push(`Dòng ${n + 1}: ${tu} tự trao ${vat} cho chính mình`);
          if (vat && camDo[vat] !== tu) kb.bao.push(`Dòng ${n + 1}: ${tu} chưa cầm ${vat}${camDo[vat] ? ` (đang ở tay ${camDo[vat]})` : ''}, thêm dòng CẦM trước`);
          if (vat) camDo[vat] = den;
          them({ k: 'trao', ai: tu, nhan: den, vat, chu, dai: Math.max(1.2, Math.min(4, giay || 2.2)) }); } }
      else if (lenh === 'mo' || lenh === 'dong') { const ai = tim(ph[0]), moi_ = lenh === 'mo' ? MO_DO[vat] : DONG_DO[vat];
        if (vat && !moi_) kb.bao.push(`Dòng ${n + 1}: ${vat} không ${lenh === 'mo' ? 'mở' : 'đóng'} được`);
        if (vat && camDo[vat] !== ai) kb.bao.push(`Dòng ${n + 1}: ${ai} chưa cầm ${vat} nên không ${lenh === 'mo' ? 'mở' : 'đóng'} được`);
        if (vat && moi_) { delete camDo[vat]; camDo[moi_] = ai; them({ k: lenh, ai, vat: moi_, cu: vat }); } }
      else { const ai = tim(ph[0]);
        if (lenh === 'cam') { if (vat && camDo[vat] && camDo[vat] !== ai) kb.bao.push(`Dòng ${n + 1}: ${vat} đang ở tay ${camDo[vat]}, phải TRAO sang ${ai} trước`); if (vat) camDo[vat] = ai; them({ k: 'cam', ai, vat, chu }); }
        else if (lenh === 'cat') { if (vat && camDo[vat] !== ai) kb.bao.push(`Dòng ${n + 1}: ${ai} chưa cầm ${vat} nên không cất được`); if (vat) camDo[vat] = null; them({ k: 'cat', ai, vat }); }
        else { if (vat && camDo[vat] !== ai) kb.bao.push(`Dòng ${n + 1}: ${ai} chưa cầm ${vat} nên không đặt xuống được`); if (vat) camDo[vat] = null; them({ k: 'dat', ai, vat, chu }); } } }
    else if (m = l.match(/^(VÀO|RA)\s*:\s*(.+)/i)) m[2].split(',').forEach(p => them({ k: bo(m[1]) === 'ra' ? 'ra' : 'vao', ai: tim(p) }));
    else if (m = l.match(/^KỂ\s*(?:\(([^)]+)\))?\s*:\s*(.+)/i)) noi({ k: 'ke', ai: m[1] ? tim(m[1]) : null }, m[2]);
    else if (m = l.match(/^CHỮ\s*:\s*(.+)/i)) them({ k: 'chu', s: m[1] }); else if (m = l.match(/^XOÁY\s*:\s*(.+)/i)) them({ k: 'xoay', s: m[1] }); else if (m = l.match(/^KẾT\s*:\s*(.+)/i)) them({ k: 'ket', s: m[1].split('|').map(x => x.trim()) });
    else if (m = l.match(/^\*\s*(.+?)\s+tát\s+(.+)$/i)) them({ k: 'tat', ai: tim(m[1]), bi: tim(m[2]) });
    else if (m = l.match(/^([^:(]{1,30}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/)) { const g = ngoac(m[2]); if (g.la) kb.bao.push(`Dòng ${n + 1}: chưa hiểu "${g.la}"`); if (m[3].split(/\s+/).length > 32) kb.bao.push(`Dòng ${n + 1}: câu dài quá, nên tách làm hai`); noi({ k: 'noi', ai: tim(m[1]), ...g }, m[3].replace(/^"|"$/g, '')); }
    else if (m = l.match(/^([^:(]{1,30}?)\s*\(([^)]*)\)$/)) them({ k: 'mat', ai: tim(m[1]), ...ngoac(m[2]) }); else kb.bao.push(`Dòng ${n + 1}: không hiểu "${l.slice(0, 40)}"`);
    if (c) for (const o of c.muc) for (const a of [o.ai, o.bi, o.nhan]) if (a && !c.vai[a]) c.vai[a] = vai[a];
  }); for (const c of kb.canh) { const d = {}; for (const [a, m] of Object.entries(c.vai)) if (c.co[a] || c.muc.some(o => o.ai === a || o.bi === a)) { if (d[m]) kb.bao.push(`${a} và ${d[m]} cùng một kiểu nhân vật nên trông giống hệt nhau`); d[m] = a; } } kb.bao = [...new Set(kb.bao)]; return kb;
}
let KB, TL, ENV = [];
function dung(kb, dai) { // danh sách cú máy với giờ
  if (kb.kieu === 'ke') return dungKe(kb, dai); KB = kb; let t = 0; const tl = { canh: [], noi: [], am: [], shots: [], cu: [], phude: [] }, am = (t, ten, to = 1) => tl.am.push({ t, ten, to }), doVat = {}; // vật -> {ma, chu, ai} hoặc {ma, chu, ai:null, x, y} khi đặt xuống
  kb.canh.forEach((c, ci) => {
    for (const k in doVat) if (!doVat[k].ai) delete doVat[k]; // đồ đặt xuống ở lại cảnh cũ, không theo sang cảnh mới
    const t0 = t, vao = c.muc.filter((o, i) => o.k === 'vao' && !c.co[o.ai] && !c.muc.slice(0, i).some(z => [z.ai, z.bi, z.nhan].includes(o.ai))).map(o => o.ai), P = {}, ten = [...new Set([...Object.keys(c.co), ...c.muc.flatMap(o => [o.ai, o.bi, o.nhan]).filter(Boolean)])];
    // chỗ đứng: người nằm ở giường, người khác cách đều quanh giữa cảnh
    const nam = ten.filter(a => c.co[a]?.cu?.includes('nằm')), dung_ = ten.filter(a => !nam.includes(a)), V = DUNG[c.nen] || [640, 1780, 1110, .84], cs = V[3], giua = (V[0] + V[1]) / 2, sl = dung_.length;
    let kc = 375 * cs, hai = 0; if (sl >= 3 || (sl - 1) * kc + 250 * cs > V[1] - V[0]) { hai = 1; kc = Math.min(kc * .66, (560 - 60 * cs) / Math.max(1, sl - 1), (V[1] - V[0] - 250 * cs) / Math.max(1, sl - 1), Math.max(105 * cs, (760 - 395 * cs) / Math.max(1, sl - 1))); } // từ 3 người đứng so le hai hàng, khung dọc thấy đủ cả nhóm trong một khung, không lia cắt người ở hai đầu
    dung_.forEach((a, i) => { const sau = hai && i % 2; P[a] = { x: giua + (i - (sl - 1) / 2) * kc, y: V[2] - (sau ? 85 : 0), s: cs * (sau ? .92 : 1) }; }); nam.forEach(a => P[a] = { x: 450, y: 1000, s: .8, nam: 1 });
    ten.forEach(a => { const d = AI[c.vai[a]].e; P[a] = { ...P[a], ma: c.vai[a], e: c.co[a]?.e || (['khoc', 'cuoi', 'soc', 'gian', 'yeu'].includes(d) ? 'n' : d), cu: c.co[a]?.cu || [], vao: vao.includes(a) ? 1e9 : -9, ra: 1e9, tg: 0 }; if (nam.includes(a)) P[a].e = c.co[a].e || 'thuong'; });
    let truoc = null, dem = 0, moi = 1, cham = null; // cham: đang tương tác với đồ cố định trong nền (quẹt thẻ, nhét tiền, lấy lon)
    const conDay = a => P[a] && P[a].vao < t && P[a].ra > t, ban = a => truoc && truoc !== a && conDay(truoc) ? truoc : ten.find(b => b !== a && conDay(b)); // người còn trong phòng để nói chuyện cùng
    const chup = nn => { const o = {}; for (const a of ten) { const p = P[a]; let nhin = nn && nn !== a ? nn : ban(a); const bx = nhin ? P[nhin].x : giua; o[a] = { ...p, lat: p.nam ? 0 : bx < p.x ? 1 : 0 }; } return o; };
    const them = (d, o) => { if (cham && ['cam', 'noi', 'ke'].includes(o.k)) { o.chamMay = { ai: cham.ai, vat: cham.vat }; if (--cham.con <= 0) cham = null; } const P_ = chup(o.ai); if (o.chamMay && P_[o.chamMay.ai]) P_[o.chamMay.ai].lat = 0; tl.cu.push({ t0: t, t1: t + d, c, nen: c.nen, P: P_, giua, cs, sanY: V[2], moi, do: Object.values(doVat).map(x => ({ ...x })), ...o }); moi = 0; t += d; };
    if (ci) am(t, 'vut', .8);
    c.muc.forEach((o, oi) => {
      if (o.k === 'cam') cham = TUONG_TAC[c.nen]?.vat.includes(o.vat) && P[o.ai]?.x > giua + 120 ? { ai: o.ai, vat: o.vat, con: 3 } : null; if ((o.k === 'cat' || o.k === 'trao') && cham?.vat === o.vat) cham = null; const p = o.ai && P[o.ai], d = o.i !== undefined ? dai[o.i] : 0, sau = c.muc[oi + 1], q = c.muc.slice(0, oi).reverse().find(z => z.k === 'noi' && z.ai !== o.ai); // chỉ người đứng sát đồ cố định mới chạm tới
      if (o.k === 'noi') {
        if (o.e) p.e = o.e; p.cu = o.cu.length ? o.cu : p.nam ? [] : p.cu.includes('quỳ') ? ['quỳ'] : []; p.tg = t; const manh = ['soc', 'gian', 'khoc'].includes(p.e); dem++;
        const kieu = moi || (dem % 7 === 0 && sl + nam.length > 2) ? 'toan' : p.e === 'soc' || p.e === 'khoc' ? ['trung', 'doi'][dem % 2] : ['doi', 'trung', 'doi'][dem % 3]; // đối thoại không khung cận, người còn lại không biến mất if (p.e === 'soc') am(t, 'dau', .7); else if (o.cu.includes('chỉ tay')) am(t, 'vut_nhe', 1.2);
        tl.noi.push({ i: o.i, t: t + .12 }); them(d + .3, { k: 'noi', ai: o.ai, voi: ban(o.ai), i: o.i, kieu, dem }); truoc = o.ai;
      } else if (o.k === 'ke') { tl.noi.push({ i: o.i, t: t + .15 }); them(d + .35, { k: 'ke', ai: o.ai, i: o.i, kieu: 'toan', dem: ++dem }); } // lời kể: khung toàn thấy đủ người, không khung trống
      else if (o.k === 'mat') { if (o.e) p.e = o.e; p.cu = o.cu; p.tg = t; am(t, 'dau', 1.1); them(1.0, { k: 'mat', ai: o.ai, kieu: 'trung', dem: ++dem }); }
      else if (o.k === 'vao') { p.vao = t; p.ra = 1e9; [0, .22, .44, .66].forEach(z => am(t + z, 'buoc', 1.4)); them(1.05, { k: 'vao', ai: o.ai, voi: ban(o.ai), kieu: 'doi', dem: ++dem }); }
      else if (o.k === 'ra') { am(t, 'buoc'); p.ra = t; them(1, { k: 'ra', ai: o.ai, voi: ban(o.ai), kieu: 'doi', dem: ++dem }); }
      else if (o.k === 'tat') { p.e = 'gian'; p.cu = []; P[o.bi].cu = []; am(t + .1, 'vut', 1.2); am(t + .42, 'dau', 1.5); am(t + .42, 'chot', .8); P[o.bi].e = 'soc'; them(1.45, { k: 'tat', ai: o.ai, voi: o.bi, kieu: 'doi', dem: ++dem }); P[o.bi].e = 'khoc'; P[o.bi].do_ = 1; truoc = o.bi; }
      else if (o.k === 'cam' && o.vat) { const cu_ = doVat[o.vat]; doVat[o.vat] = { ma: o.vat, chu: o.chu || cu_?.chu, ai: o.ai }; am(t + .35, 'bup', .8); them(1.15, { k: 'cam', ai: o.ai, voi: ban(o.ai), vat: o.vat, kieu: 'doi', dem: ++dem }); }
      else if (o.k === 'dat' && o.vat) { const voi_ = ban(o.ai), capX = a => voi_ && P[voi_] && !P[a].nam && !P[voi_].nam ? giua + (P[a].x < P[voi_].x ? -168 : 168) * cs : P[a].x, cho = [capX(o.ai) - 215 * cs, capX(o.ai) + 215 * cs, P[o.ai].x - 215 * cs, P[o.ai].x + 215 * cs].map(x => kep(x, V[0] + 160 * cs, V[1] - 160 * cs)), diem = x => Math.min(...ten.filter(a => conDay(a)).flatMap(a => [Math.abs(x - capX(a)), Math.abs(x - P[a].x)])); // chỗ đặt tránh tay mọi người ở cả khung cặp lẫn chỗ đứng gốc, đồ ở lại đúng vị trí cảnh khi đổi cặp
        doVat[o.vat] = { ma: o.vat, chu: o.chu || doVat[o.vat]?.chu, ai: null, boi: o.ai, x: cho.reduce((b, x) => diem(x) > diem(b) ? x : b, cho[0]), y: V[2] - 148 * cs }; am(t + .6, 'bup', .9); them(1.2, { k: 'dat', ai: o.ai, voi: voi_, vat: o.vat, kieu: 'doi', dem: ++dem }); }
      else if ((o.k === 'mo' || o.k === 'dong') && o.vat) { const cu_ = doVat[o.cu]; delete doVat[o.cu]; doVat[o.vat] = { ma: o.vat, chu: cu_?.chu, ai: o.ai }; am(t + .3, 'vut_nhe', .8); them(1.25, { k: o.k, ai: o.ai, voi: ban(o.ai), vat: o.vat, kieu: 'doi', dem: ++dem }); }
      else if (o.k === 'trao' && o.vat) { am(t + .2, 'vut_nhe', .9); am(t + o.dai * .55, 'bup', 1); them(o.dai, { k: 'trao', ai: o.ai, voi: o.nhan, trao: { ma: o.vat, chu: o.chu || doVat[o.vat]?.chu, tu: o.ai, den: o.nhan }, kieu: 'doi', dem: ++dem }); doVat[o.vat] = { ma: o.vat, chu: o.chu || doVat[o.vat]?.chu, ai: o.nhan }; truoc = o.nhan; }
      else if (o.k === 'cat' && o.vat) { am(t + .4, 'bup', .7); them(1.15, { k: 'cat', ai: o.ai, voi: ban(o.ai), vat: o.vat, kieu: 'doi', dem: ++dem }); delete doVat[o.vat]; }
      else if (o.k === 'chu') { tl.chuCho = o.s; }
      else if (o.k === 'xoay') { am(t, 'vut', 1.3); am(t + .6, 'vut', 1.2); am(t + 1.2, 'vut', 1.3); am(t + 2, 'tram', 1); them(2.3, { k: 'xoay', s: o.s, ma: ten.map(a => P[a]).find(z => z.nam)?.ma || (P[truoc] || P[ten[0]] || { ma: 'tro_ly' }).ma }); }
      else if (o.k === 'ket') { am(t, 'tram', 1.2); them(2.8, { k: 'ket', s: o.s, ai: tl.cu[tl.cu.length - 1].ai, voi: ban(tl.cu[tl.cu.length - 1].ai), kieu: 'doi', dem: ++dem }); }
      const cuoi = tl.cu[tl.cu.length - 1]; if (tl.chuCho && o.k !== 'chu') { cuoi.chu = tl.chuCho; am(cuoi.t0 + .25, 'dau', 1); tl.chuCho = null; }
    });
    tl.canh.push({ t0, t1: t, amb: TIENG[c.nen] || 'phong' });
  });
  tl.T = t; TL = tl; chiaPhude(kb, tl, dai); return tl;
}
function chiaPhude(kb, tl, dai) {
  for (const q of tl.noi) { const L0 = kb.loi[q.i], tu = L0.hien.split(/\s+/), ve_ = []; let a = []; for (const w of tu) { a.push(w); if (/[.,!?]$/.test(w)) { ve_.push(a); a = []; } } if (a.length) ve_.push(a); for (let i = 0; i < ve_.length; i++) if (ve_[i].length < 3 && ve_[i + 1] && ve_[i + 1].length < 6) { ve_[i + 1].unshift(...ve_[i]); ve_.splice(i--, 1); } const cum = []; for (const x of ve_) { const n = Math.ceil(x.length / 7); let z = 0; for (let j = 1; j <= n; j++) { const y = Math.round(x.length * j / n); cum.push(x.slice(z, y)); z = y; } } const L = cum.reduce((z, x) => z + x.join(' ').length + 2, 0); let p = 0; for (const x of cum) { const n = x.join(' ').length + 2; tl.phude.push({ a: q.t + dai[q.i] * p / L, b: q.t + dai[q.i] * (p + n) / L, tu: x, ke: L0.ke }); p += n; } }
}
// KIỂU MỘT NGƯỜI KỂ: lời kể liền mạch, mỗi câu một hình, câu dài thì tự đổi góc giữa chừng
function dungKe(kb, dai) {
  KB = kb; let t = 0, dem = 0, cuoi = null; const tl = { canh: [], noi: [], am: [], shots: [], cu: [], phude: [] }, am = (t, ten, to = 1) => tl.am.push({ t, ten, to });
  kb.canh.forEach((c, ci) => { const t0 = t; if (ci) am(t, 'vut_nhe', 1.2);
    const V = DUNG[c.nen] || [640, 1780, 1110, .84], cs = V[3], giua = (V[0] + V[1]) / 2;
    c.muc.forEach((o, oi) => {
      if (o.k === 'ket') { am(t, 'tram', 1.2); const z = tl.cu.findLast(q => q.P) || { nen: c.nen, giua, cs, sanY: V[2], ai: 'x', P: { x: { x: giua, y: V[2], s: cs, ma: cuoi ? cuoi[0].ma : 'nu_ngheo', e: 'n', cu: [], vao: -9, ra: 1e9, tg: t } } }; tl.cu.push({ ...z, t0: t, t1: t + 2.6, k: 'ket', s: o.s, kieu: 'can', tia: 0, hinh: 0, xoay: 0 }); t += 2.6; return; }
      if (o.k !== 'ke1') return; const d = dai[o.i] + .1; tl.noi.push({ i: o.i, t: t + .04 }); dem++;
      if (o.xoay) { am(t, 'vut', 1.2); am(t + .7, 'vut', 1.2); tl.cu.push({ t0: t, t1: t + d, k: 'xoay', s: o.xoay, ma: o.maKe || (cuoi ? cuoi[0].ma : 'nu_ngheo'), dai: d, nen: c.nen }); t += d; return; }
      if (o.hinh) { am(t, 'bup', 1.3); tl.cu.push({ t0: t, t1: t + d, k: 'hinh', hinh: o.hinh, chu: o.chu, nen: c.nen, dem }); t += d; return; }
      const N = o.nguoi || cuoi || [{ ten: 'x', ma: 'tro_ly', cu: [] }]; cuoi = N; const P = {}, dung_ = N.filter(p => !p.cu.includes('nằm')), nam = N.some(p => p.cu.includes('nằm')), x0 = nam ? V[0] + 160 : giua, kc = Math.min(345 * cs, (V[1] - V[0] - 250 * cs) / Math.max(1, dung_.length - 1));
      dung_.forEach((p, i) => P[p.ten] = { x: x0 + (nam ? i : i - (dung_.length - 1) / 2) * kc, y: V[2], s: cs }); N.forEach(p => { const nm = p.cu.includes('nằm'); P[p.ten] = { ...(P[p.ten] || { x: 450, y: 1000, s: .8 }), nam: nm ? 1 : 0, ma: p.ma, e: p.e || 'n', cu: p.cu.filter(x => x !== 'nằm'), noi: p.cu.includes('nói'), vao: o.vao ? t : -9, ra: 1e9, tg: t }; });
      N.forEach((p, i) => { const q = N[i ? 0 : 1]; P[p.ten].lat = q && !P[p.ten].nam ? (P[q.ten].x < P[p.ten].x ? 1 : 0) : 0; });
      if (N.every(p => p.cu.includes('cúi chào'))) N.forEach(p => P[p.ten].lat = 0); // cùng cúi về một phía
      const goc = { c, nen: c.nen, P, giua, cs, sanY: V[2], ai: N[0].ten, voi: N[1]?.ten, dem, i: o.i }, them = (a, b, q) => tl.cu.push({ ...goc, t0: a, t1: b, k: 'ke1', ...q }), soc = N.some(p => p.e === 'soc');
      if (soc) am(t, 'dau', .55); if (o.vao) [0, .22, .44, .66].forEach(z => am(t + z, 'buoc', 1.3));
      const rong = N.length > 1 && !nam ? (N.length > 2 ? 'toan' : 'doi') : nam && N.length > 1 ? 'toan' : 'trung';
      if (o.tia) { am(t, 'ting', .8); them(t, t + d, { tia: 1, kieu: 'trung' }); }
      else if (o.tat) { const m = Math.max(.35, d - 1.15); goc.P[N[0].ten].e = 'gian'; goc.P[N[1].ten].e = 'soc'; them(t, t + m, { kieu: 'doi' }); them(t + m, t + d + .12, { k: 'tat', kieu: 'doi' }); am(t + m + .1, 'vut', 1.2); am(t + m + .42, 'dau', 1.5); am(t + m + .42, 'chot', .8); t += .12; }
      else if (o.vao) them(t, t + d, { k: 'vao', kieu: 'trung' });
      else if (d > 2.7) { const m = d * .54, k2 = N.length > 1 ? N[dem % 2].ten : N[0].ten; them(t, t + m, { kieu: oi || dem % 2 ? rong : 'toan' }); them(t + m, t + d, { kieu: N.length > 1 ? 'trung' : 'can', ai: k2, voi: N.find(p => p.ten !== k2)?.ten }); }
      else them(t, t + d, { kieu: dem % 3 === 2 && N.length === 1 ? 'toan' : rong });
      t += d; });
    tl.canh.push({ t0, t1: t, amb: TIENG[c.nen] || 'phong' }); });
  tl.T = t; TL = tl; chiaPhude(kb, tl, dai); return tl;
}

// ---- vẽ
const cap = s => ['doi', 'trung'].includes(s.kieu) && s.voi && s.P[s.ai] && s.P[s.voi] && !s.P[s.ai].nam && !s.P[s.voi].nam; // cú đôi: hai người đứng sát lại giữa cảnh
const XX = (s, a) => { const P = s.P, x = P[a].x; if (!cap(s) || (a !== s.ai && a !== s.voi)) return x; const b = a === s.ai ? s.voi : s.ai, r = (NG ? 200 : 168) * s.cs; return s.giua + (x < P[b].x ? -r : r); };
const thay = (s, a) => !s.ai || s.kieu === 'toan' ? 1 : a === s.ai || a === s.voi; // trung/doi giữ hai người trong khung, nhân vật không biến mất giữa câu
const ANH = {}; const LOP = document.createElement('canvas');
function quay(s, t) { // chọn khung: tính theo phần người chiếm trong màn hình, để luôn thấy bối cảnh
  const u = t - s.t0, k = u / (s.t1 - s.t0), P = s.P, min = Math.max(W / BW, H / BH) * 1.001; let L = Object.keys(P).filter(a => P[a].vao <= s.t1 && P[a].ra > s.t0), kieu = s.kieu;
  if (['doi', 'trung'].includes(kieu)) L = [s.ai, s.voi || L.filter(a => a !== s.ai).sort((a, b) => Math.abs(P[a].x - P[s.ai].x) - Math.abs(P[b].x - P[s.ai].x))[0]].filter(Boolean); if (kieu === 'can') L = [s.ai || L[0], s.voi].filter(Boolean);
  if (!L.length) L = Object.keys(P); const RG = NG || VU, x = L.map(a => XX(s, a)), a = Math.min(...x), b = Math.max(...x), ph = P[s.ai] || P[L[0]], cs = s.cs || .84, cao = 470 * cs, le = (NG ? 340 : 395) * cs, vua = W / (b - a + le); let cx = (a + b) / 2;
  const tl = { toan: RG ? .46 : .32, doi: RG ? .56 : .42, trung: RG ? .66 : .47, can: RG ? .86 : .58 }[kieu] || .5; let z = tl * H / cao, chan = RG ? .86 : .76;
  const bang = CHU_NEN[s.nen], vung = TUONG_TAC[s.nen]?.vung, datDo = (s.do || []).filter(d => !d.ai && d.x !== undefined), a2 = Math.min(a - le / 2, bang ? bang[1] - 24 : 1e9, vung ? vung[0] : 1e9, ...datDo.map(d => d.x - 160 * cs)), b2 = Math.max(b + le / 2, bang ? bang[1] + bang[3] + 24 : -1e9, vung ? vung[1] : -1e9, ...datDo.map(d => d.x + 160 * cs)), vua2 = W / (b2 - a2); // vùng phải thấy trọn: nhân vật + bảng hiệu nền + đồ cố định tương tác + đồ đã đặt, không cắt mép phải/trái
  if (['toan', 'doi', 'trung'].includes(kieu)) { z = Math.min(z, vua, vua2); cx = (a2 + b2) / 2; }
  if (kieu === 'toan' && !vung && (b2 - a2) * min > W) cx = s.ai && !s.moi && !ph.nam ? XX(s, s.ai) : tron(a2 + W / 2 / min, b2 - W / 2 / min, mem(k)); // đông người quá khung dọc mới lia ngang, vẫn giữ hai đầu trong tầm lia
  z = Math.max(z, min); z *= 1 + (kieu === 'toan' ? .04 : .05) * k; if (['toan', 'doi', 'trung'].includes(kieu) && (vua2 >= min || vung)) z = Math.min(z, vua2); // zoom dần không được vượt mép đã tính; vùng tương tác cố định phải thấy trọn dù zoom xa hơn min
  const vuaDoc = bang && !RG && s.sanY > bang[2] ? 1240 / (s.sanY - bang[2]) : 0; if (vuaDoc) z = Math.min(z, vuaDoc); // bảng hiệu nằm dưới dải tên phim, chân người trên phụ đề; bảng cao (cổng trường, thư viện) thì zoom xa hơn cả min, khoảng trống lấp nền mờ ở ve_
  if (kieu === 'trung' && NG && !s.tia) cx += (ph.lat ? -1 : 1) * 110;
  if (s.k === 'mat' || (s.k === 'noi' && ph.e === 'soc' && kieu === 'can')) z *= tron(1.12, 1, mem(u / .18));
  let cy = (ph.nam ? 1010 : cap(s) ? s.sanY : kieu === 'toan' ? Math.max(...L.map(a => P[a].y)) : ph.y) - (chan - .5) * H / z; if (kieu === 'can') cy = (ph.nam ? 740 : ph.y - 326 * ph.s) + (RG ? .06 : .1) * H / z; if (ph.nam && kieu !== 'toan') { cx = RG ? 600 : 540; if (!RG) { z = min * (1.12 + .05 * k); cy = 800; } }
  if (vuaDoc && !ph.nam) cy = kep(cy, s.sanY - 560 / z, bang[2] + 700 / z);
  let rung = 0; if (s.k === 'tat' && u > .42 && u < .8) rung = 16 * (1 - (u - .42) / .38); if (s.k === 'mat' && u < .3) rung = 10 * (1 - u / .3);
  if (!vuaDoc) z = Math.max(z, min); const hx = W / 2 / z, hy = H / 2 / z; if (['toan', 'doi', 'trung'].includes(kieu) && b2 - a2 <= 2 * hx) cx = kep(cx, b2 - hx, a2 + hx); if (bang && !RG && bang[3] <= 2 * hx) cx = kep(cx, bang[1] + bang[3] - hx, bang[1] + hx); return { z, cx: kep(cx, hx, BW - hx) + S_(t * 91) * rung / z, cy: (vuaDoc && !ph.nam ? cy : kep(cy, hy, BH - hy)) + S_(t * 113) * rung / z }; // cảnh bảng hiệu: cy theo bảng/chân người, không ép trong nền vì nền không phủ hết chiều dọc
}
function ngvai(g, s, a, t) { // một người trong cú máy
  const p = s.P[a], u = t - s.t0; if (!(s.k === 'ke' && a === s.ai) && (p.vao > t + .001 || p.ra + 1 < t) || !thay(s, a)) return; const lang = s.k !== 'ke1' && s.k !== 'vao' && (s.i === undefined || s.k === 'ke' || s.ai !== a), e = !lang || s.k === 'mat' || s.k === 'tat' ? p.e : p.e === 'cuoi' ? 'n' : p.e === 'soc' ? (s.k === 'ke' ? 'thuong' : t - p.tg > 5 ? 'ngo' : 'soc') : p.e, noi = (s.k === 'noi' && s.ai === a) || (s.k === 'ke1' && p.noi), m = noi ? kep((ENV[Math.floor(t * 60)] || 0) * 1.05) : 0; let d = {}, x = XX(s, a), y = cap(s) ? s.sanY : p.y, cs = cap(s) ? s.cs : p.s;
  if (noi && !p.cu.filter(q => q !== 'nói').length) d = NOI_TAY[s.dem % 3](t); for (const q of p.cu) d = { ...d, ...CU[q](t - p.tg) }; if (s.trao && (a === s.trao.tu || a === s.trao.den)) d = { ...d, ...CU['đưa tay'](u) };
  const cam_ = (s.do || []).filter(z => z.ai === a); if (cam_.length || (s.trao && (a === s.trao.tu || a === s.trao.den)) || (['cam', 'cat', 'dat', 'mo', 'dong'].includes(s.k) && s.ai === a)) { d = { ...d, tayP: taySinhHoat(108, -182, 1) }; if (cam_.length > 1 || cam_.some(z => z.ma === 'sách mở')) d.tayT = taySinhHoat(-108, -182, -1); } if (s.chamMay?.ai === a) d.tayP = taySinhHoat(128, -248, 1); let di = 0; // tay phải đưa thẻ/tiền/lon chạm khe máy, khớp veDo
  if (s.k === 'vao' && s.ai === a) { const v = mem(u / .85); x = XX(s, a) + (1 - v) * (p.lat ? 520 : -520); di = v < 1 ? 13 : 0; d = {}; } if (s.k === 'ra' && s.ai === a) { x = XX(s, a) + mem(u) * (p.x > s.giua ? 700 : -700); di = 13; }
  if (s.k === 'tat') { if (a === s.ai) d = u < .3 ? { tayP: [tron(.3, 2.3, mem(u / .3)), .5], nghieng: -.08 } : { tayP: [tron(2.3, 1.1, mem((u - .3) / .12)), tron(.5, .2, mem((u - .3) / .12))], nghieng: tron(-.08, .16, mem((u - .3) / .12)) }; else if (a === s.voi && u > .42) { const v = mem((u - .42) / .12); d = { dau: -.42 * v + .2 * mem((u - .9) / .4), nghieng: -.16 * v, tayP: [.5, 2.3 * v] }; } }
  if (d.rung) x += S_(t * 50) * 3;
  const o = { x, y, s: cs, e, m, t: t + p.x * .013, lat: p.lat, di, ...d };
  if (p.nam) { g.save(); g.translate(440, 700); g.rotate(-1.3); g.translate(0, 326 * .8); nguoi(g, p.ma, { ...o, x: 0, y: 0, s: .8, bay: 1, lat: 0, tayP: [.2, .1], tayT: [.2, .1] }); g.restore(); duong(g, 'M560 662C700 640 860 690 992 748L1010 862C860 884 690 866 580 838C556 780 548 720 560 662Z', '#f4f7fb', 8); co(g, 640, 700, 760, 726, 900, 744, 6, '#b9c4d2'); co(g, 650, 790, 780, 814, 910, 812, 6, '#b9c4d2'); return; }
  if (d.quy) { g.save(); g.beginPath(); g.rect(x - 400, 0, 800, y + 10); g.clip(); nguoi(g, p.ma, { ...o, y: y + 60 * cs * d.quy }); g.restore(); } else nguoi(g, p.ma, o);
  if (p.do_) { g.save(); g.globalAlpha = .55; g.translate(x + (p.lat ? 54 : -54) * cs, y - 304 * cs); g.scale(cs / 1.3, cs / 1.3); for (let i = 0; i < 4; i++) elip(g, -16 + i * 11, -14, 5, 17, '#e0485a'); elip(g, 0, 12, 21, 15, '#e0485a'); g.restore(); }
}
function vach(t, a = .7) { G.save(); G.globalAlpha = a; const R = Math.hypot(W, H); for (let i = 0; i < 46; i++) { const k = i / 46 * TAU + S_(i * 9 + Math.floor(t * 14) * 3) * .06, r = .36 + .08 * Math.abs(S_(i * 5 + Math.floor(t * 14))); G.fillStyle = i % 2 ? '#fff' : DEN; G.beginPath(); G.moveTo(W / 2 + Math.cos(k) * r * W * 1.15, H * .45 + S_(k) * r * H * 1.1); G.lineTo(W / 2 + Math.cos(k - .025) * R, H * .45 + S_(k - .025) * R); G.lineTo(W / 2 + Math.cos(k + .025) * R, H * .45 + S_(k + .025) * R); G.fill(); } G.restore(); }
function mua(t) { G.save(); G.strokeStyle = 'rgba(200,220,245,.4)'; G.lineWidth = 3; G.beginPath(); for (let i = 0; i < 110; i++) { const x = (i * 197.3) % (W + 200), y = ((i * 311.7 + t * 2300) % (H + 200)) - 100; G.moveTo(x - y * .1, y); G.lineTo(x - y * .1 - 7, y + 62); } G.stroke(); G.restore(); }
function dau(s, x, y, t, m = '#d3222f', co_ = 92, r = -.05) { if (t < 0) return; const k = tron(2.4, 1, mem(t / .16)); G.save(); G.translate(x, y); G.rotate(r); G.scale(k, k); G.globalAlpha = kep(t / .1); G.font = CHU(co_); let w = G.measureText(s).width + 70; if (w > W * .86) { co_ *= W * .86 / w; G.font = CHU(co_); w = G.measureText(s).width + 70; } G.fillStyle = '#fffdf4'; G.beginPath(); G.roundRect(-w / 2, -co_ * .78, w, co_ * 1.56, 18); G.fill(); G.lineWidth = 12; G.strokeStyle = m; G.stroke(); G.fillStyle = m; G.textAlign = 'center'; G.textBaseline = 'middle'; G.fillText(s, 0, 4); G.restore(); }
function viem(a) { const q = G.createRadialGradient(W / 2, H * .45, Math.min(W, H) * .35, W / 2, H * .45, Math.hypot(W, H) * .55); q.addColorStop(0, 'rgba(10,8,25,0)'); q.addColorStop(1, `rgba(10,8,25,${a})`); G.fillStyle = q; G.fillRect(0, 0, W, H); }
function xoay(s, t) { const u = t - s.t0; G.fillStyle = '#1a1046'; G.fillRect(0, 0, W, H); G.save(); G.translate(W / 2, H * .5); G.rotate(u * 2.4); for (let i = 26; i > 0; i--) { const r = i * i * 3.4; G.rotate(.33); G.fillStyle = ['#5b2bd6', '#ff5fa2', '#22c1ee', '#2a1878'][i % 4]; G.beginPath(); G.ellipse(0, 0, r, r * .82, 0, 0, TAU); G.fill(); } G.restore(); const z = tron(1.3, .3, kep(u / (s.dai || 2.3))) * (NG ? .8 : 1.1); nguoi(G, s.ma, { x: W / 2 + S_(u * 5) * 90, y: H * .5 + 230 * z, s: z, e: 'soc', t, bay: 1, xoay: u * 4.4, tayT: [2.3, .3], tayP: [2.3, .3], m: 1 }); const k = nay((u - .3) / .35); if (u > .3) { G.save(); G.translate(W / 2, H * (NG ? .2 : .24)); G.scale(k, k); let cx_ = 130; G.font = CHU(cx_); cx_ *= Math.min(1, W * .84 / G.measureText(s.s).width); vien(G, s.s, 0, 0, cx_, '#ffd93b', 28); G.restore(); } const het = (s.dai || 2.3) - .2; if (u > het) { G.fillStyle = `rgba(255,255,255,${kep((u - het) / .18)})`; G.fillRect(0, 0, W, H); } }
const CO_DO = { 'điện thoại': .38, 'ốp điện thoại dày': .36, 'củ sạc nhanh': .42, 'cáp sạc': .4, 'nhiệt kế': .42, 'tiền': .34, 'gói hàng': .37, 'hộp quà': .34, 'giấy tờ': .32, 'cốc nước': .3, 'thuốc': .3, 'sách mở': .36, 'sổ nợ': .36, 'sổ nợ mở': .38, 'mũ bảo hiểm': .4, 'đĩa cơm': .38, 'hộp cơm': .36, 'thẻ sinh viên': .34, 'lon nước': .38, 'xe đạp': .58, 'khóa số': .34, 'tờ giấy ghi chú': .34, 'lá sen xanh': .3, 'gáo múc nước': .4, 'cá chép đỏ': .44, 'đèn pin': .38 };
const DIEM_CAM = { 'chồng truyện tranh': [10, -62], 'cuốn sách': [14, -52], 'sách mở': [0, -38], 'thẻ mượn sách': [16, -34], 'thẻ dự thi': [16, -34], 'thẻ đen': [16, -34], 'lá thư': [14, -40], 'tờ phao': [12, -48], 'tờ giấy nháp': [12, -52], 'bài thi': [12, -54], 'điện thoại': [10, -56], 'ốp điện thoại dày': [10, -56], 'củ sạc nhanh': [8, -40], 'cáp sạc': [8, -30], 'nhiệt kế': [10, -66], 'sổ nợ': [14, -52], 'sổ nợ mở': [0, -40], 'mũ bảo hiểm': [0, -36], 'đĩa cơm': [0, -30], 'hộp cơm': [0, -44], 'thẻ sinh viên': [16, -34], 'lon nước': [0, -52], 'xe đạp': [0, 40], 'khóa số': [0, -36], 'tờ giấy ghi chú': [12, -50], 'lá sen xanh': [0, -80], 'gáo múc nước': [-120, 60], 'cá chép đỏ': [0, 60], 'đèn pin': [0, -60] }; // lệch tâm đồ so với bàn tay, tay chạm mép dưới đồ
function veDo(s, t) { // đồ vật bám tay người cầm, trao thì bay giữa hai bàn tay, đặt xuống thì nằm trên bàn
  if (!s.do) return; const u = t - s.t0, tay = (a, thu = 0) => { if (s.chamMay?.ai === a && !thu) return [XX(s, a) + 128 * s.cs, s.sanY - 248 * s.cs, 1]; const p = s.P[a], dir = (p.lat ? -1 : 1) * (thu ? -1 : 1); return [XX(s, a) + dir * 108 * s.cs, (cap(s) ? s.sanY : p.y) - 182 * s.cs, dir]; };
  const demCam = {}, giu = {}, ds = [...s.do].sort((a, b) => (b.ma === s.chamMay?.vat) - (a.ma === s.chamMay?.vat)); for (const d of ds) { if (!DO[d.ma]) continue; let x, y, r = 0, alpha = 1, zc = 1, banTay = null; const thu = d.ai ? (demCam[d.ai] = (demCam[d.ai] || 0) + 1) - 1 : 0, [ox, oy] = DIEM_CAM[d.ma] || [14, -44]; // vật đang chạm máy ở tay phải trước, vật còn lại tay trái
    if (s.trao && s.trao.ma === d.ma) { const [x1, y1, d1] = tay(s.trao.tu), [x2, y2, d2] = tay(s.trao.den), k = mem((u - .3) / Math.max(.4, s.t1 - s.t0 - .6)); x = tron(x1 + d1 * ox * s.cs, x2 + d2 * ox * s.cs, k); y = tron(y1, y2, k) + oy * s.cs - Math.sin(k * Math.PI) * 36 * s.cs; r = Math.sin(k * Math.PI) * .12 * (x2 > x1 ? 1 : -1); banTay = k < .5 ? [x1, y1, s.trao.tu] : [x2, y2, s.trao.den]; }
    else if (d.ai) { if (!s.P[d.ai] || !thay(s, d.ai) || s.P[d.ai].vao > t || s.P[d.ai].ra < t) continue; const [hx, hy, dir] = tay(d.ai, thu); banTay = [hx, hy, d.ai]; x = hx + dir * ox * s.cs; y = hy + oy * s.cs + Math.sin(t * 3.2 + x * .01) * 2;
      if (s.k === 'cam' && s.vat === d.ma && s.ai === d.ai) { const k = mem(u / .6); y += (1 - k) * 74 * s.cs; alpha = .25 + .75 * k; zc = .78 + .22 * k; }
      if (s.k === 'cat' && s.vat === d.ma && s.ai === d.ai) { const k = mem((u - .3) / .65); y += k * 84 * s.cs; x += dir * k * 30 * s.cs; alpha = 1 - k; zc = 1 - .3 * k; }
      if ((s.k === 'mo' || s.k === 'dong') && s.vat === d.ma) zc = .72 + .28 * mem(u / .55); }
    else { x = d.x; y = d.y - 58 * s.cs;
      if (s.k === 'dat' && s.vat === d.ma && s.P[s.ai]) { const [hx, hy, dir] = tay(s.ai), k = mem(u / .75); x = tron(hx + dir * ox * s.cs, x, k); y = tron(hy + oy * s.cs, y, k) - Math.sin(k * Math.PI) * 22 * s.cs; }
      G.save(); G.globalAlpha = .22; elip(G, d.x, s.sanY + 4, 130 * s.cs, 14 * s.cs, '#000'); G.restore();
      duong(G, `M${d.x - 150 * s.cs} ${d.y}h${300 * s.cs}v${26 * s.cs}h${-300 * s.cs}z`, '#a9743f', 6); duong(G, `M${d.x - 126 * s.cs} ${d.y + 26 * s.cs}v${s.sanY - d.y - 26 * s.cs}M${d.x + 126 * s.cs} ${d.y + 26 * s.cs}v${s.sanY - d.y - 26 * s.cs}`, 0, 13 * s.cs, '#7d5228'); }
    G.save(); G.globalAlpha = alpha; G.translate(x, y); G.rotate(r); const z = (CO_DO[d.ma] || .33) * s.cs * zc; G.scale(z, z); DO[d.ma](G, d.chu, u); G.restore();
    if (d.ai && alpha > .5) (giu[d.ai] = giu[d.ai] || []).push({ ma: d.ma, x, y, z: (CO_DO[d.ma] || .33) * s.cs * zc });
    if (banTay && alpha > .5) { const c_ = AI[s.P[banTay[2]].ma], da = c_.gang || c_.da; G.save(); G.globalAlpha = alpha;
      if (['điện thoại', 'ốp điện thoại dày'].includes(d.ma)) { const zz = (CO_DO[d.ma] || .38) * s.cs * zc, hw = 112 * zz; for (let i = 0; i < 3; i++) elip(G, x - hw + 4 * s.cs, y + (120 + i * 52) * zz, 15 * s.cs, 11 * s.cs, da, 4); elip(G, x + hw - 2 * s.cs, y + 150 * zz, 14 * s.cs, 20 * s.cs, da, 4); } // ngón tay ôm hai mép thân máy, thấy rõ đang nắm
      elip(G, banTay[0], banTay[1], 17 * s.cs, 14 * s.cs, da, 4); G.restore(); } }
  for (const a in giu) { const dt = giu[a].find(q => q.ma === 'điện thoại'), sac = giu[a].find(q => ['củ sạc nhanh', 'cáp sạc'].includes(q.ma)); if (!dt || !sac) continue; const px = dt.x, py = dt.y + 258 * dt.z, sx = sac.x + (sac.ma === 'củ sạc nhanh' ? 150 * sac.z : 180 * sac.z), sy = sac.y + (sac.ma === 'củ sạc nhanh' ? 190 * sac.z : 168 * sac.z); co(G, sx, sy, (sx + px) / 2, Math.max(sy, py) + 90 * s.cs, px, py + 26 * s.cs, 13 * s.cs, '#3a4654'); duong(G, `M${px - 17 * s.cs} ${py - 4 * s.cs}h${34 * s.cs}v${34 * s.cs}h${-34 * s.cs}z`, '#23283a', 5); } } // dây cáp nối đầu cắm vào cổng đáy máy
function phude(t) { const p = TL.phude.find(p => t >= p.a && t < p.b + .04); if (!p) return; const k = nay((t - p.a) / .14), co_ = NG ? 60 : VU ? 62 : 72, toi = NG ? 1500 : VU ? 1000 : 940; G.font = CHU(co_); let D = [p.tu]; if (G.measureText(p.tu.join(' ')).width > toi) { let b = 1e9; for (let i = 1; i < p.tu.length; i++) { const z = Math.max(G.measureText(p.tu.slice(0, i).join(' ')).width, G.measureText(p.tu.slice(i).join(' ')).width); if (z < b) { b = z; D = [p.tu.slice(0, i), p.tu.slice(i)]; } } } const tong = p.tu.join(' ').length, n_ = (t - p.a) / (p.b - p.a) * tong; let dem = 0; G.save(); G.translate(W / 2, NG ? 985 : VU ? H - 78 : 1580); if (VU && D.length > 1) G.translate(0, -34); G.scale(.88 + .12 * k, .88 + .12 * k); D.forEach((d, i) => { const y = (i - (D.length - 1) / 2) * co_ * 1.25; let x = -G.measureText(d.join(' ')).width / 2; for (const w of d) { const on = n_ >= dem && n_ < dem + w.length + 1; vien(G, w, x, y, co_, on ? (p.ke ? '#8fe3ff' : '#ffd93b') : '#fff', co_ * .24, DEN, 'left'); x += G.measureText(w + ' ').width; dem += w.length + 1; } }); G.restore(); }
function ve(t, ng) {
  NG = ng; VU = KB.kieu === 'ke' && !ng ? 1 : 0; W = ng ? 1920 : 1080; H = ng ? 1080 : VU ? 1240 : 1920; try { ve_(t, ng); } finally { if (VU) { const h = 1240; H = 1920; dai(h); } }
}
const DAI_T = 290;
function dai(h) { // hai dải tên phim trên và dưới
  G.resetTransform(); G.globalAlpha = 1; G.drawImage(C, 0, 0, W, h, 0, DAI_T, W, h); const K = KB.khung || [KB.ten, ''], ve1 = (y0, y1, s, f, yc) => { const q = G.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#2a1018'); q.addColorStop(1, '#5e0f1c'); G.fillStyle = y0 ? '#17130f' : q; if (y0) { const q2 = G.createLinearGradient(0, y0, 0, y1); q2.addColorStop(0, '#5e0f1c'); q2.addColorStop(1, '#17130f'); G.fillStyle = q2; } G.fillRect(0, y0, W, y1 - y0); if (!s) return; const tu = s.toUpperCase().split(' '); let D = [tu.join(' ')], z = 88; G.font = CHU(z); if (G.measureText(D[0]).width > W * 1.12 && tu.length > 3) { let b = 1e9; for (let i = 1; i < tu.length; i++) { const a = [tu.slice(0, i).join(' '), tu.slice(i).join(' ')], w = Math.max(...a.map(x => G.measureText(x).width)); if (w < b) { b = w; D = a; } } } const w = Math.max(...D.map(x => G.measureText(x).width)); z = Math.min(z, z * W * .93 / w); D.forEach((x, i) => vien(G, x, W / 2, yc + (i - (D.length - 1) / 2) * z * 1.16, z, f, 16)); };
  ve1(0, DAI_T, K[0], '#ffd93b', DAI_T - 104); ve1(DAI_T + h, 1920, K[1], '#fff', DAI_T + h + 118); G.fillStyle = '#ffd93b'; G.fillRect(0, DAI_T - 6, W, 6); G.fillRect(0, DAI_T + h, W, 6);
}
function ve_(t, ng) { t = Math.max(0, Math.min(t, TL.T - .001)); const s = TL.cu.find(s => t >= s.t0 && t < s.t1) || TL.cu[TL.cu.length - 1], u = t - s.t0; G.resetTransform(); G.globalAlpha = 1; if (s.k === 'xoay') { xoay(s, t); if (KB.kieu === 'ke') phude(t); return; }
  if (s.k === 'hinh') { G.save(); const z = 1.25 * Math.max(W / BW, H / BH); G.filter = 'blur(7px) brightness(.62)'; G.drawImage(ANH[s.nen], W / 2 - BW * z / 2, H / 2 - BH * z / 2, BW * z, BH * z); G.filter = 'none'; G.translate(W / 2, H * .43); for (let i = 0; i < 14; i++) { G.rotate(TAU / 14); G.fillStyle = 'rgba(255,225,130,.13)'; G.beginPath(); G.moveTo(0, 0); G.lineTo(-90, -1400); G.lineTo(90, -1400); G.fill(); } const k = nay(u / .32) * (H / 1240) * (NG ? 1.25 : 1.35) * (1 + .03 * u); G.rotate(S_(t * 2.1) * .03); G.scale(k, k); DO[s.hinh](G, s.chu, u); G.restore(); phude(t); return; }
  const q = quay(s, t), T = g => g.setTransform(q.z, 0, 0, q.z, W / 2 - q.cx * q.z, H / 2 - q.cy * q.z); T(G); if (s.tia) { G.resetTransform(); G.fillStyle = '#b3162a'; G.fillRect(0, 0, W, H); G.save(); G.translate(W / 2, H * .5); G.rotate(t * .2); for (let i = 0; i < 16; i++) { G.rotate(TAU / 16); G.fillStyle = '#ffb52e'; G.beginPath(); G.moveTo(0, 0); G.lineTo(-170, -1800); G.lineTo(170, -1800); G.fill(); } G.restore(); T(G); } else { if (q.z < Math.max(W / BW, H / BH)) { G.resetTransform(); const zc = Math.max(W / BW, H / BH) * 1.08; G.filter = 'blur(22px) brightness(.72)'; G.drawImage(ANH[s.nen], W / 2 - BW * zc / 2, H / 2 - BH * zc / 2, BW * zc, BH * zc); G.filter = 'none'; T(G); } G.drawImage(ANH[s.nen], 0, 0, BW, BH); veChuNen(s.nen); } // zoom xa thấy trọn bảng hiệu thì nền không phủ hết khung: lấp trên/dưới bằng chính nền làm mờ
  const A = Object.keys(s.P).sort((a, b) => s.P[a].y - s.P[b].y || (a === s.ai) - (b === s.ai)), toi = TOI[s.nen]; if (toi) { if (LOP.width !== W || LOP.height !== H) { LOP.width = W; LOP.height = H; } const g = LOP.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.resetTransform(); g.clearRect(0, 0, W, H); T(g); A.forEach(a => ngvai(g, s, a, t)); g.resetTransform(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(16,20,48,${toi})`; g.fillRect(0, 0, W, H); G.resetTransform(); G.drawImage(LOP, 0, 0); } else A.forEach(a => ngvai(G, s, a, t));
  T(G); veDo(s, t); G.resetTransform();
  if (s.k === 'tat' && u > .4 && u < .75) { const p = s.P[s.voi]; T(G); G.translate(XX(s, s.voi) + (p.lat ? -85 : 85) * s.cs, s.sanY - 323 * s.cs); G.scale(s.cs / 1.3, s.cs / 1.3); G.rotate(u * 3); const z = nay((u - .4) / .15); G.scale(z, z); G.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 52 : 120, k = i / 16 * TAU; G.lineTo(Math.cos(k) * r, S_(k) * r); } G.closePath(); G.fillStyle = '#ffd93b'; G.fill(); G.lineWidth = 9; G.strokeStyle = DEN; G.stroke(); }
  G.resetTransform(); if (s.nen === 'cong_biet_thu_mua') mua(t); if (s.k === 'ke') viem(.62); if (s.k === 'mat' || (s.k === 'tat' && u > .42 && u < 1) || (s.k === 'noi' && s.kieu !== 'toan' && ['soc', 'gian'].includes(s.P[s.ai].e) && u < .55)) vach(t, .6);
  if (s.moi && u < .22) { G.fillStyle = `rgba(255,255,255,${1 - u / .22})`; G.fillRect(0, 0, W, H); } if (s.chu) dau(s.chu, W / 2, NG ? 150 : 430, u - .25, '#d3222f', NG ? 84 : 100);
  if (s.k === 'ket') { const c = kep((u - .25) / .35); G.fillStyle = `rgba(12,10,26,${c * .7})`; G.fillRect(0, 0, W, H); G.save(); G.globalAlpha = c; s.s.forEach((x, i) => { let z = i ? (NG ? 54 : 52) : (NG ? 92 : 82); G.font = CHU(z); const w = G.measureText(x).width; if (w > W * .9) z *= W * .9 / w; vien(G, x, W / 2, H * .45 + i * (NG ? 110 : 120), z, i ? '#fff' : '#ffd93b', z * .2); }); G.restore(); }
  if (KB.ten.trim() && !VU) { G.save(); const z = NG ? 30 : 38; G.font = CHU(z); const w = G.measureText(KB.ten).width + 56, x = NG ? 40 + w / 2 : W / 2, y = NG ? 62 : 200; G.fillStyle = 'rgba(18,14,12,.78)'; G.beginPath(); G.roundRect(x - w / 2, y - z, w, z * 2, z); G.fill(); vien(G, KB.ten, x, y + 2, z, "#ffd93b", .1); G.restore(); } phude(t);
}
let DUONG = n => n.startsWith('cu/') ? `../ke_chuyen/nen/${n.slice(3)}.jpg` : `nen/${n}.jpg`;
function bia(ng) { const s = TL.cu.find(s => s.k === 'tat') || TL.cu.find(s => s.k === 'mat') || TL.cu.find(s => s.k === 'noi' && s.P[s.ai].e === 'soc' && s.t0 > 3) || TL.cu.find(s => s.P) || TL.cu[0], pd = TL.phude, ten = KB.ten; TL.phude = []; KB.ten = ' '; ve(s.t0 + Math.min(.62, (s.t1 - s.t0) * .5), ng); TL.phude = pd; KB.ten = ten; if (KB.kieu === 'ke' && !ng) return; const q = G.createLinearGradient(0, H * .55, 0, H); q.addColorStop(0, 'rgba(10,8,20,0)'); q.addColorStop(1, 'rgba(10,8,20,.9)'); G.fillStyle = q; G.fillRect(0, 0, W, H); const co_ = ng ? 130 : 124; G.font = CHU(co_); const tu = ten.toUpperCase().split(' '), D = []; for (const w of tu) { const d = D[D.length - 1]; if (d && G.measureText([...d, w].join(' ')).width < W * .88) d.push(w); else D.push([w]); } D.forEach((d, i) => vien(G, d.join(' '), W / 2, H * (ng ? .9 : .84) - (D.length - 1 - i) * co_ * 1.15, co_, i % 2 ? '#fff' : '#ffd93b', 30)); }
async function nap(kb) { await document.fonts.load('900 40px T', 'Ắ'); for (const n of new Set(kb.canh.map(c => c.nen))) { const i = new Image(); if (ANH[n]) continue; i.src = DUONG(n); await i.decode(); ANH[n] = i; } }
