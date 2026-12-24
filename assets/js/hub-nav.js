// Keep the same URL context and preference as the HUB language selector.
document.querySelectorAll('.hub-languages a').forEach(link => {
  link.search = location.search;
  link.hash = location.hash;
  link.addEventListener('click', () => {
    document.cookie = 'lang=' + link.hreflang + '; path=/; max-age=31536000';
  });
});

// Only campaign parameters belong on the return link, not Egypt-specific fragments.
const hubBack = document.querySelector('.hub-back');
if (hubBack) {
  const campaign = new URLSearchParams();
  new URLSearchParams(location.search).forEach((value, key) => {
    if (/^(utm_.+|fbclid)$/i.test(key)) campaign.append(key, value);
  });
  hubBack.search = campaign.toString();
}
