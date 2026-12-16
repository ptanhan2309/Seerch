/* Logic màn 2: trình sửa Merge Conflict và kiểm tra commit */
const MK = /^(<{7}|={7}|>{7})/;

function edv() {
  const e = $('#ed');
  return e ? e.value : (S.ed ?? ED0);
}

function edt() {
  const n = edv()
    .split('\n')
    .filter((l) => /^<{7}/.test(l)).length;
  $('#tab').textContent = 'main* — ' + (n ? n + ' conflict' : 'sẵn sàng commit');
}

function pick(w) {
  const L = edv().split('\n');
  if (w == 'nam') {
    S.ed = [
      'function render(results) {',
      '  // Nam: tin tưởng API tuyệt đối',
      '  return results.map(r => r.title);',
      '}',
    ].join('\n');
    render();
    popup(['Đã giữ code của Nam.', 'Nam: "Tôi đã bảo API không bao giờ lỗi mà." 😌']);
  } else if (w == 'linh') {
    S.ed = '';
    render();
    popup([
      'Đã giữ code của Linh… và xoá luôn file cho hết conflict.',
      '0 conflict. 0 dòng code. Đúng chất AI.',
    ]);
  } else {
    S.ed = L.filter((l) => !MK.test(l)).join('\n');
    render();
    popup(['Giữ cả hai! Công bằng cho mọi dev ⚖️', '(Công bằng chưa chắc chạy được.)']);
  }
}

function commit() {
  const t = edv(),
    L = t.split('\n'),
    r = (t.match(/return /g) || []).length;
  S.ed = t;
  if (L.some((l) => MK.test(l)))
    return popup([
      '❌ Không thể commit.',
      'Vẫn còn dấu &lt;&lt;&lt;&lt;&lt;&lt;&lt; / ======= / &gt;&gt;&gt;&gt;&gt;&gt;&gt; trong file.',
      'Git không đọc ý định của bạn. Nó chỉ đọc file.',
    ]);
  if (!t.trim())
    return popup([
      'Commit file rỗng?',
      'CI: Build passed (vì không có gì để build) ✅',
      'Nhưng sếp hỏi hàm render đâu rồi? ❌',
    ]);
  if (r > 1)
    return popup(['CI: ❌ Unreachable code after return.', 'Một hàm chỉ nên có MỘT return.']);
  if (r == 0)
    return popup(['CI: ❌ render() trả về undefined.', 'Kết quả: undefined. Quen không? 😏']);
  if (/return results\.map/.test(t))
    return popup([
      'CI: ❌ TypeError: results.map is not a function',
      'Lỗi này nghe quen quen… màn đầu đã gặp rồi mà.',
    ]);
  if (!/Array\.isArray\(results\)/.test(t))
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
