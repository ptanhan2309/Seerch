/* Logic màn 3: CAPTCHA ngược và tìm kiếm Seerch 2.0 / 3.0 */

/**
 * Kiểm tra câu trả lời từng bước của CAPTCHA ngược ở màn 3.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function verifyAiCaptcha(form) {
  const answer = form.a.value.trim();
  if (!answer) return false;
  const stepConfig = AI_CAPTCHA_STEPS[S.l3.step];
  if (!stepConfig.ok(answer)) {
    popup(stepConfig.no);
    return false;
  }
  S.l3.step++;
  if (S.l3.step >= AI_CAPTCHA_STEPS.length)
    popup(
      [
        '✅ Xác minh hoàn tất: bạn là AI.',
        '(Hoặc bạn biết bịa. Cũng gần như nhau.)',
        'Đang mở trang chủ Seerch 3.0…',
      ],
      () => go('main3'),
    );
  else popup(['✅ Rất giống AI.'], () => render());
  return false;
}

/**
 * Xử lý tìm kiếm ở Seerch 2.0 và kích hoạt sự cố merge conflict.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function submitSeerch2(form) {
  const query = form.q.value.trim();
  if (!query) return empty(form);
  S.query = query;
  popup(
    [
      'Đang chuyển bạn tới Google…',
      'Khoan! Vừa có người push lên main và gây merge conflict 😱',
      'Giải quyết xong mới được tìm kiếm.',
    ],
    () => go('lv2'),
  );
  return false;
}

/**
 * Xử lý tìm kiếm ở Seerch 3.0 và chuyển hướng sang Google Search thật.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function submitSeerch3(form) {
  const query = form.q.value.trim();
  if (!query) return empty(form);
  S.query = query;
  S.googleUrl = 'https://www.google.com/search?q=' + encodeURIComponent(query);
  go('redir');
  window.open(S.googleUrl, '_blank');
  return false;
}

// Alias toàn cục giữ tương thích với thuộc tính onsubmit trong template HTML
var v3 = verifyAiCaptcha,
  fin = submitSeerch2,
  fin3 = submitSeerch3;
