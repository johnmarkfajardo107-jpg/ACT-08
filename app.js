(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  let activeCategory = 'all';
  const rows = [...document.querySelectorAll('#menu-items tr')];
  const search = document.querySelector('#menu-search');
  const noResults = document.querySelector('#no-results');
  const showMenu = () => {
    const query = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    rows.forEach(row => {
      const match = (activeCategory === 'all' || row.dataset.category === activeCategory)
        && row.dataset.name.includes(query);
      row.hidden = !match;
      if (match) visible++;
    });
    if (noResults) noResults.hidden = visible !== 0;
  };
  document.querySelectorAll('.filter-chip').forEach(button => button.addEventListener('click', () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('is-active', chip === button));
    showMenu();
  }));
  search?.addEventListener('input', showMenu);

  const toast = document.querySelector('#toast');
  let toastTimer;
  const notify = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  };
  document.querySelectorAll('.add-button').forEach(button => button.addEventListener('click', () => {
    const name = button.closest('tr')?.querySelector('.item-name')?.textContent;
    notify(`${name} added to your order.`);
  }));

  const video = document.querySelector('#cafe-video');
  const fileInput = document.querySelector('#video-file');
  let videoUrl = '';
  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file || !video) return;
    if (!file.type.startsWith('video/')) {
      notify('Choose a video file to play the café film.');
      fileInput.value = '';
      return;
    }
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    videoUrl = URL.createObjectURL(file);
    video.src = videoUrl;
    video.play().catch(() => notify('Your video is ready. Press play to watch.'));
    notify(`${file.name} is ready to play in this browser.`);
  });
  window.addEventListener('pagehide', () => { if (videoUrl) URL.revokeObjectURL(videoUrl); });
})();