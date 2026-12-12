// プレート＋タブ式表示（218-B）
// セクションを大きなプレートにまとめ、カード（タブ）をクリックすると
// プレート内の表示エリアに内容が切り替わる。JS無効時は通常表示のまま。
(function () {
  var tabs = [
    { id: 'tab--foryou', label: 'こんな方へ' },
    { id: 'tab--seven', label: 'みなさまの感想' },
    { id: 'tab--mind', label: 'マインドリフレーミング' },
    { id: 'tab--tow', label: '私たちについて' },
    { id: 'tab--three', label: '提供しているもの' },
    { id: 'tab--price', label: '料金・メニュー' },
    { id: 'tab--five', label: 'お問い合わせ' },
    { id: 'tab--six', label: 'よくある質問' }
  ];
  var sections = tabs.map(function (t) { return document.getElementById(t.id); });
  if (sections.some(function (s) { return !s; })) return;

  var plate = document.createElement('div');
  plate.className = 'plate';
  plate.id = 'plate';

  var tray = document.createElement('div');
  tray.className = 'plate-tray';
  tray.setAttribute('role', 'tablist');
  tray.setAttribute('aria-label', '内容の切り替え');

  var display = document.createElement('div');
  display.className = 'plate-display';

  var buttons = tabs.map(function (t, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'plate-card';
    b.textContent = t.label;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', t.id);
    b.id = 'plate-tab-' + t.id;
    b.addEventListener('click', function () { activate(i, false); });
    b.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
      if (next !== null) {
        e.preventDefault();
        activate(next, false);
        buttons[next].focus();
      }
    });
    tray.appendChild(b);
    return b;
  });

  sections[0].parentNode.insertBefore(plate, sections[0]);
  plate.appendChild(tray);
  plate.appendChild(display);
  sections.forEach(function (s, i) {
    s.classList.add('plate-panel');
    s.setAttribute('role', 'tabpanel');
    s.setAttribute('aria-labelledby', 'plate-tab-' + tabs[i].id);
    display.appendChild(s);
  });

  var current = -1;
  function activate(i, scroll) {
    if (i === current) {
      if (scroll) plate.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    current = i;
    buttons.forEach(function (b, j) {
      var on = j === i;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    sections.forEach(function (s, j) {
      s.hidden = j !== i;
      if (j === i) {
        s.classList.remove('plate-panel-in');
        void s.offsetWidth;
        s.classList.add('plate-panel-in');
        s.querySelectorAll('.fade_bottom').forEach(function (el) {
          el.classList.add('is-visible');
        });
      }
    });
    if (scroll) plate.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function indexFromHash() {
    var id = location.hash.replace('#', '');
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].id === id) return i;
    }
    return -1;
  }

  // ページ内のセクションリンクはタブ切り替えに置き換える
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#tab--"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].id === id) {
        e.preventDefault();
        history.replaceState(null, '', '#' + id);
        activate(i, true);
        return;
      }
    }
  });

  var initial = indexFromHash();
  if (initial >= 0) {
    activate(initial, false);
  } else if (window.matchMedia('(min-width: 1100px)').matches) {
    // PCではクリックするまで内容を表示せず、1画面に収める（228-B）
    sections.forEach(function (s) { s.hidden = true; });
    buttons.forEach(function (b) {
      b.setAttribute('aria-selected', 'false');
      b.tabIndex = 0;
    });
    var hint = document.createElement('p');
    hint.className = 'plate-hint';
    hint.textContent = 'カードを選ぶと、ここに内容が表示されます。';
    display.appendChild(hint);
    var origActivate = activate;
    activate = function (i, scroll) {
      if (hint.parentNode) hint.parentNode.removeChild(hint);
      origActivate(i, scroll);
    };
  } else {
    activate(0, false);
  }
  if (initial >= 0) {
    requestAnimationFrame(function () {
      plate.scrollIntoView({ block: 'start' });
    });
  }
})();
