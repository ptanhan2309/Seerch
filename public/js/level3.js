/* Logic màn 3: CAPTCHA ngược và tìm kiếm Seerch 2.0 / 3.0 */
function v3(f) {
  const v = f.a.value.trim();
  if (!v) return false;
  const c = C3[S.c3];
  if (!c.ok(v)) {
    popup(c.no);
    return false;
  }
  S.c3++;
  if (S.c3 >= C3.length)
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

function fin(f) {
  const v = f.q.value.trim();
  if (!v) return empty(f);
  S.q = v;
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

function fin3(f) {
  const v = f.q.value.trim();
  if (!v) return empty(f);
  S.q = v;
  S.gurl = 'https://www.google.com/search?q=' + encodeURIComponent(v);
  go('redir');
  window.open(S.gurl, '_blank');
  return false;
}
