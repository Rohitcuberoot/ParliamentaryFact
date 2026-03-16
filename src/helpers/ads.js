export const DEFAULT_AD_WHATSAPP_NUMBER = '8800183184';

export const normalizeWhatsAppNumber = (phoneNumber) => {
  const digitsOnly = String(phoneNumber ?? '').replace(/\D/g, '');
  if (!digitsOnly) return '';
  return digitsOnly.length === 10 ? `91${digitsOnly}` : digitsOnly;
};

export const buildWhatsAppLink = (phoneNumber, text) => {
  const normalized = normalizeWhatsAppNumber(phoneNumber);
  if (!normalized) return '';
  const base = `https://wa.me/${normalized}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

export const openInNewTab = (url) => {
  if (!url) return;
  window.open(url, '_blank', 'noopener,noreferrer');
};

export const getAdWhatsAppNumber = () =>
  import.meta.env.VITE_AD_WHATSAPP_NUMBER ||
  import.meta.env.VITE_AD_LEFT_WHATSAPP_NUMBER ||
  import.meta.env.VITE_AD_RIGHT_WHATSAPP_NUMBER ||
  DEFAULT_AD_WHATSAPP_NUMBER;

export const openAdWhatsApp = (text) => {
  const url =
    buildWhatsAppLink(getAdWhatsAppNumber(), text) ||
    buildWhatsAppLink(DEFAULT_AD_WHATSAPP_NUMBER, text);
  openInNewTab(url);
};
