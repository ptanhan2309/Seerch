/* Logic màn 1: tìm kiếm hỏng, đăng nhập debug, 2FA, feature flags và các hiệu ứng */

/**
 * Phát âm thanh nổ bằng WebAudio, phóng to icon 💥 và rung màn hình khi bật flag bomb.
 */
function triggerBombEffect() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)(),
      sampleCount = audioCtx.sampleRate * 1.2,
      buffer = audioCtx.createBuffer(1, sampleCount, audioCtx.sampleRate),
      channelData = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / sampleCount, 3);
    }
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(audioCtx.destination);
    source.start();
  } catch (e) {}
  const blast = document.createElement('div');
  blast.textContent = '💥';
  blast.style.cssText =
    'position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;font-size:20px;background:#fff;color:#000;transition:font-size .5s ease-out,opacity 1.2s .5s;pointer-events:none';
  $('#br').append(blast);
  setTimeout(() => {
    blast.style.fontSize = '700px';
    blast.style.opacity = 0;
  }, 30);
  $('#app').classList.add('shk');
  setTimeout(() => {
    blast.remove();
    $('#app').classList.remove('shk');
    S.flags.bomb = false;
    popup(
      ['BÙM! Bạn vừa bật thông báo đẩy.', 'Chúng tôi đã thông báo cho cả hàng xóm của bạn 🔔'],
      () => {
        if (S.page == 'admin') render();
      },
    );
  }, 1800);
}

/**
 * Xử lý submit form tìm kiếm ở trang chủ và trang kết quả màn 1.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function submitSearch(form) {
  const query = form.q.value.trim();
  if (!query) return empty(form);
  if (S.page == 'res') {
    if (normalizeText(query) == 'vibecode') go('main');
    else {
      S.msg = '0 kết quả (lần này là thật).';
      render();
    }
    return false;
  }
  S.query = query;
  S.toast = false;
  go('load');
  setTimeout(() => {
    S.toast = true;
    if (S.page == 'load') render();
  }, 1300);
  return false;
}

/**
 * Kiểm tra mật khẩu màn Debug Settings.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function submitPassword(form) {
  if (form.p.value == 'hunter2') go('tfa');
  else $('#m').textContent = 'Sai mật khẩu. Dev nói đã ghi rõ ràng rồi mà.';
  return false;
}

/**
 * Kiểm tra mã xác thực 2 bước ở màn 2FA.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function submit2fa(form) {
  if (form.p.value.trim() == '482913') go('admin');
  else $('#m').textContent = 'Sai mã. Mã nằm ở chỗ lộ nhất của trình duyệt.';
  return false;
}

/**
 * Tạo hiệu ứng mưa 400 emoji 🐛 rơi từ trên xuống.
 */
function spawnBugRain() {
  for (let i = 0; i < 400; i++) {
    const bug = document.createElement('span');
    bug.textContent = '🐛';
    bug.style.cssText =
      'position:absolute;top:-30px;left:' +
      Math.random() * 95 +
      '%;font-size:' +
      (20 + Math.random() * 40) +
      'px;z-index:8;transition:transform ' +
      (2 + Math.random() * 2.5) +
      's linear;pointer-events:none';
    $('#br').append(bug);
    setTimeout(
      () => (bug.style.transform = 'translateY(' + innerHeight + 'px)'),
      50 + Math.random() * 3500,
    );
    setTimeout(() => bug.remove(), 8500);
  }
}

let dragZIndex = 10,
  dragState = null;

/**
 * Làm các label feature flag bay lên hoặc rơi xuống và cho phép kéo thả.
 */
function scatterFlagLabels() {
  const appRect = $('#app').getBoundingClientRect(),
    barRect = $('#bar').getBoundingClientRect(),
    flags = S.flags,
    both = flags.fly && flags.fall,
    width = Math.min(appRect.width - 30, 280),
    labels = [...document.querySelectorAll('#app label')],
    rects = labels.map((label) => label.getBoundingClientRect());
  labels.forEach((label, index) => {
    label.classList.add('stk');
    label.style.cssText =
      'width:' +
      rects[index].width +
      'px;left:' +
      rects[index].left +
      'px;top:' +
      rects[index].top +
      'px;transition:none';
  });
  void document.body.offsetHeight;
  labels.forEach((label, index) => {
    const floatTop = both ? index % 2 == 0 : flags.fly,
      isGravityToggle = /'(fly|fall)'/.test(
        label.querySelector('input').getAttribute('onchange') || '',
      );
    const targetY = floatTop
      ? barRect.bottom - 8 + Math.random() * 26
      : appRect.bottom - 50 - Math.random() * 26;
    label.style.transition =
      'all ' +
      (floatTop ? 1.8 : 1.1) +
      's ' +
      (floatTop ? 'ease-out' : 'cubic-bezier(.6,0,1,.6)') +
      ' ' +
      index * 0.06 +
      's';
    label.style.width = width + 'px';
    label.style.left = appRect.left + 10 + Math.random() * (appRect.width - width - 20) + 'px';
    label.style.top = targetY + 'px';
    label.style.zIndex = isGravityToggle ? 1 : 2 + Math.floor(Math.random() * 8);
    label.style.transform = 'rotate(' + (Math.random() * 12 - 6) + 'deg)';
  });
}

document.addEventListener('pointerdown', (event) => {
  const label = event.target.closest && event.target.closest('label.stk');
  if (!label || event.target.tagName == 'INPUT') return;
  dragState = {
    label,
    offsetX: event.clientX - label.offsetLeft,
    offsetY: event.clientY - label.offsetTop,
  };
  label.style.transition = 'none';
  label.style.zIndex = ++dragZIndex + 10;
  event.preventDefault();
});
document.addEventListener('pointermove', (event) => {
  if (dragState) {
    dragState.label.style.left = event.clientX - dragState.offsetX + 'px';
    dragState.label.style.top = event.clientY - dragState.offsetY + 'px';
  }
});
document.addEventListener('pointerup', () => (dragState = null));
document.addEventListener(
  'click',
  (event) => {
    const label = event.target.closest && event.target.closest('label.stk');
    if (label && event.target.tagName != 'INPUT') event.preventDefault();
  },
  true,
);

/**
 * Xử lý bật/tắt từng feature flag và kích hoạt hiệu ứng hoặc khôi phục CSS khi đủ điều kiện.
 * @param {string} flagKey
 * @param {HTMLInputElement} checkbox
 */
function flag(flagKey, checkbox) {
  const app = $('#app'),
    checked = checkbox.checked;
  S.flags[flagKey] = checked;
  const flashClass = (className, durationMs) => {
    app.classList.add(className);
    setTimeout(() => app.classList.remove(className), durationMs);
  };
  if (flagKey == 'on' && checked) {
    if (!S.flags.tests)
      return popup(
        ['47 tests đang fail, search không dám chạy.', 'Có flag nào bỏ qua test được không nhỉ…'],
        () => {
          S.flags.on = false;
          render();
        },
      );
    if (S.flags.mock) {
      flashClass('flip', 3200);
      return popup(
        [
          'Lỗi nghiêm trọng!',
          'Lỗi nghiêm trọng! (lần 2)',
          'Search đang nói chuyện với mock data, mà mock data chỉ nói lorem ipsum.',
        ],
        () => {
          S.flags.on = false;
          render();
        },
      );
    }
  } else if (flagKey == 'dark') {
    render();
    if (checked) bot('darkMode bật rồi! Màn hình giờ… à nhầm hướng 🙃');
  } else if (flagKey == 'comic') app.style.fontFamily = checked ? '"Comic Sans MS",cursive' : '';
  else if (flagKey == 'blur') {
    render();
    if (checked) bot('Pixel perfect: pixel nào cũng mờ như nhau 😌');
  } else if (flagKey == 'shk') render();
  else if (flagKey == 'rain' && checked) spawnBugRain();
  else if (flagKey == 'quantum' && checked) {
    let ticks = 0;
    const timer = setInterval(() => {
      checkbox.checked = !checkbox.checked;
      if (++ticks > 7) {
        clearInterval(timer);
        checkbox.checked = false;
        S.flags.quantum = false;
      }
    }, 250);
  } else if (flagKey == 'tests' && checked) bot('47 test đang fail… mình bỏ qua cho đỡ buồn 😌');
  else if (flagKey == 'fly') {
    render();
    if (checked) bot('Các dòng chữ đã bay lên trời. Chúc họ thượng lộ bình an ✈️');
  } else if (flagKey == 'fall') {
    render();
    if (checked) bot('Trọng lực x9000. Mọi thứ rơi hết rồi 🪨');
  } else if (flagKey == 'huge') {
    render();
    if (checked) bot('Chế độ dễ tiếp cận: chữ to x100!');
  } else if (flagKey == 'bomb' && checked) triggerBombEffect();
  else if (flagKey == 'roast' && checked)
    popup(
      [
        'Tick cái ô này à? Não bạn có từng cập nhật firmware chưa?',
        'Tên flag ghi rõ ràng mà vẫn bấm. Dũng cảm hay ngốc, tuỳ bạn tự nhận.',
        'Code do AI viết, nhưng người bấm bừa là bạn. Xấu hổ đi 😤',
        'Đùa thôi 🙂 (một nửa thôi)',
      ],
      () => {
        S.flags.roast = false;
        if (S.page == 'admin') render();
      },
    );
  else if (TRAP_FLAG_POPUPS[flagKey] && checked) popup(TRAP_FLAG_POPUPS[flagKey]);
  if (S.flags.on && !S.flags.mock && S.flags.tests && !S.ai) {
    S.ai = true;
    render();
    bot('Mình khôi phục CSS từ trí nhớ rồi nha 😎');
    setTimeout(() => bot('Kết quả hay nhất nằm… ở đầu mỗi dòng. Mình nghĩ vậy.'), 900);
  }
}

// Alias toàn cục giữ tương thích với thuộc tính onsubmit trong template HTML
var sub = submitSearch,
  pw = submitPassword,
  tf = submit2fa;
