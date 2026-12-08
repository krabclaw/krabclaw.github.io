(() => {
  const search = document.getElementById('search');
  const results = document.getElementById('search-results');
  const sections = [...document.querySelectorAll('.doc-section')];
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const tocLinks = [...document.querySelectorAll('.toc a')];
  const index = sections.map(section => ({id: section.id, title: section.querySelector('h1,h2')?.textContent.trim() || section.id, text: `${section.dataset.search || ''} ${section.innerText}`.toLowerCase()}));
  function runSearch() {
    const query = search.value.trim().toLowerCase();
    results.innerHTML = '';
    if (!query) { results.hidden = true; return; }
    const matches = index.filter(item => item.text.includes(query)).slice(0, 7);
    if (!matches.length) results.innerHTML = '<div class="empty">No matches. Try another word.</div>';
    matches.forEach(item => {
      const a = document.createElement('a'); a.href = `#${item.id}`;
      const title = document.createElement('strong'); title.textContent = item.title;
      const hint = document.createElement('small'); hint.textContent = 'Jump to section';
      a.append(title, hint); a.addEventListener('click', () => { results.hidden = true; search.value = ''; }); results.append(a);
    });
    results.hidden = false;
  }
  search.addEventListener('input', runSearch);
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) { event.preventDefault(); search.focus(); }
    if (event.key === 'Escape') { search.value = ''; results.hidden = true; search.blur(); }
  });
  document.addEventListener('click', event => { if (!event.target.closest('.search-wrap')) results.hidden = true; });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      [...navLinks, ...tocLinks].forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
    });
  }, {rootMargin: '-18% 0px -68% 0px'});
  sections.forEach(section => observer.observe(section));
})();
