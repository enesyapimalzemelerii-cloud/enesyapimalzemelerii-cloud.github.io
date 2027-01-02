(function () {
  const id = 'G-M6QF3EFJ3N';
  const key = 'enes_analytics_consent';
  let started = false;

  function startAnalytics() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  function init() {
    const panel = document.createElement('div');
    panel.style.cssText = 'position:fixed;bottom:75px;left:12px;right:12px;max-width:600px;margin:auto;background:#252525;color:white;padding:18px;border-radius:12px;z-index:99999;font:14px Arial;box-shadow:0 4px 20px #0004;';
    panel.innerHTML = '<strong>Çerez tercihleri</strong><p>Web sitemizin kullanımını analiz etmek için Google Analytics kullanıyoruz. Analiz çerezlerini kabul veya reddedebilirsiniz.</p>';

    function button(text, action) {
      const b = document.createElement('button');
      b.textContent = text;
      b.style.cssText = 'padding:10px 15px;margin:5px;border:1px solid #aaa;border-radius:6px;background:white;color:#222;cursor:pointer;';
      b.onclick = action;
      panel.appendChild(b);
    }

    button('Kabul et', function () {
      localStorage.setItem(key, 'yes');
      panel.hidden = true;
      startAnalytics();
    });

    button('Reddet', function () {
      localStorage.setItem(key, 'no');
      window['ga-disable-' + id] = true;
      document.cookie.split(';').forEach(function(c) {
        const name = c.split('=')[0].trim();
        if (name === '_ga' || name.startsWith('_ga_')) {
          document.cookie = name + '=; Max-Age=0; path=/';
          document.cookie = name + '=; Max-Age=0; path=/; domain=enesyapimalzemeleri.com.tr';
        }
      });
      location.reload();
    });

    const preference = localStorage.getItem(key);
    panel.hidden = preference !== null;
    document.body.appendChild(panel);

    const settings = document.createElement('button');
    settings.textContent = 'Çerez tercihleri';
    settings.style.cssText = 'padding:8px;margin:10px;cursor:pointer;';
    settings.onclick = function () {
      panel.hidden = false;
    };
    (document.querySelector('footer') || document.body).appendChild(settings);

    if (preference === 'yes') startAnalytics();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
document.addEventListener('click', function (e) {
  const link = e.target.closest('a[href]');
  if (!link) return;
  if (localStorage.getItem('enes_analytics_consent') !== 'yes') return;
  if (typeof window.gtag !== 'function') return;

  const href = link.getAttribute('href');

  if (/wa\.me\/|api\.whatsapp\.com\/|whatsapp:\/\//i.test(href)) {
    window.gtag('event', 'whatsapp_click');
  } else if (/^mailto:/i.test(href)) {
    window.gtag('event', 'email_click');
  } else if (/^tel:/i.test(href)) {
    window.gtag('event', 'phone_click');
  } else if (/katalog[^/]*\.pdf(?:[?#]|$)/i.test(href)) {
    window.gtag('event', 'catalog_download');
  }
});
