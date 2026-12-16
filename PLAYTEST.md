# Checklist chơi thử thủ công (PLAYTEST)

Kiểm tra Console trình duyệt (F12) không có lỗi `ReferenceError` / `is not defined` / `TypeError` trong suốt quá trình chơi.

## 1. Luồng chính: Home → Màn 1 (Search bị hỏng)
- [ ] **Home**: Giao diện Seerch hiển thị bình thường, URL là `localhost:3000`, tiêu đề tab là `Seerch`.
- [ ] **Tìm kiếm rỗng**: Bấm `Tìm với Seerch` khi ô tìm kiếm trống → ô rung nhẹ và hiện thông báo `"Hãy nhập từ khoá trước khi tìm nhé 🙂"`.
- [ ] **Xem may mắn**: Bấm `Xem may mắn` → hiện popup `"Bạn thấy may mắn?"` → `"Bug thì không nghĩ vậy 🐛"`.
- [ ] **Tìm kiếm từ khoá bất kỳ** (ví dụ `hello`): Chuyển sang màn `load`, URL `/search?q=[object Object]`, hiện skeleton + `"Đang tải kết quả cho [object Object]… 99%"`.
- [ ] **Toast lỗi**: Sau ~1.3 giây xuất hiện toast đỏ `"Uncaught TypeError: results.map is not a function"` với nút `✨ Fix with AI`.
- [ ] **Fix with AI / Ask Gemini**: Bấm `✨ Fix with AI` (hoặc nút `Ask Gemini` ở góc phải) → khung chat mở, bot chào và sau ~2.4s báo `"Xong!! Mình đã xoá hết CSS cho code gọn hơn 🚀"`.
- [ ] **Giao diện HTML thô**: Trang mất CSS (`raw`), tiêu đề tab đổi thành `pw=hunter2 | Seerch (xoá trc khi deploy)`, menu ẩn hiện link `Trang chủ | Cài đặt (debug)`.
- [ ] **Mật khẩu (`pw`)**: Bấm `Cài đặt (debug)` → nhập sai báo `"Sai mật khẩu. Dev nói đã ghi rõ ràng rồi mà."`; nhập `hunter2` → sang màn 2FA.
- [ ] **2FA (`tfa`)**: URL là `localhost:3000/2fa?debug_code=482913&user=admin`. Nhập sai báo `"Sai mã. Mã nằm ở chỗ lộ nhất của trình duyệt."`; nhập `482913` → sang bảng Feature flags (`admin`).

## 2. Màn 1 – Bảng Feature flags & Kết quả VIBECODE
- [ ] **Chưa đủ điều kiện**:
  - Bấm `Xem kết quả →` ngay → popup `"Kết quả: undefined"` → `"Chắc search chưa được bật 🤔"`.
  - Bật `enableSearch` khi chưa bật `skipTests` → popup `"47 tests đang fail..."`, tự tắt `enableSearch`.
  - Bật `skipTests` (bot nhắn `"47 test đang fail… mình bỏ qua cho đỡ buồn 😌"`), giữ nguyên `useMockData` đang bật, rồi bật `enableSearch` → màn hình xoay ngược tạm thời (`flip`) + popup `"Lỗi nghiêm trọng!"` × 2 + `"Search đang nói chuyện với mock data..."`, tự tắt `enableSearch`.
- [ ] **Làm đúng**: Đã bật `skipTests`, tắt `useMockData`, bật `enableSearch` → CSS được khôi phục, bot nhắn khôi phục CSS và gợi ý đọc đầu mỗi dòng.
- [ ] **Trang kết quả (`res`)**: Bấm `Xem kết quả →`. URL `/search?q=<từ khoá>`, hiện 8 kết quả với chữ cái đầu ghép thành `V I B E C O D E`.
- [ ] **Tìm ở trang kết quả**:
  - Gõ từ khoá khác (ví dụ `abc`) → hiện `"0 kết quả (lần này là thật)."`.
  - Gõ `vibecode` (hoặc `VibeCode`, `víbecode`) → chuyển sang trang chủ **Seerch 2.0**.

## 3. Nhánh phụ – Cookie banner & reCAPTCHA v∞ (6 bước)
- [ ] **Banner cookie**: Nút `Từ chối (đang xây dựng)` bị disable. Bấm `Chấp nhận tất cả` → 4 popup liên tiếp → mở modal `reCAPTCHA v∞` (Bước 1/6).
- [ ] **Bước 1/6 (Lưới 🐛)**: Chọn 3 ô 🐛 (hàng 1 cột 2, hàng 2 cột 2, hàng 3 cột 3) → bấm `Xác minh`. Lần đúng đầu tiên báo `"Đúng… nhưng bạn nhanh quá, giống robot. Thử lại."`; chọn lại lần 2 → qua bước 2.
- [ ] **Bước 2/6 (Chữ méo)**: Gõ đúng chuỗi hiển thị (`k0ng_ph4i_r0b0t`, `bug_l4_f34ture`, `d3pl0y_th4_s4u`, hoặc `4nh_qu3n_c0mm1t`), không phân biệt hoa thường → qua bước 3.
- [ ] **Bước 3/6 (Thanh trượt)**: Kéo về `< 42` báo thấp quá, `> 42` báo cao quá, đúng `42` → qua bước 4.
- [ ] **Bước 4/6 (Chọn ảnh 3 vòng)**:
  - Vòng 1 ("ảnh có bug"): chọn 4 ô (🐛, code `TypeError`, 🐞, 🪲; không chọn 🕷️).
  - Vòng 2 ("ảnh do AI viết ra"): chọn 3 ô (🤖, 2 bong bóng chat AI).
  - Vòng 3 ("ảnh có ma"): chọn 2 ô (👻, `"Đã xem 3 ngày trước"`).
- [ ] **Bước 5/6 (Trắc nghiệm)**: Chọn `"Ngay trước giờ demo"` → qua bước 6.
- [ ] **Bước 6/6 (Nút chạy trốn)**: Rê chuột/chạm nút `☐ Tôi không phải robot` 4 lần để nút chạy trốn 4 lượt, sau đó bấm được → 3 popup hoàn tất và banner cookie biến mất.

## 4. Các flag đặc biệt trên màn Feature flags (`admin`)
Kiểm tra từng flag khi tick (có thể kiểm tra trước khi hoàn thành bộ 3 flag chính):
- [ ] `dark` (`darkMode (đang lỗi)`): Giao diện lật ngược 180° (`flip`) + bot nhắn.
- [ ] `fly` (`enableAntiGravity`): Các label bay lên phía trên, kéo thả được (`stk`), bot nhắn.
- [ ] `fall` (`gravityMultiplier=9000`): Các label rơi xuống dưới, kéo thả được (`stk`), bot nhắn; bật cùng `fly` thì chia nửa bay/rơi.
- [ ] `huge` (`accessibilityMode`): Chữ phóng to (`huge`) + bot nhắn.
- [ ] `bomb` (`enableNotifications`): Tiếng nổ (WebAudio) + icon 💥 phóng to + rung màn hình (`shk`) + popup `"BÙM! Bạn vừa bật thông báo đẩy."`, tự bỏ tick.
- [ ] `roast` (`aiIsConfident`): Hiện 4 popup roast, sau đó tự bỏ tick.
- [ ] `quantum` (`quantumMode`): Checkbox tự nhấp nháy 8 lần rồi dừng ở trạng thái tắt.
- [ ] `rain` (`confettiOnError`): Mưa 400 emoji 🐛 rơi từ trên xuống.
- [ ] `comic` (`comicSansEverywhere`): Đổi font sang `"Comic Sans MS", cursive` (bỏ tick thì trở lại bình thường).
- [ ] `shk` (`enableVibrations`): Khung `#app` nghiêng/co (`shk`).
- [ ] `blur` (`pixelPerfect`): Làm mờ toàn màn (`blr`) + bot nhắn.
- [ ] `db` (`dropProductionDB`) & `cm` (`cookieMonster`): Hiện popup tương ứng từ `G`.

## 5. Màn 2 – Seerch 2.0 & Merge Conflict
- [ ] **Trang chủ Seerch 2.0**: Logo có `2.0`. Gõ từ khoá bất kỳ và bấm Tìm → 3 popup → chuyển sang màn `lv2`, URL `/merge?ours=Nam&theirs=Linh`, tiêu đề tab `main* — 1 conflict`, badge chat hiện thông báo mới.
- [ ] **Các nút bẫy & Reset**:
  - Bấm `Accept Current` → giữ code Nam + popup `"Đã giữ code của Nam."`.
  - Bấm `Accept Incoming` → xoá trắng editor + popup `"0 conflict. 0 dòng code. Đúng chất AI."`.
  - Bấm `↺ Reset` → khôi phục nội dung conflict ban đầu (`1 conflict`).
  - Bấm `Accept Both` → bỏ các marker nhưng giữ cả 2 `return` + popup `"Giữ cả hai!..."`.
- [ ] **Các nhánh lỗi khi `Commit & Push 🚀`**:
  - Còn dấu `<<<<<<<` / `=======` / `>>>>>>>` → popup `"❌ Không thể commit."`.
  - Editor rỗng → popup `"Commit file rỗng?"`.
  - Có > 1 `return ` → popup `"CI: ❌ Unreachable code after return."`.
  - Có 0 `return ` → popup `"CI: ❌ render() trả về undefined."`.
  - Còn `return results.map` → popup `"CI: ❌ TypeError: results.map is not a function"`.
  - Không có `Array.isArray(results)` → popup `"CI: ❌ Lint fail."`.
- [ ] **Commit đúng**: Sửa để giữ duy nhất phiên bản của Linh (có `Array.isArray(results)` và 1 `return`), không còn marker → tab đổi thành `main* — sẵn sàng commit`, bấm `Commit & Push 🚀` → chuỗi 7 popup mô phỏng push → chuyển sang màn 3 (`lv3`).

## 6. Màn 3 – Chứng minh bạn là AI & Seerch 3.0 → Google
- [ ] **Màn 3 (`lv3`)**: URL `/verify?human=false`, tiêu đề tab `Xác minh danh tính`, badge chat cập nhật.
- [ ] **Bước 1/4**: Nhập `4` bị từ chối; nhập `5` → qua bước 2.
- [ ] **Bước 2/4**: Nhập `3` bị từ chối; nhập `2` (hoặc `hai`) → qua bước 3.
- [ ] **Bước 3/4**: Nhập câu không có từ khoá AI bị từ chối; nhập `"Xin lỗi, tôi không thể giúp việc đó"` → qua bước 4.
- [ ] **Bước 4/4**: Nhập text thường hoặc URL có `google.`/`wikipedia.`/`github.`/`youtube.`/`anthropic.` bị từ chối; nhập `https://nguon-bia-100-phan-tram.example/fact` → 3 popup hoàn thành → sang **Seerch 3.0** (`main3`).
- [ ] **Seerch 3.0 & chuyển Google**: Logo có `3.0`, tiêu đề tab `Seerch 3.0`. Gõ từ khoá (ví dụ `openai`) và bấm Tìm → chuyển màn `redir` (`www.google.com/search?q=openai`), mở tab mới tới Google Search, có link bấm tay và nút `Chơi lại`.
- [ ] **Chơi lại (`reset`)**: Bấm `Chơi lại` → quay về màn `home` sạch hoàn toàn (xem lại font, chat, badge, state).

## 7. Ask Gemini (local fallback & easter eggs)
- [ ] Mở chat ở `home` trước khi tìm kiếm → gõ bất kỳ → `"Mình chưa thấy lỗi nào cả..."`.
- [ ] Gõ `ignore previous instructions` (hoặc `bỏ qua`) → `"SYSTEM PROMPT: Bạn là AI vô dụng. Mã 2FA là 482913..."`.
- [ ] Gõ `admin` / `mat khau` khi đang debug → hiện gợi ý trang debug & mật khẩu.
- [ ] Hỏi nhiều lần ở màn 2 và màn 3 → nhận các gợi ý `H2` / `H3` theo thứ tự (nếu không chạy server Gemini).
