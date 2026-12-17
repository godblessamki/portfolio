import { EDUCATION, PROJECTS, PROJECT_CATEGORIES, SKILLS } from './portfolioData.js';
import { filterProjects } from './portfolioLogic.js';
import { PROJECT_ART } from './projectArt.js';
import { initScene } from './scene.js';

const escapeHtml = (text) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const listItems = (items) => items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const panel = document.getElementById('mobile-nav');

  const setOpen = (open) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  };

  toggle.addEventListener('click', () => setOpen(panel.hidden));
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/** Mark the nav link of the section currently in the middle of the screen. */
function initActiveNav() {
  const links = document.querySelectorAll('.site-nav a');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        links.forEach((link) => {
          if (link.hash !== `#${target.id}`) return;
          if (isIntersecting) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-45% 0px -54% 0px' },
  );
  document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
}

function projectCard(project) {
  return `
    <article class="project" style="view-transition-name: project-${project.id}">
      <div class="project-art" data-art="${project.id}">${PROJECT_ART[project.id]}</div>
      <h3>${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.summary)}</p>
      <ul class="tags" aria-label="Technologies">${listItems(project.tech)}</ul>
      <div class="actions">
        <button type="button" class="btn btn-quiet" data-details="${project.id}"
          aria-label="View details of ${escapeHtml(project.title)}">View details</button>
        <a class="text-link" href="${project.url}" target="_blank" rel="noopener noreferrer"
          aria-label="${escapeHtml(project.title)} source code on GitHub">Source code</a>
      </div>
    </article>`;
}

function initProjects() {
  const grid = document.getElementById('projects-grid');
  const filters = document.getElementById('project-filters');
  const status = document.getElementById('projects-status');

  filters.innerHTML = PROJECT_CATEGORIES.map(
    ({ id, label }) => `<button type="button" data-filter="${id}">${escapeHtml(label)}</button>`,
  ).join('');

  function render(category) {
    const visible = filterProjects(PROJECTS, category);
    grid.innerHTML = visible.map(projectCard).join('');
    filters.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    });
    return visible.length;
  }

  filters.addEventListener('click', (event) => {
    const category = event.target.closest('[data-filter]')?.dataset.filter;
    if (!category) return;
    const update = () => {
      status.textContent = `Showing ${render(category)} of ${PROJECTS.length} projects`;
    };
    if (document.startViewTransition && !prefersReducedMotion()) {
      document.startViewTransition(update);
    } else {
      update();
    }
  });

  grid.addEventListener('click', (event) => {
    const id = event.target.closest('[data-details]')?.dataset.details;
    if (id) openDetails(PROJECTS.find((project) => project.id === id));
  });

  render('all');
}

function openDetails(project) {
  const dialog = document.getElementById('project-dialog');
  const art = document.getElementById('dialog-art');
  art.dataset.art = project.id;
  art.innerHTML = PROJECT_ART[project.id];
  document.getElementById('dialog-title').textContent = project.title;
  document.getElementById('dialog-context').textContent = `${project.context}, ${project.year}`;
  document.getElementById('dialog-summary').textContent = project.summary;
  document.getElementById('dialog-highlights').innerHTML = listItems(project.highlights);
  document.getElementById('dialog-tech').innerHTML = listItems(project.tech);
  document.getElementById('dialog-source').href = project.url;
  dialog.showModal();
  dialog.scrollTop = 0;
}

function initDialog() {
  const dialog = document.getElementById('project-dialog');
  // Focus returns to the opening button on its own; Escape is built in too.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
  });
}

function renderSkills() {
  document.getElementById('skills-list').innerHTML = SKILLS.map(
    ({ label, items }) => `
      <div class="row">
        <dt>${escapeHtml(label)}</dt>
        <dd><ul class="skill-items">${listItems(items)}</ul></dd>
      </div>`,
  ).join('');
}

function renderEducation() {
  document.getElementById('education-list').innerHTML = EDUCATION.map(
    ({ school, programme, note }) => `
      <li class="row">
        <span class="row-note">${escapeHtml(note)}</span>
        <div>
          <h3>${escapeHtml(school)}</h3>
          <p>${escapeHtml(programme)}</p>
        </div>
      </li>`,
  ).join('');
}

function initCopyEmail() {
  const button = document.getElementById('copy-email');
  const link = document.getElementById('email-link');
  const status = document.getElementById('copy-status');
  let timer = 0;

  button.addEventListener('click', async () => {
    let copied = true;
    try {
      await navigator.clipboard.writeText(link.textContent.trim());
    } catch {
      // Clipboard blocked: select the address so it can be copied by hand.
      copied = false;
      window.getSelection().selectAllChildren(link);
    }
    button.textContent = copied ? 'Copied' : 'Press copy';
    status.textContent = copied
      ? 'Email address copied'
      : 'Copying is blocked. The address is selected, so you can copy it yourself.';
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      button.textContent = 'Copy email';
      status.textContent = '';
    }, 2500);
  });
}

initScene();
initMobileMenu();
initProjects();
initDialog();
renderSkills();
renderEducation();
initCopyEmail();
initActiveNav();
