// Forward campaign tags to the packing list, Egypt guides and booking site.
(function () {
  const params = new URLSearchParams(location.search);
  const campaign = Array.from(params).filter(([key]) => /^(utm_.+|fbclid)$/i.test(key));
  if (!campaign.length) return;

  document.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.href);
    const library = url.origin === location.origin && /^\/[a-z]{2}\/(packing-list|egypt(?:\/routes)?)\/$/.test(url.pathname);
    if (!library && url.origin !== 'https://egypt.iscuba.online') return;
    campaign.forEach(([key, value]) => {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    });
    link.href = url.href;
  });
})();
