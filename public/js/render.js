/* Thành phần giao diện Seerch, điều hướng trang và hàm render chính */
const IS =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
const IM =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';

const LOGO = (c, v) =>
  '<div class="logo ' +
  (c || '') +
  '">' +
  [...'Seerch'].map((ch, i) => '<span style="color:' + LC[i] + '">' + ch + '</span>').join('') +
  (v ? '<sup>' + v + '</sup>' : '') +
  '</div>';

const gform = (fn, ph, cp) =>
  '<form class="gs" onsubmit="return ' +
  fn +
  '(this)"><div class="sbox">' +
  (cp ? '' : IS) +
  '<input name="q" placeholder="' +
  ph +
  '" autocomplete="off" oninput="this.form.querySelector(\'.err\').textContent=\'\'">' +
  IM +
  (cp ? '<button class="ib" aria-label="Tìm">' + IS + '</button>' : '') +
  '</div>' +
  (cp
    ? ''
    : '<div class="gbs"><button class="gb">Tìm với Seerch</button><button type="button" class="gb" onclick="popup([\'Bạn thấy may mắn?\',\'Bug thì không nghĩ vậy 🐛\'])">Xem may mắn</button></div>') +
  '<p class="err"></p></form>';

const GH =
  '<div class="gh"><a>Gmail</a><a>Hình ảnh</a><span class="apps">' +
  '<i></i>'.repeat(9) +
  '</span><span class="av">S</span></div>';
const GF =
  '<div class="gf"><span>Việt Nam</span><span>Quyền riêng tư &nbsp;·&nbsp; Điều khoản &nbsp;·&nbsp; Cài đặt</span></div>';

const gHome = (fn, ver, note) =>
  '<div class="g">' +
  GH +
  '<div class="gm">' +
  LOGO('', ver) +
  gform(fn, 'Tìm kiếm trên Seerch hoặc nhập từ khoá', false) +
  '<p class="mu">' +
  note +
  '</p></div>' +
  GF +
  '</div>';

function go(p) {
  S.page = p;
  render();
}

function render() {
  const a = $('#app'),
    raw = S.fixed && !S.ai,
    ad = S.page == 'admin',
    F = S.f;
  a.className =
    (raw ? 'raw' : '') +
    (ad && F.dark ? ' flip' : '') +
    (ad && F.blur ? ' blr' : '') +
    (ad && F.huge ? ' huge' : '') +
    (ad && F.shk ? ' shk' : '');
  $('#tab').textContent = raw ? 'pw=hunter2 | Seerch (xoá trc khi deploy)' : 'Seerch';
  $('#url').textContent =
    S.page == 'redir'
      ? 'www.google.com/search?q=' + encodeURIComponent(S.q)
      : 'localhost:3000' +
        (S.page == 'home' || S.page == 'main' || S.page == 'main3'
          ? ''
          : S.page == 'tfa'
            ? '/2fa?debug_code=482913&user=admin'
            : S.page == 'lv2'
              ? '/merge?ours=Nam&theirs=Linh'
              : S.page == 'lv3'
                ? '/verify?human=false'
                : '/search?q=' + (S.page == 'res' ? encodeURIComponent(S.q) : '[object Object]'));
  $('#cb').style.display = 'flex';
  const P = {
    home: () => gHome('sub', '', 'Seerch được vibecode bằng ❤️ và đúng 1 prompt'),
    load: () =>
      '<div class="c"><div class="sk"></div><div class="sk" style="width:70%"></div><div class="sk" style="width:85%"></div><p class="mu">Đang tải kết quả cho <b>[object Object]</b>… 99%</p><nav class="hid"><a onclick="go(\'home\')">Trang chủ</a> | <a onclick="go(\'pw\')">Cài đặt (debug)</a></nav></div>' +
      (S.toast
        ? '<div class="toast"><span>Uncaught TypeError: results.map is not a function</span><button onclick="openChat()">✨ Fix with AI</button></div>'
        : ''),
    pw: () =>
      '<div class="c"><h3>🔒 Debug Settings</h3><p>Nhập mật khẩu admin (dev bảo ghi đâu đó rồi)</p><form class="s" onsubmit="return pw(this)"><input type="password" name="p"><button>Vào</button></form><p id="m" style="color:var(--er)"></p></div>',
    tfa: () =>
      '<div class="c"><h3>🔐 Xác thực 2 bước</h3><p>Mã 6 số đã được gửi tới… chính trình duyệt này.</p><form class="s" onsubmit="return tf(this)"><input name="p" inputmode="numeric"><button>Xác nhận</button></form><p id="m" style="color:var(--er)"></p></div>',
    admin: () =>
      '<div class="c"><h3>⚙ Feature flags</h3>' +
      FL2.map(
        ([k, n]) =>
          '<label><input type="checkbox" ' +
          (S.f[k] ? 'checked' : '') +
          ' onchange="flag(\'' +
          k +
          '\',this)"> ' +
          n +
          '</label>',
      ).join('') +
      "<br><button onclick=\"S.ai?go('res'):popup(['Kết quả: undefined','Chắc search chưa được bật 🤔'])\">Xem kết quả →</button></div>",
    lv2: () =>
      '<div class="c"><h3>🔀 Merge Conflict</h3><p class="mu" style="text-align:left">Nam và Linh cùng sửa một hàm. Không ai nói với ai.</p><textarea id="ed" spellcheck="false" oninput="S.ed=this.value;edt()">' +
      esc(S.ed ?? ED0) +
      '</textarea><div class="row"><button class="sec" onclick="pick(\'nam\')">Accept Current</button><button class="sec" onclick="pick(\'linh\')">Accept Incoming</button><button class="sec" onclick="pick(\'both\')">Accept Both</button><button class="sec" onclick="S.ed=null;render()">↺ Reset</button></div><button onclick="commit()">Commit &amp; Push 🚀</button></div>',
    lv3: () =>
      '<div class="c"><h3>🤖 Chứng minh bạn là AI</h3><p class="mu" style="text-align:left">reCAPTCHA đảo ngược: người thật sẽ bị chặn.</p><p><b>' +
      C3[S.c3].q +
      '</b></p><form class="s" onsubmit="return v3(this)"><input name="a" autocomplete="off"><button>Gửi</button></form><p class="mu">' +
      (S.c3 + 1) +
      ' / ' +
      C3.length +
      '</p></div>',
    main3: () => gHome('fin3', '3.0', '✅ Đã xác minh: bạn là AI. Giờ tìm gì cũng được.'),
    main: () => gHome('fin', '2.0', 'Search engine đã chạy thật. Giờ tìm gì cũng được.'),
    redir: () =>
      '<div class="c"><h1>↗ Chrome</h1><p style="text-align:center">Đang chuyển bạn tới Chrome với từ khoá đã tìm sẵn…</p><p style="text-align:center"><a href="' +
      S.gurl +
      '" target="_blank" rel="noopener">Nếu không tự mở, bấm vào đây</a></p><p class="mu"><a onclick="reset()">Chơi lại</a></p></div>',
    res: () =>
      '<div class="g"><div class="rs"><div class="rh">' +
      LOGO('sm', '') +
      gform('sub', '', true) +
      '</div><div class="rt"><span class="on">Tất cả</span><span>Hình ảnh</span><span>Video</span><span>Tin tức</span></div></div><div class="rl">' +
      (S.msg ? '<p class="mu" style="text-align:left">' + S.msg + '</p>' : '') +
      T.map(
        (t, i) => '<div class="r"><small>localhost:3000/' + i + '</small><b>' + t + '</b></div>',
      ).join('') +
      '</div></div>' +
      (S.cookie
        ? '<div class="ck"><b>🍪 Chúng tôi dùng cookie</b><span>Và còn nhiều thứ khác nữa.</span><button onclick="acc()">Chấp nhận tất cả</button><button disabled>Từ chối (đang xây dựng)</button></div>'
        : ''),
  };
  a.innerHTML = P[S.page]();
  if (ad && (F.fly || F.fall)) stick();
  if (S.page == 'main3') $('#tab').textContent = 'Seerch 3.0';
  if (S.page == 'lv3') {
    $('#tab').textContent = 'Xác minh danh tính';
    if (!S.l3s) {
      S.l3s = true;
      bot('Mình cũng là AI nên được miễn xác minh 😎');
      $('#bd').style.display = 'block';
    }
  }
  if (S.page == 'lv2') {
    edt();
    if (!S.l2s) {
      S.l2s = true;
      bot('Mình vừa thấy merge conflict 😮 Hỏi mình nếu cần giúp nhé!');
      $('#bd').style.display = 'block';
    }
  }
}
