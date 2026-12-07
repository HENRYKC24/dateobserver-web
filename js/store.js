// Which store each visitor sees: Google Play on Android, the App Store on
// iPhone and iPad, both on a computer. Loaded (without defer) in the <head>
// of every page that names a store, before the page's own scripts.
//
// When Apple has approved DateObserver, set LIVE to true: iPhones then go
// straight to the App Store, and its buttons link there. Until then an
// iPhone sees "Coming soon to the App Store".
(function () {
  var LIVE = false;
  var ua = navigator.userAgent || '';
  var ios =
    /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = !ios && /Android/i.test(ua);
  var platform = ios ? 'ios' : android ? 'android' : 'desktop';

  // The words that change with the store, by platform. A page writes the
  // computer's wording (both stores) in the element, so it reads right
  // without JavaScript too.
  var WORDS = {
    store: {
      android: 'Google Play',
      ios: 'the App Store',
      desktop: 'Google Play or the App Store',
    },
    Store: {
      android: 'Google Play',
      ios: 'The App Store',
      desktop: 'Google Play or the App Store',
    },
    account: {
      android: 'Google account',
      ios: 'Apple Account',
      desktop: 'Google account (on iPhone, Apple Account)',
    },
  };

  window.STORE = {
    LIVE: LIVE,
    ios: ios,
    android: android,
    platform: platform,
    PLAY: 'https://play.google.com/store/apps/details?id=com.dateobserver',
    APP_STORE: 'https://apps.apple.com/app/id6837894632',
  };

  // data-show="android ios-live desktop": shown only where one of the
  // tokens matches (a platform, or a platform with -live / -soon).
  // data-store="store|Store|account": its words for this platform.
  function apply() {
    var tokens = [platform, platform + (LIVE ? '-live' : '-soon')];
    var shown = document.querySelectorAll('[data-show]');
    for (var i = 0; i < shown.length; i++) {
      var want = shown[i].getAttribute('data-show').split(/\s+/);
      var match = false;
      for (var j = 0; j < want.length; j++) {
        if (tokens.indexOf(want[j]) !== -1) {
          match = true;
        }
      }
      shown[i].hidden = !match;
    }
    var words = document.querySelectorAll('[data-store]');
    for (var k = 0; k < words.length; k++) {
      var w = WORDS[words[k].getAttribute('data-store')];
      if (w) {
        words[k].textContent = w[platform];
      }
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply);
  } else {
    apply();
  }
})();
