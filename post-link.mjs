import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, 'src', 'data', 'site.json');
const FONT_PATH = path.join(__dirname, 'public', 'fonts', 'Pirah.ttf');
const PORT = 4323;

const html = `<!doctype html>
<html lang="sd" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Post Link — makorro.com</title>
  <style>
    @font-face {
      font-family: 'Pirah';
      src: url('/Pirah.ttf') format('truetype');
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 28px 16px 60px;
      background: #f8fafc;
      color: #0f172a;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .wrap { max-width: 720px; margin: 0 auto; }
    h1 { margin: 0 0 6px; font-size: 1.5rem; color: #c81e1e; }
    .sub { color: #475569; margin: 0 0 20px; font-size: 0.95rem; }
    .card {
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
    }
    label { display: block; font-size: 0.9rem; color: #475569; margin: 12px 0 6px; }
    input[type="text"] {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      background: #fff;
    }
    .rtl-input {
      direction: rtl;
      text-align: right;
      font-family: 'Pirah', 'Noto Naskh Arabic', Tahoma, sans-serif;
      font-size: 1.35rem;
      line-height: 1.6;
    }
    .ltr-input {
      direction: ltr;
      text-align: left;
      font-family: ui-monospace, monospace;
      font-size: 0.95rem;
    }
    .icon-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 10px;
      margin-top: 6px;
    }
    .icon-choice {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 12px 8px;
      border: 1.5px solid #cbd5e1;
      border-radius: 10px;
      background: #fff;
      cursor: pointer;
      font-size: 0.9rem;
      color: #1a3b9c;
    }
    .icon-choice svg { width: 24px; height: 24px; color: #c81e1e; }
    .icon-choice.selected {
      border-color: #c81e1e;
      background: #fff1f2;
      font-weight: 700;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 18px;
      align-items: center;
    }
    .btn {
      border: none;
      border-radius: 8px;
      padding: 10px 20px;
      font-size: 0.98rem;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-primary { background: #1a3b9c; color: #fff; }
    .btn-secondary { background: #e2e8f0; color: #0f172a; }
    .btn-del { background: #fee2e2; color: #b91c1c; padding: 4px 10px; font-size: 0.8rem; }
    .status { font-size: 0.92rem; font-weight: 600; color: #16a34a; }
    .list { list-style: none; padding: 0; margin: 0; }
    .list li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px dashed #cbd5e1;
    }
    .list li:last-child { border-bottom: none; }
    .list-left { display: flex; align-items: center; gap: 10px; }
    .list-left svg { width: 18px; height: 18px; color: #c81e1e; flex-shrink: 0; }
    .list-title {
      font-family: 'Pirah', 'Noto Naskh Arabic', Tahoma, sans-serif;
      font-size: 1.25rem;
      color: #1a3b9c;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>نئون سنڌي لنڪ پوسٽ ڪريو (Post Link)</h1>
    <p class="sub">آئيڪان پاڻ چونڊيو ۽ سڌو سائيٽ ۾ شامل ڪريو يا گوگل شيٽ لاءِ ڪاپي ڪريو.</p>

    <div class="card">
      <label>1. آئيڪان چونڊيو (Select Icon)</label>
      <div class="icon-grid" id="iconGrid"></div>

      <label>2. عنوان (Title)</label>
      <input id="title" type="text" class="rtl-input" placeholder="مثال: سنڌ سلامت" />

      <label>3. مختصر تعارف (One-line Description)</label>
      <input id="desc" type="text" class="rtl-input" placeholder="مثال: سنڌي ادب ۽ ڪتابن جي ويب سائيٽ" />

      <label>4. لنڪ (URL)</label>
      <input id="href" type="text" class="ltr-input" placeholder="https://..." />

      <div class="actions">
        <button type="button" class="btn btn-primary" onclick="postLink()">سائيٽ تي شامل ڪريو (Post to Site)</button>
        <button type="button" class="btn btn-secondary" onclick="copyRow()">گوگل شيٽ لاءِ ڪاپي ڪريو (Copy Row)</button>
        <span id="status" class="status"></span>
      </div>
    </div>

    <div class="card">
      <h2 style="margin:0 0 10px;font-size:1.1rem;color:#c81e1e;">موجود لنڪس (<span id="count">0</span>)</h2>
      <ul class="list" id="linksList"></ul>
    </div>
  </div>

  <script>
    const ICONS = [
      { id: 'web', label: 'ويب (Web)', svg: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' },
      { id: 'pdf', label: 'پي ڊي ايف (PDF)', svg: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15h6"/><path d="M9 11h6"/>' },
      { id: 'playstore', label: 'پلي اسٽور (Play)', svg: '<polygon points="6 3 20 12 6 21 6 3"/>' },
      { id: 'youtube', label: 'يوٽيوب (YouTube)', svg: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>' },
      { id: 'text', label: 'لکڻيون (Text)', svg: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>' },
    ];

    let selectedType = 'web';
    let items = [];

    function renderIcons() {
      const grid = document.getElementById('iconGrid');
      grid.innerHTML = '';
      ICONS.forEach((ic) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'icon-choice' + (selectedType === ic.id ? ' selected' : '');
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ic.svg + '</svg><span>' + ic.label + '</span>';
        btn.onclick = () => {
          selectedType = ic.id;
          renderIcons();
        };
        grid.appendChild(btn);
      });
    }

    async function loadLinks() {
      const res = await fetch('/api/links');
      items = await res.json();
      renderList();
    }

    function renderList() {
      document.getElementById('count').textContent = items.length;
      const ul = document.getElementById('linksList');
      ul.innerHTML = '';
      items.forEach((item, idx) => {
        const ic = ICONS.find((x) => x.id === item.type) || ICONS[0];
        const li = document.createElement('li');
        li.innerHTML = '<div class="list-left"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ic.svg + '</svg><span class="list-title">' + esc(item.title) + '</span></div>';
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-del';
        del.textContent = 'ڊاهيو';
        del.onclick = () => deleteLink(idx);
        li.appendChild(del);
        ul.appendChild(li);
      });
    }

    async function postLink() {
      const title = document.getElementById('title').value.trim();
      const description = document.getElementById('desc').value.trim();
      const href = document.getElementById('href').value.trim();
      if (!title || !href) {
        showStatus('عنوان ۽ لنڪ ضروري آهن!', true);
        return;
      }
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, href, type: selectedType }),
      });
      if (res.ok) {
        items = await res.json();
        document.getElementById('title').value = '';
        document.getElementById('desc').value = '';
        document.getElementById('href').value = '';
        renderList();
        showStatus('شامل ٿي ويو! (Added)');
      }
    }

    async function deleteLink(idx) {
      const res = await fetch('/api/links/' + idx, { method: 'DELETE' });
      if (res.ok) {
        items = await res.json();
        renderList();
        showStatus('ڊاهيو ويو (Removed)');
      }
    }

    async function copyRow() {
      const title = document.getElementById('title').value.trim();
      const description = document.getElementById('desc').value.trim();
      const href = document.getElementById('href').value.trim();
      if (!title || !href) {
        showStatus('عنوان ۽ لنڪ ضروري آهن!', true);
        return;
      }
      const row = [title, description, href, selectedType].join('\\t');
      await navigator.clipboard.writeText(row);
      showStatus('گوگل شيٽ لاءِ ڪاپي ٿي ويو!');
    }

    function showStatus(msg, isErr) {
      const el = document.getElementById('status');
      el.style.color = isErr ? '#dc2626' : '#16a34a';
      el.textContent = msg;
      setTimeout(() => { el.textContent = ''; }, 3000);
    }

    function esc(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    renderIcons();
    loadLinks();
  </script>
</body>
</html>`;

function readSite() {
  return JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
}

function writeSite(site) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(site, null, 2) + '\n', 'utf8');
}

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }

  if (req.method === 'GET' && req.url === '/Pirah.ttf') {
    fs.readFile(FONT_PATH, (err, buf) => {
      if (err) {
        res.writeHead(404);
        res.end();
        return;
      }
      res.writeHead(200, { 'Content-Type': 'font/ttf' });
      res.end(buf);
    });
    return;
  }

  if (req.method === 'GET' && req.url === '/api/links') {
    const site = readSite();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(site.resources || []));
    return;
  }

  if (req.method === 'POST' && req.url === '/api/links') {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => {
      try {
        const item = JSON.parse(body);
        const site = readSite();
        site.resources = site.resources || [];
        site.resources.unshift({
          title: String(item.title || '').trim(),
          description: String(item.description || '').trim(),
          href: String(item.href || '').trim(),
          type: String(item.type || 'web').trim(),
        });
        writeSite(site);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(site.resources));
      } catch {
        res.writeHead(400);
        res.end();
      }
    });
    return;
  }

  if (req.method === 'DELETE' && req.url?.startsWith('/api/links/')) {
    const idx = Number(req.url.split('/').pop());
    const site = readSite();
    if (Array.isArray(site.resources) && idx >= 0 && idx < site.resources.length) {
      site.resources.splice(idx, 1);
      writeSite(site);
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(site.resources || []));
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Post Link tool running at http://127.0.0.1:${PORT}`);
});
