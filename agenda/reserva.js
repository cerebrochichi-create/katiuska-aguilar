/* Calendly is loaded only on this separate page, after the real owner setup is verified. */
(() => {
  const config = window.KATIUSKA_BOOKING;
  const host = document.getElementById('booking-widget');
  const status = document.getElementById('booking-status');
  if (!host || !config || !config.enabled || !config.ownerAccountVerified ||
      !config.googleCalendarConnected || !config.googleMeetConfigured || !config.availabilityApproved) return;
  let url;
  try { url = new URL(config.bookingUrl); } catch { return; }
  if (url.protocol !== 'https:' || url.hostname !== 'calendly.com' || url.port ||
      url.username || url.password || url.pathname.split('/').filter(Boolean).length !== 2) return;
  let redirected = false;
  window.addEventListener('message', event => {
    if (redirected || event.origin !== 'https://calendly.com' ||
        event.data?.event !== 'calendly.event_scheduled') return;
    const iframe = host.querySelector('iframe');
    if (!iframe || event.source !== iframe.contentWindow) return;
    try { if (new URL(iframe.src).origin !== 'https://calendly.com') return; } catch { return; }
    const scheduled = event.data.payload?.event?.uri;
    const invitee = event.data.payload?.invitee?.uri;
    const eventMatch = typeof scheduled === 'string' && scheduled.match(/^https:\/\/api\.calendly\.com\/scheduled_events\/([A-Za-z0-9-]+)$/);
    const inviteeMatch = typeof invitee === 'string' && invitee.match(/^https:\/\/api\.calendly\.com\/(?:api\/v2\/)?scheduled_events\/([A-Za-z0-9-]+)\/invitees\/[A-Za-z0-9-]+$/);
    if (!eventMatch || !inviteeMatch || eventMatch[1] !== inviteeMatch[1]) return;
    redirected = true;
    // The neutral thank-you page does not turn a client signal into payment or server-side verification.
    window.location.assign('/katiuska-aguilar/agenda/gracias/');
  });
  const script = document.createElement('script');
  script.src = 'https://assets.calendly.com/assets/external/widget.js';
  script.async = true;
  script.onload = () => {
    if (!window.Calendly?.initInlineWidget) return;
    host.hidden = false;
    window.Calendly.initInlineWidget({ url: url.href, parentElement: host });
    status.hidden = true;
    document.getElementById('contenido').dataset.bookingState = 'provider-widget';
  };
  script.onerror = () => { status.textContent = 'No se pudo cargar la agenda. Contacta a Katiuska por WhatsApp para coordinar tu consulta.'; };
  document.head.appendChild(script);
})();
