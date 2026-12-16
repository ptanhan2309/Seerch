/* Helper DOM, xử lý chuỗi và giao diện thông báo chung */
const $ = (s) => document.querySelector(s),
  chat = $('#chat');

const norm = (v) =>
  v
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .toLowerCase()
    .replace(/\s/g, '');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function empty(f) {
  const b = f.querySelector('.sbox');
  b.classList.remove('shake');
  void b.offsetWidth;
  b.classList.add('shake');
  f.querySelector('.err').textContent = 'Hãy nhập từ khoá trước khi tìm nhé 🙂';
  f.q.focus();
  return false;
}

function popup(m, done) {
  let i = 0;
  const o = $('#modal');
  const s = () => {
    if (i >= m.length) {
      o.style.display = 'none';
      done && done();
      return;
    }
    o.style.display = 'flex';
    o.innerHTML = '<div class="md"><p>' + m[i] + '</p><button>OK</button></div>';
    o.querySelector('button').onclick = () => {
      i++;
      s();
    };
  };
  s();
}

function bot(t) {
  const d = document.createElement('div');
  d.textContent = t;
  $('#ms').append(d);
  $('#ms').scrollTop = 9e9;
}
