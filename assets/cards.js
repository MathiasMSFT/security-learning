'use strict';

// Renders a grid of cards: the topics on the home page, or `pageCards` on a hub page.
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

  const grid = document.querySelector('.topic-grid');
  grid.replaceChildren();
  items.forEach((item, index) => {
    const listItem = element('li');
    const card = link('', item.href, 'card');
    const title = element('h3', item.titles?.[language] ?? item.title);
    title.id = `card-${index}`;
    card.setAttribute('aria-labelledby', title.id);
    card.append(
      element('p', item.tags, 'eyebrow'),
      title,
      element('p', item[language], 'muted'),
      element('p', `${hub ? hub.cta : copy.explore} →`, 'card-cta'),
    );
    listItem.append(card);
    grid.append(listItem);
  });
  document.querySelector('.catalog').hidden = false;
}
