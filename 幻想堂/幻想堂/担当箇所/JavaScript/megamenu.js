// メガメニューの制御
function toggleMegaMenu(element) {
    const megaMenu = element.querySelector('.mega-menu');
    megaMenu.classList.toggle('active');

    // 他のメガメニューを閉じる
    document.querySelectorAll('.mega-menu.active').forEach(menu => {
        if (menu !== megaMenu) {
            menu.classList.remove('active');
        }
    });
}

// メガメニュー外クリックで閉じる
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav li')) {
        document.querySelectorAll('.mega-menu.active').forEach(menu => {
            menu.classList.remove('active');
        });
    }
});