'use strict';

// OBO-specific part of the simulator; the engine lives in assets/flow.js.
// Identifiers are invented, and the tokens are unsigned and worthless.

const fictional = {
  tenant: 'aaaabbbb-0000-cccc-1111-dddd2222eeee',
  client: 'bbbbcccc-1111-dddd-2222-eeee3333ffff',
  api: 'ccccdddd-2222-eeee-3333-ffff4444aaaa',
  oid: '00aa00aa-bb11-cc22-dd33-44ee44ee44ee',
  sid: '0000aaaa-11bb-cccc-dd22-eeeeee333333',
  sub: 'demo-subject-not-a-real-value',
  name: 'Alex Martin',
  upn: 'alex.martin@contoso.com',
};

const flow = {
  done: 0,
  issued: Math.floor(Date.now() / 1000),
  options: { credential: 'secret', token: 'api', policy: 'none' },
};

const stamp = offset => ({ iat: flow.issued + offset, nbf: flow.issued + offset, exp: flow.issued + offset + 3600 });
const issuerV2 = `https://login.microsoftonline.com/${fictional.tenant}/v2.0`;
const issuerV1 = `https://sts.windows.net/${fictional.tenant}/`;

function idClaims() {
  return {
    aud: fictional.client, iss: issuerV2, ...stamp(0), name: fictional.name, nonce: 'demo-nonce-123',
    oid: fictional.oid, preferred_username: fictional.upn, sid: fictional.sid, sub: fictional.sub,
    tid: fictional.tenant, ver: '2.0',
  };
}

// Token A: what the client presents to API A (or, in the second variant, a token meant for Microsoft Graph).
function tokenAClaims(withMfa) {
  if (flow.options.token === 'graph') {
    return {
      aud: 'https://graph.microsoft.com', iss: issuerV1, ...stamp(3), amr: ['pwd'], appid: fictional.client,
      appidacr: '0', name: fictional.name, oid: fictional.oid, scp: 'User.Read', sid: fictional.sid,
      sub: fictional.sub, tid: fictional.tenant, ver: '1.0',
    };
  }
  return {
    aud: fictional.api, iss: issuerV2, ...stamp(withMfa ? 40 : 3), amr: withMfa ? ['pwd', 'mfa'] : ['pwd'],
    azp: fictional.client, azpacr: '0', name: fictional.name, oid: fictional.oid,
    preferred_username: fictional.upn, scp: 'user_impersonation', sid: fictional.sid, sub: fictional.sub,
    tid: fictional.tenant, ver: '2.0',
  };
}

// Token B: what API A obtains for Microsoft Graph (v1.0 format, because the format depends on the resource).
function tokenBClaims(offset) {
  return {
    aud: 'https://graph.microsoft.com', iss: issuerV1, ...stamp(offset), appid: fictional.api,
    appidacr: flow.options.credential === 'certificate' ? '2' : '1', name: fictional.name, oid: fictional.oid,
    scp: 'User.Read', tid: fictional.tenant, ver: '1.0',
  };
}

const tokenEndpoint = `POST /${fictional.tenant}/oauth2/v2.0/token HTTP/1.1\nHost: login.microsoftonline.com\nContent-Type: application/x-www-form-urlencoded\n\n`;

function authorizeRequest() {
  return [
    `GET https://login.microsoftonline.com/${fictional.tenant}/oauth2/v2.0/authorize?`,
    `  client_id=${fictional.client}`,
    '  &response_type=code',
    '  &redirect_uri=https%3A%2F%2Fapp.contoso.example%2F',
    '  &response_mode=query',
    '  &scope=openid%20profile',
    '  &state=<state>',
    '  &nonce=demo-nonce-123',
    '  &code_challenge=<code_challenge>',
    '  &code_challenge_method=S256',
  ].join('\n');
}

function codeRequest(scope) {
  return `${tokenEndpoint}grant_type=authorization_code\n&client_id=${fictional.client}\n&scope=${scope}\n&code=<authorization_code>\n&redirect_uri=https%3A%2F%2Fapp.contoso.example%2F\n&code_verifier=<code_verifier>`;
}

function oboRequest(assertion) {
  const credential = flow.options.credential === 'secret'
    ? 'client_secret=<client_secret>'
    : 'client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer\n&client_assertion=<client_assertion>';
  return `${tokenEndpoint}grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer\n&client_id=${fictional.api}\n&${credential}\n&assertion=${shorten(assertion)}\n&scope=https://graph.microsoft.com/user.read\n&requested_token_use=on_behalf_of`;
}

function tokenResponse(scope, claims) {
  return pretty({ token_type: 'Bearer', scope, expires_in: 3599, access_token: shorten(jwt(claims)) });
}

function oboSuccess(claims) {
  return tokenResponse('https://graph.microsoft.com/user.read', claims);
}

function oboError() {
  const when = new Date((flow.issued + 6) * 1000).toISOString().replace('T', ' ').slice(0, 19);
  return pretty({
    error: 'interaction_required',
    error_description: `AADSTS50079: Due to a configuration change made by your administrator, or because you moved to a new location, you must enroll in multifactor authentication to access 'aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb'.\r\nTrace ID: 0000aaaa-11bb-cccc-dd22-eeeeee333333\r\nCorrelation ID: aaaa0000-bb11-2222-33cc-444444dddddd\r\nTimestamp: ${when}Z`,
    error_codes: [50079],
    timestamp: `${when}Z`,
    trace_id: '0000aaaa-11bb-cccc-dd22-eeeeee333333',
    correlation_id: 'aaaa0000-bb11-2222-33cc-444444dddddd',
    claims: '{"access_token":{"polids":{"essential":true,"values":["00aa00aa-bb11-cc22-dd33-44ee44ee44ee"]}}}',
  });
}

function stepIds() {
  const ids = ['signin', 'tokenA', 'callA'];
  if (flow.options.token === 'graph') return ids;
  return flow.options.policy === 'mfa' ? [...ids, 'obo', 'retry', 'graph'] : [...ids, 'obo', 'graph'];
}

// Builds what a step shows: a tone, an explanation, and labeled code blocks.
function outputFor(id, text) {
  const { ui, steps, checks } = text;
  const apiScope = `api://${fictional.api}/user_impersonation`;
  const withMfa = flow.options.policy === 'mfa';

  if (id === 'signin') {
    return {
      tone: 'ok', what: steps.signin.what,
      blocks: [{ label: ui.request, code: authorizeRequest() }, withToken(ui.claimsId, idClaims(), text)],
    };
  }

  if (id === 'tokenA') {
    const graph = flow.options.token === 'graph';
    const scope = graph ? 'https://graph.microsoft.com/User.Read' : apiScope;
    const claims = tokenAClaims(false);
    return {
      tone: 'ok', what: graph ? steps.tokenA.whatGraph : steps.tokenA.what,
      blocks: [
        { label: ui.request, code: codeRequest(scope) },
        { label: ui.response, code: tokenResponse(scope, claims) },
        withToken(ui.claimsA, claims, text),
      ],
    };
  }

  if (id === 'callA') {
    const claims = tokenAClaims(false);
    const accepted = flow.options.token === 'api';
    const lines = [
      `• ${checks.signature}`,
      accepted
        ? `✓ ${fill(checks.audOk, { aud: claims.aud })}`
        : `✕ ${fill(checks.audBad, { aud: claims.aud, api: fictional.api })}`,
    ];
    if (accepted) lines.push(`✓ ${fill(checks.scopeOk, { scp: claims.scp })}`);
    else lines.push('', 'HTTP/1.1 401 Unauthorized');
    return {
      tone: accepted ? 'ok' : 'error', what: accepted ? steps.callA.what : steps.callA.whatBad,
      blocks: [
        { label: ui.request, code: `GET /api/profile HTTP/1.1\nHost: api-a.contoso.example\nAuthorization: Bearer ${shorten(jwt(claims))}` },
        { label: ui.checks, code: lines.join('\n') },
      ],
    };
  }

  if (id === 'obo') {
    const assertion = jwt(tokenAClaims(false));
    if (withMfa) {
      return {
        tone: 'error', what: steps.obo.whatMfa,
        blocks: [
          { label: ui.request, code: oboRequest(assertion) },
          { label: ui.response, code: oboError() },
          { label: ui.relayed, code: 'HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Bearer error="interaction_required", claims="<claims challenge>"' },
        ],
      };
    }
    const claims = tokenBClaims(5);
    return {
      tone: 'ok', what: steps.obo.what,
      blocks: [
        { label: ui.request, code: oboRequest(assertion) },
        { label: ui.response, code: oboSuccess(claims) },
        withToken(ui.claimsB, claims, text),
      ],
      note: steps.obo.note,
    };
  }

  if (id === 'retry') {
    const renewed = tokenAClaims(true);
    const claims = tokenBClaims(42);
    return {
      tone: 'ok', what: steps.retry.what,
      blocks: [
        withToken(ui.claimsRetry, renewed, text),
        { label: ui.request, code: oboRequest(jwt(renewed)) },
        { label: ui.response, code: oboSuccess(claims) },
        withToken(ui.claimsB, claims, text),
      ],
      note: steps.obo.note,
    };
  }

  // graph
  const claims = tokenBClaims(withMfa ? 42 : 5);
  return {
    tone: 'ok', what: steps.graph.what,
    blocks: [
      { label: ui.request, code: `GET https://graph.microsoft.com/v1.0/me HTTP/1.1\nAuthorization: Bearer ${shorten(jwt(claims))}` },
      {
        label: ui.response,
        code: pretty({
          '@odata.context': 'https://graph.microsoft.com/v1.0/$metadata#users/$entity',
          displayName: fictional.name, givenName: 'Alex', surname: 'Martin',
          userPrincipalName: fictional.upn, mail: fictional.upn, id: fictional.oid,
        }),
      },
    ],
    note: steps.graph.note,
  };
}

function buildCustomSimulation(c, copy) {
  return buildFlowSimulation(c, copy, {
    state: flow,
    optionLists: { credential: ['secret', 'certificate'], token: ['api', 'graph'], policy: ['none', 'mfa'] },
    stepIds,
    outputFor,
    reset: () => { flow.issued = Math.floor(Date.now() / 1000); },
  });
}
