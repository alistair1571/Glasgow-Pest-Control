/* Google Tag Manager / GA4 and lead tracking.
   Loads the GTM container below. If GTM_CONTAINER_ID is empty it falls back to a plain GA4 Measurement ID ("G-...").
   While both are empty, nothing is loaded from Google and no cookies are set. */
(function () {
  'use strict';
  var GTM_CONTAINER_ID = 'GTM-TNCQKSXF';
  var GA4_MEASUREMENT_ID = '';
  var SITE_ID = 'glasgow_pest_control';
  var OPT_OUT_KEY = 'analyticsOptOut';

  var useGtm = /^GTM-[A-Z0-9]+$/.test(GTM_CONTAINER_ID);
  var useGa4 = !useGtm && /^G-[A-Z0-9]+$/.test(GA4_MEASUREMENT_ID);
  if ((!useGtm && !useGa4) || window.__ga4Loaded) return;
  window.__ga4Loaded = true;

  var optedOut = false;
  try { optedOut = localStorage.getItem(OPT_OUT_KEY) === '1'; } catch (e) {}

  /* Opt-out control on the privacy page */
  var box = document.getElementById('analytics-optout');
  if (box) {
    box.hidden = false;
    var button = box.querySelector('button');
    var label = function () { button.textContent = optedOut ? 'Turn analytics back on' : 'Turn analytics off'; };
    label();
    button.addEventListener('click', function () {
      optedOut = !optedOut;
      try { localStorage.setItem(OPT_OUT_KEY, optedOut ? '1' : '0'); } catch (e) {}
      if (useGa4) window['ga-disable-' + GA4_MEASUREMENT_ID] = optedOut;
      if (optedOut) {
        document.cookie.split(';').forEach(function (c) {
          var name = c.split('=')[0].trim();
          if (name.indexOf('_ga') !== 0) return;
          var gone = name + '=; Max-Age=0; path=/';
          document.cookie = gone;
          document.cookie = gone + '; domain=.' + location.hostname.replace(/^www\./, '');
        });
      }
      label();
      if (!optedOut) location.reload();
    });
  }
  if (optedOut) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  var tag = document.createElement('script');
  tag.async = true;
  if (useGtm) {
    /* GTM: the container holds the GA4 tags; site_id is exposed to it as a dataLayer variable */
    window.dataLayer.push({ site_id: SITE_ID });
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_CONTAINER_ID;
  } else {
    gtag('js', new Date());
    /* config sends the page view; site_id set here is attached to every event */
    gtag('config', GA4_MEASUREMENT_ID, { site_id: SITE_ID, allow_google_signals: false, allow_ad_personalization_signals: false });
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_MEASUREMENT_ID;
  }
  document.head.appendChild(tag);

  /* Only the values listed here are ever sent: no names, numbers, emails or messages typed by a visitor */
  function track(name, extra) {
    var params = { site_id: SITE_ID, page_location: location.href, page_title: document.title };
    for (var key in extra) params[key] = extra[key];
    if (useGtm) { params.event = name; window.dataLayer.push(params); }
    else gtag('event', name, params);
  }

  /* One delegated listener covers header, footer, menu, sticky bar and in-page links */
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (/^tel:/i.test(href)) track('phone_click', { link_url: href });
    else if (/^mailto:/i.test(href)) track('email_click');
  }, true);

  /* script.js raises this only after the form service accepts the request */
  document.addEventListener('lead:success', function (e) {
    var formId = e.target.getAttribute('id') || 'callback_form';
    track('lead_form_submit', { form_id: formId });
    track('callback_request', { form_id: formId });
  });
})();
