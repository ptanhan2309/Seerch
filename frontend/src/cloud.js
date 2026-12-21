const API_URL = 'http://127.0.0.1:8000';

window.SeerchCloud = window.SeerchCloud || {};

window.SeerchCloud.askGemini = async(text, ctx = {}) => {
    const controller = new AbortController();

    let timedOut = false;

    const timeout = setTimeout(() => {
        timedOut = true;
        controller.abort();
    }, 30000);

    try {
        console.log('[Gemini] Đang gửi request...', {
            page: ctx.page,
            runId: ctx.runId
        });

        const response = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: text,
                page: ctx.page || '',
                run_id: ctx.runId || '',
            }),
            signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('[Gemini] Backend Error:', {
                status: response.status,
                data: data
            });

            throw new Error(
                data.detail || `HTTP ${response.status}`
            );
        }

        if (!data.reply || !data.hint_status) {
            throw new Error('Backend trả về dữ liệu không hợp lệ');
        }

        console.log('[Gemini] Thành công:', data);

        return data;

    } catch (error) {

        if (timedOut) {
            console.error(
                '[Gemini] Request timeout sau 30 giây.'
            );
        } else {
            console.error('[Gemini API Error]', error);
        }

        throw error;

    } finally {
        clearTimeout(timeout);
    }
};


window.SeerchCloud.getHintStatus = async(runId) => {
    const response = await fetch(
        `${API_URL}/hints/${encodeURIComponent(runId)}`
    );

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
};