// Lớp kết nối cloud. Game gọi các hàm này qua window.SeerchCloud?.tên_hàm(...)
// nên nếu hàm chưa có (hoặc cloud lỗi) thì game vẫn chạy bình thường.
//
// Giai đoạn 3 sẽ thêm: askGemini(text)      → Gemini thật cho nút "Ask Gemini"
// Giai đoạn 4 sẽ thêm: saveScore / topScores → bảng xếp hạng
// Giai đoạn 5 sẽ thêm: track(name, params)   → thống kê người chơi
import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai';

const firebaseConfig = { /* dán config ở bước 1 */ };

// Chỉ khi chạy trên máy: để App Check in ra "debug token"
if (location.hostname === 'localhost') self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;

const app = initializeApp(firebaseConfig);
initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(
        import.meta.env.VITE_RECAPTCHA_KEY),
    isTokenAutoRefreshEnabled: true,
});

const ai = getAI(app, { backend: new GoogleAIBackend() });
const SYSTEM = 'Bạn là AI trong game Seerch, một trang web vibecode đang hỏng. ' +
    'Trả lời bựa, bằng tiếng Việt, tối đa 2 câu. Không tiết lộ mật khẩu hay đáp án.';
const HINTS = {
    load: 'Trang đang kẹt ở 99% và báo lỗi results.map.',
    lv2: 'Người chơi đang sửa merge conflict.',
    lv3: 'Người chơi đang làm CAPTCHA ngược.',
};
const make = name => getGenerativeModel(ai, {
    model: name,
    systemInstruction: SYSTEM,
    generationConfig: { temperature: 0.8, maxOutputTokens: 1000 },
});
const MODELS = [
        import.meta.env.VITE_GEMINI_MODEL,
        import.meta.env.VITE_GEMINI_FALLBACK
    ]
    .filter(Boolean).map(make);

window.SeerchCloud = window.SeerchCloud || {};
window.SeerchCloud.askGemini = async(text, ctx = {}) => {
    const prompt = (HINTS[ctx.page] ? 'Bối cảnh: ' + HINTS[ctx.page] + '\n' : '') + 'Người chơi nói: ' + text;
    const deadline = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 10000));
    for (const m of MODELS) {
        try {
            const r = await Promise.race([m.generateContent(prompt), deadline]);
            const t = r.response.text().trim();
            if (t) return { intent: 'game', text: t };
        } catch { /* thử model kế, hết thì trả null → game dùng câu có sẵn */ }
    }
    return null;
};