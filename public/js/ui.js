/* Helper DOM, xử lý chuỗi và giao diện thông báo chung */
const $ = (selector) => document.querySelector(selector),
  chat = $('#chat');

/**
 * Chuẩn hoá chuỗi tiếng Việt (bỏ dấu, đổi đ->d, thường hoá, xoá khoảng trắng).
 * @param {string} value
 * @returns {string}
 */
const normalizeText = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .toLowerCase()
    .replace(/\s/g, '');

/**
 * Escape ký tự HTML đặc biệt để hiển thị an toàn trong textarea/DOM.
 * @param {string} text
 * @returns {string}
 */
const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Hiển thị hiệu ứng rung và nhắc nhở khi người chơi gửi ô tìm kiếm rỗng.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function empty(form) {
  const box = form.querySelector('.sbox');
  box.classList.remove('shake');
  void box.offsetWidth;
  box.classList.add('shake');
  form.querySelector('.err').textContent = 'Hãy nhập từ khoá trước khi tìm nhé 🙂';
  form.q.focus();
  return false;
}

/**
 * Hiển thị lần lượt danh sách thông báo popup modal, gọi callback khi đóng hết.
 * @param {string[]} messages
 * @param {Function} [onDone]
 */
function popup(messages, onDone) {
  let index = 0;
  const overlay = $('#modal');
  const showNext = () => {
    if (index >= messages.length) {
      overlay.style.display = 'none';
      onDone && onDone();
      return;
    }
    overlay.style.display = 'flex';
    overlay.innerHTML = '<div class="md"><p>' + messages[index] + '</p><button>OK</button></div>';
    overlay.querySelector('button').onclick = () => {
      index++;
      showNext();
    };
  };
  showNext();
}

/**
 * Thêm một tin nhắn của bot Gemini vào khung chat và cuộn xuống cuối.
 * @param {string} text
 */
function bot(text) {
  const bubble = document.createElement('div');
  bubble.textContent = text;
  $('#ms').append(bubble);
  $('#ms').scrollTop = 9e9;
}
