const dialog = document.getElementById('lightbox');
if (dialog && typeof dialog.showModal === 'function') {
  const avif = dialog.querySelector('.lightbox-avif');
  const webp = dialog.querySelector('.lightbox-webp');
  const img = dialog.querySelector('.lightbox-img');
  const caption = dialog.querySelector('.lightbox-caption');
  const closeBtn = dialog.querySelector('.lightbox-close');
  let activeTrigger = null;

  const largestFromSrcSet = (el) => {
    const raw = el?.getAttribute('srcset') || '';
    const last = raw.split(',').pop()?.trim().split(/\s+/)[0];
    return last || '';
  };

  const open = (trigger) => {
    const thumb = trigger.querySelector('img');
    if (!thumb) return;
    activeTrigger = trigger;
    avif.setAttribute('srcset', largestFromSrcSet(trigger.querySelector('source[type="image/avif"]')));
    webp.setAttribute('srcset', largestFromSrcSet(trigger.querySelector('source[type="image/webp"]')));
    img.src = thumb.currentSrc || thumb.src;
    img.alt = thumb.alt || '';
    const text = trigger.dataset.caption || thumb.alt || '';
    caption.textContent = text;
    caption.hidden = !text;
    dialog.showModal();
    closeBtn.focus();
  };

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.photo-trigger');
    if (trigger) open(trigger);
  });

  closeBtn.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => {
    if (activeTrigger) {
      activeTrigger.focus();
      activeTrigger = null;
    }
  });
}
