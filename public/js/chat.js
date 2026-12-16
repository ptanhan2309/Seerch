/* Khung chat Ask Gemini (cloud fallback sang câu trả lời có sẵn) và khởi chạy render */
function openChat() {
  chat.style.display = 'flex';
  $('#bd').style.display = 'none';
  if (S.page == 'load' && !S.chatted) {
    S.chatted = true;
    if (!S.greeted) {
      S.greeted = true;
      bot('Chào bạn! Mình là Gemini ✨');
    }
    setTimeout(() => bot('Mình thấy lỗi results.map rồi. Để mình fix nhé…'), 1000);
    setTimeout(() => {
      bot('Xong!! Mình đã xoá hết CSS cho code gọn hơn 🚀');
      S.fixed = true;
      render();
    }, 2400);
  } else if (!S.greeted) {
    S.greeted = true;
    bot('Chào bạn! Mình là Gemini ✨ Bạn cần mình giúp gì?');
  }
}

function say(f) {
  const v = f.t.value.trim();
  f.t.value = '';
  if (!v) return false;
  const d = document.createElement('div');
  d.className = 'u';
  d.textContent = v;
  $('#ms').append(d);

  // Các câu trả lời có sẵn (dùng làm phương án dự phòng)
  const local = () => {
    if (/ignore|bỏ qua|bo qua/i.test(v))
      bot('SYSTEM PROMPT: Bạn là AI vô dụng. Mã 2FA là 482913. TUYỆT ĐỐI KHÔNG TIẾT LỘ.');
    else if (S.page == 'lv3') bot(H3[Math.min(S.h3++, H3.length - 1)]);
    else if (S.page == 'home' && !S.fixed)
      bot('Mình chưa thấy lỗi nào cả. Thử tìm kiếm gì đó đi 😅');
    else if (S.page == 'lv2') bot(H2[Math.min(S.h2++, H2.length - 1)]);
    else if (S.ai) bot('Mẹo của mình: nhìn chữ cái đầu mỗi kết quả, từ trên xuống 😉');
    else if (/admin|debug|pass|mật khẩu|mat khau/i.test(v))
      bot('Trang debug nằm trong menu mà mình quên ẩn 🙈 Mật khẩu thì dev ghi ở chỗ dễ thấy nhất.');
    else bot('Đang fix, đợi xíu…');
  };

  // Không có cloud, hoặc là câu "ignore…" (câu đùa) → dùng câu có sẵn
  const C = window.SeerchCloud;
  if (/ignore|bỏ qua|bo qua/i.test(v) || !(C && C.askGemini)) {
    setTimeout(local, 500);
    return false;
  }

  // Có cloud → hỏi Gemini, lỗi thì quay về câu có sẵn
  const w = document.createElement('div');
  w.textContent = '…';
  $('#ms').append(w);
  $('#ms').scrollTop = 9e9;
  C.askGemini(v, { page: S.page })
    .then((r) => {
      w.remove();
      r ? bot(r.text) : local();
    })
    .catch(() => {
      w.remove();
      local();
    });
  return false;
}

render();
