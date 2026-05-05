/* form.js — Randevu formu → WhatsApp deep link */

(function () {
  'use strict';

  const DIYETISYEN_ADI = 'Dyt. Yusuf Meraler';
  const WHATSAPP_NO = '905348868666'; // wa.me formatı, başında + ve 0 yok

  const form = document.getElementById('appointmentForm');
  if (!form) return;

  const adInput = document.getElementById('ad');
  const telInput = document.getElementById('telefon');
  const emailInput = document.getElementById('eposta');
  const statusEl = document.getElementById('formStatus');

  function setStatus(msg, isError) {
    statusEl.textContent = msg;
    statusEl.style.color = isError ? '#E74C3C' : '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    setStatus('');

    if (!form.checkValidity()) {
      setStatus('Lütfen formdaki tüm alanları doğru şekilde doldurun.', true);
      form.reportValidity();
      return;
    }

    const ad = adInput.value.trim();
    const tel = telInput.value.trim();
    const eposta = emailInput.value.trim();

    const message =
      `Merhaba ${DIYETISYEN_ADI},\n` +
      `Randevu almak istiyorum.\n\n` +
      `Ad Soyad: ${ad}\n` +
      `Telefon: ${tel}\n` +
      `E-posta: ${eposta}`;

    const url = `https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(message)}`;

    setStatus('WhatsApp açılıyor...', false);
    window.open(url, '_blank', 'noopener');

    // Kullanıcı geri döndüğünde formu temizle (kısa gecikme ile)
    setTimeout(() => {
      form.reset();
      setStatus('');
    }, 2500);
  });
})();
