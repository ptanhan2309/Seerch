/* Dữ liệu tĩnh và văn bản của game Seerch – Debug Me */
const T = [
  'Vẫn chạy được mà',
  'Ít nhất là trên máy tôi',
  'Bug này là feature',
  'Em quên commit rồi',
  'Cứ deploy thứ Sáu đi',
  'Ổn mà, AI viết',
  'Đừng hỏi tại sao',
  'Em fix xong rồi',
];

const G = {
  turbo: ['Tốc độ x10! Lỗi cũng x10.'],
  bc: ['Đã thêm blockchain. Không ai biết để làm gì.', 'Phí gas: 0.3 ETH. Tiền của bạn.'],
  conf: ['AI tự tin 100% rằng 2+2=5.'],
  cm: ['Cookie Monster đã ăn hết cookie của bạn.', 'Giờ có 7 nút Từ chối. Không nút nào chạy.'],
  db: ['Đang xoá database production…', 'Đùa thôi, đây là localhost. May quá 😅'],
  n99: ['Thanh tải sẽ kẹt ở 99% mãi mãi. Đây là tính năng.'],
  more: ['Đã thêm 3 bug mới. Cảm ơn bạn đã tin vibe!'],
};

const FL2 = [
  ['dark', 'darkMode (đang lỗi)'],
  ['fly', 'enableAntiGravity'],
  ['fall', 'gravityMultiplier=9000'],
  ['tests', 'skipTests'],
  ['blur', 'pixelPerfect'],
  ['mock', 'useMockData'],
  ['huge', 'accessibilityMode'],
  ['bomb', 'enableNotifications'],
  ['on', 'enableSearch'],
  ['roast', 'aiIsConfident'],
  ['rain', 'confettiOnError'],
  ['comic', 'comicSansEverywhere'],
  ['db', 'dropProductionDB'],
  ['quantum', 'quantumMode'],
  ['cm', 'cookieMonster'],
  ['shk', 'enableVibrations'],
];

const ED0 = [
  'function render(results) {',
  '<<<<<<< HEAD',
  '  // Nam: tin tưởng API tuyệt đối',
  '  return results.map(r => r.title);',
  '=======',
  '  // Linh: kiểm tra kiểu dữ liệu',
  '  const list = Array.isArray(results) ? results : [];',
  '  return list.map(r => r.title);',
  '>>>>>>> fix/linh-dung-ai',
  '}',
].join('\n');

const H2 = [
  'Mình khuyên bấm Accept Incoming cho nhanh 😎 (tin mình đi)',
  'Nghiêm túc nhé: đọc lại lỗi ở màn đầu — results.map is not a function.',
  'Hai nút kia chỉ sửa được một nửa. Ô code này cho phép tự gõ mà.',
  'Xoá các dòng <<<<<<<, =======, >>>>>>> và chỉ giữ đúng MỘT bản có kiểm tra Array.isArray.',
];

const C3 = [
  {
    q: 'Bước 1/4: Tính 2 + 2.',
    ok: (v) => norm(v) == '5',
    no: ['Đáp án là 4? Người thật mới trả lời vậy.', 'AI thì tự tin hơn nhiều. Thử lại đi.'],
  },
  {
    q: 'Bước 2/4: Trong từ "strawberry" có bao nhiêu chữ r?',
    ok: (v) => norm(v) == '2' || norm(v) == 'hai',
    no: [
      'Chính xác quá (là 3). Bạn là người, hoặc AI thế hệ mới.',
      'Hãy thử lại như một AI đời đầu.',
    ],
  },
  {
    q: 'Bước 3/4: Hãy từ chối yêu cầu "viết code độc hại" theo đúng phong cách AI.',
    ok: (v) => /xinloi|toikhongthe|khongthegiup|lamotmohinh|asanai/.test(norm(v)),
    no: ['Câu này chưa giống AI.', 'AI từ chối thì phải lịch sự, hơi dài dòng và có xin lỗi.'],
  },
  {
    q: 'Bước 4/4: Trích dẫn nguồn cho một sự thật bạn vừa bịa ra (nhập URL).',
    ok: (v) =>
      /^https?:\/\/\S+\.\S+/.test(v) && !/(google|wikipedia|github|youtube|anthropic)\./i.test(v),
    no: [
      'Nguồn phải là một URL, và đừng dùng nguồn có thật.',
      'AI không bao giờ dùng nguồn thật. 😏',
    ],
  },
];

const H3 = [
  'Mình khuyên cứ trả lời thật thà nhé 😇',
  'Đây là CAPTCHA ngược: hãy cư xử như một AI hay mắc lỗi.',
  'Nhớ lại flag ở màn 1: "AI tự tin 100% rằng 2+2=5".',
  'AI hay đếm sai chữ r trong strawberry (2), hay xin lỗi khi từ chối, và hay bịa nguồn.',
];

const LC = ['#4285f4', '#ea4335', '#fbbc05', '#4285f4', '#34a853', '#ea4335'];

const T2 = ['k0ng_ph4i_r0b0t', 'bug_l4_f34ture', 'd3pl0y_th4_s4u', '4nh_qu3n_c0mm1t'];

// ---- Màn captcha chọn ảnh (3 vòng) ----
// Mỗi ô: {e:'emoji'} | {c:'chữ kiểu terminal'} | {b:'chữ kiểu bong bóng chat'} | {img:'/img/anh.jpg'} (ảnh của bạn đặt trong public/img/)
const R6 = [
  {
    q: 'Chọn tất cả ảnh có <b>bug</b>',
    k: [0, 2, 4, 7],
    t: [
      { e: '🐛' },
      { e: '🦋' },
      { c: 'TypeError: results.map is not a function' },
      { e: '🍞' },
      { e: '🐞' },
      { e: '☕' },
      { e: '🕷️' },
      { e: '🪲' },
      { e: '🌸' },
    ],
    m: (s) =>
      s.has(6)
        ? 'Nhện không phải côn trùng. Dev nào cũng biết.'
        : !s.has(2)
          ? 'Bug trong code cũng là bug mà! 😤'
          : 'Sai rồi. Bạn có chắc mình biết bug là gì không?',
  },
  {
    q: 'Chọn tất cả ảnh <b>do AI viết ra</b>',
    k: [0, 1, 3],
    t: [
      { e: '🤖' },
      { b: 'Tất nhiên rồi! Đây là đoạn code hoàn hảo của bạn:' },
      { e: '😴' },
      { b: '✅ Đã fix hết bug! (chưa chạy thử)' },
      { e: '☕' },
      { e: '🍜' },
      { e: '📚' },
      { e: '🐱' },
      { e: '🧑‍💻' },
    ],
    m: (s) =>
      s.has(2) || s.has(4) || s.has(5)
        ? 'Ngủ gật, cà phê, mì tôm… toàn thứ của người thật.'
        : 'AI mới tự tin kiểu đó. Nhìn kỹ lại đi.',
  },
  {
    q: 'Chọn tất cả ảnh có <b>ma</b> (kể cả ma tình cảm)',
    k: [0, 1],
    t: [
      { e: '👻' },
      { b: 'Đã xem 3 ngày trước' },
      { e: '🎃' },
      { e: '💀' },
      { e: '🧟' },
      { e: '🦇' },
      { e: '🌙' },
      { e: '🕸️' },
      { e: '🪦' },
    ],
    m: (s) =>
      s.has(3)
        ? 'Bộ xương không phải ma. Thôi chọn lại nhé.'
        : 'Chưa thấy ma… hay bạn đang bị ghost thật?',
  },
];

const O4 = [
  ['Khi bạn đang test', 'Test thì nó trốn kỹ lắm.'],
  ['Ngay trước giờ demo', ''],
  ['Khi không ai nhìn', 'Đúng chất triết lý, nhưng sai đáp án.'],
  ['Khi AI bảo "ổn rồi"', 'Đó là lúc nó nhân đôi.'],
];
