# dateobserver.app

The website of DateObserver: the app's page, a page for every day of the
year with a calendar, calendars to subscribe to, the privacy policy, and
the pages shared reminders and lists open.

Most of it is built from the app's own code, in the app's repository:

- `node scripts/day-pages.js <this folder>/days`: the day pages and the calendar
- `node scripts/site-tools.js <this folder>`: holidays/ (every country's public holidays, with a countdown), market-day/ (what market day were you born on?) and data/ (what the home page's live "Today" and countdown read)
- `node scripts/calendars.js <this folder>/calendars <my-portfolio>/dateobserver/calendars`: the .ics calendars
- `python3 docs/legal/build-privacy-page.py <this folder>`: the privacy page
- `node scripts/translate-observances.js <lang> <this folder>`: the language packs in names/

The header, footer and sitemap come from `my-portfolio/scripts/site-chrome.js`
(both sites share them). Hosted on GitHub Pages; the address is in CNAME.
