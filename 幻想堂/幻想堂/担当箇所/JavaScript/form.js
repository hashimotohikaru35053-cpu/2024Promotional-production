// 定数
const AUTH_PASSWORD = "hal";
const SUBMISSIONS_KEY = 'submissions'; // ローカルストレージのキー

// DOM要素の取得
const form = document.getElementById('contactForm');
const list = document.getElementById('list');
const listItems = document.getElementById('listItems');
const authSection = document.getElementById('authSection');
const confirmationMessage = document.getElementById('confirmationMessage');
const authPassword = document.getElementById('authPassword');
const closeBtn = document.querySelector('.close-btn');
const downloadBtn = document.querySelector('.dow-btn');

// ローカルストレージからデータの読み込み
let submissions = JSON.parse(localStorage.getItem(SUBMISSIONS_KEY)) || [];

// 認証処理
function authenticate() {
    const passwordInput = authPassword.value;
    if (passwordInput === AUTH_PASSWORD) {
        authSection.style.display = 'none'; // 認証フォームを非表示
        list.style.display = 'block'; // 一覧を表示
    } else {
        alert("パスワードが間違っています！");
        authPassword.value = ""; // 入力をクリア
    }
}

// Enterキーで認証できるようにする
authPassword.addEventListener('keydown', function (event) {
    if (event.key === "Enter") {
        event.preventDefault(); // フォーム送信を防ぐ
        authenticate();
    }
});

// リストの更新
function updateList() {
    listItems.innerHTML = submissions.map((submission, index) => `
        <div class="list-item ${submission.name === 'ゲスト' ? 'guest' : ''}">
            <p><strong>名前:</strong> ${submission.name}</p>
            <p><strong>件名:</strong> ${submission.subject.trim() || '感想'}</p>
            <p><strong>メッセージ:</strong> ${submission.message}</p>
            <button onclick="deleteItem(${index})">削除</button>
        </div>
    `).join('');
}

// 項目の削除
function deleteItem(index) {
    submissions.splice(index, 1);
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
    updateList();
}

// リストを閉じる
function closeList() {
    list.style.display = 'none';
    authSection.style.display = 'block';
}

// CSVダウンロード
function downloadCSV() {
    if (submissions.length === 0) {
        alert("データがありません！");
        return;
    }
    const csvContent = "名前,件名,メッセージ\n" + submissions
        .map(sub => `"${sub.name}","${sub.subject}","${sub.message}"`)
        .join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'submissions.csv';
    link.click();
    URL.revokeObjectURL(url);
}

// フォーム送信処理
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim() || 'ゲスト';
    const subject = document.getElementById('subject').value.trim() || '感想';
    const message = document.getElementById('message').value;

    submissions.push({ name, subject, message });
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
    updateList();
    form.reset();
    confirmationMessage.style.display = 'block';
    setTimeout(() => confirmationMessage.style.display = 'none', 3000);
});

// イベントリスナー登録
closeBtn.addEventListener('click', closeList);
downloadBtn.addEventListener('click', downloadCSV);
document.addEventListener('DOMContentLoaded', updateList);

// // サイバーパンク風のグロー効果
// document.querySelectorAll('.feature-item, .overview-item').forEach(item => {
//     item.addEventListener('mouseover', () => {
//         item.style.boxShadow = '0 0 20px rgba(34, 211, 238, 0.3)';
//         item.style.transform = 'translateY(-2px)';
//     });

//     item.addEventListener('mouseout', () => {
//         item.style.boxShadow = 'none';
//         item.style.transform = 'translateY(0)';
//     });
// });

document.querySelector("#authSection h2").addEventListener("click", function() {
    const inputPassword = prompt("パスワードを入力してください:");

    if (inputPassword !== null) { // キャンセルボタンが押されなかった場合
        authenticate(inputPassword);
    }
});

function authenticate(passwordInput) {
    const AUTH_PASSWORD = "hal"; // 実際のパスワードを設定
    const authSection = document.getElementById("authSection");
    const list = document.getElementById("list");

    if (passwordInput === AUTH_PASSWORD) {
        authSection.style.display = "none"; // 認証フォームを非表示
        list.style.display = "block"; // 一覧を表示
        alert("認証成功");
    } else {
        alert("パスワードが間違っています！");
    }
}
