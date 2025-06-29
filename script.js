let timer;
let isWorking = true;
let isRunning = false;

// DOM要素の取得
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const workTimeInput = document.getElementById('workTime');
const breakTimeInput = document.getElementById('breakTime');

// 初期設定
let workTime = parseInt(workTimeInput.value) * 60; // 作業時間（秒）
let breakTime = parseInt(breakTimeInput.value) * 60; // 休憩時間（秒）
let remainingTime = workTime;

// 時間表示の更新
function updateDisplay() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// タイマーの更新
function updateTimer() {
    if (remainingTime <= 0) {
        // 時間切れ
        clearInterval(timer);
        isWorking = !isWorking;
        remainingTime = isWorking ? workTime : breakTime;
        updateDisplay();
        startBtn.textContent = '開始';
        isRunning = false;
        alert(isWorking ? '作業時間です！' : '休憩時間です！');
    } else {
        remainingTime--;
        updateDisplay();
    }
}

// スタート/ストップボタンのクリックイベント
startBtn.addEventListener('click', () => {
    if (!isRunning) {
        timer = setInterval(updateTimer, 1000);
        startBtn.textContent = 'ストップ';
        isRunning = true;
    } else {
        clearInterval(timer);
        startBtn.textContent = '開始';
        isRunning = false;
    }
});

// リセットボタンのクリックイベント
resetBtn.addEventListener('click', () => {
    clearInterval(timer);
    isWorking = true;
    remainingTime = workTime;
    updateDisplay();
    startBtn.textContent = '開始';
    isRunning = false;
});

// 設定値の変更イベント
workTimeInput.addEventListener('change', () => {
    workTime = parseInt(workTimeInput.value) * 60;
    if (!isRunning && isWorking) {
        remainingTime = workTime;
        updateDisplay();
    }
});

breakTimeInput.addEventListener('change', () => {
    breakTime = parseInt(breakTimeInput.value) * 60;
    if (!isRunning && !isWorking) {
        remainingTime = breakTime;
        updateDisplay();
    }
});

// 初期表示の更新
updateDisplay();
