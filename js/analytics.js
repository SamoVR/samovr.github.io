// Google Analytics, loaded only after the visitor accepts it in the consent bar.
// The choice is kept in localStorage; "Cookie settings" in the footer reopens the bar.
(() => {
  const ID = 'G-58653TNZE3', KEY = 'analytics-consent';
  const bar = document.getElementById('consent');
  // storage can be blocked by the browser: then nothing loads until the visitor accepts on that page
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = v => { try { localStorage.setItem(KEY, v); } catch {} };
  let loaded = false;

  function load() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function stop() {
    window['ga-disable-' + ID] = true;
    document.cookie.split('; ').map(c => c.split('=')[0]).filter(n => /^_ga(_|$)/.test(n)).forEach(n => {
      document.cookie = `${n}=; Max-Age=0; path=/`;
      document.cookie = `${n}=; Max-Age=0; path=/; domain=${location.hostname}`;
    });
  }

  function choose(yes) {
    save(yes ? 'yes' : 'no');
    bar.hidden = true;
    if (yes) load(); else stop();
  }

  document.getElementById('consent-yes').addEventListener('click', () => choose(true));
  document.getElementById('consent-no').addEventListener('click', () => choose(false));
  document.getElementById('footer-cookies').addEventListener('click', () => {
    bar.hidden = false;
    document.getElementById('consent-no').focus();
  });

  const choice = read();
  if (choice === 'yes') load();
  else if (choice !== 'no') bar.hidden = false;
})();
