/* Trạng thái toàn cục của game và hàm reset */

/**
 * Tạo bản sao trạng thái khởi tạo mới cho game.
 * @returns {object} State mặc định ban đầu.
 */
function createInitialState() {
  return {
    query: '',
    page: 'home',
    fixed: false,
    flags: { mock: true },
    cookie: true,
    ai: false,
    toast: false,
    msg: '',
    chatted: false,
    greeted: false,
    googleUrl: '',
    l2: { editor: null, hints: 0, seen: false },
    l3: { step: 0, hints: 0, seen: false },
  };
}

const S = createInitialState();

/**
 * Đặt lại toàn bộ trạng thái game về màn hình ban đầu.
 */
function reset() {
  Object.assign(S, createInitialState());
  $('#app').style.fontFamily = '';
  captcha.retries = 0;
  $('#ms').innerHTML = '';
  $('#bd').style.display = 'block';
  chat.style.display = 'none';
  render();
}
