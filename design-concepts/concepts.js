const concepts = [
  { id: 'editorial', title: 'Editorial', note: 'Warm paper, oversized serif type and a character portrait beside project rows.', headline: 'Software engineer.', intro: 'I build software, lift heavy, and share my walks with a Rottweiler.', art: 'duo', layout: 'rows' },
  { id: 'after-hours', title: 'After Hours', note: 'Dark blue, terminal green and three project tiles that float into view.', headline: 'I build\nsoftware.', intro: 'A few things I’ve built, where I’ve worked, and a bit of life outside the editor.', art: 'duo', layout: 'cards' },
  { id: 'field-notes', title: 'Field Notes', note: 'A quiet personal journal with a portrait and a chronological work list.', headline: 'Work & life.', intro: 'Software engineering, strength training, and walks with my Rottweiler.', art: 'companion', layout: 'rows' },
  { id: 'strength', title: 'Strength & Software', note: 'Bold type and a red accent, with the 180 kg bench press as a personal detail.', headline: 'Strength &\nsoftware.', intro: 'I’m a software engineer. Outside work, you’ll find me lifting or out with my Rottweiler.', art: 'duo', layout: 'cards' },
  { id: 'character', title: 'Character Profile', note: 'Classic RPG portrait framing alongside a straightforward professional bio.', headline: 'Meet the\nengineer.', intro: 'I write software, train for strength, and spend my downtime with my Rottweiler.', art: 'duo', layout: 'rows' },
  { id: 'collection', title: 'Project Collection', note: 'A cream-and-orange grid puts the clickable project objects right in the hero.', headline: 'Things I’ve\nbuilt.', intro: 'Selected projects and a little about the person behind them.', art: 'companion', layout: 'cards' },
  { id: 'blueprint', title: 'Blueprint', note: 'A technical grid, a pixel figure study and a table of work.', headline: 'Software,\nin practice.', intro: 'A portfolio of software projects, engineering experience, and life outside work.', art: 'duo', layout: 'rows' },
  { id: 'weekend', title: 'Weekend Walk', note: 'A soft green palette and a relaxed portrait with your dog.', headline: 'Life outside\nthe editor.', intro: 'I’m a software engineer. I lift, and this one makes sure I get outside.', art: 'companion', layout: 'cards' },
  { id: 'spectrum', title: 'High Contrast', note: 'A violet-and-lime split screen and large, numbered project rows.', headline: 'Software\nengineer.', intro: 'Selected projects, career experience, and the good company I keep off the clock.', art: 'duo', layout: 'rows' },
  { id: 'workbench', title: 'The Workbench', note: 'A project-first page with a smaller, permanent personal sidebar.', headline: 'Selected\nwork.', intro: 'A closer look at the software I build and the decisions behind it.', art: 'companion', layout: 'cards' },
];

const projects = [
  { title: 'Web application', type: 'Product engineering', detail: 'A sample project for comparing the layouts. This area can show the problem, your contribution, an image, and links to the live app or code.', icon: 'monitor' },
  { title: 'Developer tool', type: 'Engineering tools', detail: 'A sample project for a CLI, package, or internal tool. This area can show the workflow it improves and the main engineering decisions.', icon: 'terminal' },
  { title: 'Side project', type: 'Experiment', detail: 'A sample project for an idea explored outside work. This area can describe what you tried, what shipped, and what you learned.', icon: 'ball' },
];

const params = new URLSearchParams(location.search);
const app = document.querySelector('#app');
const concept = concepts.find(({ id }) => id === params.get('concept'));
const preview = params.has('preview');

function gallery() {
  app.innerHTML = `
    <div class="gallery">
      <header class="gallery-head">
        <p class="gallery-label">Portfolio design study</p>
        <h1>Ten ways to make it yours.</h1>
        <p>Explore ten homepage directions using original pixel art based on your photos. Open any concept to try its project cards and character.</p>
      </header>
      <div class="gallery-grid">
        ${concepts.map((item, index) => `
          <article class="gallery-card">
            <div class="mini" aria-hidden="true">
              <iframe src="?concept=${item.id}&preview" title="${item.title} preview" tabindex="-1" loading="${index < 4 ? 'eager' : 'lazy'}"></iframe>
            </div>
            <a href="?concept=${item.id}" class="gallery-link">
              <span class="gallery-number">${String(index + 1).padStart(2, '0')}</span>
              <div><h2>${item.title}</h2><p>${item.note}</p></div>
              <span aria-hidden="true">↗</span>
            </a>
          </article>`).join('')}
      </div>
    </div>`;
  const observer = new ResizeObserver(entries => {
    for (const { target, contentRect } of entries) {
      target.style.setProperty('--mini-scale', contentRect.width / 1120);
    }
  });
  document.querySelectorAll('.mini').forEach(element => observer.observe(element));
}

function render(item) {
  document.body.className = `site ${item.id}${preview ? ' preview' : ''}`;
  document.title = `${item.title} — Portfolio Concept`;
  const index = concepts.indexOf(item);
  const title = item.headline.replace('\n', '<br>');
  const work = `
    <section class="work" id="work" aria-labelledby="work-heading">
      <div class="section-line"><h2 id="work-heading">Selected projects</h2><span>Sample content</span></div>
      <div class="projects ${item.layout}">
      ${projects.map((project, i) => `
        <button type="button" class="project" data-project="${i}">
          <span class="project-icon ${project.icon}" aria-hidden="true"></span>
          <span class="project-text"><span>${project.type}</span><strong>${project.title}</strong></span>
          <span class="project-arrow" aria-hidden="true">↗</span>
        </button>`).join('')}
      </div>
    </section>`;
  app.innerHTML = `
    ${preview ? '' : `<aside class="concept-bar"><a href="./index.html">← All concepts</a><span>${index + 1} / 10 · ${item.title}</span><a href="?concept=${concepts[(index + 1) % concepts.length].id}">Next concept →</a></aside>`}
    <div class="site-shell">
      <header class="site-header">
        <a class="wordmark" href="#top"><span aria-hidden="true">▦</span> Portfolio</a>
        <nav aria-label="Portfolio"><a href="#work">Projects</a><a href="#experience">Experience</a><button type="button" data-about>About</button></nav>
      </header>
      <div class="composition" id="top">
        <section class="hero" aria-labelledby="hero-heading">
          <div class="intro">
            ${item.id === 'strength' ? '<p class="lift">180 kg bench press</p>' : ''}
            <h1 id="hero-heading">${title}</h1>
            <p>${item.intro}</p>
            <a class="primary" href="#work">View projects <span aria-hidden="true">↘</span></a>
          </div>
          <button class="character-art" type="button" data-about aria-label="About me">
            <img src="assets/${item.art}.png" alt="Pixel art of a curly-haired software engineer with his black-and-tan Rottweiler">
            <span class="character-label">About me ↗</span>
          </button>
        </section>
        ${work}
      </div>
      <section id="experience" class="experience" aria-labelledby="experience-heading">
        <div class="section-line"><h2 id="experience-heading">Experience</h2><span>Sample content</span></div>
        <p>Add your roles, dates, and what you delivered at each company.</p>
      </section>
      <footer class="site-footer"><button type="button" data-about>About me ↗</button><a href="#top">Back to top ↑</a></footer>
    </div>
    <dialog aria-labelledby="detail-title">
      <form method="dialog"><button class="close" aria-label="Close">×</button></form>
      <p class="detail-type"></p>
      <h2 id="detail-title"></h2>
      <p class="detail-copy"></p>
    </dialog>`;
  const dialog = document.querySelector('dialog');
  function openDetail(type, heading, copy) {
    dialog.querySelector('.detail-type').textContent = type;
    dialog.querySelector('#detail-title').textContent = heading;
    dialog.querySelector('.detail-copy').textContent = copy;
    dialog.showModal();
  }
  document.querySelectorAll('[data-about]').forEach(button => button.addEventListener('click', () => {
    openDetail('Off the clock', 'About me', 'I’m a software engineer, a regular at the gym, and a Rottweiler owner. My bench press is 180 kg.');
  }));
  document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
    const { type, title: name, detail } = projects[Number(button.dataset.project)];
    openDetail(type, name, detail);
  }));
}

if (concept) render(concept);
else gallery();
