import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const readmePath = path.join(root, "README.md");
const outHtmlPath = path.join(root, "README.html");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const build = JSON.parse(fs.readFileSync(path.join(root, "build.json"), "utf8"));

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineFormat(text) {
  let s = escapeHtml(text);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const h = href.startsWith("#") ? href : escapeHtml(href);
    return `<a href="${h}">${label}</a>`;
  });
  return s;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let inCode = false;
  let codeBuf = [];
  let inUl = false;
  let inTable = false;
  let tableRows = [];

  const flushUl = () => {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
  };

  const flushTable = () => {
    if (!inTable) return;
    if (tableRows.length >= 2) {
      out.push('<div class="table-wrap"><table>');
      tableRows.forEach((row, ri) => {
        const cells = row.split("|").slice(1, -1).map((c) => c.trim());
        if (ri === 1 && cells.every((c) => /^:?-+:?$/.test(c.replace(/\s/g, "")))) return;
        const tag = ri === 0 ? "th" : "td";
        out.push("<tr>" + cells.map((c) => `<${tag}>${inlineFormat(c)}</${tag}>`).join("") + "</tr>");
      });
      out.push("</table></div>");
    }
    inTable = false;
    tableRows = [];
  };

  for (const line of lines) {
    if (line.startsWith("```")) {
      flushUl();
      flushTable();
      if (!inCode) {
        inCode = true;
        codeBuf = [];
      } else {
        out.push(`<pre><code>${escapeHtml(codeBuf.join("\n"))}</code></pre>`);
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }
    if (line.trim().startsWith("|") && line.trim().endsWith("|")) {
      flushUl();
      inTable = true;
      tableRows.push(line.trim());
      continue;
    }
    flushTable();

    if (/^---+$/.test(line.trim())) {
      flushUl();
      out.push("<hr />");
      continue;
    }
    const h = line.match(/^(#{1,3})\s+(.+)$/);
    if (h) {
      flushUl();
      const lvl = h[1].length;
      out.push(`<h${lvl}>${inlineFormat(h[2])}</h${lvl}>`);
      continue;
    }
    const ul = line.match(/^\s*-\s+(.+)$/);
    if (ul) {
      if (!inUl) {
        out.push("<ul>");
        inUl = true;
      }
      out.push(`<li>${inlineFormat(ul[1])}</li>`);
      continue;
    }
    flushUl();
    if (line.trim() === "") continue;
    out.push(`<p>${inlineFormat(line)}</p>`);
  }
  flushUl();
  flushTable();
  return out.join("\n");
}

const md = fs.readFileSync(readmePath, "utf8");
const bodyHtml = markdownToHtml(md);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Cloud Hopper (קופצני העננים) — README</title>
    <style>
      :root {
        --sky-top: #7ec8ff;
        --sky-bottom: #e8f6ff;
        --navy: #1b2a4a;
        --teal: #06d6a0;
        --gold: #ffd166;
        --coral: #ff6b6b;
        --blue: #118ab2;
      }
      body {
        margin: 0;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
        background: linear-gradient(180deg, var(--sky-top) 0%, var(--sky-bottom) 42%, #ffffff 100%);
        color: var(--navy);
        line-height: 1.65;
        padding: 28px 16px 56px;
      }
      .wrap {
        max-width: 940px;
        margin: 0 auto;
      }
      .hero {
        background: linear-gradient(135deg, #1b2a4a 0%, #118ab2 60%, #06d6a0 100%);
        color: #ffffff;
        border-radius: 26px;
        padding: 28px 32px;
        box-shadow: 0 18px 42px rgba(27, 42, 74, 0.22);
        margin-bottom: 24px;
        border: 4px solid var(--gold);
      }
      .hero-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 12px;
      }
      .badge {
        background: rgba(255, 255, 255, 0.16);
        border: 1px solid rgba(255, 255, 255, 0.35);
        color: #ffe66d;
        padding: 4px 12px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 700;
      }
      .card {
        background: rgba(255, 255, 255, 0.96);
        border-radius: 24px;
        padding: 28px 32px;
        box-shadow: 0 14px 34px rgba(27, 42, 74, 0.1);
        border: 2px solid #cbe7ff;
      }
      h1 {
        color: #1b2a4a;
        border-bottom: 4px solid var(--gold);
        padding-bottom: 8px;
      }
      h2 {
        color: var(--blue);
        margin-top: 28px;
        border-left: 6px solid var(--teal);
        padding-left: 12px;
      }
      h3 {
        color: var(--coral);
      }
      code {
        background: #eef6ff;
        color: #0b4f6c;
        padding: 2px 7px;
        border-radius: 7px;
        font-weight: 600;
        font-size: 0.92em;
      }
      pre {
        background: #14213d;
        color: #f8f9fa;
        padding: 16px 18px;
        border-radius: 16px;
        overflow-x: auto;
        border-left: 6px solid var(--gold);
      }
      pre code {
        background: transparent;
        color: inherit;
        padding: 0;
      }
      .table-wrap {
        overflow-x: auto;
        margin: 14px 0;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        border-radius: 14px;
        overflow: hidden;
      }
      th {
        background: linear-gradient(90deg, #1b2a4a, #118ab2);
        color: #ffe66d;
        text-align: left;
        padding: 10px 14px;
      }
      td {
        padding: 9px 14px;
        border-bottom: 1px solid #e1effa;
      }
      tr:nth-child(even) td {
        background: #f5faff;
      }
      a {
        color: #0077b6;
        font-weight: 700;
        text-decoration: none;
      }
      a:hover {
        text-decoration: underline;
      }
      ul {
        padding-left: 22px;
      }
      li {
        margin-bottom: 6px;
      }
    </style>
  </head>
  <body>
    <div class="wrap">
      <header class="hero">
        <div style="font-size: 28px; font-weight: 900;">☁️🌟 Cloud Hopper (קופצני העננים)</div>
        <div style="opacity: 0.92; margin-top: 4px;">Colourful Project Documentation &amp; Quick-Start Guide</div>
        <div class="hero-badges">
          <span class="badge">Version: ${escapeHtml(pkg.version)}</span>
          <span class="badge">Build #${escapeHtml(build.buildNumber)}</span>
          <span class="badge">Built: ${escapeHtml(build.builtAt)}</span>
          <span class="badge">Keyboard-First · Age 5</span>
        </div>
      </header>
      <main class="card">
        ${bodyHtml}
      </main>
    </div>
  </body>
</html>
`;

fs.writeFileSync(outHtmlPath, html, "utf8");
console.log(`[docs:html] Wrote colourful README.html (${html.length} bytes)`);
