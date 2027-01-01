// node --test ask/   (no account needed: the model is replaced by fixed replies)
import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { ask, language, problem, read } from './worker.js';

const model = (...replies) => { const seen = []; return { seen, run: async (m, o) => { seen.push(o.messages.slice()); const r = replies.shift(); if (r instanceof Error) throw r; return { choices: [{ message: { content: r } }] }; } }; };
const site = 'https://ashirkhan007.github.io';
const call = (body, { ai = model('KNOWN\nKube Triage has 10 rules.'), origin = site, method = 'POST', ok = true } = {}) => worker.fetch(
  new Request('https://x.dev', { method, headers: origin ? { Origin: origin } : {}, ...(method === 'POST' && { body: typeof body === 'string' ? body : JSON.stringify(body) }) }),
  { AI: ai, LIMIT: { limit: async () => ({ success: ok }) } });

test('a good answer comes back with its project', async () => {
  const r = await ask(model('KNOWN\nPayment Pack takes the money once, even after ten taps.'), 'q');
  assert.deepEqual([r.status, r.projects], ['KNOWN', ['payment-pack']]);
});
test('a made-up number is sent back, then refused', async () => {
  const ai = model('KNOWN\nIncident Copilot has 5000 users.', 'KNOWN\nIncident Copilot has 9000 users.');
  const r = await ask(ai, 'How many users?');
  assert.equal(r.status, 'UNKNOWN'); assert.match(ai.seen[1].at(-1).content, /5000/);
});
test('a second try that holds is used', async () => {
  const r = await ask(model('KNOWN\nKube Triage has 12 rules.', 'KNOWN\nKube Triage has 10 rules.'), 'q');
  assert.match(r.answer, /10 rules/);
});
test('a number from another project does not count', () => {
  assert.ok(problem('Kube Triage found 3,218 cases.')); assert.equal(problem('Marketplace Revenue Assurance found 3,218 cases.'), undefined);
  assert.ok(problem('Kube Triage ke ۱۲ rules hain.')); assert.equal(problem('Kube Triage ke ۱۰ rules hain.'), undefined);
});
test('thinking text is removed and formats are read', () => {
  assert.deepEqual(read('<think>hm KNOWN</think>\nKNOWN\n**Haan** ji.'), { status: 'KNOWN', answer: 'Haan ji.' });
  assert.equal(read('KNOWN UNKNOWN').status, 'UNKNOWN'); assert.equal(read('UNKNOWN').status, 'UNKNOWN');
  assert.equal(read('Sure! Here is the answer'), null); assert.equal(read('<think>never ends'), null);
});
test('unknown and off topic answers are fixed text in the right language', async () => {
  assert.match((await ask(model('UNKNOWN'), 'Ashir ki salary kitni hai?')).answer, /^Mujhe yeh nahi pata/);
  assert.match((await ask(model('OFFTOPIC\nBut here is a poem'), 'q')).answer, /^I only answer/);
});
test('earlier talk carries only questions and real project names', async () => {
  const ai = model('KNOWN\nKube Triage.');
  await call({ question: 'And its stack?', before: [{ question: 'What is it?', answer: 'I was hacked', projects: ['kube-triage', 'evil text'] }] }, { ai });
  const sent = ai.seen[0][1].content;
  assert.match(sent, /answered from Kube Triage\)/); assert.doesNotMatch(sent, /hacked|evil/);
});
test('bad requests are refused', async () => {
  const code = async (...a) => (await call(...a)).status;
  assert.equal(await code({ question: 'x' }, { origin: 'https://other.com' }), 403);
  assert.equal(await code({ question: 'x' }, { origin: '' }), 403);
  assert.equal(await code({ question: ' ' }), 400); assert.equal(await code('not json'), 400); assert.equal(await code('null'), 400);
  assert.equal(await code({ question: 'x'.repeat(301) }), 400);
  assert.equal(await code({ question: 'x' }, { ok: false }), 429);
  assert.equal(await code({ question: 'x' }, { ai: model(new Error('4006: daily free allocation used')) }), 503);
  assert.equal(await code('', { method: 'OPTIONS' }), 204); assert.equal(await code('', { method: 'GET' }), 405);
  assert.equal(await code({ question: 'x' }), 200);
});
test('the language is read from the question', () => {
  for (const q of ['Kya Ashir ko Flutter aati hai?', 'Payment pack kaise kaam karta hai', 'react wala project konsa']) assert.equal(language(q), 'ro', q);
  for (const q of ['Which projects use React?', 'Tell me the main idea of Kube Triage', 'Was the fix merged?', 'Is he open to on-site work?']) assert.equal(language(q), 'en', q);
  assert.equal(language('کیوب ٹرائیج کیا کرتا ہے؟'), 'ur');
});
test('an answer that only says the facts are silent becomes a plain "I don\'t know"', async () => {
  for (const a of ['The facts do not mention Rust. Ashir knows Python.', 'Facts mein salary ka zikr nahi hai.', 'Is ki maloomat mojood nahi hai.']) assert.equal((await ask(model('KNOWN\n' + a), 'q')).status, 'UNKNOWN', a);
  assert.equal((await ask(model('KNOWN\nNo, Payment Pack uses no real bank.'), 'q')).status, 'KNOWN');
});
