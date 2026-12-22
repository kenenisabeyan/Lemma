/**
 * Navigates to internal app routes, scrolls smoothly to in-page anchors (#id),
 * or triggers external links (https://, mailto:, tel:).
 */
export const handleCmsAction = (navigate, target, fallback = '/contact#contact-form') => {
  const dest = (target || fallback || '/').trim();
  if (/^(https?:\/\/|mailto:|tel:)/i.test(dest)) {
    if (dest.startsWith('http')) {
      window.open(dest, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = dest;
    }
    return;
  }
  if (dest.startsWith('#')) {
    const el = document.getElementById(dest.slice(1));
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
    return;
  }
  if (dest.includes('#') && window.location.pathname === dest.split('#')[0]) {
    const el = document.getElementById(dest.split('#')[1]);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      return;
    }
  }
  navigate(dest);
};

export const isExternalHref = (href) => /^(https?:\/\/|mailto:|tel:)/i.test(String(href || '').trim());
