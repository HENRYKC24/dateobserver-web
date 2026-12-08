/* "What market day were you born on?" Same count as the app
   (components/utilities/getIgboMarketDay.js): 1 January 1970 was Nkwọ, and
   the Yoruba days on the same dates (marketDays.js, the Ifá calendar's
   order). A shared link (?d=1995-03-14) opens with the answer. */
(function () {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var CYCLE = ['nkwo', 'eke', 'orie', 'afor'];
  var IGBO = {eke: 'Eke', orie: 'Orie', afor: 'Afọ', nkwo: 'Nkwọ'};
  var YORUBA = {eke: 'Ọjọ́ Ọbàtálá', orie: 'Ọjọ́ Ifá', afor: 'Ọjọ́ Ògún', nkwo: 'Ọjọ́ Jàkúta'};
  var COLOUR = {eke: '#3D7BE6', orie: '#C2616B', afor: '#B98A0E', nkwo: '#5F9A33'};
  var SAYING = {
    eke: 'Eke, the first day of the four-day Igbo week (izu).',
    orie: 'Orie, the second day of the four-day Igbo week (izu).',
    afor: 'Afọ, the third day of the four-day Igbo week (izu).',
    nkwo: 'Nkwọ, the fourth and last day of the four-day Igbo week (izu).'
  };
  var marketOf = function (y, m, d) {
    var days = Math.round(Date.UTC(y, m, d) / 864e5);
    return CYCLE[((days % 4) + 4) % 4];
  };
  var $ = function (id) { return document.getElementById(id); };
  var dSel = $('d'), mSel = $('m'), yIn = $('y'), form = $('market-form');
  if (!form) return;
  for (var i = 1; i <= 31; i++) dSel.add(new Option(i, i));
  MONTHS.forEach(function (name, i) { mSel.add(new Option(name, i)); });
  var now = new Date();
  dSel.value = now.getDate();
  mSel.value = now.getMonth();

  var show = function (y, m, d, scroll) {
    var date = new Date(y, m, d);
    date.setFullYear(y);
    if (date.getMonth() !== m) { yIn.setCustomValidity('That date doesn’t exist'); yIn.reportValidity(); return; }
    yIn.setCustomValidity('');
    var k = marketOf(y, m, d);
    var label = WEEK[date.getDay()] + ' ' + d + ' ' + MONTHS[m] + ' ' + y;
    var box = $('result');
    box.style.background = 'linear-gradient(135deg, ' + COLOUR[k] + ' 0%, ' + COLOUR[k] + 'cc 100%)';
    $('born').textContent = label + ' was';
    $('big').textContent = IGBO[k];
    $('yoruba').textContent = 'In Yoruba: ' + YORUBA[k];
    $('meaning').textContent = SAYING[k];
    // The next birthday that falls on the same market day.
    var next = '';
    for (var yy = now.getFullYear(); yy < now.getFullYear() + 40; yy++) {
      var t = new Date(yy, m, d);
      if (t.getMonth() !== m || t < new Date(now.getFullYear(), now.getMonth(), now.getDate())) continue;
      if (marketOf(yy, m, d) === k) { next = yy; break; }
    }
    $('next').textContent = next
      ? 'Your birthday falls on ' + IGBO[k] + ' again on ' + WEEK[new Date(next, m, d).getDay()] + ' ' + d + ' ' + MONTHS[m] + ' ' + next + '. DateObserver can remind you.'
      : '';
    var url = location.origin + location.pathname + '?d=' + y + '-' + (m + 1) + '-' + d;
    var text = 'I was born on ' + IGBO[k] + ' (' + YORUBA[k] + ') 🎉 What market day were you born on? Find yours: ' + url;
    $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(text);
    $('copy').onclick = function () {
      var done = function () { $('copy').textContent = 'Copied ✓'; };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () {});
      else { window.prompt('Copy this link', url); }
    };
    box.hidden = false;
    box.classList.remove('pop');
    void box.offsetWidth;
    box.classList.add('pop');
    if (scroll) box.scrollIntoView({behavior: 'smooth', block: 'center'});
  };

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var y = parseInt(yIn.value, 10);
    if (!y) { yIn.focus(); yIn.setCustomValidity('Put in the year'); yIn.reportValidity(); return; }
    show(y, +mSel.value, +dSel.value, true);
    try { history.replaceState(null, '', '?d=' + y + '-' + (+mSel.value + 1) + '-' + dSel.value); } catch (e2) {}
  });
  yIn.addEventListener('input', function () { yIn.setCustomValidity(''); });

  var q = /[?&]d=(\d{1,4})-(\d{1,2})-(\d{1,2})/.exec(location.search);
  if (q) {
    yIn.value = q[1]; mSel.value = q[2] - 1; dSel.value = +q[3];
    show(+q[1], q[2] - 1, +q[3], false);
  }
})();
