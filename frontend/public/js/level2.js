/* Logic màn 2: trình sửa Merge Conflict và kiểm tra commit */
const CONFLICT_MARKER_RE = /^(<{7}|={7}|>{7})/;

/**
 * Lấy nội dung code hiện tại trong ô editor (hoặc state nếu chưa render ô nhập).
 * @returns {string}
 */
function getEditorCode() {
  const editor = $('#ed');
  return editor ? editor.value : (S.l2.editor ?? INITIAL_CONFLICT_CODE);
}

/**
 * Cập nhật tiêu đề tab hiển thị số conflict còn lại trong editor.
 */
function updateConflictTabTitle() {
  const conflictCount = getEditorCode()
    .split('\n')
    .filter((line) => /^<{7}/.test(line)).length;
  $('#tab').textContent =
    'main* — ' + (conflictCount ? conflictCount + ' conflict' : 'sẵn sàng commit');
}

/**
 * Áp dụng lựa chọn nhanh (Accept Current / Incoming / Both) trong màn Merge Conflict.
 * @param {'nam'|'linh'|'both'} choice
 */
function pick(choice) {
  const lines = getEditorCode().split('\n');
  if (choice == 'nam') {
    S.l2.editor = [
      'function render(results) {',
      '  // Nam: tin tưởng API tuyệt đối',
      '  return results.map(r => r.title);',
      '}',
    ].join('\n');
    render();
    popup(['Đã giữ code của Nam.', 'Nam: "Tôi đã bảo API không bao giờ lỗi mà." 😌']);
  } else if (choice == 'linh') {
    S.l2.editor = '';
    render();
    popup([
      'Đã giữ code của Linh… và xoá luôn file cho hết conflict.',
      '0 conflict. 0 dòng code. Đúng chất AI.',
    ]);
  } else {
    S.l2.editor = lines.filter((line) => !CONFLICT_MARKER_RE.test(line)).join('\n');
    render();
    popup(['Giữ cả hai! Công bằng cho mọi dev ⚖️', '(Công bằng chưa chắc chạy được.)']);
  }
}

/**
 * Kiểm tra code merge conflict hợp lệ và mô phỏng push lên main để qua màn 3.
 */
function commit() {
  const code = getEditorCode(),
    lines = code.split('\n'),
    returnCount = (code.match(/return /g) || []).length;
  S.l2.editor = code;
  if (lines.some((line) => CONFLICT_MARKER_RE.test(line)))
    return popup([
      '❌ Không thể commit.',
      'Vẫn còn dấu &lt;&lt;&lt;&lt;&lt;&lt;&lt; / ======= / &gt;&gt;&gt;&gt;&gt;&gt;&gt; trong file.',
      'Git không đọc ý định của bạn. Nó chỉ đọc file.',
    ]);
  if (!code.trim())
    return popup([
      'Commit file rỗng?',
      'CI: Build passed (vì không có gì để build) ✅',
      'Nhưng sếp hỏi hàm render đâu rồi? ❌',
    ]);
  if (returnCount > 1)
    return popup(['CI: ❌ Unreachable code after return.', 'Một hàm chỉ nên có MỘT return.']);
  if (returnCount == 0)
    return popup(['CI: ❌ render() trả về undefined.', 'Kết quả: undefined. Quen không? 😏']);
  if (/return results\.map/.test(code))
    return popup([
      'CI: ❌ TypeError: results.map is not a function',
      'Lỗi này nghe quen quen… màn đầu đã gặp rồi mà.',
    ]);
  if (!/Array\.isArray\(results\)/.test(code))
    return popup(['CI: ❌ Lint fail.', 'Hãy kiểm tra kiểu dữ liệu trước khi .map nhé.']);
  popup(
    [
      'Commit OK ✅',
      'Đang push lên main…',
      '❌ rejected: non-fast-forward. Hãy pull trước.',
      'git pull → "Already up to date." (nhưng vẫn rejected 🤷)',
      'Nam: "Cứ --force đi, tôi chịu trách nhiệm." (đừng làm vậy ở nhà)',
      '✅ Push thành công! Deploy lúc 17:59 thứ Sáu 🎉',
      'Khoan, còn một bước xác minh danh tính nữa…',
    ],
    () => go('lv3'),
  );
}

// Alias toàn cục giữ tương thích tên hàm cũ
var edv = getEditorCode,
  edt = updateConflictTabTitle;
