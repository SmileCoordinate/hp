// 画像だけを保護する（右クリック保存・ドラッグ・選択を画像に限って無効化）
// 文字の選択や、画像以外での右クリックは通常どおり使える
// ※header.html 経由で遅れて読み込まれる場合があるため、読み込み完了後でも動くようにしている
(function () {
    function init() {
        var style = document.createElement('style');
        style.textContent = 'img { -webkit-user-drag: none; -webkit-user-select: none; user-select: none; }';
        document.head.appendChild(style);

        document.addEventListener('contextmenu', function (e) {
            if (e.target && e.target.closest && e.target.closest('img')) {
                e.preventDefault();
            }
        });

        document.addEventListener('dragstart', function (e) {
            if (e.target && e.target.tagName === 'IMG') {
                e.preventDefault();
            }
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
