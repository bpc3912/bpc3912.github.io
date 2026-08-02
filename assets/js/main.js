(function () {
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var lists = document.querySelectorAll('[data-post-list]');
  if (!lists.length) return;

  function emptyMessage(list, text) {
    var li = document.createElement('li');
    li.className = 'muted';
    li.textContent = text;
    list.appendChild(li);
  }

  fetch('/assets/data/posts.json', { cache: 'no-store' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      var posts = (data.posts || []).slice().sort(function (a, b) {
        return b.date.localeCompare(a.date);
      });
      lists.forEach(function (list) {
        var mode = list.getAttribute('data-post-list');
        var items = mode === 'latest' ? posts.slice(0, 3) : posts.filter(function (p) {
          return p.category === mode;
        });
        if (!items.length) {
          emptyMessage(list, '还没有文章，敬请期待。');
          return;
        }
        items.forEach(function (p) {
          var li = document.createElement('li');
          li.className = 'post-item';

          var a = document.createElement('a');
          a.className = 'post-title';
          a.href = p.url;
          a.textContent = p.title;
          li.appendChild(a);

          if (p.example) {
            var badge = document.createElement('span');
            badge.className = 'badge';
            badge.textContent = '示例';
            li.appendChild(badge);
          }

          if (p.excerpt) {
            var ex = document.createElement('p');
            ex.className = 'post-excerpt';
            ex.textContent = p.excerpt;
            li.appendChild(ex);
          }

          var time = document.createElement('time');
          time.dateTime = p.date;
          time.textContent = p.date;
          li.appendChild(time);

          list.appendChild(li);
        });
      });
    })
    .catch(function () {
      lists.forEach(function (list) {
        emptyMessage(list, '文章列表加载失败。');
      });
    });
})();
