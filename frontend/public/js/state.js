/* Trạng thái toàn cục của game và hàm reset */

const RUN_ID_KEY = 'seerch_run_id';

/**
 * Lấy mã phiên chơi hiện tại.
 * Reload trang sẽ giữ nguyên mã phiên.
 */
function getOrCreateRunId(forceNew = false) {
    let runId = forceNew ? null : localStorage.getItem(RUN_ID_KEY);

    if (!runId) {
        runId = crypto.randomUUID();
        localStorage.setItem(RUN_ID_KEY, runId);
    }

    return runId;
}

/**
 * Tạo bản sao trạng thái khởi tạo mới cho game.
 */
function createInitialState(forceNewRun = false) {
    return {
        runId: getOrCreateRunId(forceNewRun),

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
 * Đặt lại toàn bộ trạng thái game và bắt đầu lượt chơi mới.
 */
function reset() {
    Object.assign(S, createInitialState(true));

    $('#app').style.fontFamily = '';
    captcha.retries = 0;
    $('#ms').innerHTML = '';
    $('#bd').style.display = 'block';
    chat.style.display = 'none';

    render();
}