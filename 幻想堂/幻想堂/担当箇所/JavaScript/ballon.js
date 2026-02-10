
let countdownInterval;

function startCountdown() {
  // カウントダウン秒数
  const countdownTime = 30; // 10秒後にリダイレクト
  let remainingTime = countdownTime;

  // カウントダウンを開始
  countdownInterval = setInterval(() => {
    remainingTime--;
    
    if (remainingTime <= 0) {
      clearInterval(countdownInterval);
      window.location.href = "https://enabled-glorious-goose.ngrok-free.app/index.html"; // リダイレクト先
    }
  }, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  const image = document.getElementById("clickable-image");
  let clickCount = 0;

  image.addEventListener("click", () => {
    clickCount++;
    console.log(`Image clicked ${clickCount} times.`);
    if (clickCount === 10) {
      window.location.href = "https://enabled-glorious-goose.ngrok-free.app/index.html"; // 飛ばしたいURLに変更
    }
  });
});