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
    calm();
    burst(yes ? yesBtn : noBtn, yes ? YES : NO, 10);
    bar.hidden = true;
    if (yes) load(); else stop();
  }

  // ── button reactions: emojis and shouts fly out on hover and on click ──
  const yesBtn = document.getElementById('consent-yes'), noBtn = document.getElementById('consent-no');
  const YES = { bits: ['✅', '✅', '🍪', '🎉', 'YES YES', 'YESSS'], color: 'var(--ok)' };
  const NO = { bits: ['❌', '❌', '😭', '💔', 'NOO', 'NOOOO'], color: 'var(--bad)' };
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const rand = (a, b) => a + Math.random() * (b - a);
  let timer = 0;

  function burst(btn, set, count) {
    if (still.matches) return;
    const r = btn.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      const bit = set.bits[Math.floor(Math.random() * set.bits.length)];
      el.className = 'consent-bit';
      el.setAttribute('aria-hidden', 'true');
      el.textContent = bit;
      if (/[A-Z]/.test(bit)) el.style.color = set.color;
      el.style.left = rand(r.left + 10, r.right - 10) + 'px';
      el.style.top = r.top + 'px';
      document.body.appendChild(el);
      const x = rand(-110, 110), y = rand(-230, -110), turn = rand(-35, 35);
      el.animate([
        { transform: 'translate(-50%,0) scale(.4)', opacity: 0 },
        { transform: `translate(calc(-50% + ${x * .5}px),${y * .6}px) rotate(${turn * .5}deg) scale(1.15)`, opacity: 1, offset: .3 },
        { opacity: 1, offset: .7 },
        { transform: `translate(calc(-50% + ${x}px),${y}px) rotate(${turn}deg) scale(.9)`, opacity: 0 }
      ], { duration: rand(900, 1500), easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => el.remove();
    }
  }
  function calm() { clearInterval(timer); }
  function react(btn, set) {
    btn.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return; // touch gets the burst on tap instead
      calm();
      burst(btn, set, 5);
      timer = setInterval(() => burst(btn, set, 2), 220);
    });
    btn.addEventListener('pointerleave', calm);
  }
  react(yesBtn, YES);
  react(noBtn, NO);

  yesBtn.addEventListener('click', () => choose(true));
  noBtn.addEventListener('click', () => choose(false));
  document.getElementById('footer-cookies').addEventListener('click', () => {
    bar.hidden = false;
    noBtn.focus();
  });

  const choice = read();
  if (choice === 'yes') load();
  else if (choice !== 'no') bar.hidden = false;
})();
