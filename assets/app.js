/* Test Bank 答题卡: shared app logic (works offline from file://) */
(function () {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pad = n => String(n).padStart(2, '0');
  const fmt = n => Number(n).toLocaleString('en-US');
  const ROOT = document.body.dataset.root || '.';
  const TYPE_LABEL = { TF: 'True / false', MC: 'Multiple choice', SA: 'Short answer' };
  const SVG = {
    tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 4h10l4 4v12H5z"/><path d="M9 12h6M9 16h4"/></svg>'
  };

  /* ---------- storage (safe) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };
  let PROG = store.get('tbp-progress', {});
  const saveProg = () => store.set('tbp-progress', PROG);
  function record(id, ok) {
    const p = PROG[id] || { c: 0, w: 0 };
    ok ? p.c++ : p.w++;
    p.last = ok ? 1 : 0; p.t = Date.now();
    PROG[id] = p; saveProg();
  }
  function modStats(qs) {
    let seen = 0, mastered = 0, wrong = 0;
    qs.forEach(q => { const p = PROG[q.id]; if (p) { seen++; if (p.last) mastered++; else wrong++; } });
    return { total: qs.length, seen, mastered, wrong };
  }
  const ansText = q => q.type === 'MC'
    ? q.ans.split(',').map(l => { const o = q.opts.find(x => x[0] === l); return l + '. ' + (o ? o[1] : ''); }).join('\n')
    : q.ans;

  /* ---------- theme ---------- */
  function initTheme() {
    const b = $('#themeBtn');
    if (b) b.onclick = () => {
      const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const nx = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nx; store.set('tbp-theme', nx);
    };
  }
  const MODS = () => window.MODULES || [];
  const themeKey = (q, modId) => (q._modId || modId) + ':' + (q.th == null ? '' : q.th);
  const themeName = (q, modId) => { const m = MODS().find(x => x.id === (q._modId || modId || document.body.dataset.module)); return m && m.themes && q.th != null ? m.themes[q.th] : ''; };
  const modFile = m => `${ROOT}/modules/${pad(m.num)}-${m.id}.html`;

  /* ---------- home: the whole bank as one answer card ---------- */
  function home() {
    const mods = window.MODULES;
    let totSeen = 0, totM = 0;
    $('#modGrid').innerHTML = mods.map(m => {
      const qs = (window.QBANK && window.QBANK[m.id]) || [];
      const st = modStats(qs); totSeen += st.seen; totM += st.mastered;
      const ticks = qs.map(q => { const p = PROG[q.id]; return `<i${p ? (p.last ? ' class="f"' : ' class="x"') : ''}></i>`; }).join('');
      const n = window.NOTES[m.id] || {};
      return `<div class="cols modrow">
        <div class="n">${pad(m.num)}</div>
        <div class="t"><h2><a href="${modFile(m)}#learn">${esc(m.name)}</a></h2><p>${esc(n.tagline || '')}</p></div>
        <div class="qty"><b>${m.count}</b>${m.tf} T/F · ${m.mc} MC${m.sa ? ' · ' + m.sa + ' SA' : ''}</div>
        <div class="prog"><div class="strip" role="img" aria-label="${st.mastered} right, ${st.wrong} wrong, ${st.total - st.seen} not answered">${ticks}</div>
          <div class="strip-cap"><b>${st.mastered}</b> right · <span class="${st.wrong ? 'x' : ''}">${st.wrong} wrong</span> · ${st.total - st.seen} to go</div></div>
        <div class="acts"><a class="btn small quiet" href="${modFile(m)}#learn">Learn</a><a class="btn small${st.seen ? '' : ' primary'}" href="${modFile(m)}#practice">Practice</a></div>
      </div>`;
    }).join('');
    $('#cardSum').innerHTML = `<b>${fmt(mods.reduce((a, m) => a + m.count, 0))}</b> questions in <b>${mods.reduce((a, m) => a + (m.themes || []).length - 1, 0)}</b> themes · <b>${fmt(totSeen)}</b> answered · <b>${fmt(totM)}</b> right last time`;
    const last = store.get('tbp-last', null), lm = last && mods.find(m => m.id === last.mod);
    if (lm) { const r = $('#resume'); r.href = modFile(lm) + '#' + (last.tab || 'learn'); r.textContent = 'Continue: ' + lm.name; }
    const rb = $('#resetBtn');
    if (rb) rb.onclick = () => { if (confirm('Clear all saved progress and mistakes? This cannot be undone.')) { PROG = {}; saveProg(); location.reload(); } };
  }

  /* ---------- notes ---------- */
  function renderNotes(modId, el, go, pool) {
    const n = window.NOTES[modId];
    if (!n) { el.innerHTML = '<div class="empty"><h2>No notes yet</h2><p>This module has no study notes. Go straight to practice.</p></div>'; return; }
    const split = h => { const m = /^(\d+)\.\s*(.*)$/.exec(h); return m ? [m[1], m[2]] : ['', h]; };
    const rail = n.sections.map((s, i) => `<a href="#n${i}" data-jump="n${i}">${esc(split(s.h)[1])}</a>`).join('') +
      '<div class="sep"></div><a href="#ntraps" data-jump="ntraps">Common traps</a><a href="#ngloss" data-jump="ngloss">Key terms</a>';
    const body = n.sections.map((s, i) => { const [num, h] = split(s.h); const n = (pool || []).filter(q => q.th === i).length; return `<section class="note" id="n${i}"><h3>${esc(h)}</h3>${s.html}${n ? `<button class="btn small quiet thgo" data-theme="${modId}:${i}">Practice this theme · ${n} questions</button>` : ''}</section>`; }).join('') +
      `<section class="note" id="ntraps"><h3>Common traps</h3><p>Questions love these. If you only have ten minutes, read this list.</p><ol class="traps">${n.traps.map(t => `<li><span>${esc(t)}</span></li>`).join('')}</ol></section>
      <section class="note" id="ngloss"><h3>Key terms</h3><dl class="gloss">${n.glossary.map(g => `<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join('')}</dl></section>
      <div class="endcta"><button class="btn primary" data-go="practice">Practice this module</button><button class="btn" data-go="flash">Flashcards</button></div>`;
    el.innerHTML = `<div class="learn"><nav class="rail" aria-label="Sections">${rail}</nav><div class="reading">${body}</div></div>`;
    $$('table', el).forEach(t => { const w = document.createElement('div'); w.className = 'tablewrap'; t.replaceWith(w); w.appendChild(t); });
    $$('[data-jump]', el).forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.jump).scrollIntoView({ behavior: 'smooth' }); });
    $$('[data-go]', el).forEach(b => b.onclick = () => go(b.dataset.go));
    $$('[data-theme]', el).forEach(b => b.onclick = () => go('practice', b.dataset.theme));
    const links = $$('.rail a', el);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.jump === e.target.id));
      }), { rootMargin: '-90px 0px -65% 0px' });
      $$('.note', el).forEach(s => io.observe(s));
    }
  }

  /* ---------- practice engine ---------- */
  function Practice(el, pool, opts) {
    opts = opts || {};
    const prefKey = 'tbp-setup-' + (opts.key || 'x');
    const pref = store.get(prefKey, { types: ['TF', 'MC', 'SA'], count: '20', order: 'random', filter: 'all', theme: '' });
    const themeOpts = () => {
      const groups = [];
      MODS().forEach(m => {
        const qs = pool.filter(q => (q._modId || opts.modId) === m.id);
        if (!qs.length || !m.themes) return;
        const items = m.themes.map((name, k) => [m.id + ':' + k, name, qs.filter(q => q.th === k).length]).filter(x => x[2]);
        groups.push([m, items]);
      });
      const o = ([k, name, n]) => `<option value="${k}" ${pref.theme === k ? 'selected' : ''}>${esc(name)} (${n})</option>`;
      return groups.length > 1 ? groups.map(([m, items]) => `<optgroup label="${pad(m.num)} ${esc(m.name)}">${items.map(o).join('')}</optgroup>`).join('') : groups.map(([, items]) => items.map(o).join('')).join('');
    };
    const hasSA = pool.some(q => q.type === 'SA');
    const pick = (type, name, value, on, label, count) =>
      `<label class="pick"><input type="${type}" name="${name}" value="${value}" ${on ? 'checked' : ''}><span class="bub"></span><span class="t">${label}</span>${count != null ? `<span class="c">${count}</span>` : ''}</label>`;

    function setup() {
      const st = modStats(opts.getPool ? opts.getPool() : pool);
      el.innerHTML = `<div class="setup">
        ${opts.extraSetup || ''}
        <div class="fieldrow"><span class="lab">Question types</span><div class="opts" id="pTypes">${['TF', 'MC', 'SA'].filter(t => t !== 'SA' || hasSA)
          .map(t => pick('checkbox', 'pt', t, pref.types.includes(t), TYPE_LABEL[t], pool.filter(q => q.type === t).length)).join('')}</div></div>
        <div class="fieldrow"><span class="lab">Which questions</span><div class="opts" id="pFilter">${[['all', 'All', null], ['unseen', 'Not tried yet', st.total - st.seen], ['wrong', 'My mistakes', st.wrong], ['notmastered', 'Not right yet', st.total - st.mastered]]
          .map(([v, l, c]) => pick('radio', 'pf', v, pref.filter === v, l, c)).join('')}</div></div>
        <div class="fieldrow"><span class="lab">Session</span><div class="inline-fields">
          <label><span class="lab">How many</span><select class="sel" id="pCount">${['10', '20', '40', 'all'].map(v => `<option ${pref.count === v ? 'selected' : ''} value="${v}">${v === 'all' ? 'All' : v}</option>`).join('')}</select></label>
          <label><span class="lab">Order</span><select class="sel" id="pOrder"><option value="random" ${pref.order === 'random' ? 'selected' : ''}>Shuffled</option><option value="seq" ${pref.order === 'seq' ? 'selected' : ''}>In order</option></select></label>
          <label><span class="lab">Theme</span><select class="sel" id="pTheme"><option value="">All themes</option>${themeOpts()}</select></label>
        </div></div>
        <div class="go"><button class="btn primary" id="pStart">Start practice</button><span class="avail" id="pAvail"></span></div>
      </div>`;
      $$('input', el).forEach(i => i.onchange = avail);
      ['#pCount', '#pOrder', '#pTheme'].forEach(s => $(s, el).onchange = avail);
      if (opts.onSetupRendered) opts.onSetupRendered(el, avail);
      $('#pStart', el).onclick = () => { const qs = build(); if (qs.length) run(qs); };
      avail();
    }
    function readPref() {
      pref.types = $$('#pTypes input:checked', el).map(i => i.value);
      pref.filter = ($('#pFilter input:checked', el) || {}).value || 'all';
      pref.count = $('#pCount', el).value; pref.order = $('#pOrder', el).value; pref.theme = $('#pTheme', el).value;
      store.set(prefKey, pref);
    }
    function candidates() {
      readPref();
      const base = opts.getPool ? opts.getPool() : pool;
      return base.filter(q => pref.types.includes(q.type) && (!pref.theme || themeKey(q, opts.modId) === pref.theme) && (
        pref.filter === 'all' || (pref.filter === 'unseen' && !PROG[q.id]) ||
        (pref.filter === 'wrong' && PROG[q.id] && !PROG[q.id].last) || (pref.filter === 'notmastered' && !(PROG[q.id] && PROG[q.id].last))));
    }
    function avail() {
      const n = candidates().length, take = pref.count === 'all' ? n : Math.min(n, +pref.count);
      const a = $('#pAvail', el);
      a.className = 'avail' + (n ? '' : ' none');
      a.innerHTML = n ? `<b>${take}</b> of ${n} matching questions` : '<b>0</b> questions match. Tick another type or filter.';
      $('#pStart', el).disabled = !n;
    }
    function build() {
      let c = candidates();
      if (pref.order === 'random') c = shuffle(c);
      if (pref.count !== 'all') c = c.slice(0, +pref.count);
      return c;
    }

    let keyHandler = null;
    const stopKeys = () => { if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; } };

    function run(qs) {
      stopKeys();
      let i = 0; const results = [];   // results[i] = {q, ok, chosen:Set|null, skipped}
      const letters = q => q.type === 'TF' ? ['T', 'F'] : q.type === 'MC' ? q.opts.map(o => o[0]) : ['✓'];
      const keyOf = (q, v) => q.type === 'TF' ? (v === 'True' ? 'T' : 'F') : v;
      el.innerHTML = `<div class="run"><div class="qmain" id="qMain"></div><aside class="acard" aria-label="Answer card"><div class="acard-in">
        <h3>Answer card</h3><div class="lab">${esc(opts.title || 'This session')} · ${qs.length} questions</div>
        <div class="ctally"><div><b id="cDone">0</b>Done</div><div class="r"><b id="cOk">0</b>Right</div><div class="w"><b id="cNo">0</b>Wrong</div></div>
        <div class="cgrid" id="cGrid">${qs.map((q, k) => `<div class="crow" data-k="${k}"><span class="i">${k + 1}</span>${letters(q).map(l => `<span class="bub s" data-l="${esc(l)}"></span>`).join('')}</div>`).join('')}</div>
        <div class="legend"><span><i class="bub s f"></i>Right</span><span><i class="bub s no"></i>Wrong</span><span><i class="bub s ring"></i>Correct answer</span><span><i class="bub s skip"></i>Skipped</span></div>
      </div></aside></div>`;
      const main = $('#qMain', el), grid = $('#cGrid', el);
      function markCard(k) {
        const r = results[k], q = qs[k], row = $(`.crow[data-k="${k}"]`, grid);
        if (!r || !row) return;
        row.classList.add('done');
        const correct = new Set(q.type === 'SA' ? ['✓'] : q.ans.split(',').map(v => keyOf(q, v)));
        $$('.bub', row).forEach(b => {
          const l = b.dataset.l;
          b.className = 'bub s';
          if (r.skipped) b.classList.add('skip');
          else if (q.type === 'SA') b.classList.add(r.ok ? 'f' : 'no');
          else if (r.chosen && r.chosen.has(l)) b.classList.add(r.ok || correct.has(l) ? 'f' : 'no');
          else if (!r.ok && correct.has(l)) b.classList.add('ring');
        });
        const done = results.filter(Boolean);
        $('#cDone', el).textContent = done.length;
        $('#cOk', el).textContent = done.filter(x => x.ok).length;
        $('#cNo', el).textContent = done.filter(x => !x.ok && !x.skipped).length;
      }
      function setCur(k) {
        $$('.crow', grid).forEach(r => r.classList.toggle('cur', +r.dataset.k === k));
        const c = $(`.crow[data-k="${k}"]`, grid);
        if (c) { const top = c.offsetTop - grid.offsetTop; if (top < grid.scrollTop || top > grid.scrollTop + grid.clientHeight - 24) grid.scrollTop = top - 40; }
      }
      function show() {
        const q = qs[i]; const multi = q.type === 'MC' && q.ans.includes(',');
        setCur(i);
        let html = `<div class="qline"><div class="qno">Q ${i + 1}<span> / ${qs.length}</span></div><button class="linkbtn" id="qQuit">End session</button></div>
          <div class="lab qmeta">${opts.showModule && q._mod ? esc(q._mod) + ' · ' : ''}${themeName(q, opts.modId) ? esc(themeName(q, opts.modId)) + ' · ' : ''}${TYPE_LABEL[q.type]}${multi ? ' · pick ' + q.ans.split(',').length : ''}</div>
          <p class="qtext">${esc(q.q)}</p>`;
        if (q.type === 'TF') {
          html += `<div class="choices tf"><button class="choice" data-v="True"><span class="bub">T</span><span class="t">True</span></button><button class="choice" data-v="False"><span class="bub">F</span><span class="t">False</span></button></div>`;
        } else if (q.type === 'MC') {
          if (multi) html += `<p class="hint">Select ${q.ans.split(',').length} answers, then check</p>`;
          html += `<div class="choices">${q.opts.map(o => `<button class="choice" data-v="${o[0]}"><span class="bub">${o[0]}</span><span class="t">${esc(o[1])}</span></button>`).join('')}</div>`;
        } else {
          html += `<textarea class="sa" id="saBox" placeholder="Write or think through your answer, then show the model answer." aria-label="Your answer"></textarea>`;
        }
        html += `<div id="fb"></div><div class="qact" id="qAct">${multi ? '<button class="btn primary" id="qCheck">Check answer</button>' : ''}${q.type === 'SA' ? '<button class="btn primary" id="qReveal">Show model answer</button>' : ''}<button class="btn quiet" id="qSkip">Skip</button></div>
          <div class="kbdhint">${q.type === 'TF' ? '<kbd>T</kbd> <kbd>F</kbd> to answer ·' : q.type === 'MC' ? '<kbd>A</kbd>–<kbd>E</kbd> or <kbd>1</kbd>–<kbd>5</kbd> to pick ·' : ''} <kbd>Enter</kbd> next</div>`;
        main.innerHTML = html;
        const top = el.getBoundingClientRect().top + scrollY - 72;
        if (scrollY > top) window.scrollTo({ top });
        let done = false; const picked = new Set();
        const finish = (ok, chosen) => {
          done = true; record(q.id, ok);
          results[i] = { q, ok, chosen: chosen ? new Set([...chosen].map(v => keyOf(q, v))) : null };
          markCard(i);
          const correct = new Set(q.ans.split(','));
          $$('.choice', main).forEach(b => {
            b.disabled = true;
            const v = b.dataset.v;
            if (correct.has(v)) b.classList.add('right');
            else if (chosen && chosen.has(v)) b.classList.add('wrong');
          });
          $('#fb', main).innerHTML = `<div class="verdict ${ok ? 'ok' : 'no'}" role="status"><h4>${ok ? SVG.tick + 'Correct' : SVG.cross + 'Not quite'}</h4>
            ${!ok ? `<p class="ans">Answer: ${esc(q.type === 'TF' ? q.ans : ansText(q))}</p>` : ''}
            ${q.exp ? `<p class="exp">${esc(q.exp)}</p>` : ''}
            ${themeName(q, opts.modId) ? `<div class="src">Theme: ${esc(themeName(q, opts.modId))}</div>` : ''}</div>`;
          $('#qAct', main).innerHTML = `<button class="btn primary" id="qNext">${i + 1 < qs.length ? 'Next question' : 'See results'}</button>`;
          $('#qNext', main).onclick = next; $('#qNext', main).focus({ preventScroll: true });
        };
        const next = () => { i++; i < qs.length ? show() : end(); };
        $('#qQuit', main).onclick = () => { results.filter(Boolean).length ? end() : (stopKeys(), setup()); };
        $('#qSkip', main).onclick = () => { results[i] = { q, ok: false, skipped: true }; markCard(i); next(); };
        if (q.type === 'TF' || (q.type === 'MC' && !multi)) {
          $$('.choice', main).forEach(b => b.onclick = () => { if (!done) finish(b.dataset.v === q.ans, new Set([b.dataset.v])); });
        } else if (multi) {
          $$('.choice', main).forEach(b => b.onclick = () => {
            if (done) return; const v = b.dataset.v;
            picked.has(v) ? picked.delete(v) : picked.add(v); b.classList.toggle('sel', picked.has(v));
          });
          $('#qCheck', main).onclick = () => {
            if (done || !picked.size) return;
            const corr = q.ans.split(',');
            finish(picked.size === corr.length && corr.every(c => picked.has(c)), new Set(picked));
          };
        } else {
          $('#qReveal', main).onclick = () => {
            done = true;
            $('#fb', main).innerHTML = `<div class="verdict info" role="status"><h4>${SVG.note}Model answer</h4><p class="exp">${esc(q.ans)}</p>
              </div>`;
            $('#qAct', main).innerHTML = `<span class="ask">Did you get it?</span><button class="btn no" id="saNo">Not really</button><button class="btn yes" id="saYes">Got it</button>`;
            const mark = ok => { record(q.id, ok); results[i] = { q, ok }; markCard(i); next(); };
            $('#saYes', main).onclick = () => mark(true);
            $('#saNo', main).onclick = () => mark(false);
          };
        }
        stopKeys();
        keyHandler = e => {
          if (/TEXTAREA|SELECT|INPUT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
          const k = e.key.toUpperCase();
          if (k === 'ENTER') {
            const b = $('#qNext', main) || $('#qCheck', main) || $('#qReveal', main);
            if (b && document.activeElement !== b) { e.preventDefault(); b.click(); }
            return;
          }
          if (done) return;
          if (q.type === 'TF' && (k === 'T' || k === 'F')) { const b = $(`.choice[data-v="${k === 'T' ? 'True' : 'False'}"]`, main); b && b.click(); }
          if (q.type === 'MC') {
            let L = k; if (/^[1-5]$/.test(k)) L = 'ABCDE'[+k - 1];
            const b = $(`.choice[data-v="${L}"]`, main); if (b) b.click();
          }
        };
        document.addEventListener('keydown', keyHandler);
      }
      function end() {
        stopKeys(); setCur(-1);
        const done = results.filter(r => r && !r.skipped);
        const ok = done.filter(r => r.ok).length, n = done.length;
        const wrong = done.filter(r => !r.ok);
        main.innerHTML = `<div class="score"><b>${ok}</b><span>/ ${n}</span><em>${n ? Math.round(100 * ok / n) : 0}% right · session finished${results.filter(r => r && r.skipped).length ? ' · ' + results.filter(r => r && r.skipped).length + ' skipped' : ''}</em></div>
          <div class="qact">${wrong.length ? `<button class="btn primary" id="rRetry">Retry the ${wrong.length} I missed</button>` : ''}<button class="btn" id="rNew">New session</button></div>
          ${wrong.length ? `<div class="listhead"><h2>What you missed</h2></div><div class="rlist">${wrong.map(r => item(r.q, 'x')).join('')}</div>`
            : `<div class="empty"><h2>Clean card</h2><p>Nothing to review from this session.</p></div>`}`;
        $('#rNew', main).onclick = setup;
        const rr = $('#rRetry', main); if (rr) rr.onclick = () => run(shuffle(wrong.map(r => r.q)));
        if (opts.onEnd) opts.onEnd();
        window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - 72) });
      }
      show();
    }
    return { setup, run, stop: stopKeys, setTheme(k) { pref.theme = k; pref.filter = 'all'; store.set(prefKey, pref); } };
  }

  /* shared review item */
  function item(q, mark, extra) {
    return `<div class="ritem"><div class="k${mark === 'x' ? '' : ' n'}">${mark === 'x' ? SVG.cross.replace('<svg', '<svg width="20" height="20"') : esc(mark || '')}</div><div>
      ${extra || ''}<p class="q">${esc(q.q)}</p>
      ${q.type === 'MC' ? `<p class="o">${q.opts.map(o => esc(o[0] + '. ' + o[1])).join('  ·  ')}</p>` : ''}
      <p class="a">${esc(q.type === 'MC' ? ansText(q).replace(/\n/g, '  ·  ') : q.ans)}</p>
      ${q.exp ? `<p class="e">${esc(q.exp)}</p>` : ''}
      <div class="m">${[themeName(q), PROG[q.id] && PROG[q.id].w ? 'wrong ' + PROG[q.id].w + '×' : ''].filter(Boolean).map(esc).join(' · ')}</div></div></div>`;
  }

  /* ---------- flashcards ---------- */
  function Flashcards(el, pool) {
    let deck = [], i = 0, onlyWeak = false;
    function start() { deck = shuffle(pool.filter(q => !onlyWeak || !(PROG[q.id] && PROG[q.id].last))); i = 0; show(); }
    function show() {
      if (!deck.length) {
        el.innerHTML = `<div class="empty"><h2>${onlyWeak ? 'Nothing left to drill' : 'No cards'}</h2><p>${onlyWeak ? 'You got every card in this module right last time.' : 'This module has no questions.'}</p>${onlyWeak ? '<button class="btn" id="fAll">Show all cards</button>' : ''}</div>`;
        const a = $('#fAll', el); if (a) a.onclick = () => { onlyWeak = false; start(); }; return;
      }
      if (i >= deck.length) { el.innerHTML = `<div class="empty"><h2>Deck finished</h2><p>You went through all ${deck.length} cards.</p><button class="btn primary" id="fAgain">Shuffle and go again</button></div>`; $('#fAgain', el).onclick = start; return; }
      const q = deck[i];
      const front = q.type === 'TF' ? q.q + '\n\nTrue or false?' : q.q;
      const optList = q.type === 'MC' ? `<ul>${q.opts.map(o => `<li><span class="bub">${o[0]}</span>${esc(o[1])}</li>`).join('')}</ul>` : '';
      el.innerHTML = `<div class="flashwrap"><div class="fbar"><span class="count"><b>${i + 1}</b> / ${deck.length}</span>
          <label class="pick"><input type="checkbox" id="fWeak" ${onlyWeak ? 'checked' : ''}><span class="bub"></span><span class="t">Only cards I haven't got right</span></label></div>
        <div class="flash" id="fc" role="button" tabindex="0" aria-label="Flashcard, press Space to flip">
          <div class="face front"><div class="q">${esc(front)}</div>${optList}<div class="lab after">${esc(themeName(q) || TYPE_LABEL[q.type])}</div><span class="flipnote">Click or Space to flip</span></div>
          <div class="face back"><div class="ans">${esc(ansText(q))}</div>${q.exp ? `<div class="exp">${esc(q.exp)}</div>` : ''}</div>
        </div>
        <div class="fact"><button class="btn quiet" id="fPrev" ${i ? '' : 'disabled'}>Back</button><button class="btn quiet" id="fFlip">Flip</button><span class="spacer"></span>
          <button class="btn no" id="fNo">Didn't know <kbd>←</kbd></button><button class="btn yes" id="fYes">Knew it <kbd>→</kbd></button></div></div>`;
      const fc = $('#fc', el), flip = () => fc.classList.toggle('flipped');
      fc.onclick = flip; $('#fFlip', el).onclick = flip;
      $('#fPrev', el).onclick = () => { i = Math.max(0, i - 1); show(); };
      $('#fYes', el).onclick = () => { record(q.id, true); i++; show(); };
      $('#fNo', el).onclick = () => { record(q.id, false); i++; show(); };
      $('#fWeak', el).onchange = e => { onlyWeak = e.target.checked; start(); };
    }
    document.addEventListener('keydown', e => {
      if (!el.offsetParent || /TEXTAREA|SELECT/.test(e.target.tagName) || (e.target.tagName === 'INPUT' && e.target.type !== 'checkbox')) return;
      if (e.key === ' ') { const fc = $('#fc', el); if (fc) { e.preventDefault(); fc.classList.toggle('flipped'); } }
      else if (e.key === 'ArrowRight') { const b = $('#fYes', el); b && b.click(); }
      else if (e.key === 'ArrowLeft') { const b = $('#fNo', el); b && b.click(); }
    });
    return { start };
  }

  /* ---------- mistakes ---------- */
  function renderMistakes(el, pool, practiceWrong) {
    const wrong = pool.filter(q => PROG[q.id] && !PROG[q.id].last).sort((a, b) => PROG[b.id].t - PROG[a.id].t);
    if (!wrong.length) { el.innerHTML = `<div class="empty"><h2>No mistakes on this card</h2><p>Questions you get wrong land here and stay until you answer them right.</p></div>`; return; }
    el.innerHTML = `<div class="listhead" style="padding-top:0"><h2>${wrong.length} to fix</h2><button class="btn primary" id="mGo">Practice these ${wrong.length}</button></div>
      <div class="rlist">${wrong.map(q => item(q, 'x')).join('')}</div>`;
    $('#mGo', el).onclick = () => practiceWrong(shuffle(wrong));
  }

  /* ---------- module page ---------- */
  function modulePage() {
    const id = document.body.dataset.module;
    const meta = window.MODULES.find(m => m.id === id);
    const pool = window.QBANK[id];
    const idx = store.get('tbp-modindex', {}); idx[id] = pool.map(q => q.id); store.set('tbp-modindex', idx);
    const n = window.NOTES[id] || {};
    $('#mTag').textContent = n.tagline || '';
    const sel = $('#modJump');
    sel.innerHTML = window.MODULES.map(m => `<option value="${modFile(m)}" ${m.id === id ? 'selected' : ''}>${pad(m.num)} ${esc(m.name)}</option>`).join('');
    sel.onchange = () => location.href = sel.value + (location.hash || '');
    const panes = { learn: $('#pLearn'), practice: $('#pPractice'), flash: $('#pFlash'), mistakes: $('#pMistakes') };
    const pr = Practice(panes.practice, pool, { key: id, title: meta.name, modId: id });
    const fl = Flashcards(panes.flash, pool);
    const started = {};
    function counts() { const w = modStats(pool).wrong; const c = $('#cntMist'); c.textContent = w; c.classList.toggle('hot', !!w); }
    function tab(t, scroll) {
      if (!panes[t]) t = 'learn';
      Object.entries(panes).forEach(([k, p]) => p.hidden = k !== t);
      $$('.tabs button').forEach(b => { const on = b.dataset.tab === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      if (t !== 'practice') pr.stop();
      if (t === 'practice' && !started.practice) { pr.setup(); started.practice = 1; }
      if (t === 'flash' && !started.flash) { fl.start(); started.flash = 1; }
      if (t === 'mistakes') renderMistakes(panes.mistakes, pool, qs => { tab('practice'); started.practice = 1; pr.run(qs); });
      counts();
      store.set('tbp-last', { mod: id, tab: t });
      if (history.replaceState) history.replaceState(null, '', '#' + t);
      if (scroll) window.scrollTo({ top: 0 });
    }
    $$('.tabs button').forEach(b => b.onclick = () => { if (b.dataset.tab === 'practice') started.practice = 0; tab(b.dataset.tab); });
    renderNotes(id, panes.learn, (t, theme) => { if (theme) { pr.setTheme(theme); started.practice = 0; } tab(t, true); }, pool);
    $('#cntQ').textContent = pool.length;
    document.addEventListener('click', e => { if (e.target.closest('.choice, #saYes, #saNo, #fYes, #fNo')) setTimeout(counts, 0); });
    tab((location.hash || '#learn').slice(1));
  }

  /* ---------- mixed exam page ---------- */
  function examPage() {
    const all = [];
    window.MODULES.forEach(m => (window.QBANK[m.id] || []).forEach(q => { q._mod = m.name; q._modId = m.id; q._num = m.num; all.push(q); }));
    const chosen = new Set(store.get('tbp-exam-mods', window.MODULES.map(m => m.id)));
    const getPool = () => all.filter(q => chosen.has(q._modId));
    const extra = `<div class="fieldrow"><span class="lab">Modules</span><div class="opts" id="eMods">${window.MODULES.map(m =>
      `<label class="pick"><input type="checkbox" value="${m.id}" ${chosen.has(m.id) ? 'checked' : ''}><span class="bub"></span><span class="t">${pad(m.num)} ${esc(m.name)}</span></label>`).join('')}</div></div>`;
    const pr = Practice($('#exam'), all, {
      key: 'exam', showModule: true, extraSetup: extra, getPool, title: 'Mixed exam',
      onSetupRendered(el, avail) {
        $$('#eMods input', el).forEach(i => i.onchange = () => {
          i.checked ? chosen.add(i.value) : chosen.delete(i.value);
          store.set('tbp-exam-mods', [...chosen]); avail();
        });
      }
    });
    pr.setup();
    const box = $('#searchBox'), out = $('#searchOut'), meta = $('#searchMeta');
    const hl = (s, t) => { const e = esc(s); if (!t) return e; const re = new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); return e.replace(re, '<mark>$1</mark>'); };
    let timer;
    box.oninput = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const t = box.value.trim(), tl = t.toLowerCase();
        if (tl.length < 3) { out.innerHTML = ''; meta.textContent = tl.length ? 'Type at least 3 letters' : ''; return; }
        const hits = all.filter(q => (q.q + ' ' + q.opts.map(o => o[1]).join(' ') + ' ' + q.exp + ' ' + q.ans).toLowerCase().includes(tl));
        meta.textContent = hits.length ? `${hits.length} match${hits.length === 1 ? '' : 'es'}${hits.length > 40 ? ', showing the first 40' : ''}` : 'No matches. Try a shorter word.';
        out.innerHTML = hits.length ? `<div class="rlist">${hits.slice(0, 40).map(q => `<div class="ritem"><div class="k n">${pad(q._num)}</div><div>
          
          <p class="q">${hl(q.q, t)}</p>${q.type === 'MC' ? `<p class="o">${q.opts.map(o => hl(o[0] + '. ' + o[1], t)).join('  ·  ')}</p>` : ''}
          <p class="a">${hl(q.type === 'MC' ? ansText(q).replace(/\n/g, '  ·  ') : q.ans, t)}</p>${q.exp ? `<p class="e">${hl(q.exp, t)}</p>` : ''}
          <div class="m">${esc(q._mod)}${themeName(q) ? ' · ' + esc(themeName(q)) : ''} · ${TYPE_LABEL[q.type]}</div></div></div>`).join('')}</div>` : '';
      }, 120);
    };
    if (location.hash === '#search') box.focus();
  }

  // First visit only: a small, dismissible "star the repo" card.
  function starPrompt() {
    if (store.get('tbp-star-seen', false)) return;
    const box = document.createElement('aside');
    box.className = 'starcard'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'starTitle');
    box.innerHTML = `<p class="lab">New here?</p>
      <h2 id="starTitle">Found this helpful?</h2>
      <p>If this test bank helps you study, please star the repository on GitHub. It helps other students find it.</p>
      <div class="starbtns"><a class="btn primary small" id="starGo" href="https://github.com/vendouple/BIT-TestBank-Summary-2026" target="_blank" rel="noopener">★ Star on GitHub</a><button class="btn quiet small" id="starNo">Maybe later</button></div>
      <p class="starmore">Made by <a href="https://github.com/vendouple" target="_blank" rel="noopener">vendouple</a> · <a href="https://github.com/vendouple?tab=repositories" target="_blank" rel="noopener">see my other repos</a></p>`;
    const close = () => { store.set('tbp-star-seen', true); box.remove(); document.removeEventListener('keydown', esc); };
    const esc = e => { if (e.key === 'Escape') close(); };
    document.body.appendChild(box);
    $('#starGo', box).addEventListener('click', close);
    $('#starNo', box).onclick = close;
    document.addEventListener('keydown', esc);
  }

  initTheme();
  setTimeout(starPrompt, 1200);
  const page = document.body.dataset.page;
  if (page === 'home') home();
  else if (page === 'module') modulePage();
  else if (page === 'exam') examPage();
})();
