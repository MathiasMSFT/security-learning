'use strict';

const root = document.documentElement;
const base = document.body.dataset.root;
const page = document.body.dataset.page;
const nav = document.querySelector('.site-nav');
const languageButton = document.querySelector('#language');
const themeButton = document.querySelector('#theme');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const metaDescription = document.querySelector('meta[name="description"]');

function readPreference(key) {
  try {
    return localStorage.getItem(`security-learning:${key}`);
  } catch (error) {
    if (error.name !== 'SecurityError') throw error;
    console.warn('Browser storage is not available; preferences will not persist.', error);
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(`security-learning:${key}`, value);
  } catch (error) {
    if (error.name !== 'SecurityError' && error.name !== 'QuotaExceededError') throw error;
    console.warn('Could not save this preference.', error);
  }
}

let language = readPreference('language') === 'en' ? 'en' : 'fr';
let theme = readPreference('theme');
let activeStep = 0;

function applyTheme() {
  const dark = theme === 'dark' || (theme !== 'light' && systemTheme.matches);
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, href, className) {
  const node = element('a', text, className);
  node.href = href;
  return node;
}

function translate(copy) {
  document.querySelectorAll('[data-text]').forEach(node => {
    node.textContent = copy[node.dataset.text];
  });
  document.querySelectorAll('[data-label]').forEach(node => {
    node.setAttribute('aria-label', copy[node.dataset.label]);
  });
}

function renderIndex(copy) {
  const grid = document.querySelector('.topic-grid');
  grid.replaceChildren();
  for (const topic of topics) {
    const item = element('li');
    const card = link('', `${base}${topic.id}/index.html`, 'card');
    const title = element('h3', topic.title);
    title.id = `card-${topic.id}`;
    card.setAttribute('aria-labelledby', title.id);
    card.append(
      element('p', topic.tags, 'eyebrow'),
      title,
      element('p', topic[language], 'muted'),
      element('p', `${copy.explore} →`, 'card-cta'),
    );
    item.append(card);
    grid.append(item);
  }
  document.querySelector('.catalog').hidden = false;
}

function renderDiagram(note, steps) {
  const list = note.querySelector('.diagram');
  const detail = note.querySelector('.detail');
  list.replaceChildren();

  const buttons = steps.map(([label], index) => {
    const item = element('li');
    const button = element('button');
    button.type = 'button';
    const number = element('span', String(index + 1), 'step-number');
    number.setAttribute('aria-hidden', 'true');
    button.append(number, label);
    button.addEventListener('click', () => select(index));
    item.append(button);
    list.append(item);
    return button;
  });

  function select(index) {
    activeStep = index;
    buttons.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === index));
    });
    const [label, body] = steps[index];
    detail.replaceChildren(element('strong', label), ` — ${body}`);
  }

  select(activeStep);
}

function renderArticle() {
  const note = document.querySelector('.note');
  const topic = topics.find(candidate => candidate.id === page);
  const { headline, summary, explanation, steps, distinction, example } = articleContent[language];
  document.title = `${topic.title}: ${headline} | Microsoft Security Notes`;
  metaDescription.content = summary;
  document.querySelector('.crumb-title').textContent = topic.title;
  note.querySelector('.note-topic').textContent = topic.title;
  note.querySelector('h1').textContent = headline;
  note.querySelector('.lede').textContent = summary;
  note.querySelector('.explanation').textContent = explanation;
  note.querySelector('.distinction-title').textContent = distinction[0];
  note.querySelector('.distinction-text').textContent = distinction[1];
  note.querySelector('.example-text').textContent = example;
  renderDiagram(note, steps);

  const references = note.querySelector('.references ul');
  references.replaceChildren();
  const locale = language === 'fr' ? 'fr-fr' : 'en-us';
  for (const [path, enLabel, frLabel] of articleContent.references) {
    const item = element('li');
    item.append(link(language === 'fr' ? frLabel : enLabel, `https://learn.microsoft.com/${locale}/entra/${path}`));
    references.append(item);
  }
  note.hidden = false;
}

function render() {
  const copy = ui[language];
  root.lang = language;
  languageButton.lang = language === 'fr' ? 'en' : 'fr';
  languageButton.textContent = language === 'fr' ? 'English' : 'Français';
  translate(copy);

  nav.replaceChildren();
  for (const topic of topics) {
    const topicLink = link(topic.title, `${base}${topic.id}/index.html`);
    if (topic.id === page) topicLink.setAttribute('aria-current', 'page');
    nav.append(topicLink);
  }

  if (page === 'home') {
    metaDescription.content = copy.description;
    renderIndex(copy);
  } else {
    renderArticle();
  }
}

languageButton.addEventListener('click', () => {
  language = language === 'fr' ? 'en' : 'fr';
  render();
  savePreference('language', language);
});

themeButton.addEventListener('click', () => {
  theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  savePreference('theme', theme);
});

systemTheme.addEventListener('change', applyTheme);
applyTheme();
render();
nav.hidden = false;
document.querySelector('.preferences').hidden = false;
document.getElementById(location.hash.slice(1))?.scrollIntoView();
