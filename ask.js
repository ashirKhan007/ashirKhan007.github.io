// The question box. Answers come from the Cloudflare worker in ask/
{
  const form = document.getElementById('ask-form'), input = form.elements.question, talk = document.getElementById('talk');
  const before = [];
  const fails = {
    fast: 'That was a lot of questions in one minute. Please wait a moment and ask again.',
    long: 'That question is too long. Please keep it under 300 characters.',
    busy: 'The AI cannot answer right now. It has a free daily limit, so please try later. The project notes below are always here.',
  };
  const line = (cls, text) => { const p = document.createElement('p'); p.className = cls; p.textContent = text; p.dir = 'auto'; talk.append(p); return p; };

  const ask = async question => {
    if (!question || form.classList.contains('busy')) return;
    form.classList.add('busy');
    line('q', question);
    const out = line('a wait', 'Reading the project notes');
    input.value = '';
    let data = {};
    try {
      const r = await fetch(form.dataset.api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question, before: before.slice(-2) }), signal: AbortSignal.timeout(40000) });
      data = await r.json();
    } catch {}
    out.classList.remove('wait');
    if (data.answer) {
      out.textContent = data.answer;
      before.push({ question, projects: data.projects });
      const links = data.projects.map(id => document.getElementById(id)).filter(Boolean);
      if (links.length) {
        const from = line('from', '');
        for (const li of links) { const a = document.createElement('a'); a.href = '#' + li.id; a.textContent = li.querySelector('h3').textContent; from.append(a); }
      }
    } else {
      out.classList.add('fail');
      out.textContent = fails[data.error] || fails.busy;
      input.value = question;
    }
    form.classList.remove('busy');
  };
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value.trim()); });
  document.querySelector('.tries').addEventListener('click', e => { if (e.target.matches('button')) ask(e.target.textContent); });
}
