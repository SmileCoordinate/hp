/* Smile Coordinate サイト内検索＋シェア
   全ページの内容を見出し単位の索引 (search-index.json) から探す。外部送信はしない。
   シェアは端末の共有シートを使い、無い環境ではX／LINE／コピーのパネルを出す。 */
(function () {
  'use strict';

  var indexPromise = null;
  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch('search-index.json')
        .then(function (res) { return res.json(); })
        .then(function (data) { return data.entries || []; })
        .catch(function () { return []; });
    }
    return indexPromise;
  }

  function normalize(value) {
    return value
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[ぁ-ゖ]/g, function (ch) {
        return String.fromCharCode(ch.charCodeAt(0) + 0x60);
      });
  }

  var TERMS = [
    { label: '料金', aliases: ['リョウキン'] },
    { label: '申込', aliases: ['モウシコミ', 'モウシコム'] },
    { label: '感想', aliases: ['カンソウ'] },
    { label: '診断', aliases: ['シンダン'] },
    { label: '木曜', aliases: ['モクヨウ'] },
    { label: 'オンライン', aliases: ['ズーム'] },
    { label: '支払い', aliases: ['シハライ'] },
    { label: 'キャンセル', aliases: ['ヘンコウ'] },
    { label: 'プライバシー', aliases: ['コジンジョウホウ'] },
    { label: '相談', aliases: ['ソウダン'] },
    { label: '流れ', aliases: ['ナガレ'] },
    { label: '対象', aliases: ['コンナ方'] }
  ];

  function bigrams(value) {
    var grams = [];
    for (var i = 0; i < value.length - 1; i++) grams.push(value.slice(i, i + 2));
    return grams;
  }

  function suggestionsFor(needle) {
    var needleGrams = bigrams(needle);
    var scored = TERMS.map(function (term) {
      var forms = [term.label].concat(term.aliases).map(normalize);
      var score = 0;
      forms.forEach(function (form) {
        if (form.includes(needle) || needle.includes(form)) score += 10;
        bigrams(form).forEach(function (gram) {
          if (needleGrams.includes(gram)) score += 1;
        });
      });
      return { term: term, score: score };
    }).filter(function (item) { return item.score > 0; });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, 4).map(function (item) { return item.term; });
  }

  var SEARCH_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.3 15.3 L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var SHARE_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="6" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="5.5" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="18.5" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.3 10.8 L15.2 6.7 M8.3 13.2 L15.2 17.3" stroke="currentColor" stroke-width="2"/></svg>';

  function build() {
    if (document.querySelector('.sc-search-fab')) return;
    if (!document.querySelector('.sticky-cta')) document.body.classList.add('sc-no-bar');

    var searchFab = document.createElement('button');
    searchFab.type = 'button';
    searchFab.className = 'sc-fab sc-search-fab';
    searchFab.setAttribute('aria-label', 'サイト内を検索');
    searchFab.setAttribute('aria-expanded', 'false');
    searchFab.innerHTML = SEARCH_SVG;

    var shareFab = document.createElement('button');
    shareFab.type = 'button';
    shareFab.className = 'sc-fab sc-share-fab';
    shareFab.setAttribute('aria-label', 'このページをシェア');
    shareFab.setAttribute('aria-expanded', 'false');
    shareFab.innerHTML = SHARE_SVG;

    var panel = document.createElement('div');
    panel.className = 'sc-search-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'サイト内検索');
    panel.innerHTML =
      '<div class="sc-search-head"><span>サイト内を検索</span>' +
      '<button type="button" class="sc-search-close" aria-label="検索を閉じる">×</button></div>' +
      '<form class="sc-search-form"><input type="search" class="sc-search-input" placeholder="キーワードを入力" autocomplete="off" aria-label="検索キーワード"></form>' +
      '<p class="sc-search-hint">キーワードを入力するか、項目を選んでください。</p>' +
      '<div class="sc-search-chips"></div>' +
      '<p class="sc-search-status" aria-live="polite"></p>' +
      '<ol class="sc-search-results"></ol>';

    var sharePanel = document.createElement('div');
    sharePanel.className = 'sc-share-panel';
    sharePanel.hidden = true;
    sharePanel.setAttribute('role', 'dialog');
    sharePanel.setAttribute('aria-label', 'このページをシェア');
    var shareUrl = location.href;
    var shareTitle = document.title;
    var pageKey = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    sharePanel.innerHTML =
      '<div class="sc-search-head"><span>このページをシェア</span>' +
      '<button type="button" class="sc-share-close" aria-label="シェアを閉じる">×</button></div>' +
      '<div class="sc-share-links">' +
      '<a class="sc-share-link" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=' + encodeURIComponent(shareTitle) + '&url=' + encodeURIComponent(shareUrl) + '">Xでシェア</a>' +
      '<a class="sc-share-link" target="_blank" rel="noopener" href="https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(shareUrl) + '">LINEでシェア</a>' +
      '<button type="button" class="sc-share-link sc-share-copy">リンクをコピー</button>' +
      '</div>' +
      '<div class="sc-share-qr-wrap"><img class="sc-share-qr" src="img/qr-' + pageKey + '.svg" alt="このページのQRコード" width="148" height="148">' +
      '<p class="sc-share-qr-caption">QRコードでも開けます</p></div>';

    document.body.appendChild(panel);
    document.body.appendChild(sharePanel);
    document.body.appendChild(shareFab);
    document.body.appendChild(searchFab);

    var input = panel.querySelector('.sc-search-input');
    var status = panel.querySelector('.sc-search-status');
    var results = panel.querySelector('.sc-search-results');
    var chips = panel.querySelector('.sc-search-chips');

    function showChips(terms, label) {
      chips.textContent = '';
      if (!terms.length) return;
      var caption = document.createElement('span');
      caption.className = 'sc-search-chips-label';
      caption.textContent = label;
      chips.appendChild(caption);
      terms.forEach(function (term) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'sc-search-chip';
        chip.textContent = term.label;
        chip.addEventListener('click', function () {
          input.value = term.label;
          input.dispatchEvent(new Event('input'));
          input.focus();
        });
        chips.appendChild(chip);
      });
    }
    showChips(TERMS, 'よく探される項目');

    function toggleSearch(open) {
      var willOpen = typeof open === 'boolean' ? open : panel.hidden;
      if (willOpen && !sharePanel.hidden) toggleShare(false);
      panel.hidden = !willOpen;
      searchFab.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) {
        loadIndex();
        window.setTimeout(function () { input.focus(); }, 30);
      }
    }

    function toggleShare(open) {
      var willOpen = typeof open === 'boolean' ? open : sharePanel.hidden;
      if (willOpen && !panel.hidden) toggleSearch(false);
      sharePanel.hidden = !willOpen;
      shareFab.setAttribute('aria-expanded', String(willOpen));
    }

    function snippet(text, needle) {
      var index = normalize(text).indexOf(needle);
      if (index === -1) return text.slice(0, 70) + '…';
      var start = Math.max(0, index - 25);
      var end = Math.min(text.length, index + needle.length + 45);
      return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
    }

    function render(entries, needle) {
      results.textContent = '';
      var matched = entries.filter(function (entry) {
        return normalize(entry.pageTitle + ' ' + entry.title + ' ' + entry.text).includes(needle);
      });
      matched.sort(function (a, b) {
        var at = normalize(a.title).includes(needle) ? 0 : 1;
        var bt = normalize(b.title).includes(needle) ? 0 : 1;
        return at - bt;
      });
      matched = matched.slice(0, 12);
      status.textContent = matched.length ? matched.length + '件見つかりました' : '見つかりませんでした';
      if (!matched.length) {
        var suggested = suggestionsFor(needle);
        showChips(suggested.length ? suggested : TERMS, suggested.length ? 'もしかして' : 'よく探される項目');
      }
      matched.forEach(function (entry) {
        var item = document.createElement('li');
        var link = document.createElement('a');
        link.href = entry.page + (entry.anchor ? '#' + entry.anchor : '');
        var page = document.createElement('span');
        page.className = 'sc-search-result-page';
        page.textContent = entry.pageTitle;
        var title = document.createElement('span');
        title.className = 'sc-search-result-title';
        title.textContent = entry.title;
        var excerpt = document.createElement('span');
        excerpt.className = 'sc-search-result-text';
        excerpt.textContent = snippet(entry.text, needle);
        link.appendChild(page);
        link.appendChild(title);
        link.appendChild(excerpt);
        link.addEventListener('click', function () { toggleSearch(false); });
        item.appendChild(link);
        results.appendChild(item);
      });
    }

    var debounce = null;
    input.addEventListener('input', function () {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(function () {
        var needle = normalize(input.value.trim());
        if (!needle) {
          results.textContent = '';
          status.textContent = '';
          showChips(TERMS, 'よく探される項目');
          return;
        }
        loadIndex().then(function (entries) { render(entries, needle); });
      }, 120);
    });
    panel.querySelector('.sc-search-form').addEventListener('submit', function (event) {
      event.preventDefault();
    });

    searchFab.addEventListener('click', function () { toggleSearch(); });
    shareFab.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: shareTitle, url: shareUrl }).catch(function () {});
      } else {
        toggleShare();
      }
    });
    sharePanel.querySelector('.sc-share-copy').addEventListener('click', function () {
      var button = this;
      var label = button.textContent;
      var done = function () {
        button.textContent = 'コピーしました';
        window.setTimeout(function () { button.textContent = label; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(done, done);
      } else {
        var area = document.createElement('textarea');
        area.value = shareUrl;
        document.body.appendChild(area);
        area.select();
        try { document.execCommand('copy'); } catch (error) { /* noop */ }
        area.remove();
        done();
      }
    });

    document.addEventListener('click', function (event) {
      [ [panel, searchFab, toggleSearch], [sharePanel, shareFab, toggleShare] ].forEach(function (pair) {
        var p = pair[0], f = pair[1], t = pair[2];
        if (p.hidden) return;
        var path = event.composedPath ? event.composedPath() : [];
        if (path.indexOf(p) !== -1 || path.indexOf(f) !== -1) return;
        if (p.contains(event.target) || f.contains(event.target)) return;
        t(false);
      });
    });
    panel.querySelector('.sc-search-close').addEventListener('click', function () { toggleSearch(false); });
    sharePanel.querySelector('.sc-share-close').addEventListener('click', function () { toggleShare(false); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (!panel.hidden) toggleSearch(false);
        if (!sharePanel.hidden) toggleShare(false);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
