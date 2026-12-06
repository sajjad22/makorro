import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, 'src', 'data', 'site.json');
const FONT_PATH = path.join(__dirname, 'public', 'fonts', 'Pirah.ttf');
const PORT = 4322;

const html = `<!doctype html>
<html lang="sd" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>makorro.com — RTL Editor</title>
  <style>
    @font-face {
      font-family: 'Pirah';
      src: url('/Pirah.ttf') format('truetype');
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px 16px 80px;
      background: #f8fafc;
      color: #0f172a;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .wrap { max-width: 780px; margin: 0 auto; }
    h1 { margin: 0 0 6px; font-size: 1.5rem; }
    .sub { color: #475569; margin: 0 0 24px; font-size: 0.95rem; }
    .card {
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 18px;
      margin-bottom: 18px;
    }
    .card h2 { margin: 0 0 14px; font-size: 1.15rem; color: #c81e1e; }
    label { display: block; font-size: 0.85rem; color: #475569; margin: 10px 0 4px; }
    input[type="text"], textarea, select {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 1.05rem;
      background: #fff;
    }
    .rtl-input {
      direction: rtl;
      text-align: right;
      font-family: 'Pirah', 'Noto Naskh Arabic', Tahoma, sans-serif;
      font-size: 1.3rem;
      line-height: 1.6;
    }
    .ltr-input {
      direction: ltr;
      text-align: left;
      font-family: ui-monospace, monospace;
      font-size: 0.92rem;
    }
    textarea.rtl-input { min-height: 110px; resize: vertical; }
    .item-box {
      border: 1px dashed #cbd5e1;
      border-radius: 8px;
      padding: 14px;
      margin-bottom: 12px;
      background: #fafafa;
    }
    .row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
    .row > * { flex: 1; min-width: 180px; }
    .btn {
      border: none;
      border-radius: 8px;
      padding: 9px 16px;
      font-size: 0.95rem;
      cursor: pointer;
      font-weight: 600;
    }
    .btn-add { background: #e2e8f0; color: #0f172a; margin-top: 6px; }
    .btn-del { background: #fee2e2; color: #b91c1c; padding: 6px 12px; font-size: 0.85rem; margin-top: 8px; }
    .bar {
      position: fixed;
      bottom: 0; left: 0; right: 0;
      background: #ffffff;
      border-top: 1px solid #e2e8f0;
      padding: 12px 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
    }
    .btn-save { background: #1a3b9c; color: #fff; padding: 11px 28px; font-size: 1rem; }
    .btn-save:hover { background: #152e7a; }
    .status { font-size: 0.95rem; font-weight: 600; color: #16a34a; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>makorro.com — سنڌي ايڊيٽر (RTL Editor)</h1>
    <p class="sub">هتي آساني سان سنڌي ٽيڪسٽ لکو ۽ Save دٻايو. سڀ تبديليون <code>src/data/site.json</code> ۾ محفوظ ٿينديون.</p>

    <div class="card">
      <h2>مک صفحو (Home)</h2>
      <label>ڀليڪار جملو (Welcome Text)</label>
      <input id="welcome" type="text" class="rtl-input" />
    </div>

    <div class="card">
      <h2>اعلان (Announcement)</h2>
      <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
        <input id="annEnabled" type="checkbox" style="width:auto;" />
        <span>مک صفحي تي اعلان ڏيکاريو (Show on home page)</span>
      </label>
      <label>اعلان جو متن (Text)</label>
      <input id="annText" type="text" class="rtl-input" />
      <div class="row">
        <div>
          <label>لنڪ جو نالو (Optional Link Label)</label>
          <input id="annLinkLabel" type="text" class="rtl-input" />
        </div>
        <div>
          <label>لنڪ (Optional URL)</label>
          <input id="annLinkHref" type="text" class="ltr-input" />
        </div>
        <div>
          <label>ختم ٿيڻ جي تاريخ (Expires On — خالي = مستقل)</label>
          <input id="annExpires" type="date" class="ltr-input" />
        </div>
      </div>
    </div>

    <div class="card">
      <h2>مون بابت (About Me)</h2>
      <label>صفحي جو عنوان</label>
      <input id="aboutTitle" type="text" class="rtl-input" />
      <label>تعارف (هر پيراگراف لاءِ هڪ خالي لائين ڇڏيو)</label>
      <textarea id="aboutBody" class="rtl-input"></textarea>
    </div>

    <div class="card">
      <h2>پراجيڪٽس (Projects)</h2>
      <div id="projectsList"></div>
      <button type="button" class="btn btn-add" onclick="addProject()">+ نئون پراجيڪٽ شامل ڪريو</button>
    </div>

    <div class="card">
      <h2>اهم سنڌي لنڪس (Sindhi Links)</h2>
      <label>گوگل شيٽ CSV لنڪ (Optional Google Sheet CSV URL — خالي هجي ته هيٺيان لنڪس هلندا)</label>
      <input id="resourcesSheetUrl" type="text" class="ltr-input" placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv" />
      <div id="resourcesList" style="margin-top:12px;"></div>
      <button type="button" class="btn btn-add" onclick="addResource()">+ نئون لنڪ شامل ڪريو</button>
    </div>

    <div class="card">
      <h2>سوشل ڳانڍاپا (Social Links)</h2>
      <div id="socialList"></div>
      <button type="button" class="btn btn-add" onclick="addSocial()">+ نئون لنڪ شامل ڪريو</button>
    </div>
  </div>

  <div class="bar">
    <button type="button" class="btn btn-save" onclick="saveData()">محفوظ ڪريو (Save)</button>
    <span id="status" class="status"></span>
  </div>

  <script>
    let data = null;

    async function loadData() {
      const res = await fetch('/api/data');
      data = await res.json();
      data.announcement = data.announcement || { enabled: false, text: '', linkLabel: '', linkHref: '', expiresAt: '' };
      data.resources = data.resources || [];
      document.getElementById('resourcesSheetUrl').value = data.resourcesSheetUrl || '';
      document.getElementById('welcome').value = data.home?.welcome || '';
      document.getElementById('annEnabled').checked = Boolean(data.announcement.enabled);
      document.getElementById('annText').value = data.announcement.text || '';
      document.getElementById('annLinkLabel').value = data.announcement.linkLabel || '';
      document.getElementById('annLinkHref').value = data.announcement.linkHref || '';
      document.getElementById('annExpires').value = data.announcement.expiresAt || '';
      document.getElementById('aboutTitle').value = data.about?.title || '';
      document.getElementById('aboutBody').value = (data.about?.paragraphs || []).join('\\n\\n');
      renderProjects();
      renderResources();
      renderSocial();
    }

    function renderProjects() {
      const box = document.getElementById('projectsList');
      box.innerHTML = '';
      data.projects.forEach((p, idx) => {
        const div = document.createElement('div');
        div.className = 'item-box';
        const link = (p.links && p.links[0]) || { label: '', href: '' };
        div.innerHTML = \`
          <label>عنوان (Title)</label>
          <input type="text" class="rtl-input" value="\${esc(p.title)}" oninput="data.projects[\${idx}].title = this.value" />
          <label>تفصيل (Description)</label>
          <textarea class="rtl-input" oninput="data.projects[\${idx}].description = this.value">\${esc(p.description)}</textarea>
          <div class="row">
            <div>
              <label>لنڪ جو نالو (Link Label)</label>
              <input type="text" class="rtl-input" value="\${esc(link.label)}" oninput="ensureLink(\${idx}); data.projects[\${idx}].links[0].label = this.value" />
            </div>
            <div>
              <label>لنڪ (URL)</label>
              <input type="text" class="ltr-input" value="\${esc(link.href)}" oninput="ensureLink(\${idx}); data.projects[\${idx}].links[0].href = this.value" />
            </div>
          </div>
          <button type="button" class="btn btn-del" onclick="data.projects.splice(\${idx}, 1); renderProjects()">ڊاهيو (Remove)</button>
        \`;
        box.appendChild(div);
      });
    }

    function ensureLink(idx) {
      if (!data.projects[idx].links || !data.projects[idx].links.length) {
        data.projects[idx].links = [{ label: '', href: '' }];
      }
    }

    function addProject() {
      data.projects.push({ title: '', description: '', links: [{ label: 'ويب سائيٽ ڏسو', href: 'https://' }] });
      renderProjects();
    }

    function renderResources() {
      const box = document.getElementById('resourcesList');
      box.innerHTML = '';
      const types = ['web', 'pdf', 'playstore', 'youtube', 'text'];
      data.resources.forEach((r, idx) => {
        const div = document.createElement('div');
        div.className = 'item-box';
        const opts = types.map(t => \`<option value="\${t}" \${(r.type || 'web') === t ? 'selected' : ''}>\${t}</option>\`).join('');
        div.innerHTML = \`
          <div class="row">
            <div>
              <label>قسم (Type)</label>
              <select onchange="data.resources[\${idx}].type = this.value">\${opts}</select>
            </div>
            <div>
              <label>عنوان (Title)</label>
              <input type="text" class="rtl-input" value="\${esc(r.title)}" oninput="data.resources[\${idx}].title = this.value" />
            </div>
            <div>
              <label>مختصر سٽ (One-line Description)</label>
              <input type="text" class="rtl-input" value="\${esc(r.description)}" oninput="data.resources[\${idx}].description = this.value" />
            </div>
            <div>
              <label>لنڪ (URL)</label>
              <input type="text" class="ltr-input" value="\${esc(r.href)}" oninput="data.resources[\${idx}].href = this.value" />
            </div>
          </div>
          <button type="button" class="btn btn-del" onclick="data.resources.splice(\${idx}, 1); renderResources()">ڊاهيو (Remove)</button>
        \`;
        box.appendChild(div);
      });
    }

    function addResource() {
      data.resources.unshift({ title: '', description: '', href: 'https://', type: 'web' });
      renderResources();
    }

    function renderSocial() {
      const box = document.getElementById('socialList');
      box.innerHTML = '';
      const icons = [
        'facebook', 'x', 'instagram', 'threads', 'youtube', 'tiktok',
        'linkedin', 'github', 'whatsapp', 'telegram', 'discord',
        'mastodon', 'reddit', 'pinterest', 'snapchat', 'spotify',
        'soundcloud', 'medium', 'substack', 'rss', 'email', 'phone', 'website'
      ];
      data.social.forEach((s, idx) => {
        const div = document.createElement('div');
        div.className = 'item-box';
        const opts = icons.map(ic => \`<option value="\${ic}" \${s.icon === ic ? 'selected' : ''}>\${ic}</option>\`).join('');
        div.innerHTML = \`
          <div class="row">
            <div>
              <label>آئيڪان (Icon)</label>
              <select onchange="data.social[\${idx}].icon = this.value">\${opts}</select>
            </div>
            <div>
              <label>نالو (Label)</label>
              <input type="text" class="rtl-input" value="\${esc(s.label)}" oninput="data.social[\${idx}].label = this.value" />
            </div>
            <div>
              <label>لنڪ (URL / mailto:)</label>
              <input type="text" class="ltr-input" value="\${esc(s.href)}" oninput="data.social[\${idx}].href = this.value" />
            </div>
          </div>
          <button type="button" class="btn btn-del" onclick="data.social.splice(\${idx}, 1); renderSocial()">ڊاهيو (Remove)</button>
        \`;
        box.appendChild(div);
      });
    }

    function addSocial() {
      data.social.push({ icon: 'website', label: '', href: 'https://' });
      renderSocial();
    }

    async function saveData() {
      data.home.welcome = document.getElementById('welcome').value.trim();
      data.resourcesSheetUrl = document.getElementById('resourcesSheetUrl').value.trim();
      data.announcement = {
        enabled: document.getElementById('annEnabled').checked,
        text: document.getElementById('annText').value.trim(),
        linkLabel: document.getElementById('annLinkLabel').value.trim(),
        linkHref: document.getElementById('annLinkHref').value.trim(),
        expiresAt: document.getElementById('annExpires').value.trim(),
      };
      data.about.title = document.getElementById('aboutTitle').value.trim();
      data.about.paragraphs = document.getElementById('aboutBody').value
        .split(/\\n\\s*\\n/)
        .map(s => s.trim())
        .filter(Boolean);

      const res = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data, null, 2),
      });
      const status = document.getElementById('status');
      if (res.ok) {
        status.textContent = 'محفوظ ٿي ويو! (Saved)';
        setTimeout(() => status.textContent = '', 3000);
      } else {
        status.style.color = '#dc2626';
        status.textContent = 'Error saving!';
      }
    }

    function esc(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    loadData();
  </script>
</body>
</html>`;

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

  if (req.method === 'GET' && req.url === '/api/data') {
    const raw = fs.readFileSync(DATA_PATH, 'utf8');
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(raw);
    return;
  }

  if (req.method === 'POST' && req.url === '/api/save') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        fs.writeFileSync(DATA_PATH, JSON.stringify(parsed, null, 2) + '\n', 'utf8');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`RTL Editor running at http://127.0.0.1:${PORT}`);
});
