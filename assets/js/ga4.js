// Keep preview and local traffic out of the HUB production stream.
(function () {
  if (location.hostname !== 'hub.iscuba.online' || window.__hubGA4) return;
  window.__hubGA4 = true;

  const id = 'G-L4FJQ35R7K';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  // GA4 sends the initial page_view automatically.
  window.gtag('config', id);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(tag);
})();
