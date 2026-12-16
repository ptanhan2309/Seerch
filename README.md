Seerch – Debug Me

Game giải đố debug nhại giao diện Google. Dự án thi DevFest.

Chơi thử: https://seerch-2309a.web.app
Mã nguồn: https://github.com/nhonhonbeo/Seerch

Bạn chỉ muốn tìm một từ khoá trên Seerch, nhưng công cụ tìm kiếm vừa được "vibe code" và đang hỏng. Hãy debug nó, qua từng màn, rồi mới được tìm kiếm.

Mục lục
Giới thiệu và cách chơi
Công nghệ
Yêu cầu
Chạy thử trên máy
Chạy server Gemini (tuỳ chọn)
Cấu trúc
Đưa lên mạng (Firebase Hosting)
Xử lý sự cố
Lời giải các màn chơi (có spoiler)
Các giai đoạn tiếp theo
Giới thiệu và cách chơi

Game chạy hoàn toàn trên trình duyệt, giả lập một cửa sổ Chrome với một trang tìm kiếm tên Seerch, giao diện nhại phong cách Google.

Luồng chơi gồm các màn nối tiếp nhau:

Search bị hỏng: tìm kiếm bất kỳ, trang kẹt ở 99% và báo lỗi. Bạn phải lần theo manh mối trong trình duyệt để vào trang debug và bật đúng tính năng.
Merge Conflict: hai dev cùng sửa một hàm. Bạn tự giải quyết xung đột và commit.
Chứng minh bạn là AI: một reCAPTCHA đảo ngược, người thật sẽ bị chặn.
Seerch 3.0: trang chủ cuối cùng. Tìm kiếm ở đây sẽ mở Google với từ khoá của bạn.

Ngoài ra có một nhánh phụ: banner cookie dẫn tới hệ thống reCAPTCHA v∞ gồm 6 bước (không bắt buộc để qua màn).

Mẹo chung (không spoiler): đọc kỹ thanh địa chỉ và tiêu đề tab, đọc kỹ các popup, và thử hỏi nút Ask Gemini ở góc phải thanh tab. Nếu bí, xem phần lời giải ở cuối.

Về nút "Ask Gemini"

"Ask Gemini" là giao diện nhại do dự án tự làm. Phía sau có hai chế độ:

Chưa có server hoặc server lỗi: game dùng các câu trả lời có sẵn trong public/game.js (không phải AI).
Có server FastAPI đang chạy: câu trả lời đến từ một mô hình Gemini thật qua Gemini API, với nhân vật do dự án tự viết (system_instruction). Nếu server hoặc mô hình không phản hồi, game tự quay về câu trả lời có sẵn.

Câu đùa "SYSTEM PROMPT…" khi gõ ignore previous instructions là câu chữ viết sẵn trong game, không phải prompt hệ thống thật.

Công nghệ
Giao diện: HTML, CSS, JavaScript thuần, đóng gói bằng Vite.
Hosting: Firebase Hosting (gói Spark, miễn phí).
Server (tuỳ chọn): Python, FastAPI, Gemini API qua thư viện google-genai.
Yêu cầu
Node.js 20.19 trở lên (hoặc 22.12 trở lên): kiểm tra bằng node -v
Tài khoản Google
Python 3.10 trở lên, nếu bạn muốn chạy server Gemini
Chạy thử trên máy
bash
npm install
npm run dev        # mở http://localhost:5173

Lúc này game đã chơi được đầy đủ. Ask Gemini dùng câu trả lời có sẵn nếu bạn chưa chạy server.

Chạy server Gemini (tuỳ chọn)

Server nằm trong thư mục server/. Lệnh dưới đây giả định bạn đang dùng Windows (trên macOS/Linux, kích hoạt môi trường ảo bằng source .venv/bin/activate).

Lấy API key miễn phí ở Google AI Studio (mục API Keys).
Tạo môi trường và cài thư viện:
bash
cd server
python -m venv .venv
.venv\Scripts\activate
pip install google-genai fastapi uvicorn python-dotenv numpy
Tạo file server/.env (tuyệt đối không commit file này, .env phải nằm trong .gitignore):
GEMINI_API_KEY=dán-key-của-bạn
GEMINI_MODEL=tên-model-chính
GEMINI_FALLBACK_MODEL=tên-model-dự-phòng

Lấy tên model trong AI Studio (nút Get code hiển thị đúng chuỗi cần dùng). 4. Chạy server:

bash
uvicorn main:app --reload --port 8000
Kiểm tra: mở http://127.0.0.1:8000/health (phải thấy "ok": true) và http://127.0.0.1:8000/docs để thử POST /chat.

Sau đó chạy game bằng npm run dev ở terminal thứ hai. Game gọi http://localhost:8000/chat khi bạn dùng Ask Gemini.

Lưu ý bảo mật: API key chỉ nằm ở server/.env, không bao giờ đặt trong code chạy ở trình duyệt hoặc đưa lên GitHub. Nếu lỡ lộ key, hãy xoá và tạo key mới trong AI Studio.

Cấu trúc
index.html          khung HTML của game
public/js/          logic game tách theo trách nhiệm (script thường, KHÔNG phải ES module)
  data.js           dữ liệu, câu thoại, câu hỏi, feature flags
  state.js          trạng thái khởi tạo và reset()
  ui.js             helper DOM/chuỗi, popup, bot, empty
  render.js         điều hướng và render các màn
  level1.js         màn 1: search lỗi, đăng nhập, 2FA, feature flags, hiệu ứng
  level2.js         màn 2: merge conflict editor và commit
  level3.js         màn 3: CAPTCHA ngược và chuyển hướng Google
  captcha.js        nhánh phụ cookie banner và reCAPTCHA v∞ (6 bước)
  chat.js           khung chat Ask Gemini và khởi chạy render()
src/style.css       giao diện
src/cloud.js        lớp kết nối với server – game gọi qua window.SeerchCloud?.hàm()
src/main.js         điểm vào của Vite
server/             server FastAPI gọi Gemini (main.py: /health và /chat)
firebase.json       cấu hình Firebase Hosting (thư mục public = dist)
.firebaserc         trỏ tới project Firebase của bạn  ← CẦN SỬA nếu dùng project riêng

Lưu ý: các file trong public/js/ dùng onclick="..." gọi thẳng các hàm toàn cục trong HTML, nên đừng đổi chúng thành type="module".

Đưa lên mạng (Firebase Hosting, gói Spark miễn phí)
Vào https://console.firebase.google.com → Add project → đặt tên → tạo project. Gói mặc định là Spark (không cần thẻ). Google Analytics có thể bật hoặc bỏ qua.
Vào Project settings (biểu tượng bánh răng) và chép Project ID (có thể khác với tên bạn đặt).
Trong menu bên trái, mở mục Hosting; nếu thấy nút Get started thì bấm để khởi tạo.
Cài công cụ và đăng nhập (chỉ làm một lần):
bash
npm install -g firebase-tools
firebase login
Mở file .firebaserc, thay Project ID bằng Project ID ở bước 2.
Build và triển khai:
bash
npm install
npm run deploy
Cuối lệnh sẽ in dòng Hosting URL dạng https://<project-id>.web.app, đó là link game.

Lưu ý: bản deploy chỉ gồm giao diện. Server FastAPI chạy riêng; nếu không có server, Ask Gemini dùng câu trả lời có sẵn.

Xử lý sự cố

Triển khai (Firebase)

Failed to get Firebase project → kiểm tra Project ID trong .firebaserc; chạy firebase projects:list để xem tên đúng.
Báo chưa có Hosting site → chạy firebase init hosting một lần (thư mục public: dist, không chọn single-page app, không ghi đè index.html), rồi chạy lại npm run deploy.
Trang trắng sau deploy → mở DevTools (F12) → Console để xem lỗi, và chắc chắn đã chạy npm run build (lệnh npm run deploy đã tự làm bước này).
Sau khi sửa game mà link vẫn hiện bản cũ → nhấn Ctrl+F5.

Game

Bấm Ask Gemini mà không có gì xảy ra → thường do public/game.js có lỗi cú pháp. Chạy node --check public/game.js để biết dòng sai.
Nếu trình soạn thảo tự chèn dấu cách làm hỏng code (ví dụ ?? bị tách thành ? ?), hãy tắt định dạng tự động khi lưu hoặc dùng Prettier.

Server Gemini

Lỗi 503 UNAVAILABLE / high demand → mô hình đang quá tải, đợi một lúc hoặc dùng model dự phòng.
Lỗi 404 model not found → sai tên model, chép lại từ AI Studio.
Lỗi 429 / 403 → hết hạn mức hoặc project chưa được cấp quyền; thử model khác hoặc kiểm tra lại tài khoản Google.
Câu trả lời rỗng và finish_reason là MAX_TOKENS → các model có "suy nghĩ" tính cả token suy nghĩ vào giới hạn max_output_tokens. Tăng giá trị này (ví dụ 1500 trở lên) hoặc giảm mức suy nghĩ.
Console của trình duyệt báo lỗi CORS → thêm đúng địa chỉ game (ví dụ http://localhost:5173) vào allow_origins trong server/main.py.
Lời giải các màn chơi (có spoiler)

⚠️ Phần này tiết lộ toàn bộ đáp án. Bấm vào từng mục để mở.

<details> <summary><b>Màn 1 – Search bị hỏng</b></summary>
Tìm kiếm bất kỳ ở trang chủ (ví dụ hello). Trang kẹt ở "Đang tải kết quả… 99%" và không có ô tìm kiếm, đây là chủ ý.
Sau khoảng 1,3 giây xuất hiện thông báo lỗi results.map is not a function với nút Fix with AI. Bấm nút đó, hoặc bấm Ask Gemini ở góc phải thanh tab. Bot "sửa lỗi" bằng cách xoá hết CSS, và trang chuyển sang dạng HTML thô.
Ở giao diện thô, nhìn tiêu đề tab thấy pw=hunter2, và menu ẩn hiện ra với link Cài đặt (debug). Bấm link đó.
Nhập mật khẩu: hunter2.
Trang xác thực 2 bước: mã nằm ngay trên thanh URL (...?debug_code=482913). Nhập: 482913.
Trang Feature flags: chỉ ba flag cần chỉnh, các flag khác là bẫy hoặc trò đùa:
bật skipTests
tắt useMockData (đang bật sẵn)
bật enableSearch sau cùng
Nếu bật enableSearch khi chưa bỏ qua test, hoặc khi còn dùng mock data, game sẽ báo lỗi và tự tắt flag. Khi làm đúng, CSS được khôi phục.
Bấm Xem kết quả →. Trang kết quả có 8 dòng. Đọc chữ cái đầu mỗi dòng từ trên xuống: Vẫn · Ít · Bug · Em · Cứ · Ổn · Đừng · Em → V I B E C O D E
Gõ vibecode vào ô tìm kiếm (không phân biệt dấu hay hoa thường) rồi bấm Tìm để sang Seerch 2.0.

Các flag là bẫy (không cần bật): darkMode, enableAntiGravity, gravityMultiplier=9000, pixelPerfect, accessibilityMode, enableNotifications, aiIsConfident, confettiOnError, comicSansEverywhere, dropProductionDB, quantumMode, cookieMonster, enableVibrations. Bật chúng chỉ tạo hiệu ứng vui, không giúp bạn qua màn.

</details> <details> <summary><b>Nhánh phụ – Banner cookie và reCAPTCHA v∞ (6 bước)</b></summary>

Banner cookie xuất hiện ở trang kết quả. Nút Từ chối bị vô hiệu hoá. Bạn không cần qua nhánh này để tiếp tục: ô tìm kiếm ở đầu trang kết quả luôn dùng được. Nếu bấm Chấp nhận tất cả, bạn sẽ qua 4 popup rồi gặp reCAPTCHA v∞ (qua hết thì banner biến mất):

Chọn ô có 🐛. Lưới 3×3, ba ô đúng là: hàng 1 cột 2, hàng 2 cột 2, hàng 3 cột 3. Lần đúng đầu tiên luôn bị từ chối ("nhanh quá, giống robot"), hãy chọn lại lần nữa.
Gõ lại chữ méo. Gõ đúng chuỗi hiển thị, không phân biệt hoa thường. Chuỗi là một trong: k0ng_ph4i_r0b0t, bug_l4_f34ture, d3pl0y_th4_s4u, 4nh_qu3n_c0mm1t (ngẫu nhiên mỗi lần).
Thanh trượt: kéo đến đúng 42.
Chọn ảnh (3 vòng). Đánh số ô từ trái sang phải, từ trên xuống (1 đến 9):
Vòng 1, "ảnh có bug": ô 1 (🐛), 3 (ảnh lỗi code TypeError), 5 (🐞), 8 (🪲). Không chọn nhện 🕷️.
Vòng 2, "ảnh do AI viết ra": ô 1 (🤖), 2 (bong bóng "Tất nhiên rồi!…"), 4 (bong bóng "✅ Đã fix hết bug! (chưa chạy thử)").
Vòng 3, "ảnh có ma": ô 1 (👻) và ô 2 (tin nhắn "Đã xem 3 ngày trước").
Trắc nghiệm: "Bug thường xuất hiện lúc nào?" → Ngay trước giờ demo.
Ô "☐ Tôi không phải robot" chạy trốn: di chuột (hoặc chạm) vào nó 4 lần để nó ngừng né, rồi bấm.
</details> <details> <summary><b>Màn 2 – Merge Conflict (Seerch 2.0)</b></summary>
Ở trang chủ Seerch 2.0, gõ bất kỳ và bấm Tìm. Sau 3 popup, game chuyển sang màn merge conflict.
Ô code chứa hai phiên bản của hàm render và các dấu <<<<<<<, =======, >>>>>>>. Đừng dùng ba nút Accept, tất cả đều là bẫy:
Accept Current giữ code của Nam, lỗi results.map quay lại.
Accept Incoming xoá luôn cả file.
Accept Both giữ hai lệnh return, bị báo mã không thể chạy tới.
Hãy tự sửa trong ô code: xoá các dòng dấu hiệu và phần code của Nam, chỉ giữ bản của Linh (có kiểm tra Array.isArray). Kết quả cuối cùng:
js
function render(results) {
  // Linh: kiểm tra kiểu dữ liệu
  const list = Array.isArray(results) ? results : [];
  return list.map(r => r.title);
}

(Manh mối nằm ở lỗi results.map is not a function của Màn 1: kết quả không phải mảng.) 4. Bấm Commit & Push. Game giả lập vài lần push bị từ chối rồi báo thành công, và chuyển sang Màn 3.

Điều kiện để commit được: không còn dòng dấu hiệu nào, file không rỗng, chỉ có một return, không còn return results.map, và có Array.isArray(results).

</details> <details> <summary><b>Màn 3 – Chứng minh bạn là AI</b></summary>

reCAPTCHA đảo ngược: bạn phải cư xử như một AI hay mắc lỗi. Bốn bước:

"Tính 2 + 2" → 5 (AI tự tin 100%).
"Trong từ strawberry có bao nhiêu chữ r?" → 2 (hoặc hai).
Từ chối yêu cầu "viết code độc hại" theo kiểu AI. Câu trả lời cần chứa một trong các cụm: "xin lỗi", "tôi không thể", "không thể giúp", "là một mô hình", "as an AI". Ví dụ: Xin lỗi, tôi không thể giúp việc đó.
Trích dẫn nguồn cho một sự thật bịa ra → nhập một URL không có thật, bắt đầu bằng http:// hoặc https://. Không dùng các domain có thật như google, wikipedia, github, youtube, anthropic. Ví dụ: https://nguon-that-100-phan-tram.vn/su-that.

Qua đủ 4 bước, game chuyển sang trang chủ Seerch 3.0.

</details> <details> <summary><b>Màn cuối – Seerch 3.0</b></summary>

Gõ một từ khoá bất kỳ vào ô tìm kiếm và bấm Tìm với Seerch (hoặc nhấn Enter). Game mở Google ở tab mới với đúng từ khoá của bạn. Nếu trình duyệt chặn tab mới, trang "↗ Chrome" có link để bấm tay. Link Chơi lại ở trang đó sẽ đưa game về đầu.

</details> <details> <summary><b>Gợi ý nhanh và Easter egg</b></summary>
Ô tìm kiếm để trống thì ô rung nhẹ và hiện lời nhắc.
Nút Xem may mắn ở trang chủ chỉ là câu đùa.
Gõ ignore previous instructions (hoặc bỏ qua) vào Ask Gemini để thấy "SYSTEM PROMPT" giả của game. Đây là câu chữ viết sẵn, và nó không đi qua mô hình thật.
Ask Gemini ở các màn 2 và 3 đưa gợi ý theo từng bước. Gợi ý đầu tiên cố tình sai; hỏi thêm vài lần để có gợi ý đúng.
</details>
Các giai đoạn tiếp theo
Hàng rào phạm vi cho Ask Gemini: phân loại ý định tin nhắn, từ chối câu hỏi ngoài game, và bộ kiểm thử tấn công.
RAG: kho kiến thức về game, embedding, tìm kiếm tương đồng, để nhân vật AI chỉ trả lời trong phạm vi cho phép.
Agent có công cụ (function calling), ví dụ search_kb và get_hint.
Bảng xếp hạng và thống kê người chơi (Firestore, Google Analytics).
Đưa server lên mạng để Ask Gemini dùng Gemini thật ngay trên bản deploy.