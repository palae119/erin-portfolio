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
  const plates = Array.from(document.querySelectorAll('[data-enlarge]'));
  let current = 0;
  function showPlate(index) {
    current = (index + plates.length) % plates.length;
    const plate = plates[current];
    const image = dialog.querySelector('img');
    image.src = plate.href;
    image.alt = plate.querySelector('img').alt;
    dialog.querySelector('p').textContent = image.alt;
    dialog.querySelector('[data-position]').textContent = (current + 1) + ' / ' + plates.length;
    dialog.querySelector('.viewer-controls').hidden = plates.length < 2;
  }
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  function filterProjects(selected) {
    if (!filters.length) return;
    if (!filters.some(item => item.dataset.filter === selected)) selected = 'All';
    filters.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.filter === selected)));
    let total = 0;
    document.querySelectorAll('[data-category]').forEach(card => {
      card.hidden = selected !== 'All' && card.dataset.category !== selected;
      if (!card.hidden) total++;
    });
    document.querySelector('.count').textContent = total + (total === 1 ? ' project' : ' projects');
  }
  const readFilter = () => filterProjects(new URLSearchParams(location.search).get('category'));
  readFilter();
  window.addEventListener('popstate', readFilter);
  document.addEventListener('click', async event => {
    const target = event.target.closest('button,a');
    if (!target) return;
    if (target.hasAttribute('data-filter')) {
      const selected = target.dataset.filter;
      filterProjects(selected);
      if (location.protocol !== 'file:') {
        const url = new URL(location.href);
        if (selected === 'All') url.searchParams.delete('category');
        else url.searchParams.set('category', selected);
        if (url.href !== location.href) history.pushState(null, '', url);
      }
    }
    if (target.hasAttribute('data-enlarge') && dialog?.showModal && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault();
      opener = target;
      showPlate(plates.indexOf(target));
      dialog.showModal();
    }
    if (target.hasAttribute('data-close')) dialog?.close();
    if (target.hasAttribute('data-step')) showPlate(current + Number(target.dataset.step));
    if (target.hasAttribute('data-copy-email')) {
      const status = document.querySelector('.copy-status');
      try {
        await navigator.clipboard.writeText(target.dataset.copyEmail);
        status.textContent = 'Email address copied.';
      } catch {
        const selection = getSelection();
        const range = document.createRange();
        range.selectNodeContents(document.querySelector('.email'));
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Select Copy to copy the highlighted email address.';
      }
    }
  });
  dialog?.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key) || plates.length < 2) return;
    event.preventDefault();
    showPlate(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  dialog?.addEventListener('close', () => opener?.focus());
})();