/* Trạng thái toàn cục của game và hàm reset */
const init = {
  q: '',
  page: 'home',
  fixed: false,
  f: { mock: true },
  cookie: true,
  ai: false,
  toast: false,
  msg: '',
  chatted: false,
  ed: null,
  h2: 0,
  l2s: false,
  c3: 0,
  h3: 0,
  l3s: false,
  greeted: false,
};
const S = { ...init };

function reset() {
  Object.assign(S, init, { f: { mock: true } });
  $('#app').style.fontFamily = '';
  cn = 0;
  $('#ms').innerHTML = '';
  $('#bd').style.display = 'block';
  chat.style.display = 'none';
  render();
}
