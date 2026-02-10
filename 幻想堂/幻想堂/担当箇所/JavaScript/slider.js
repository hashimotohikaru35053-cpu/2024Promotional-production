// スライダーの制御
if (document.querySelector('.slider')) {
    const slideTrack = document.querySelector('.slide-track');
    const slides = Array.from(document.querySelectorAll('.slide'));
    const totalSlides = slides.length;
    let currentIndex = totalSlides; // 初期位置：オリジナルスライドの先頭

    // スライド幅を都度再計算する関数（余白含む）
    const getSlideTotalWidth = () => {
        const style = window.getComputedStyle(slides[0]);
        return slides[0].offsetWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
    };

    // 前後に全スライドの複製を挿入（無限ループ用）
    const cloneSlides = () => {
        slides.forEach(slide => {
            const clone = slide.cloneNode(true);
            slideTrack.appendChild(clone);
        });
        slides.forEach(slide => {
            const clone = slide.cloneNode(true);
            slideTrack.insertBefore(clone, slideTrack.firstChild);
        });
    };
    cloneSlides();

    // 初期位置設定（トランジションなし）、爆速に変更
    slideTrack.style.transition = 'none';
    slideTrack.style.transform = `translateX(-${currentIndex * getSlideTotalWidth()}px)`;
    // すぐに爆速のトランジションを適用
    slideTrack.style.transition = 'transform 0.1s ease';

    const moveToSlide = (index) => {
        currentIndex = index;
        slideTrack.style.transform = `translateX(-${currentIndex * getSlideTotalWidth()}px)`;
    };

    // トランジション完了時のリセット処理（爆速化：setTimeout削除）
    slideTrack.addEventListener('transitionend', () => {
        if (currentIndex >= totalSlides * 2) { // 後ろの複製領域に到達した場合
            slideTrack.style.transition = 'none';
            currentIndex = totalSlides;
            slideTrack.style.transform = `translateX(-${currentIndex * getSlideTotalWidth()}px)`;
            // 即時再描画のためリフロー強制
            slideTrack.offsetWidth;
            slideTrack.style.transition = 'transform 0.1s ease';
        }
        if (currentIndex < totalSlides) { // 前の複製領域に到達した場合
            slideTrack.style.transition = 'none';
            currentIndex = totalSlides + (currentIndex % totalSlides);
            slideTrack.style.transform = `translateX(-${currentIndex * getSlideTotalWidth()}px)`;
            slideTrack.offsetWidth;
            slideTrack.style.transition = 'transform 0.1s ease';
        }
    });

    document.querySelector('.slider-next').addEventListener('click', () => {
        moveToSlide(currentIndex + 1);
    });

    document.querySelector('.slider-prev').addEventListener('click', () => {
        moveToSlide(currentIndex - 1);
    });

    // 自動スクロールの秒数を変更する変数（例: 3000ms = 3秒）
    //const autoScrollDelay = 10000;

    setInterval(() => {
        document.querySelector('.slider-next').click();
    }, autoScrollDelay);

    // ウィンドウリサイズ時に再計算（位置ずれ対策）
    window.addEventListener('resize', () => {
        slideTrack.style.transition = 'none';
        slideTrack.style.transform = `translateX(-${currentIndex * getSlideTotalWidth()}px)`;
        setTimeout(() => { slideTrack.style.transition = 'transform 0.5s ease'; }, 50);
    });
}

// サイバーパンク風のグロー効果
document.querySelectorAll('.feature-item, .overview-item').forEach(item => {
    item.addEventListener('mouseover', () => {
        item.style.boxShadow = '0 0 20px rgba(34, 211, 238, 0.3)';
        item.style.transform = 'translateY(-2px)';
    });

    item.addEventListener('mouseout', () => {
        item.style.boxShadow = 'none';
        item.style.transform = 'translateY(0)';
    });
});