let clicks = 0;
const gameContainer = document.getElementById('game-container');
const clickCounter = document.getElementById('clicks');

/**
 * ランダムな位置を取得する関数
 */
function getRandomPosition() {
    const maxX = window.innerWidth - 100; // 100px をボタンサイズの考慮
    const maxY = window.innerHeight - 40; // 40px をボタンサイズの考慮
    return {
        x: Math.floor(Math.random() * maxX),
        y: Math.floor(Math.random() * maxY)
    };
}

/**
 * クリックボタンを作成して画面に表示する関数
 */
function createButton() {
    const button = document.createElement('button');
    button.textContent = "Click me!";
    button.className = "click-button";

    // ボタンのランダムな位置を取得
    const position = getRandomPosition();
    button.style.position = "absolute";
    button.style.left = `${position.x}px`;
    button.style.top = `${position.y}px`;

    // クリック時にGoogleに遷移
    button.onclick = function () {
        window.location.href = "click.html";
    };

    // ボタンを画面に追加
    document.body.appendChild(button);
}

/**
 * ゲームを開始する関数
 * 50% の確率でボタンを表示、または「また今度チャレンジしてください！」と表示
 */
function startGame() {
    const randomChance = Math.random();
    if (randomChance > 0.4) {
        createButton(); // ボタンを表示
    } else {
        gameContainer.innerHTML = '<p class="message">また今度チャレンジしてください！</p>';
    }
}

// ページが読み込まれたらゲームを開始
window.onload = startGame;
