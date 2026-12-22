'use strict';

// Fills a grid with cards; `cta` is the label shown at the bottom of each card.
// `newTab` opens the cards in a new window (used for applications, which are standalone pages).
function fillGrid(grid, items, cta, idPrefix, newTab = false) {
  grid.replaceChildren();
  items.forEach((item, index) => {
    const listItem = element('li');
    const card = link('', item.href, 'card');
    if (newTab) {
      card.target = '_blank';
      card.rel = 'noopener';
    }
    const title = element('h3', item.titles?.[language] ?? item.title);
    title.id = `${idPrefix}-${index}`;
    card.setAttribute('aria-labelledby', title.id);
    card.append(
      element('p', item.tags, 'eyebrow'),
      title,
      element('p', item[language], 'muted'),
      element('p', `${cta} →`, 'card-cta'),
    );
    listItem.append(card);
    grid.append(listItem);
  });
}

// Renders a grid of cards: the topics (and applications) on the home page, or `pageCards` on a hub page.
function renderPage(copy) {
  const hub = typeof pageCopy === 'undefined' ? null : pageCopy[language];
  const items = typeof pageCards === 'undefined'
    ? topics.map(topic => ({ ...topic, href: `${base}${topic.id}/index.html` }))
    : pageCards;

  if (hub) {
    document.title = `${hub.title} | Microsoft Security Notes`;
    metaDescription.content = hub.lede;
    document.querySelector('.page-kicker').textContent = hub.kicker;
    document.querySelector('.page-title').textContent = hub.title;
    document.querySelector('.page-lede').textContent = hub.lede;
    document.querySelector('.crumb-title').textContent = hub.title;
    document.querySelector('#topics-title').textContent = hub.heading;
  } else {
    metaDescription.content = copy.description;
  }

  fillGrid(document.querySelector('.topic-grid'), items, hub ? hub.cta : copy.explore, 'card');

  const appsGrid = document.querySelector('#apps-grid');
  if (appsGrid) {
    document.querySelector('#apps-title').textContent = copy.apps;
    fillGrid(appsGrid, apps.map(app => ({ ...app, href: `${base}apps/${app.id}/index.html` })), copy.openApp, 'app', true);
  }
  document.querySelectorAll('.catalog').forEach(section => { section.hidden = false; });
}
