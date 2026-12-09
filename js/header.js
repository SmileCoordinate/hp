// ヘッダー／フッターは index.html に静的に埋め込まれている（部品の正本は header.html / footer.html、
// 埋め込みは scripts/sync-parts.py で再生成する）。このファイルは初期化だけを行う。
document.addEventListener('DOMContentLoaded', function () {
    var nav = document.getElementById('navArea');
    var btn = document.querySelector('.toggle_btn');
    var mask = document.getElementById('mask');
    var openClass = 'open';

    if (btn && nav) {
        btn.addEventListener('click', function () {
            nav.classList.toggle(openClass);
        });
    }
    if (mask && nav) {
        mask.addEventListener('click', function () {
            nav.classList.remove(openClass);
        });
    }

    window.toggleChatWindow = function () {
        var chatWindow = document.getElementById('chat-window');
        if (chatWindow) {
            chatWindow.style.display = (chatWindow.style.display === 'none' || chatWindow.style.display === '') ? 'block' : 'none';
        }
    };
});
