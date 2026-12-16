/* Nhánh phụ: banner cookie và hệ thống reCAPTCHA v∞ (6 bước) */
const captcha = {
  selected: new Set(),
  retries: 0,
  step: 0,
  text: '',
  dodges: 0,
  imgSelected: new Set(),
  imgRound: 0,
};
const CAPTCHA_TOTAL_STEPS = 6;

/**
 * Mở hộp thoại reCAPTCHA v∞ với nội dung HTML của bước hiện tại.
 * @param {string} bodyHtml
 */
function openCaptchaModal(bodyHtml) {
  const overlay = $('#modal');
  overlay.style.display = 'flex';
  overlay.innerHTML = `<div class="md cp"><div class="cph"><span>reCAPTCHA v∞</span><span>Bước ${captcha.step + 1}/${CAPTCHA_TOTAL_STEPS}</span></div>${bodyHtml}<p id="cm" class="mu"></p></div>`;
}

/**
 * Bắt đầu chuỗi thử thách reCAPTCHA v∞ từ bước 1.
 */
function startCaptcha() {
  captcha.step = 0;
  captcha.retries = 0;
  renderCaptchaStep();
}

/**
 * Render giao diện cho bước captcha hiện tại.
 */
function renderCaptchaStep() {
  [
    renderBugCaptcha,
    renderTextCaptcha,
    renderSliderCaptcha,
    startImageCaptcha,
    renderDevQuizCaptcha,
    renderRobotButtonCaptcha,
  ][captcha.step]();
}

/**
 * Chuyển sang bước captcha kế tiếp hoặc hoàn tất toàn bộ chuỗi 6 bước.
 * @param {string} message
 */
function advanceCaptcha(message) {
  captcha.step++;
  if (captcha.step >= CAPTCHA_TOTAL_STEPS)
    return popup(
      [
        'Xác minh thành công! 🎉',
        'Bạn đã chứng minh mình là con người. Hoặc ít nhất là rất kiên nhẫn.',
        'Cookie Monster tạm hài lòng 🍪',
      ],
      () => {
        S.cookie = false;
        render();
      },
    );
  popup([message], renderCaptchaStep);
}

/**
 * Bật/tắt chọn một ô trong lưới emoji 🐛 ở bước 1.
 * @param {number} index
 * @param {HTMLButtonElement} button
 */
function toggleBugTile(index, button) {
  captcha.selected.has(index) ? captcha.selected.delete(index) : captcha.selected.add(index);
  button.style.background = captcha.selected.has(index) ? 'var(--ac)' : 'var(--bg)';
}

function renderBugCaptcha() {
  captcha.selected = new Set();
  openCaptchaModal(
    `<p>Chọn tất cả ô có 🐛 để chứng minh bạn không phải AI</p><div style="display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center">${[...Array(9)].map((_, index) => `<button style="font-size:24px;background:var(--bg)" onclick="tg(${index},this)">${[1, 4, 8].includes(index) ? '🐛' : '🍞'}</button>`).join('')}</div><button style="margin-top:12px" onclick="cv1()">Xác minh</button>`,
  );
}

/**
 * Kiểm tra bước 1 (chọn ô có 🐛); lần đúng đầu tiên luôn bị từ chối.
 */
function verifyBugCaptcha() {
  const isCorrect =
    [1, 4, 8].every((index) => captcha.selected.has(index)) && captcha.selected.size == 3;
  if (isCorrect && captcha.retries++ > 0)
    return advanceCaptcha('✅ Đúng! Bạn là người… hoặc AI biết bắt bọ.');
  $('#cm').textContent = isCorrect
    ? 'Đúng… nhưng bạn nhanh quá, giống robot. Thử lại.'
    : 'Sai rồi, bạn là robot à?';
  setTimeout(renderBugCaptcha, 1300);
}

function renderTextCaptcha() {
  captcha.text = DISTORTED_TEXT_CODES[(Math.random() * DISTORTED_TEXT_CODES.length) | 0];
  const distortedSpans = [...captcha.text]
    .map(
      (ch) =>
        `<span style="transform:rotate(${(Math.random() * 50 - 25) | 0}deg) translateY(${(Math.random() * 14 - 7) | 0}px);font-size:${(24 + Math.random() * 14) | 0}px">${ch}</span>`,
    )
    .join('');
  openCaptchaModal(
    `<p>Gõ lại chữ bên dưới (phân biệt số 0 và chữ o là việc của mắt bạn):</p><div class="dst">${distortedSpans}</div><input id="ci" autocomplete="off" autocapitalize="off" style="width:100%;box-sizing:border-box;text-align:center"><button style="margin-top:10px" onclick="cv2()">Xác minh</button>`,
  );
}

/**
 * Kiểm tra bước 2 (nhập lại chuỗi ký tự bị bóp méo).
 */
function verifyTextCaptcha() {
  const input = $('#ci').value.trim().toLowerCase();
  if (input == captcha.text) return advanceCaptcha('✅ Đọc đúng. Hơi đáng nghi.');
  $('#cm').textContent = [
    'Sai. Mắt bạn bị lỗi rồi à?',
    'Chữ này AI đọc được mà bạn thì không?',
    'Gần đúng. Nhưng gần đúng thì code vẫn crash.',
  ][(Math.random() * 3) | 0];
}

function renderSliderCaptcha() {
  const initialValue = 60 + ((Math.random() * 30) | 0);
  openCaptchaModal(
    `<p>Kéo thanh trượt đến <b>câu trả lời của vũ trụ, sự sống và mọi thứ</b></p><input type="range" id="sl" min="0" max="100" value="${initialValue}" oninput="$('#sv').textContent=this.value" style="width:100%"><p><b id="sv">${initialValue}</b>%</p><button onclick="cv3()">Xác minh</button>`,
  );
}

/**
 * Kiểm tra bước 3 (thanh trượt phải dừng đúng giá trị 42).
 */
function verifySliderCaptcha() {
  const value = +$('#sl').value;
  if (value == 42) return advanceCaptcha('✅ 42. Dĩ nhiên rồi.');
  $('#cm').textContent =
    value > 42
      ? 'Cao quá. Giống độ tự tin của AI.'
      : 'Thấp quá. Giống độ tự tin của dev lúc deploy thứ Sáu.';
}

/**
 * Bật/tắt chọn một ô ảnh trong màn captcha chọn ảnh (bước 4).
 * @param {number} index
 * @param {HTMLElement} element
 */
function toggleImageTile(index, element) {
  captcha.imgSelected.has(index)
    ? captcha.imgSelected.delete(index)
    : captcha.imgSelected.add(index);
  element.classList.toggle('on', captcha.imgSelected.has(index));
}

function startImageCaptcha() {
  captcha.imgRound = 0;
  renderImageCaptcha();
}

function renderImageCaptcha() {
  captcha.imgSelected = new Set();
  const round = IMAGE_CAPTCHA_ROUNDS[captcha.imgRound];
  openCaptchaModal(
    `<p>${round.q}</p><div class="ig">${round.t.map((tile, index) => `<div class="im ${tile.c ? 'c' : tile.b ? 'b' : ''}" ${tile.e ? `style="background:linear-gradient(135deg,hsl(${(index * 40 + captcha.imgRound * 90) % 360} 55% 72%),hsl(${(index * 40 + captcha.imgRound * 90 + 40) % 360} 55% 58%))"` : ''} onclick="ti(${index},this)">${tile.e || tile.c || tile.b || `<img src="${tile.img}" alt="">`}</div>`).join('')}</div><p class="mu" style="margin:8px 0">Vòng ${captcha.imgRound + 1}/${IMAGE_CAPTCHA_ROUNDS.length} • Nguồn ảnh: Google Hình ảnh (tin mình đi)</p><button onclick="cvI()">Xác nhận</button>`,
  );
}

/**
 * Kiểm tra đáp án từng vòng của bước 4 (chọn ảnh 3 vòng).
 */
function verifyImageCaptcha() {
  const round = IMAGE_CAPTCHA_ROUNDS[captcha.imgRound],
    isCorrect =
      round.k.length == captcha.imgSelected.size &&
      round.k.every((index) => captcha.imgSelected.has(index));
  if (!isCorrect) {
    $('#cm').textContent = round.m(captcha.imgSelected);
    return setTimeout(renderImageCaptcha, 1300);
  }
  if (captcha.imgRound < IMAGE_CAPTCHA_ROUNDS.length - 1) {
    captcha.imgRound++;
    return popup(
      [
        '✅ Vòng ' +
          captcha.imgRound +
          ' xong! Còn ' +
          (IMAGE_CAPTCHA_ROUNDS.length - captcha.imgRound) +
          ' vòng nữa.',
      ],
      renderImageCaptcha,
    );
  }
  advanceCaptcha('✅ Mắt bạn nhìn rất đáng nghi… tức là rất người.');
}

function renderDevQuizCaptcha() {
  openCaptchaModal(
    `<p>Chứng minh bạn là developer thật.<br><b>Bug thường xuất hiện lúc nào?</b></p>${DEV_QUIZ_OPTIONS.map((option, index) => `<button class="opt" onclick="cv4(${index})">${option[0]}</button>`).join('')}`,
  );
}

/**
 * Kiểm tra câu trả lời trắc nghiệm developer ở bước 5.
 * @param {number} optionIndex
 */
function verifyDevQuizCaptcha(optionIndex) {
  if (optionIndex == 1) return advanceCaptcha('✅ Chuẩn. Bạn là dev thật, và đã từng khổ.');
  $('#cm').textContent = DEV_QUIZ_OPTIONS[optionIndex][1];
}

function renderRobotButtonCaptcha() {
  captcha.dodges = 0;
  openCaptchaModal(
    `<p>Bước cuối thôi, hứa đấy. Tick vào ô bên dưới:</p><div class="rn" id="rn"><button id="rb" style="left:20px;top:50px" onpointerenter="dodge()" onpointerdown="dodge()" onclick="cv5()">☐ Tôi không phải robot</button></div>`,
  );
}

/**
 * Di chuyển nút "Tôi không phải robot" ra vị trí ngẫu nhiên trong 4 lần tương tác đầu.
 */
function dodge() {
  if (captcha.dodges >= 4) return;
  captcha.dodges++;
  const container = $('#rn'),
    button = $('#rb');
  button.style.left =
    Math.random() * Math.max(0, container.clientWidth - button.offsetWidth) + 'px';
  button.style.top =
    Math.random() * Math.max(0, container.clientHeight - button.offsetHeight) + 'px';
  $('#cm').textContent = [
    'Ê, nó chạy kìa!',
    'Robot mới bị chạy trốn thế này.',
    'Gần rồi… à nhầm.',
    'Lần cuối, thề.',
  ][captcha.dodges - 1];
}

/**
 * Hoàn tất bước 6 sau khi nút đã né đủ 4 lần.
 */
function verifyRobotButtonCaptcha() {
  if (captcha.dodges < 4) return;
  advanceCaptcha('');
}

/**
 * Bắt đầu chuỗi popup khi người chơi bấm "Chấp nhận tất cả" trên banner cookie.
 */
function acceptCookies() {
  popup(
    [
      'Bạn có muốn nhận thông báo? (bắt buộc)',
      'Bạn chắc chứ? Nó dễ thương lắm 🥺',
      'Nhập email để nhận 0 thông báo/tuần',
      'Cảm ơn! Email đã được lưu (và bán).',
    ],
    startCaptcha,
  );
}

// Alias toàn cục giữ tương thích với thuộc tính onclick trong template HTML
var cap = startCaptcha,
  tg = toggleBugTile,
  cv1 = verifyBugCaptcha,
  cv2 = verifyTextCaptcha,
  cv3 = verifySliderCaptcha,
  ti = toggleImageTile,
  cvI = verifyImageCaptcha,
  cv4 = verifyDevQuizCaptcha,
  cv5 = verifyRobotButtonCaptcha,
  acc = acceptCookies;
