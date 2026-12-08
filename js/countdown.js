/* The next day off, counting down: on each country's holidays page
   (data-holidays on #next, from scripts/site-tools.js) and on the home
   page (which loads data/holidays/<CODE>.json for the visitor's country).
   window.DO_COUNTDOWN(box, list) with list [[iso, name, moon], …]. */
(function () {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var isoOf = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var dateOf = function (iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  var $ = function (box, id) { return box.querySelector('#' + id) || box.querySelector('.' + id); };

  window.DO_COUNTDOWN = function (box, list) {
    var today = isoOf(new Date());
    var next = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i][0] >= today) { next = list[i]; break; }
    }
    var count = $(box, 'next-count');
    if (!next) { box.hidden = true; return; }
    // Holidays on the same day are one day off: "Id el Kabir · Children's Day".
    var names = list.filter(function (h) { return h[0] === next[0]; });
    var moon = names.some(function (h) { return h[2]; });
    var when = dateOf(next[0]);
    $(box, 'next-name').textContent = names.map(function (h) { return h[1]; }).join(' · ');
    $(box, 'next-date').textContent = WEEK[when.getDay()] + ' ' + when.getDate() + ' ' + MONTHS[when.getMonth()] + ' ' + when.getFullYear() + (moon ? ' · 🌙 expected' : '');
    var note = $(box, 'next-moon');
    if (note) note.hidden = !moon;
    var row = document.querySelector('.hols li[data-iso="' + next[0] + '"]');
    if (row) row.classList.add('is-next');
    var tick = function () {
      if (next[0] === isoOf(new Date())) {
        count.innerHTML = '<div class="today-is">It’s today 🎉</div>';
        return;
      }
      var ms = when - new Date();
      var d = Math.floor(ms / 864e5);
      var h = Math.floor(ms / 36e5) % 24;
      var m = Math.floor(ms / 6e4) % 60;
      var s = Math.floor(ms / 1e3) % 60;
      count.innerHTML = [[d, d === 1 ? 'day' : 'days'], [h, 'hours'], [m, 'min'], [s, 'sec']]
        .map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; })
        .join('');
    };
    tick();
    setInterval(tick, 1000);
  };

  var box = document.getElementById('next');
  if (box && box.getAttribute('data-holidays')) {
    try {
      window.DO_COUNTDOWN(box, JSON.parse(box.getAttribute('data-holidays')));
    } catch (e) {}
  }
})();
