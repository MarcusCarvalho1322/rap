(function () {
  'use strict';

  window.dataLayer = window.dataLayer || [];

  document.addEventListener('click', function (event) {
    const link = event.target.closest('a[data-track="checkout"]');
    if (!link) return;

    const payload = {
      event: 'rap_checkout_click',
      tier: link.getAttribute('data-tier') || '',
      value: Number(link.getAttribute('data-value') || 0),
      href: link.getAttribute('href') || ''
    };

    window.dataLayer.push(payload);
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'begin_checkout', payload);
    }
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', { value: payload.value, currency: 'BRL', content_name: payload.tier });
    }
  });
})();
