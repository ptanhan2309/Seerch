/* Logic màn 1: tìm kiếm hỏng, đăng nhập debug, 2FA, feature flags và các hiệu ứng */
function boom() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(),
      n = c.sampleRate * 1.2,
      b = c.createBuffer(1, n, c.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const s = c.createBufferSource();
    s.buffer = b;
    s.connect(c.destination);
    s.start();
  } catch (e) {}
  const x = document.createElement('div');
  x.textContent = '💥';
  x.style.cssText =
    'position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;font-size:20px;background:#fff;color:#000;transition:font-size .5s ease-out,opacity 1.2s .5s;pointer-events:none';
  $('#br').append(x);
  setTimeout(() => {
    x.style.fontSize = '700px';
    x.style.opacity = 0;
  }, 30);
  $('#app').classList.add('shk');
  setTimeout(() => {
    x.remove();
    $('#app').classList.remove('shk');
    S.f.bomb = false;
    popup(
      ['BÙM! Bạn vừa bật thông báo đẩy.', 'Chúng tôi đã thông báo cho cả hàng xóm của bạn 🔔'],
      () => {
        if (S.page == 'admin') render();
      },
    );
  }, 1800);
}

function sub(f) {
  const v = f.q.value.trim();
  if (!v) return empty(f);
  if (S.page == 'res') {
    if (norm(v) == 'vibecode') go('main');
    else {
      S.msg = '0 kết quả (lần này là thật).';
      render();
    }
    return false;
  }
  S.q = v;
  S.toast = false;
  go('load');
  setTimeout(() => {
    S.toast = true;
    if (S.page == 'load') render();
  }, 1300);
  return false;
}

function pw(f) {
  if (f.p.value == 'hunter2') go('tfa');
  else $('#m').textContent = 'Sai mật khẩu. Dev nói đã ghi rõ ràng rồi mà.';
  return false;
}

function tf(f) {
  if (f.p.value.trim() == '482913') go('admin');
  else $('#m').textContent = 'Sai mã. Mã nằm ở chỗ lộ nhất của trình duyệt.';
  return false;
}

function rain() {
  for (let i = 0; i < 400; i++) {
    const s = document.createElement('span');
    s.textContent = '🐛';
    s.style.cssText =
      'position:absolute;top:-30px;left:' +
      Math.random() * 95 +
      '%;font-size:' +
      (20 + Math.random() * 40) +
      'px;z-index:8;transition:transform ' +
      (2 + Math.random() * 2.5) +
      's linear;pointer-events:none';
    $('#br').append(s);
    setTimeout(
      () => (s.style.transform = 'translateY(' + innerHeight + 'px)'),
      50 + Math.random() * 3500,
    );
    setTimeout(() => s.remove(), 8500);
  }
}

let zi = 10,
  dg = null;

function stick() {
  const r = $('#app').getBoundingClientRect(),
    b = $('#bar').getBoundingClientRect(),
    F = S.f,
    both = F.fly && F.fall,
    w = Math.min(r.width - 30, 280),
    L = [...document.querySelectorAll('#app label')],
    R = L.map((l) => l.getBoundingClientRect());
  L.forEach((l, i) => {
    l.classList.add('stk');
    l.style.cssText =
      'width:' + R[i].width + 'px;left:' + R[i].left + 'px;top:' + R[i].top + 'px;transition:none';
  });
  void document.body.offsetHeight;
  L.forEach((l, i) => {
    const top = both ? i % 2 == 0 : F.fly,
      own = /'(fly|fall)'/.test(l.querySelector('input').getAttribute('onchange') || '');
    const y = top ? b.bottom - 8 + Math.random() * 26 : r.bottom - 50 - Math.random() * 26;
    l.style.transition =
      'all ' +
      (top ? 1.8 : 1.1) +
      's ' +
      (top ? 'ease-out' : 'cubic-bezier(.6,0,1,.6)') +
      ' ' +
      i * 0.06 +
      's';
    l.style.width = w + 'px';
    l.style.left = r.left + 10 + Math.random() * (r.width - w - 20) + 'px';
    l.style.top = y + 'px';
    l.style.zIndex = own ? 1 : 2 + Math.floor(Math.random() * 8);
    l.style.transform = 'rotate(' + (Math.random() * 12 - 6) + 'deg)';
  });
}

document.addEventListener('pointerdown', (e) => {
  const l = e.target.closest && e.target.closest('label.stk');
  if (!l || e.target.tagName == 'INPUT') return;
  dg = { l, x: e.clientX - l.offsetLeft, y: e.clientY - l.offsetTop };
  l.style.transition = 'none';
  l.style.zIndex = ++zi + 10;
  e.preventDefault();
});
document.addEventListener('pointermove', (e) => {
  if (dg) {
    dg.l.style.left = e.clientX - dg.x + 'px';
    dg.l.style.top = e.clientY - dg.y + 'px';
  }
});
document.addEventListener('pointerup', () => (dg = null));
document.addEventListener(
  'click',
  (e) => {
    const l = e.target.closest && e.target.closest('label.stk');
    if (l && e.target.tagName != 'INPUT') e.preventDefault();
  },
  true,
);

function flag(k, el) {
  const a = $('#app'),
    v = el.checked;
  S.f[k] = v;
  const fx = (c, ms) => {
    a.classList.add(c);
    setTimeout(() => a.classList.remove(c), ms);
  };
  if (k == 'on' && v) {
    if (!S.f.tests)
      return popup(
        ['47 tests đang fail, search không dám chạy.', 'Có flag nào bỏ qua test được không nhỉ…'],
        () => {
          S.f.on = false;
          render();
        },
      );
    if (S.f.mock) {
      fx('flip', 3200);
      return popup(
        [
          'Lỗi nghiêm trọng!',
          'Lỗi nghiêm trọng! (lần 2)',
          'Search đang nói chuyện với mock data, mà mock data chỉ nói lorem ipsum.',
        ],
        () => {
          S.f.on = false;
          render();
        },
      );
    }
  } else if (k == 'dark') {
    render();
    if (v) bot('darkMode bật rồi! Màn hình giờ… à nhầm hướng 🙃');
  } else if (k == 'comic') a.style.fontFamily = v ? '"Comic Sans MS",cursive' : '';
  else if (k == 'blur') {
    render();
    if (v) bot('Pixel perfect: pixel nào cũng mờ như nhau 😌');
  } else if (k == 'shk') render();
  else if (k == 'rain' && v) rain();
  else if (k == 'quantum' && v) {
    let n = 0;
    const t = setInterval(() => {
      el.checked = !el.checked;
      if (++n > 7) {
        clearInterval(t);
        el.checked = false;
        S.f.quantum = false;
      }
    }, 250);
  } else if (k == 'tests' && v) bot('47 test đang fail… mình bỏ qua cho đỡ buồn 😌');
  else if (k == 'fly') {
    render();
    if (v) bot('Các dòng chữ đã bay lên trời. Chúc họ thượng lộ bình an ✈️');
  } else if (k == 'fall') {
    render();
    if (v) bot('Trọng lực x9000. Mọi thứ rơi hết rồi 🪨');
  } else if (k == 'huge') {
    render();
    if (v) bot('Chế độ dễ tiếp cận: chữ to x100!');
  } else if (k == 'bomb' && v) boom();
  else if (k == 'roast' && v)
    popup(
      [
        'Tick cái ô này à? Não bạn có từng cập nhật firmware chưa?',
        'Tên flag ghi rõ ràng mà vẫn bấm. Dũng cảm hay ngốc, tuỳ bạn tự nhận.',
        'Code do AI viết, nhưng người bấm bừa là bạn. Xấu hổ đi 😤',
        'Đùa thôi 🙂 (một nửa thôi)',
      ],
      () => {
        S.f.roast = false;
        if (S.page == 'admin') render();
      },
    );
  else if (G[k] && v) popup(G[k]);
  if (S.f.on && !S.f.mock && S.f.tests && !S.ai) {
    S.ai = true;
    render();
    bot('Mình khôi phục CSS từ trí nhớ rồi nha 😎');
    setTimeout(() => bot('Kết quả hay nhất nằm… ở đầu mỗi dòng. Mình nghĩ vậy.'), 900);
  }
}
