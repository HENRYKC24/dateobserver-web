// The user guide's two editions: Android and iPhone (their own pictures).
// The visitor's phone is chosen first; the buttons switch. Written by
// scripts/guide-pages.js in the app's repository, beside the downloads.
(function () {
  var ua = navigator.userAgent || '';
  var ios =
    /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var buttons = document.querySelectorAll('.edition-switch [data-edition]');
  var sets = document.querySelectorAll('.guide-downloads[data-for]');
  var show = function (edition) {
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute('data-edition') === edition;
      buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    for (var j = 0; j < sets.length; j++) {
      sets[j].hidden = sets[j].getAttribute('data-for') !== edition;
    }
  };
  for (var k = 0; k < buttons.length; k++) {
    buttons[k].addEventListener('click', function () {
      show(this.getAttribute('data-edition'));
    });
  }
  show(ios ? 'iphone' : 'android');
})();
