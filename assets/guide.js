'use strict';

// Renders a sectioned guide (Overview, How it works, Risks, Simulation, Your action, Sources) from `guideContent`.
const guideSections = ['overview', 'how', 'risks', 'simulation', 'action', 'source'];
const guideRoot = document.querySelector('#guide');
const simulationState = { ...guideContent.simulation.defaults };
const completedActions = new Set(
  (readPreference(`${page}:actions`) || '').split(',').filter(Boolean).map(Number),
);
let guideStep = 0;
let activeSection = guideSections.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
let sectionObserver;

const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

function markActive(id) {
  activeSection = id;
  nav.querySelectorAll('a').forEach(item => {
    if (item.hash === `#${id}`) item.setAttribute('aria-current', 'location');
    else item.removeAttribute('aria-current');
  });
}

function renderNav(copy) {
  nav.replaceChildren(...guideSections.map(id => {
    const item = link(copy.sections[id], `#${id}`);
    item.addEventListener('click', () => markActive(id));
    return item;
  }));
  markActive(activeSection);
}

function observeSections() {
  sectionObserver?.disconnect();
  sectionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) markActive(entry.target.id);
    }
  }, { rootMargin: '-25% 0px -65% 0px' });
  document.querySelectorAll('.guide-section').forEach(section => sectionObserver.observe(section));
}

function sectionShell(id, copy, heading, lede) {
  const node = element('section', '', 'guide-section');
  node.id = id;
  node.tabIndex = -1;
  node.setAttribute('aria-labelledby', `${id}-title`);
  const head = element('header', '', 'section-head');
  const title = element('h2', heading);
  title.id = `${id}-title`;
  head.append(element('p', copy.sections[id], 'eyebrow'), title);
  if (lede) head.append(element('p', lede, 'lede'));
  node.append(head);
  return node;
}

function panel(title, body) {
  const node = element('div', '', 'panel');
  node.append(element('h3', title));
  if (body) node.append(element('p', body));
  return node;
}

function termList(items) {
  const list = element('ul');
  for (const [term, description] of items) {
    const item = element('li');
    item.append(element('strong', term), ` — ${description}`);
    list.append(item);
  }
  return list;
}

function buildOverview(c, copy) {
  const node = sectionShell('overview', copy, c.overview.heading);
  const hero = element('div', '', 'hero');
  const actions = element('div', '', 'hero-actions');
  actions.append(
    link(copy.runSimulation, '#simulation', 'button primary'),
    link(copy.seeHow, '#how', 'button'),
    link(copy.startAction, '#action', 'button'),
  );
  hero.append(
    element('p', c.kicker, 'eyebrow'),
    element('h1', c.title),
    element('p', c.lede, 'lede'),
    element('p', c.asOf, 'muted as-of'),
    actions,
  );
  const grid = element('div', '', 'panel-grid');
  for (const [title, body] of c.overview.cards) grid.append(panel(title, body));
  node.prepend(hero);
  node.append(grid);
  return node;
}

function buildHow(c, copy) {
  const how = c.how;
  const node = sectionShell('how', copy, how.heading, how.intro);
  const list = element('ol', '', 'diagram');
  list.setAttribute('role', 'list');
  const detail = element('p', '', 'detail');
  detail.setAttribute('role', 'status');
  renderSteps(list, detail, how.steps, guideStep, index => { guideStep = index; });

  const grid = element('div', '', 'panel-grid');
  for (const [title, items] of how.anatomy) {
    const card = element('div', '', 'panel');
    card.append(element('h3', title), termList(items));
    grid.append(card);
  }

  const rules = element('div', '', 'callout');
  const ruleList = element('ul');
  for (const rule of how.rules) ruleList.append(element('li', rule));
  rules.append(element('h3', how.rulesHeading), ruleList);
  node.append(list, detail, grid, rules);
  return node;
}

function buildRisks(c, copy) {
  const risks = c.risks;
  const node = sectionShell('risks', copy, risks.heading, risks.intro);
  const grid = element('div', '', 'panel-grid');
  for (const [title, body, advice] of risks.items) {
    const card = panel(title, body);
    const fix = element('p', '', 'mitigation');
    fix.append(element('strong', `${risks.adviceLabel} `), advice);
    card.append(fix);
    grid.append(card);
  }
  node.append(grid);
  return node;
}

function evaluateSimulation() {
  const sim = guideContent.simulation;
  const state = simulationState;
  const statusRank = { met: 0, prompt: 1, unmet: 2 };

  const policies = sim.policies.map(policy => {
    const failed = Object.entries(policy.when).find(([factor, values]) => !values.includes(state[factor]));
    if (failed) return { policy, applies: false, reason: { kind: 'condition', factor: failed[0] } };
    const excluded = Object.entries(policy.unless || {}).find(([factor, values]) => values.includes(state[factor]));
    if (excluded) return { policy, applies: false, reason: { kind: 'excluded', factor: excluded[0] } };
    if (policy.block) return { policy, applies: true, status: 'block', requirements: [] };

    const requirements = policy.requires.map(id => {
      const rule = sim.requirements[id];
      const matches = condition => Object.entries(condition).every(([factor, values]) => values.includes(state[factor]));
      // `met` and `unmet` are optional conditions; anything else needs someone to act, such as an MFA prompt.
      if (rule.met && matches(rule.met)) return { id, status: 'met' };
      if (rule.unmet) return { id, status: matches(rule.unmet) ? 'unmet' : 'prompt' };
      return { id, status: rule.met ? 'unmet' : 'prompt' };
    });
    const worst = Math.max(0, ...requirements.map(requirement => statusRank[requirement.status]));
    return { policy, applies: true, status: Object.keys(statusRank)[worst], requirements };
  });

  const applied = policies.filter(result => result.applies);
  const has = status => applied.some(result => result.status === status);
  const outcome = has('block') ? 'blocked' : has('unmet') ? 'unmet' : has('prompt') ? 'prompt' : applied.length ? 'granted' : 'none';

  const merged = new Map();
  for (const requirement of applied.flatMap(result => result.requirements)) {
    const current = merged.get(requirement.id);
    if (!current || statusRank[requirement.status] > statusRank[current]) merged.set(requirement.id, requirement.status);
  }
  const requirements = sim.requirementOrder.filter(id => merged.has(id)).map(id => [id, merged.get(id)]);
  return { policies, outcome, requirements };
}

function showResults(verdictBox, policyList, c) {
  const text = c.simulation;
  const result = evaluateSimulation();
  const reportOnly = simulationState.mode === 'report';
  const verdict = text.verdicts[result.outcome];
  const flagged = result.outcome === 'unmet' ? 'unmet' : 'prompt';
  const controls = result.requirements
    .filter(([, status]) => status === flagged)
    .map(([id]) => text.requirements[id])
    .join(', ');
  const body = fill(verdict.body, { controls });

  verdictBox.dataset.outcome = reportOnly ? 'report' : result.outcome;
  const icon = element('span', text.icons[reportOnly ? 'report' : result.outcome], 'verdict-icon');
  icon.setAttribute('aria-hidden', 'true');
  const verdictText = element('div');
  verdictText.append(element('strong', reportOnly ? text.report.title : verdict.title, 'verdict-title'));
  if (reportOnly) {
    verdictText.append(
      element('p', text.report.body),
      element('p', `${text.report.ifEnabled} ${verdict.title}. ${body}`, 'muted'),
    );
  } else {
    verdictText.append(element('p', body));
  }
  const showRequirements = !['blocked', 'none'].includes(result.outcome) && result.requirements.length > 0;
  if (showRequirements) {
    const list = element('ul');
    for (const [id, status] of result.requirements) {
      list.append(element('li', `${text.requirements[id]} — ${text.requirementState[status]}`));
    }
    verdictText.append(list);
    if (result.requirements.length > 1 && text.orderNote) verdictText.append(element('p', text.orderNote, 'muted'));
  }
  verdictBox.replaceChildren(icon, verdictText);

  policyList.replaceChildren(...result.policies.map(entry => {
    const info = text.policies[entry.policy.id];
    const item = element('li', '', 'policy');
    item.dataset.applies = String(entry.applies);
    const head = element('div', '', 'policy-head');
    const reportKey = !entry.applies ? 'notApplied'
      : entry.status === 'prompt' ? 'userAction'
      : entry.status === 'met' ? 'success' : 'failure';
    head.append(
      element('strong', info.name),
      element('span', reportOnly ? text.reportStatus[reportKey] : entry.applies ? text.results.applies : text.results.notApplied, 'badge'),
    );

    let line;
    if (!entry.applies) {
      const factor = text.factors[entry.reason.factor];
      line = fill(text.results[entry.reason.kind], {
        name: factor.name,
        value: factor.options[simulationState[entry.reason.factor]],
      });
    } else if (entry.status === 'block') {
      line = text.results.block;
    } else if (entry.requirements.length === 0) {
      line = info.effect;
    } else {
      line = fill(text.results.requires, {
        controls: entry.requirements.map(r => `${text.requirements[r.id]} (${text.requirementState[r.status]})`).join(' ; '),
      });
    }
    item.append(head, element('p', info.scope, 'muted'), element('p', line));
    return item;
  }));
}

function buildSimulation(c, copy) {
  // A page can replace the decision simulator with its own (for example, a step-by-step flow).
  if (typeof buildCustomSimulation === 'function') return buildCustomSimulation(c, copy);

  const sim = guideContent.simulation;
  const text = c.simulation;
  const node = sectionShell('simulation', copy, text.heading, text.intro);

  const notice = element('p', '', 'notice');
  notice.append(element('strong', `${text.noticeLead} `), text.notice);

  const form = element('form', '', 'sim-form');
  form.addEventListener('submit', event => event.preventDefault());
  const verdictBox = element('div', '', 'verdict');
  verdictBox.setAttribute('role', 'status');
  const policyList = element('ul', '', 'policy-list');
  policyList.setAttribute('aria-label', text.policiesLabel);

  for (const factor of sim.factors) {
    const group = element('fieldset');
    group.append(element('legend', text.factors[factor.id].label));
    for (const option of factor.options) {
      const choice = element('label', '', 'choice');
      const input = element('input');
      input.type = 'radio';
      input.name = factor.id;
      input.value = option;
      input.checked = simulationState[factor.id] === option;
      input.addEventListener('change', () => {
        simulationState[factor.id] = option;
        showResults(verdictBox, policyList, c);
      });
      choice.append(input, element('span', text.factors[factor.id].options[option]));
      group.append(choice);
    }
    form.append(group);
  }

  const results = element('div', '', 'sim-results');
  results.append(verdictBox, policyList);
  if (text.footnote) results.append(element('p', text.footnote, 'muted'));
  const layout = element('div', '', 'sim-layout');
  layout.append(form, results);
  node.append(notice, layout);
  showResults(verdictBox, policyList, c);
  return node;
}

// Renders `inline code` and **bold** (portal labels) in step text; everything else stays plain text.
function richText(value) {
  const fragment = document.createDocumentFragment();
  for (const part of value.split(/(`[^`]+`|\*\*[^*]+\*\*)/)) {
    if (!part) continue;
    if (part.startsWith('`')) fragment.append(element('code', part.slice(1, -1)));
    else if (part.startsWith('**')) fragment.append(element('strong', part.slice(2, -2)));
    else fragment.append(part);
  }
  return fragment;
}

// Opens a modal box explaining how to carry out an action. `detail` is { steps, factsTitle?, facts?, note?, links? }.
function openHowTo(title, detail, copy, trigger) {
  const dialog = element('dialog', '', 'how-to');
  dialog.setAttribute('aria-labelledby', 'how-to-title');

  const head = element('header', '', 'how-to-head');
  const heading = element('h3', title);
  heading.id = 'how-to-title';
  const closeTop = element('button', '×', 'how-to-close');
  closeTop.type = 'button';
  closeTop.setAttribute('aria-label', copy.close);
  closeTop.addEventListener('click', () => dialog.close());
  head.append(heading, closeTop);

  const body = element('div', '', 'how-to-body');
  body.append(element('h4', copy.stepsHeading));
  const steps = element('ol');
  for (const step of detail.steps) {
    const item = element('li');
    item.append(richText(step));
    steps.append(item);
  }
  body.append(steps);

  if (detail.facts) {
    body.append(element('h4', detail.factsTitle));
    const facts = element('ul');
    for (const fact of detail.facts) {
      const item = element('li');
      item.append(richText(fact));
      facts.append(item);
    }
    body.append(facts);
  }

  if (detail.note) {
    const note = element('p', '', 'callout how-to-note');
    note.append(richText(detail.note));
    body.append(note);
  }

  if (detail.links?.length) {
    body.append(element('h4', copy.docsHeading));
    const locale = language === 'fr' ? 'fr-fr' : 'en-us';
    const docs = element('ul');
    for (const [path, label] of detail.links) {
      const item = element('li');
      const anchor = link(label, `https://learn.microsoft.com/${locale}/entra/${path}`);
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      item.append(anchor);
      docs.append(item);
    }
    body.append(docs);
  }

  const foot = element('footer', '', 'how-to-foot');
  const closeBottom = element('button', copy.close, 'primary');
  closeBottom.type = 'button';
  closeBottom.addEventListener('click', () => dialog.close());
  foot.append(closeBottom);

  dialog.append(head, body, foot);
  // A click on the backdrop lands on the dialog element itself, not on its content.
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    dialog.remove();
    trigger.focus();
  });
  document.body.append(dialog);
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  closeBottom.focus();
}

function buildAction(c, copy) {
  const text = c.action;
  const node = sectionShell('action', copy, text.heading, text.intro);
  if (text.details) node.querySelector('.section-head').append(element('p', copy.actionHint, 'muted'));
  const progress = element('p', '', 'muted');
  progress.setAttribute('role', 'status');
  const updateProgress = () => {
    progress.textContent = fill(text.progress, { done: completedActions.size, total: text.items.length });
  };

  const list = element('ul', '', 'checklist');
  list.setAttribute('role', 'list');
  text.items.forEach(([title, body], index) => {
    const item = element('li', '', 'check');
    const heading = element('strong', title);
    heading.id = `${page}-action-${index}`;

    const input = element('input');
    input.type = 'checkbox';
    input.setAttribute('aria-labelledby', heading.id);
    input.checked = completedActions.has(index);
    input.addEventListener('change', () => {
      if (input.checked) completedActions.add(index);
      else completedActions.delete(index);
      savePreference(`${page}:actions`, [...completedActions].join(','));
      updateProgress();
    });

    const content = element('div', '', 'check-content');
    const detail = text.details?.[index];
    if (detail) {
      const trigger = element('button', '', 'how-to-trigger');
      trigger.type = 'button';
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.append(heading, element('span', `${copy.howTo} →`, 'how-to-cta'));
      trigger.addEventListener('click', () => openHowTo(title, detail, copy, trigger));
      content.append(trigger);
    } else {
      content.append(heading);
    }
    content.append(element('span', body, 'check-body'));
    item.append(input, content);
    list.append(item);
  });

  updateProgress();
  node.append(list, progress, element('p', text.note, 'muted'));
  return node;
}

function buildSources(c, copy) {
  const node = sectionShell('source', copy, c.sources.heading, c.sources.intro);
  const list = element('ul', '', 'source-list');
  list.setAttribute('role', 'list');
  const locale = language === 'fr' ? 'fr-fr' : 'en-us';
  for (const [path, enLabel, frLabel, enNote, frNote] of guideContent.references) {
    const item = element('li');
    item.append(
      link(language === 'fr' ? frLabel : enLabel, `https://learn.microsoft.com/${locale}/entra/${path}`),
      element('span', language === 'fr' ? frNote : enNote, 'muted'),
    );
    list.append(item);
  }
  node.append(list);
  return node;
}

function renderPage(copy) {
  const c = guideContent[language];
  const scrollTop = scrollY;
  document.title = `${c.brandTitle} | Microsoft Security Notes`;
  metaDescription.content = c.lede;
  document.querySelector('.brand-title').textContent = c.brandTitle;
  document.querySelector('.brand-sub').textContent = c.brandSub;
  document.querySelector('.crumb-title').textContent = c.brandTitle;
  guideRoot.replaceChildren(
    buildOverview(c, copy),
    buildHow(c, copy),
    buildRisks(c, copy),
    buildSimulation(c, copy),
    buildAction(c, copy),
    buildSources(c, copy),
  );
  scrollTo(0, scrollTop);
  observeSections();
}
