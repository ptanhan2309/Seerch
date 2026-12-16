/* Thành phần giao diện Seerch, điều hướng trang và hàm render chính */
const ICON_SEARCH =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
const ICON_MIC =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';

const renderLogo = (sizeClass, version) =>
  '<div class="logo ' +
  (sizeClass || '') +
  '">' +
  [...'Seerch']
    .map((ch, index) => '<span style="color:' + LOGO_COLORS[index] + '">' + ch + '</span>')
    .join('') +
  (version ? '<sup>' + version + '</sup>' : '') +
  '</div>';

const renderSearchForm = (handlerName, placeholder, compact) =>
  '<form class="gs" onsubmit="return ' +
  handlerName +
  '(this)"><div class="sbox">' +
  (compact ? '' : ICON_SEARCH) +
  '<input name="q" placeholder="' +
  placeholder +
  '" autocomplete="off" oninput="this.form.querySelector(\'.err\').textContent=\'\'">' +
  ICON_MIC +
  (compact ? '<button class="ib" aria-label="Tìm">' + ICON_SEARCH + '</button>' : '') +
  '</div>' +
  (compact
    ? ''
    : '<div class="gbs"><button class="gb">Tìm với Seerch</button><button type="button" class="gb" onclick="popup([\'Bạn thấy may mắn?\',\'Bug thì không nghĩ vậy 🐛\'])">Xem may mắn</button></div>') +
  '<p class="err"></p></form>';

const GOOGLE_HEADER =
  '<div class="gh"><a>Gmail</a><a>Hình ảnh</a><span class="apps">' +
  '<i></i>'.repeat(9) +
  '</span><span class="av">S</span></div>';
const GOOGLE_FOOTER =
  '<div class="gf"><span>Việt Nam</span><span>Quyền riêng tư &nbsp;·&nbsp; Điều khoản &nbsp;·&nbsp; Cài đặt</span></div>';

const renderSearchHome = (handlerName, version, note) =>
  '<div class="g">' +
  GOOGLE_HEADER +
  '<div class="gm">' +
  renderLogo('', version) +
  renderSearchForm(handlerName, 'Tìm kiếm trên Seerch hoặc nhập từ khoá', false) +
  '<p class="mu">' +
  note +
  '</p></div>' +
  GOOGLE_FOOTER +
  '</div>';

/**
 * Chuyển sang trang mới và render lại giao diện.
 * @param {string} page
 */
function go(page) {
  S.page = page;
  render();
}

/**
 * Render toàn bộ nội dung màn hiện tại, thanh URL giả, tiêu đề tab và trạng thái hiệu ứng.
 */
function render() {
  const app = $('#app'),
    isRaw = S.fixed && !S.ai,
    isAdmin = S.page == 'admin',
    flags = S.flags;
  app.className =
    (isRaw ? 'raw' : '') +
    (isAdmin && flags.dark ? ' flip' : '') +
    (isAdmin && flags.blur ? ' blr' : '') +
    (isAdmin && flags.huge ? ' huge' : '') +
    (isAdmin && flags.shk ? ' shk' : '');
  $('#tab').textContent = isRaw ? 'pw=hunter2 | Seerch (xoá trc khi deploy)' : 'Seerch';

  const pageUrls = {
    home: '',
    main: '',
    main3: '',
    tfa: '/2fa?debug_code=482913&user=admin',
    lv2: '/merge?ours=Nam&theirs=Linh',
    lv3: '/verify?human=false',
    res: '/search?q=' + encodeURIComponent(S.query),
  };
  $('#url').textContent =
    S.page == 'redir'
      ? 'www.google.com/search?q=' + encodeURIComponent(S.query)
      : 'localhost:3000' + (pageUrls[S.page] ?? '/search?q=[object Object]');

  $('#cb').style.display = 'flex';
  const pages = {
    home: () => renderSearchHome('sub', '', 'Seerch được vibecode bằng ❤️ và đúng 1 prompt'),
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
      FEATURE_FLAGS.map(
        ([key, label]) =>
          '<label><input type="checkbox" ' +
          (S.flags[key] ? 'checked' : '') +
          ' onchange="flag(\'' +
          key +
          '\',this)"> ' +
          label +
          '</label>',
      ).join('') +
      "<br><button onclick=\"S.ai?go('res'):popup(['Kết quả: undefined','Chắc search chưa được bật 🤔'])\">Xem kết quả →</button></div>",
    lv2: () =>
      '<div class="c"><h3>🔀 Merge Conflict</h3><p class="mu" style="text-align:left">Nam và Linh cùng sửa một hàm. Không ai nói với ai.</p><textarea id="ed" spellcheck="false" oninput="S.l2.editor=this.value;updateConflictTabTitle()">' +
      escapeHtml(S.l2.editor ?? INITIAL_CONFLICT_CODE) +
      '</textarea><div class="row"><button class="sec" onclick="pick(\'nam\')">Accept Current</button><button class="sec" onclick="pick(\'linh\')">Accept Incoming</button><button class="sec" onclick="pick(\'both\')">Accept Both</button><button class="sec" onclick="S.l2.editor=null;render()">↺ Reset</button></div><button onclick="commit()">Commit &amp; Push 🚀</button></div>',
    lv3: () =>
      '<div class="c"><h3>🤖 Chứng minh bạn là AI</h3><p class="mu" style="text-align:left">reCAPTCHA đảo ngược: người thật sẽ bị chặn.</p><p><b>' +
      AI_CAPTCHA_STEPS[S.l3.step].q +
      '</b></p><form class="s" onsubmit="return v3(this)"><input name="a" autocomplete="off"><button>Gửi</button></form><p class="mu">' +
      (S.l3.step + 1) +
      ' / ' +
      AI_CAPTCHA_STEPS.length +
      '</p></div>',
    main3: () =>
      renderSearchHome('fin3', '3.0', '✅ Đã xác minh: bạn là AI. Giờ tìm gì cũng được.'),
    main: () => renderSearchHome('fin', '2.0', 'Search engine đã chạy thật. Giờ tìm gì cũng được.'),
    redir: () =>
      '<div class="c"><h1>↗ Chrome</h1><p style="text-align:center">Đang chuyển bạn tới Chrome với từ khoá đã tìm sẵn…</p><p style="text-align:center"><a href="' +
      S.googleUrl +
      '" target="_blank" rel="noopener">Nếu không tự mở, bấm vào đây</a></p><p class="mu"><a onclick="reset()">Chơi lại</a></p></div>',
    res: () =>
      '<div class="g"><div class="rs"><div class="rh">' +
      renderLogo('sm', '') +
      renderSearchForm('sub', '', true) +
      '</div><div class="rt"><span class="on">Tất cả</span><span>Hình ảnh</span><span>Video</span><span>Tin tức</span></div></div><div class="rl">' +
      (S.msg ? '<p class="mu" style="text-align:left">' + S.msg + '</p>' : '') +
      SEARCH_RESULTS.map(
        (title, index) =>
          '<div class="r"><small>localhost:3000/' + index + '</small><b>' + title + '</b></div>',
      ).join('') +
      '</div></div>' +
      (S.cookie
        ? '<div class="ck"><b>🍪 Chúng tôi dùng cookie</b><span>Và còn nhiều thứ khác nữa.</span><button onclick="acc()">Chấp nhận tất cả</button><button disabled>Từ chối (đang xây dựng)</button></div>'
        : ''),
  };
  app.innerHTML = pages[S.page]();
  if (isAdmin && (flags.fly || flags.fall)) scatterFlagLabels();
  if (S.page == 'main3') $('#tab').textContent = 'Seerch 3.0';
  if (S.page == 'lv3') {
    $('#tab').textContent = 'Xác minh danh tính';
    if (!S.l3.seen) {
      S.l3.seen = true;
      bot('Mình cũng là AI nên được miễn xác minh 😎');
      $('#bd').style.display = 'block';
    }
  }
  if (S.page == 'lv2') {
    updateConflictTabTitle();
    if (!S.l2.seen) {
      S.l2.seen = true;
      bot('Mình vừa thấy merge conflict 😮 Hỏi mình nếu cần giúp nhé!');
      $('#bd').style.display = 'block';
    }
  }
}
