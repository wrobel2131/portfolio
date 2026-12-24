(() => {
  const panel = document.querySelector('.directory');
  const tools = document.querySelector('.directory-tools');
  const options = [...tools.querySelectorAll('[data-layout]')];
  const count = tools.querySelector('select');
  const collapse = tools.querySelector('.hide-stage');
  const params = new URLSearchParams(location.search);
  const picks = (params.get('picks') || '1,2,3').split(',').map(Number);
  const samples = [...document.querySelectorAll('.project-links .shelf-example img')];
  const homeLink = panel.querySelector('.index-home');
  let view = options.find(b => b.dataset.layout === params.get('view'))?.dataset.layout || 'library';
  if ([...count.options].some(option => option.value === params.get('count'))) count.value = params.get('count');

  function updateURL() {
    const url = new URL(location.href);
    url.searchParams.set('view', view);
    url.searchParams.set('count', count.value);
    if (location.protocol !== 'file:') history.replaceState(null, '', url);
    const back = new URL('index.html', location.href);
    back.search = url.search;
    homeLink.href = back.href;
  }

  function render() {
    const pl = document.documentElement.lang === 'pl';
    const labels = pl ? ['Regał', 'Galeria', 'Lista'] : ['Library', 'Gallery', 'List'];
    const pageTitle = portfolioPreferences.translate('My Projects');
    document.title = pageTitle + ' · Dawid Wróbel';
    tools.setAttribute('aria-label', pl ? 'Podgląd projektów' : 'Project preview');
    tools.querySelector('.scenes').setAttribute('aria-label', pl ? 'Układ' : 'Layout');
    tools.querySelector('.sizing span').textContent = pl ? 'Projekty' : 'Projects';
    count.setAttribute('aria-label', pl ? 'Liczba projektów' : 'Number of projects');
    options.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(button.dataset.layout === view));
      button.querySelector('span').textContent = labels[i];
      button.title = labels[i] + ' (' + (i + 1) + ')';
    });
    for (const back of document.querySelectorAll('.project-case .project-bar [data-go="0"]')) {
      back.textContent = pl ? '← Projekty' : '← Projects';
    }
    const items = Array.from({length: Number(count.value)}, (_, i) => {
      const project = projects[i];
      const translate = portfolioPreferences.translate;
      const featured = params.get('mode') !== 'paged' && picks.includes(i + 1);
      if (project) return {
        name: project.title, category: translate(project.category), logo: project.logo,
        image: translate(project.media.poster ?? project.media.src),
        sides: project.media.sides?.map(translate), sample: false, featured,
      };
      return {
        name: (pl ? 'Przykład ' : 'Sample ') + String(i + 1).padStart(2, '0'),
        logo: samples[i - projects.length].src, image: null, featured,
        category: pl ? 'Miejsce na projekt' : 'Future project', sample: true,
      };
    });
    renderProjectIndex(panel.querySelector('.project-index'), items, view, pl, index => {
      if (items[index].sample) showExample(items[index].name, items[index].logo);
      else {
        panel.querySelector('[data-index="' + index + '"]').focus({preventScroll:true});
        navigateTo(index + 1);
      }
    });
    updateURL();
    updateToggle();
  }

  function updateToggle() {
    const pl = document.documentElement.lang === 'pl';
    const hidden = tools.classList.contains('compact');
    collapse.title = (hidden ? (pl ? 'Pokaż pasek' : 'Show controls') : (pl ? 'Ukryj pasek' : 'Hide controls')) + ' (H)';
    collapse.setAttribute('aria-label', collapse.title);
    collapse.setAttribute('aria-expanded', String(!hidden));
  }
  collapse.addEventListener('click', () => {
    tools.classList.toggle('compact');
    collapse.focus();
    updateToggle();
  });
  options.forEach(option => option.addEventListener('click', () => {
    view = option.dataset.layout;
    panel.scrollTop = 0;
    render();
  }));
  document.addEventListener('keydown', e => {
    if (home.inert || e.target === count || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
    if (/^[123]$/.test(e.key)) options[Number(e.key) - 1].click();
    if (e.key === 'h') collapse.click();
  });
  count.addEventListener('change', render);
  document.addEventListener('portfolio-language', render);
  render();
})();
