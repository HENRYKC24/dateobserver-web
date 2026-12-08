/* The home page's live parts: today (its Igbo market day and what the
   world observes, from data/days.json) and the visitor's next day off
   counting down (data/holidays/<CODE>.json, the country from
   js/country.js; Nigeria when there's no page for theirs). Both files are
   written by the app repo's scripts/site-tools.js. */
(function () {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var CYCLE = ['Nkwọ', 'Eke', 'Orie', 'Afọ'];
  var COLOUR = {'Eke': '#3D7BE6', 'Orie': '#C2616B', 'Afọ': '#B98A0E', 'Nkwọ': '#5F9A33'};
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var now = new Date();
  var iso = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  var $ = function (id) { return document.getElementById(id); };
  var get = function (url) {
    return fetch(url).then(function (r) { if (!r.ok) throw r; return r.json(); });
  };

  // Today
  var market = CYCLE[((Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5) % 4) + 4) % 4];
  $('today-date').textContent = WEEK[now.getDay()] + ' ' + now.getDate() + ' ' + MONTHS[now.getMonth()];
  $('today-market').innerHTML = '<span class="market-chip" style="background:' + COLOUR[market] + '">' + market + '</span> Igbo market day';
  $('today-more').href = './days/' + MONTHS[now.getMonth()].toLowerCase() + '-' + now.getDate() + '/';
  get('data/days.json').then(function (days) {
    var day = days[iso];
    if (!day) return;
    var list = $('today-list');
    day[1].forEach(function (name) {
      var li = document.createElement('li');
      li.textContent = name;
      list.appendChild(li);
    });
    if (day[0] > day[1].length) {
      $('today-more').textContent = 'See all ' + day[0] + ' days observed today ›';
    }
  }).catch(function () {});

  // The next day off where they are
  var code = (window.DO_COUNTRY && window.DO_COUNTRY()) || 'NG';
  var show = function (data) {
    $('next-where').textContent = 'Next day off in ' + data.name;
    $('next-more').href = './' + data.page;
    $('next-more').textContent = 'Every holiday in ' + data.name + ' ›';
    window.DO_COUNTDOWN($('next'), data.off);
  };
  get('data/holidays/' + code + '.json').then(show).catch(function () {
    return get('data/holidays/NG.json').then(show);
  }).catch(function () { $('next').hidden = true; });
})();
