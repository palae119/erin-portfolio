(() => {
  const dialog = document.querySelector('dialog');
  let opener;
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const [index, entry] of entries.entries()) {
        if (!entry.isIntersecting) continue;
        entry.target.animate([{opacity:.7,transform:'translateY(10px)'}, {opacity:1,transform:'translateY(0)'}], {duration:460,delay:Math.min(index,3)*40,easing:'cubic-bezier(.22,.68,.2,1)'});
        reveal.unobserve(entry.target);
      }
    });
    document.querySelectorAll('.piece, .board, .section-head, .facts section, .portrait-stamp').forEach(item => reveal.observe(item));
    const stack = document.querySelector('.cover-collage');
    stack?.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const bounds = stack.getBoundingClientRect();
      stack.style.transform = 'translate(' + (event.clientX - bounds.left - bounds.width / 2) * 0.015 + 'px,' + (event.clientY - bounds.top - bounds.height / 2) * 0.015 + 'px)';
    });
    stack?.addEventListener('pointerleave', () => { stack.style.transform = ''; });
  }
  document.addEventListener('click', event => {
    const target = event.target.closest('button,a');
    if (!target) return;
    if (target.hasAttribute('data-filter')) {
      const selected = target.dataset.filter;
      let visible = 0;
      document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button === target)));
      document.querySelectorAll('[data-category]').forEach(card => {
        card.hidden = selected !== 'All' && card.dataset.category !== selected;
        if (!card.hidden) visible++;
      });
      document.querySelector('.count').textContent = visible + (visible === 1 ? ' project' : ' projects');
    }
    if (target.hasAttribute('data-enlarge') && dialog && typeof dialog.showModal === 'function' && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault();
      opener = target;
      const image = dialog.querySelector('img');
      image.src = target.href;
      image.alt = target.querySelector('img').alt;
      dialog.querySelector('p').textContent = image.alt;
      dialog.showModal();
    }
    if (target.hasAttribute('data-close')) dialog?.close();
  });
  dialog?.addEventListener('close', () => opener?.focus());
})();
