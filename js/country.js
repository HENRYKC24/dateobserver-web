/* The visitor's country, guessed without asking anything or sending
   anything anywhere: their time zone, else their browser's language
   region ("en-NG"). Nigeria when neither says. Used by the home page's countdown
   and the holidays index. window.DO_COUNTRY() -> "NG". */
(function () {
  // Time zones of the places most visitors come from (the rest fall back
  // to the language region, then Nigeria).
  var ZONES = {
    'Africa/Lagos': 'NG', 'Africa/Accra': 'GH', 'Africa/Nairobi': 'KE',
    'Africa/Johannesburg': 'ZA', 'Africa/Kampala': 'UG', 'Africa/Dar_es_Salaam': 'TZ',
    'Africa/Kigali': 'RW', 'Africa/Addis_Ababa': 'ET', 'Africa/Cairo': 'EG',
    'Africa/Casablanca': 'MA', 'Africa/Algiers': 'DZ', 'Africa/Tunis': 'TN',
    'Africa/Abidjan': 'CI', 'Africa/Dakar': 'SN', 'Africa/Douala': 'CM',
    'Africa/Lusaka': 'ZM', 'Africa/Harare': 'ZW', 'Africa/Kinshasa': 'CD',
    'Africa/Lome': 'TG', 'Africa/Porto-Novo': 'BJ', 'Africa/Freetown': 'SL',
    'Africa/Monrovia': 'LR', 'Africa/Banjul': 'GM', 'Africa/Maputo': 'MZ',
    'Africa/Windhoek': 'NA', 'Africa/Gaborone': 'BW', 'Africa/Khartoum': 'SD',
    'Europe/London': 'GB', 'Europe/Dublin': 'IE', 'Europe/Paris': 'FR',
    'Europe/Berlin': 'DE', 'Europe/Madrid': 'ES', 'Europe/Rome': 'IT',
    'Europe/Amsterdam': 'NL', 'Europe/Brussels': 'BE', 'Europe/Lisbon': 'PT',
    'Europe/Moscow': 'RU', 'Europe/Kiev': 'UA', 'Europe/Kyiv': 'UA',
    'Europe/Warsaw': 'PL', 'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO',
    'Europe/Zurich': 'CH', 'Europe/Vienna': 'AT', 'Europe/Istanbul': 'TR',
    'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US',
    'America/Los_Angeles': 'US', 'America/Phoenix': 'US', 'America/Anchorage': 'US',
    'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Mexico_City': 'MX',
    'America/Sao_Paulo': 'BR', 'America/Argentina/Buenos_Aires': 'AR',
    'America/Bogota': 'CO', 'America/Lima': 'PE', 'America/Santiago': 'CL',
    'America/Jamaica': 'JM', 'America/Port_of_Spain': 'TT',
    'Asia/Dubai': 'AE', 'Asia/Riyadh': 'SA', 'Asia/Qatar': 'QA', 'Asia/Kuwait': 'KW',
    'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'Asia/Karachi': 'PK',
    'Asia/Dhaka': 'BD', 'Asia/Shanghai': 'CN', 'Asia/Hong_Kong': 'HK',
    'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR', 'Asia/Singapore': 'SG',
    'Asia/Manila': 'PH', 'Asia/Jakarta': 'ID', 'Asia/Kuala_Lumpur': 'MY',
    'Asia/Bangkok': 'TH', 'Asia/Jerusalem': 'IL', 'Asia/Beirut': 'LB',
    'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU', 'Australia/Perth': 'AU',
    'Pacific/Auckland': 'NZ'
  };
  window.DO_COUNTRY = function () {
    try {
      // The time zone first: many phones in Nigeria are set to "en-GB" or
      // "en-US", but their zone is Africa/Lagos.
      var zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (ZONES[zone]) return ZONES[zone];
      var langs = navigator.languages || [navigator.language || ''];
      for (var i = 0; i < langs.length; i++) {
        var m = /[-_]([A-Za-z]{2})$/.exec(langs[i] || '');
        if (m) return m[1].toUpperCase();
      }
    } catch (e) {}
    return 'NG';
  };
})();
