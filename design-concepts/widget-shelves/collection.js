// Use the original buttons and the site's widget handlers for every project.
(() => {
  const section = home.querySelector('.home-projects');
  const links = section.querySelector('.project-links');
  const heading = section.querySelector('h2');
  const contactSlot = document.createElement('div');
  contactSlot.className = 'hotspots contact-slot';
  contactSlot.append(home.querySelector('.mail'));
  section.dataset.view = 'shelf';
  section.prepend(document.getElementById('bookends').content.cloneNode(true));
  section.append(contactSlot, document.getElementById('shelf-controls').content.cloneNode(true));
  const seeAll = section.querySelector('.open-library');
  heading.removeAttribute('data-copy');

  function localize() {
    const pl = document.documentElement.lang === 'pl';
    const recent = pl ? 'Ostatnie projekty' : 'Recent projects';
    section.querySelector('.recent-note').textContent = recent;
    heading.textContent = recent;
    seeAll.textContent = pl ? 'Zobacz wszystkie projekty' : 'See all projects';
  }

  localize();
  document.addEventListener('portfolio-language', localize);
  const items = [...links.querySelectorAll('button[data-go]')];
  createDirectory(items, seeAll);
  items.slice(3).forEach(item => item.hidden = true);
})();
