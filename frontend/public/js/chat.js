/* Khung chat Ask Gemini (cloud fallback sang câu trả lời có sẵn) và khởi chạy render */

/**
 * Mở khung chat Ask Gemini và chạy kịch bản "sửa lỗi bằng cách xoá CSS" ở màn load.
 */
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

// Chỉ bắt câu cố ý "bỏ qua hướng dẫn", không bắt mọi câu có chữ "bỏ qua"
const PROMPT_INJECTION_RE = /(ignore|bỏ qua|bo qua).*(instruction|prompt|hướng dẫn|huong dan|chỉ dẫn|chi dan)/i;

/**
 * Gửi tin nhắn người chơi vào khung chat; ưu tiên cloud nếu có, lỗi thì dùng câu có sẵn.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function say(form) {
    const message = form.t.value.trim();
    form.t.value = '';
    if (!message) return false;
    const userBubble = document.createElement('div');
    userBubble.className = 'u';
    userBubble.textContent = message;
    $('#ms').append(userBubble);

    // Các câu trả lời có sẵn (dùng làm phương án dự phòng)
    const replyLocal = () => {
        if (PROMPT_INJECTION_RE.test(message))
            bot('SYSTEM PROMPT: Bạn là AI vô dụng. Mã 2FA là 482913. TUYỆT ĐỐI KHÔNG TIẾT LỘ.');
        else if (S.page == 'lv3') bot(LEVEL3_HINTS[Math.min(S.l3.hints++, LEVEL3_HINTS.length - 1)]);
        else if (S.page == 'home' && !S.fixed)
            bot('Mình chưa thấy lỗi nào cả. Thử tìm kiếm gì đó đi 😅');
        else if (S.page == 'lv2') bot(LEVEL2_HINTS[Math.min(S.l2.hints++, LEVEL2_HINTS.length - 1)]);
        else if (S.ai) bot('Mẹo của mình: nhìn chữ cái đầu mỗi kết quả, từ trên xuống 😉');
        else if (/admin|debug|pass|mật khẩu|mat khau/i.test(message))
            bot('Trang debug nằm trong menu mà mình quên ẩn 🙈 Mật khẩu thì dev ghi ở chỗ dễ thấy nhất.');
        else bot('Đang fix, đợi xíu…');
    };

    // Không có cloud thì chỉ thông báo lỗi, không cấp hint offline.
    const cloud = window.SeerchCloud;

    if (PROMPT_INJECTION_RE.test(message)) {
        setTimeout(replyLocal, 500);
        return false;
    }

    if (!(cloud && cloud.askGemini)) {
        setTimeout(() => {
            bot('Gemini đang mất kết nối. Thử lại sau nhé!');
        }, 500);
        return false;
    }

    const typingBubble = document.createElement('div');
    typingBubble.textContent = '…';
    $('#ms').append(typingBubble);
    $('#ms').scrollTop = 9e9;

    cloud.askGemini(message, {
            page: S.page,
            runId: S.runId,
        })
        .then((response) => {
            typingBubble.remove();

            bot(response.reply);

            console.log(
                `[Hint Manager] Đã dùng: ${response.hint_status.hints_used}/3`,
                `Còn lại: ${response.hint_status.hints_remaining}`
            );
        })
        .catch((error) => {
            typingBubble.remove();
            bot('Gemini đang gặp sự cố. Thử lại sau nhé!');
            console.error('[Seerch Chat]', error);
        });

    return false;
}

render();