'use strict';

const root = document.documentElement;
const base = document.body.dataset.root;
const page = document.body.dataset.page;
const nav = document.querySelector('.site-nav');
const languageButton = document.querySelector('#language');
const themeButton = document.querySelector('#theme');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const metaDescription = document.querySelector('meta[name="description"]');

// Storage can be blocked or fail in unexpected ways (browser policy, privacy modes); it must never stop the page.
function readPreference(key) {
  try {
    return localStorage.getItem(`security-learning:${key}`);
  } catch (error) {
    console.warn('Browser storage is not available; preferences will not persist.', error);
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(`security-learning:${key}`, value);
  } catch (error) {
    console.warn('Could not save this preference.', error);
  }
}

let language = readPreference('language') === 'en' ? 'en' : 'fr';
let theme = readPreference('theme');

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

// Builds a row of selectable steps with a detail line below; `onSelect` lets the caller remember the choice.
function renderSteps(list, detail, steps, selected, onSelect) {
  list.replaceChildren();
  list.style.setProperty('--steps', steps.length);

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
    onSelect(index);
    buttons.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === index));
    });
    const [label, body] = steps[index];
    detail.replaceChildren(element('strong', label), ` — ${body}`);
  }

  select(selected);
}

function render() {
  const copy = ui[language];
  root.lang = language;
  languageButton.lang = language === 'fr' ? 'en' : 'fr';
  languageButton.textContent = language === 'fr' ? 'English' : 'Français';
  translate(copy);

  if (typeof renderNav === 'function') renderNav(copy);
  renderPage(copy);
}

// Runs after every deferred script, so the page renderer and its content are already defined.
function start() {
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
  try {
    render();
  } catch (error) {
    // Keep the controls usable even if a page renderer fails.
    console.error('Could not render the page.', error);
  }
  if (nav) nav.hidden = false;
  document.querySelector('.preferences').hidden = false;
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

document.addEventListener('DOMContentLoaded', start);
