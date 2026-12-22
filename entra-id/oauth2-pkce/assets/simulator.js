'use strict';

// Authorization code + PKCE part of the simulator; the engine lives in assets/flow.js.
// The PKCE values (code_verifier, code_challenge, state, nonce) are generated and hashed for real in the browser.
// Everything else (identifiers, authorization code, tokens) is invented; the tokens are unsigned and worthless.

const fictional = {
  tenant: 'aaaabbbb-0000-cccc-1111-dddd2222eeee',
  client: 'bbbbcccc-1111-dddd-2222-eeee3333ffff',
  api: 'ccccdddd-2222-eeee-3333-ffff4444aaaa',
  oid: '00aa00aa-bb11-cc22-dd33-44ee44ee44ee',
  sid: '0000aaaa-11bb-cccc-dd22-eeeeee333333',
  sub: 'demo-subject-not-a-real-value',
  name: 'Alex Martin',
  upn: 'alex.martin@contoso.com',
  redirect: 'https://app.contoso.example/',
};

// SHA-256 (FIPS 180-4), so the demo also works where crypto.subtle is unavailable (non-secure contexts).
function sha256(bytes) {
  const primes = [];
  for (let n = 2; primes.length < 64; n += 1) if (primes.every(p => n % p)) primes.push(n);
  const fraction = x => Math.floor((x - Math.floor(x)) * 2 ** 32);
  const k = primes.map(p => fraction(Math.cbrt(p)));
  let hash = primes.slice(0, 8).map(p => fraction(Math.sqrt(p)));

  const padded = new Uint8Array((bytes.length + 9 + 63) & ~63);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor((bytes.length * 8) / 2 ** 32));
  view.setUint32(padded.length - 4, (bytes.length * 8) >>> 0);

  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const w = new Uint32Array(64);
  for (let offset = 0; offset < padded.length; offset += 64) {
    for (let t = 0; t < 16; t += 1) w[t] = view.getUint32(offset + t * 4);
    for (let t = 16; t < 64; t += 1) {
      const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = hash;
    for (let t = 0; t < 64; t += 1) {
      const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + k[t] + w[t]) >>> 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    hash = hash.map((value, index) => (value + [a, b, c, d, e, f, g, h][index]) >>> 0);
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  hash.forEach((value, index) => outView.setUint32(index * 4, value));
  return out;
}

const randomToken = size => base64urlBytes(crypto.getRandomValues(new Uint8Array(size)));
const challengeFor = verifier => base64urlBytes(sha256(new TextEncoder().encode(verifier)));

function newValues() {
  const verifier = randomToken(32); // 43 characters, the length the documentation's example uses
  return {
    verifier,
    challenge: challengeFor(verifier),
    otherVerifier: randomToken(32),
    state: randomToken(16),
    otherState: randomToken(16),
    nonce: randomToken(12),
    code: `DEMO-CODE-${randomToken(24)}`,
    refresh: `DEMO-RT-${randomToken(30)}`,
    renewedRefresh: `DEMO-RT-${randomToken(30)}`,
  };
}

const flow = {
  done: 0,
  issued: Math.floor(Date.now() / 1000),
  options: { client: 'spa', callback: 'ok', verifier: 'correct', offline: 'yes' },
  values: newValues(),
};

const stamp = offset => ({ iat: flow.issued + offset, nbf: flow.issued + offset, exp: flow.issued + offset + 3600 });
const issuer = `https://login.microsoftonline.com/${fictional.tenant}/v2.0`;
const web = () => flow.options.client === 'web';
const offline = () => flow.options.offline === 'yes';
const scopes = () => ['openid', 'profile', ...(offline() ? ['offline_access'] : []), `api://${fictional.api}/access_as_user`];
const scopeParam = () => scopes().map(encodeURIComponent).join('%20');
const redirectParam = encodeURIComponent(fictional.redirect);
const tokenEndpoint = `POST /${fictional.tenant}/oauth2/v2.0/token HTTP/1.1\nHost: login.microsoftonline.com\nContent-Type: application/x-www-form-urlencoded\n\n`;

function idClaims(offset) {
  return {
    aud: fictional.client, iss: issuer, ...stamp(offset), name: fictional.name, nonce: flow.values.nonce,
    oid: fictional.oid, preferred_username: fictional.upn, sid: fictional.sid, sub: fictional.sub,
    tid: fictional.tenant, ver: '2.0',
  };
}

// azpacr: 0 for a public client, 1 when the client authenticated with a secret.
function accessClaims(offset) {
  return {
    aud: fictional.api, iss: issuer, ...stamp(offset), amr: ['pwd'], azp: fictional.client, azpacr: web() ? '1' : '0',
    name: fictional.name, oid: fictional.oid, preferred_username: fictional.upn, scp: 'access_as_user',
    sid: fictional.sid, sub: fictional.sub, tid: fictional.tenant, ver: '2.0',
  };
}

function authorizeRequest() {
  const v = flow.values;
  return [
    `GET https://login.microsoftonline.com/${fictional.tenant}/oauth2/v2.0/authorize?`,
    `  client_id=${fictional.client}`,
    '  &response_type=code',
    `  &redirect_uri=${redirectParam}`,
    '  &response_mode=query',
    `  &scope=${scopeParam()}`,
    `  &state=${v.state}`,
    `  &nonce=${v.nonce}`,
    `  &code_challenge=${v.challenge}`,
    '  &code_challenge_method=S256',
  ].join('\n');
}

function tokenRequest(grantLines) {
  return `${tokenEndpoint}${grantLines.join('\n&')}`;
}

function redeemRequest(verifier) {
  const lines = [
    `client_id=${fictional.client}`,
    `scope=${scopeParam()}`,
    `code=${flow.values.code}`,
    `redirect_uri=${redirectParam}`,
    'grant_type=authorization_code',
    `code_verifier=${verifier}`,
  ];
  if (web()) lines.push('client_secret=<client_secret>');
  return tokenRequest(lines);
}

function refreshRequest() {
  const lines = [
    `client_id=${fictional.client}`,
    `scope=${scopeParam()}`,
    `refresh_token=${shorten(flow.values.refresh)}`,
    'grant_type=refresh_token',
  ];
  if (web()) lines.push('client_secret=<client_secret>');
  return tokenRequest(lines);
}

function tokenResponse(accessToken, idToken, refreshToken) {
  const response = {
    access_token: shorten(jwt(accessToken)),
    token_type: 'Bearer',
    expires_in: 3599,
    scope: scopes().filter(scope => !['openid', 'profile', 'offline_access'].includes(scope)).join(' '),
  };
  if (refreshToken) response.refresh_token = shorten(refreshToken);
  response.id_token = shorten(jwt(idToken));
  return pretty(response);
}

function stepIds() {
  const ids = ['pkce', 'authorize', 'callback'];
  if (flow.options.callback !== 'ok') return ids;
  ids.push('token');
  if (flow.options.verifier === 'wrong') return ids;
  ids.push('api');
  if (offline()) ids.push('refresh');
  return ids;
}

function outputFor(id, text) {
  const { ui, steps, checks } = text;
  const v = flow.values;

  if (id === 'pkce') {
    return {
      tone: 'ok', what: steps.pkce.what, note: steps.pkce.note,
      blocks: [{
        label: ui.pkce,
        code: [
          `code_verifier         = ${v.verifier}`,
          'code_challenge        = BASE64URL( SHA-256( code_verifier ) )',
          `                      = ${v.challenge}`,
          'code_challenge_method = S256',
        ].join('\n'),
      }],
    };
  }

  if (id === 'authorize') {
    return { tone: 'ok', what: steps.authorize.what, blocks: [{ label: ui.request, code: authorizeRequest() }], note: steps.authorize.note };
  }

  if (id === 'callback') {
    const kind = flow.options.callback;
    if (kind === 'denied') {
      return {
        tone: 'error', what: steps.callback.whatDenied,
        blocks: [{ label: ui.redirect, code: `GET ${fictional.redirect}?\nerror=access_denied\n&error_description=the+user+canceled+the+authentication` }],
      };
    }
    const received = kind === 'state' ? v.otherState : v.state;
    const matches = kind === 'ok';
    return {
      tone: matches ? 'ok' : 'error', what: matches ? steps.callback.whatOk : steps.callback.whatState,
      blocks: [
        { label: ui.redirect, code: `GET ${fictional.redirect}?\ncode=${v.code}\n&state=${received}` },
        {
          label: ui.clientChecks,
          code: matches
            ? `✓ ${fill(checks.stateOk, { state: received })}`
            : `✕ ${fill(checks.stateBad, { got: received, sent: v.state })}\n${checks.discard}`,
        },
      ],
    };
  }

  if (id === 'token') {
    const wrong = flow.options.verifier === 'wrong';
    const submitted = wrong ? v.otherVerifier : v.verifier;
    const computed = challengeFor(submitted);
    const verification = [
      `${checks.stored}: ${v.challenge}`,
      `${checks.computed}: ${computed}`,
      wrong ? `✕ ${checks.mismatch}` : `✓ ${checks.match}`,
    ].join('\n');
    const request = { label: ui.request, code: redeemRequest(submitted) };
    if (wrong) {
      return {
        tone: 'error', what: steps.token.whatWrong,
        blocks: [
          request,
          { label: ui.serverChecks, code: verification },
          { label: ui.response, code: pretty({ error: 'invalid_grant', error_description: checks.invalidGrant }) },
        ],
      };
    }
    const access = accessClaims(20);
    const idToken = idClaims(20);
    return {
      tone: 'ok', what: web() ? steps.token.whatWeb : steps.token.whatSpa,
      blocks: [
        request,
        { label: ui.serverChecks, code: verification },
        { label: ui.response, code: tokenResponse(access, idToken, offline() ? v.refresh : null) },
        withToken(ui.claimsId, idToken, text),
        withToken(ui.claimsAccess, access, text),
      ],
      note: steps.token.note,
    };
  }

  if (id === 'api') {
    const access = accessClaims(20);
    return {
      tone: 'ok', what: steps.api.what,
      blocks: [
        { label: ui.request, code: `GET /api/profile HTTP/1.1\nHost: api.contoso.example\nAuthorization: Bearer ${shorten(jwt(access))}` },
        {
          label: ui.apiChecks,
          code: [`• ${checks.signature}`, `✓ ${fill(checks.audOk, { aud: access.aud })}`, `✓ ${fill(checks.scopeOk, { scp: access.scp })}`].join('\n'),
        },
        { label: ui.response, code: `HTTP/1.1 200 OK\n\n${pretty({ message: `Hello ${fictional.name}` })}` },
      ],
    };
  }

  // refresh
  const access = accessClaims(1800);
  const idToken = idClaims(1800);
  return {
    tone: 'ok', what: web() ? steps.refresh.whatWeb : steps.refresh.whatSpa,
    blocks: [
      { label: ui.request, code: refreshRequest() },
      { label: ui.response, code: tokenResponse(access, idToken, v.renewedRefresh) },
    ],
    note: steps.refresh.note,
  };
}

function buildCustomSimulation(c, copy) {
  return buildFlowSimulation(c, copy, {
    state: flow,
    optionLists: {
      client: ['spa', 'web'], callback: ['ok', 'denied', 'state'], verifier: ['correct', 'wrong'], offline: ['yes', 'no'],
    },
    stepIds,
    outputFor,
    reset: () => {
      flow.issued = Math.floor(Date.now() / 1000);
      flow.values = newValues();
    },
  });
}
