/* Nhánh phụ: banner cookie và hệ thống reCAPTCHA v∞ (6 bước) */
let sel = new Set(),
  cn = 0,
  cs = 0,
  ct = '',
  dd = 0,
  isl = new Set(),
  ir = 0;
const CS = 6;

function cpOpen(h) {
  const o = $('#modal');
  o.style.display = 'flex';
  o.innerHTML = `<div class="md cp"><div class="cph"><span>reCAPTCHA v∞</span><span>Bước ${cs + 1}/${CS}</span></div>${h}<p id="cm" class="mu"></p></div>`;
}

function cap() {
  cs = 0;
  cn = 0;
  capStage();
}

function capStage() {
  [cp1, cp2, cp3, cpImg, cp4, cp5][cs]();
}

function capNext(m) {
  cs++;
  if (cs >= CS)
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
  popup([m], capStage);
}

function tg(i, b) {
  sel.has(i) ? sel.delete(i) : sel.add(i);
  b.style.background = sel.has(i) ? 'var(--ac)' : 'var(--bg)';
}

function cp1() {
  sel = new Set();
  cpOpen(
    `<p>Chọn tất cả ô có 🐛 để chứng minh bạn không phải AI</p><div style="display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center">${[...Array(9)].map((_, i) => `<button style="font-size:24px;background:var(--bg)" onclick="tg(${i},this)">${[1, 4, 8].includes(i) ? '🐛' : '🍞'}</button>`).join('')}</div><button style="margin-top:12px" onclick="cv1()">Xác minh</button>`,
  );
}

function cv1() {
  const ok = [1, 4, 8].every((i) => sel.has(i)) && sel.size == 3;
  if (ok && cn++ > 0) return capNext('✅ Đúng! Bạn là người… hoặc AI biết bắt bọ.');
  $('#cm').textContent = ok
    ? 'Đúng… nhưng bạn nhanh quá, giống robot. Thử lại.'
    : 'Sai rồi, bạn là robot à?';
  setTimeout(cp1, 1300);
}

function cp2() {
  ct = T2[(Math.random() * T2.length) | 0];
  const sp = [...ct]
    .map(
      (c) =>
        `<span style="transform:rotate(${(Math.random() * 50 - 25) | 0}deg) translateY(${(Math.random() * 14 - 7) | 0}px);font-size:${(24 + Math.random() * 14) | 0}px">${c}</span>`,
    )
    .join('');
  cpOpen(
    `<p>Gõ lại chữ bên dưới (phân biệt số 0 và chữ o là việc của mắt bạn):</p><div class="dst">${sp}</div><input id="ci" autocomplete="off" autocapitalize="off" style="width:100%;box-sizing:border-box;text-align:center"><button style="margin-top:10px" onclick="cv2()">Xác minh</button>`,
  );
}

function cv2() {
  const v = $('#ci').value.trim().toLowerCase();
  if (v == ct) return capNext('✅ Đọc đúng. Hơi đáng nghi.');
  $('#cm').textContent = [
    'Sai. Mắt bạn bị lỗi rồi à?',
    'Chữ này AI đọc được mà bạn thì không?',
    'Gần đúng. Nhưng gần đúng thì code vẫn crash.',
  ][(Math.random() * 3) | 0];
}

function cp3() {
  const v = 60 + ((Math.random() * 30) | 0);
  cpOpen(
    `<p>Kéo thanh trượt đến <b>câu trả lời của vũ trụ, sự sống và mọi thứ</b></p><input type="range" id="sl" min="0" max="100" value="${v}" oninput="$('#sv').textContent=this.value" style="width:100%"><p><b id="sv">${v}</b>%</p><button onclick="cv3()">Xác minh</button>`,
  );
}

function cv3() {
  const v = +$('#sl').value;
  if (v == 42) return capNext('✅ 42. Dĩ nhiên rồi.');
  $('#cm').textContent =
    v > 42
      ? 'Cao quá. Giống độ tự tin của AI.'
      : 'Thấp quá. Giống độ tự tin của dev lúc deploy thứ Sáu.';
}

function ti(i, el) {
  isl.has(i) ? isl.delete(i) : isl.add(i);
  el.classList.toggle('on', isl.has(i));
}

function cpImg() {
  ir = 0;
  cpI();
}

function cpI() {
  isl = new Set();
  const r = R6[ir];
  cpOpen(
    `<p>${r.q}</p><div class="ig">${r.t.map((t, i) => `<div class="im ${t.c ? 'c' : t.b ? 'b' : ''}" ${t.e ? `style="background:linear-gradient(135deg,hsl(${(i * 40 + ir * 90) % 360} 55% 72%),hsl(${(i * 40 + ir * 90 + 40) % 360} 55% 58%))"` : ''} onclick="ti(${i},this)">${t.e || t.c || t.b || `<img src="${t.img}" alt="">`}</div>`).join('')}</div><p class="mu" style="margin:8px 0">Vòng ${ir + 1}/${R6.length} • Nguồn ảnh: Google Hình ảnh (tin mình đi)</p><button onclick="cvI()">Xác nhận</button>`,
  );
}

function cvI() {
  const r = R6[ir],
    ok = r.k.length == isl.size && r.k.every((i) => isl.has(i));
  if (!ok) {
    $('#cm').textContent = r.m(isl);
    return setTimeout(cpI, 1300);
  }
  if (ir < R6.length - 1) {
    ir++;
    return popup(['✅ Vòng ' + ir + ' xong! Còn ' + (R6.length - ir) + ' vòng nữa.'], cpI);
  }
  capNext('✅ Mắt bạn nhìn rất đáng nghi… tức là rất người.');
}

function cp4() {
  cpOpen(
    `<p>Chứng minh bạn là developer thật.<br><b>Bug thường xuất hiện lúc nào?</b></p>${O4.map((o, i) => `<button class="opt" onclick="cv4(${i})">${o[0]}</button>`).join('')}`,
  );
}

function cv4(i) {
  if (i == 1) return capNext('✅ Chuẩn. Bạn là dev thật, và đã từng khổ.');
  $('#cm').textContent = O4[i][1];
}

function cp5() {
  dd = 0;
  cpOpen(
    `<p>Bước cuối thôi, hứa đấy. Tick vào ô bên dưới:</p><div class="rn" id="rn"><button id="rb" style="left:20px;top:50px" onpointerenter="dodge()" onpointerdown="dodge()" onclick="cv5()">☐ Tôi không phải robot</button></div>`,
  );
}

function dodge() {
  if (dd >= 4) return;
  dd++;
  const r = $('#rn'),
    b = $('#rb');
  b.style.left = Math.random() * Math.max(0, r.clientWidth - b.offsetWidth) + 'px';
  b.style.top = Math.random() * Math.max(0, r.clientHeight - b.offsetHeight) + 'px';
  $('#cm').textContent = [
    'Ê, nó chạy kìa!',
    'Robot mới bị chạy trốn thế này.',
    'Gần rồi… à nhầm.',
    'Lần cuối, thề.',
  ][dd - 1];
}

function cv5() {
  if (dd < 4) return;
  capNext('');
}

function acc() {
  popup(
    [
      'Bạn có muốn nhận thông báo? (bắt buộc)',
      'Bạn chắc chứ? Nó dễ thương lắm 🥺',
      'Nhập email để nhận 0 thông báo/tuần',
      'Cảm ơn! Email đã được lưu (và bán).',
    ],
    cap,
  );
}
