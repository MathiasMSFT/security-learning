'use strict';

// Shared engine for step-by-step flow simulators (OAuth 2.0 pages).
// A page defines buildCustomSimulation(c, copy) (see guide.js) and calls buildFlowSimulation with a spec:
//   state        { done, options }  progress and chosen options, kept across language switches
//   optionLists  { factor: [values] }  the radio options offered
//   stepIds()    the steps to run for the current options
//   outputFor(id, text)  { tone: 'ok' | 'error', what, blocks: [{ label, code, raw? }], note? }
//   reset()      called whenever the flow restarts (new timestamps, new random values)
// Everything runs in the browser with invented identifiers; tokens are unsigned (alg: none) and worthless.

const base64urlBytes = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const base64url = value => base64urlBytes(new TextEncoder().encode(value));
const jwt = payload => `${base64url(JSON.stringify({ typ: 'JWT', alg: 'none' }))}.${base64url(JSON.stringify(payload))}.`;
const shorten = value => (value.length > 40 ? `${value.slice(0, 40)}…` : value);
const pretty = value => JSON.stringify(value, null, 2);

const withToken = (label, claims, text) => ({ label, code: pretty(claims), raw: jwt(claims), rawLabel: text.ui.raw });

function codeBlock(code, label, raw) {
  const pre = element('pre', code, raw ? 'code raw' : 'code');
  pre.tabIndex = 0;
  pre.setAttribute('aria-label', label);
  return pre;
}

function renderStepBlock(out, index, title, ui) {
  const article = element('article', '', 'flow-step');
  article.dataset.tone = out.tone;
  article.tabIndex = -1;
  const heading = element('h3');
  heading.append(`${index + 1}. ${title} `, element('span', out.tone === 'ok' ? ui.ok : ui.error, 'tone-badge'));
  article.append(heading, element('p', out.what));

  for (const block of out.blocks) {
    article.append(element('p', block.label, 'flow-label'), codeBlock(block.code, block.label, false));
    if (block.raw) {
      const details = element('details');
      details.append(element('summary', block.rawLabel), codeBlock(block.raw, block.rawLabel, true));
      article.append(details);
    }
  }
  if (out.note) article.append(element('p', out.note, 'muted'));
  return article;
}

function buildFlowSimulation(c, copy, spec) {
  const text = c.simulation;
  const { state } = spec;
  const node = sectionShell('simulation', copy, text.heading, text.intro);

  const notice = element('p', '', 'notice');
  notice.append(element('strong', `${text.noticeLead} `), text.notice);

  const form = element('form', '', 'sim-form');
  form.addEventListener('submit', event => event.preventDefault());
  for (const [factor, options] of Object.entries(spec.optionLists)) {
    const group = element('fieldset');
    group.append(element('legend', text.factors[factor].label));
    for (const option of options) {
      const choice = element('label', '', 'choice');
      const input = element('input');
      input.type = 'radio';
      input.name = `flow-${factor}`;
      input.value = option;
      input.checked = state.options[factor] === option;
      input.addEventListener('change', () => {
        state.options[factor] = option;
        restart();
      });
      choice.append(input, element('span', text.factors[factor].options[option]));
      group.append(choice);
    }
    form.append(group);
  }

  const reset = element('button', text.ui.reset);
  reset.type = 'button';
  reset.addEventListener('click', () => restart());
  form.append(reset);

  const steps = element('ol', '', 'flow-steps');
  steps.setAttribute('aria-label', text.ui.stepsLabel);
  const log = element('div', '', 'flow-log');
  log.setAttribute('role', 'log');
  log.setAttribute('aria-label', text.ui.log);
  const status = element('p', '', 'detail');
  status.setAttribute('role', 'status');

  function restart() {
    state.done = 0;
    spec.reset();
    draw(false);
  }

  function draw(focusLast) {
    const ids = spec.stepIds();
    steps.replaceChildren();
    ids.forEach((id, index) => {
      const item = element('li');
      const done = index < state.done;
      const next = index === state.done;
      const button = element('button', `${done ? '✓ ' : ''}${index + 1}. ${text.steps[id].button}`);
      button.type = 'button';
      button.disabled = !next;
      button.dataset.state = done ? 'done' : next ? 'next' : 'todo';
      if (next) button.classList.add('primary');
      button.addEventListener('click', () => {
        state.done += 1;
        draw(true);
      });
      item.append(button);
      steps.append(item);
    });

    log.replaceChildren(...ids.slice(0, state.done).map((id, index) => (
      renderStepBlock(spec.outputFor(id, text), index, text.steps[id].title, text.ui)
    )));
    if (focusLast && state.done > 0) log.lastElementChild.focus();

    const finished = state.done === ids.length;
    const stopped = finished && spec.outputFor(ids[ids.length - 1], text).tone === 'error';
    status.textContent = state.done === 0
      ? text.ui.start
      : stopped ? text.ui.doneRejected
        : finished ? text.ui.doneOk
          : fill(text.ui.next, { step: text.steps[ids[state.done]].button });
  }

  const results = element('div', '', 'sim-results');
  results.append(steps, status, log);
  const layout = element('div', '', 'sim-layout');
  layout.append(form, results);
  node.append(notice, layout);
  draw(false);
  return node;
}
