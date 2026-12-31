// ===== 1. Settings =====
const PAGE_SIZE = 25;
const COLUMNS = ["company_number", "name", "old_name", "state", "incorporated", "status", "paid_up_capital_inr"];

let companies = [];   // every record, plus cleaned-up search text
let matches = [];     // records that pass the search and filters
let fuse;             // fuzzy search index
let page = 1;

const $ = (id) => document.getElementById(id);

// ===== 2. Read the CSV =====
// Handles quoted values, commas inside quotes, doubled quotes and Windows line endings.
function parseCSV(text) {
  const rows = [];
  let row = [], value = "", quoted = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { value += '"'; i++; }
      else if (c === '"') quoted = false;
      else value += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(value); value = ""; }
    else if (c === "\n") { row.push(value); rows.push(row); row = []; value = ""; }
    else if (c !== "\r") value += c;
  }
  if (value !== "" || row.length) { row.push(value); rows.push(row); }
  return rows;
}

// ===== 3. Clean text for comparing (the original data is never changed) =====
function normalise(text) {
  return text.toLowerCase()
    .replace(/\bpvt\b/g, "private")
    .replace(/\bltd\b/g, "limited")
    .replace(/[^a-z0-9]/g, "");   // removes spaces and punctuation
}

// Drop the legal ending, so that "privatelimited" does not make unrelated names look alike.
const core = (clean) => clean.replace(/(privatelimited|limited)$/, "");

// ===== 4. Search =====
function search(query) {
  const q = normalise(query);
  if (!q) return query.trim() ? [] : companies.map((c) => ({ c })).sort(byName);

  const exactCin = companies.find((c) => c.cin === q);
  if (exactCin) return [{ c: exactCin, label: "Exact CIN match" }];

  const qCore = core(q);
  const looksLikeCin = /^[ul]\d{5}/.test(q);
  const found = new Map();   // company -> best match
  const add = (c, rank, label, score = 0) => {
    if (!found.has(c)) found.set(c, { c, rank, label, score });
  };

  for (const c of companies) {
    if (c.full === q) add(c, 1, "Exact name");
    else if (qCore && c.short === qCore) add(c, 2, "Exact name, ignoring legal ending");
    else if (c.oldFull === q || (qCore && c.oldShort === qCore)) add(c, 3, "Matched old name");
    else if (q.length >= 3 && c.full.includes(q)) add(c, c.full.startsWith(q) ? 4 : 5, "Partial name");
    else if (q.length >= 3 && c.oldFull.includes(q)) add(c, 6, "Matched old name");
    else if (q.length >= 4 && /\d/.test(q) && c.cin.includes(q)) add(c, 7, "Partial CIN");
  }

  // A wrong CIN must not "fuzzy match" a different company.
  if (!looksLikeCin && qCore.length >= 3) {
    for (const r of fuse.search(qCore)) {
      add(r.item, 8, "Similar name", r.score);
    }
  }

  return [...found.values()].sort((a, b) => a.rank - b.rank || a.score - b.score || byName(a, b));
}

function byName(a, b) {
  return a.c.data.name.localeCompare(b.c.data.name) || a.c.cin.localeCompare(b.c.cin);
}

// ===== 5. Filters =====
function update() {
  const state = $("state").value, status = $("status").value;
  matches = search($("search").value).filter((m) =>
    (!state || m.c.data.state === state) && (!status || m.c.data.status === status));
  page = 1;
  render();
}

// ===== 6. Show results =====
// textContent (not innerHTML) means data can never run as code.
function el(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function formatDate(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${Number(d)} ${months[m - 1]} ${y}`;
}

function formatMoney(value) {
  if (value === "") return "—";
  const n = Number(value);
  if (n >= 1e7) return `₹${+(n / 1e7).toFixed(2)} crore`;
  if (n >= 1e5) return `₹${+(n / 1e5).toFixed(2)} lakh`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function cell(label, child, className) {
  const td = el("td", "", className);
  td.dataset.label = label;
  td.append(child);
  return td;
}

function makeRow({ c, label }) {
  const d = c.data;
  const tr = el("tr", "");
  const main = el("td", "");
  main.append(el("div", d.name, "name"), el("div", `CIN ${d.company_number}`, "sub"));
  if (d.old_name) main.append(el("div", `Previously ${d.old_name}`, "old"));
  if (label) main.append(el("div", label, "match"));
  const badge = el("span", d.status || "—", "badge " + d.status.toLowerCase().replace(/ /g, "-"));
  tr.append(main, cell("State", d.state || "—"), cell("Status", badge),
    cell("Incorporated", formatDate(d.incorporated)),
    cell("Paid-up capital", formatMoney(d.paid_up_capital_inr), "num"));
  return tr;
}

function render() {
  const total = matches.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  $("results").replaceChildren(...matches.slice(start, start + PAGE_SIZE).map(makeRow));
  $("table").hidden = total === 0;
  $("pager").hidden = total <= PAGE_SIZE;
  $("page-info").textContent = `Page ${page} of ${pages}`;
  $("prev").disabled = page === 1;
  $("next").disabled = page === pages;
  $("download").disabled = total === 0;
  $("message").textContent = total
    ? `${total} ${total === 1 ? "company" : "companies"} found`
    : "No companies found. Check the spelling or CIN, try fewer words, or reset the filters.";
}

// ===== 7. CSV download =====
function escapeCSV(value) {
  return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

function buildCSV(list) {
  const lines = [COLUMNS, ...list.map((m) => COLUMNS.map((col) => m.c.data[col]))];
  return lines.map((line) => line.map(escapeCSV).join(",")).join("\r\n") + "\r\n";
}

function downloadCSV() {
  const slug = (s) => s.toLowerCase().replace(/ /g, "-");
  const parts = ["filesure-companies", slug($("state").value), slug($("status").value),
    $("search").value.trim() ? "search" : ""].filter(Boolean);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([buildCSV(matches)], { type: "text/csv;charset=utf-8" }));
  link.download = parts.join("-") + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

// ===== 8. Start =====
function fillDropdown(id, column) {
  const values = [...new Set(companies.map((c) => c.data[column]).filter(Boolean))].sort();
  $(id).append(...values.map((v) => new Option(v, v)));
}

async function start() {
  try {
    const response = await fetch("companies.csv");
    if (!response.ok) throw new Error("companies.csv could not be loaded");
    const [header, ...rows] = parseCSV(await response.text());
    if (!COLUMNS.every((col) => header.includes(col))) throw new Error("companies.csv has unexpected columns");

    companies = rows.map((row) => {
      const data = Object.fromEntries(header.map((col, i) => [col, row[i] ?? ""]));
      const full = normalise(data.name), oldFull = normalise(data.old_name);
      return { data, cin: normalise(data.company_number), full, oldFull, short: core(full), oldShort: core(oldFull) };
    });

    // threshold: 0 = exact only, 1 = anything. ignoreLocation: a match may be anywhere in the name.
    fuse = new Fuse(companies, {
      keys: [{ name: "short", weight: 2 }, { name: "oldShort", weight: 1 }],
      threshold: 0.3,
      ignoreLocation: true,
      includeScore: true
    });

    fillDropdown("state", "state");
    fillDropdown("status", "status");

    let timer;   // wait until typing pauses before searching
    $("search").addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(update, 200); });
    $("state").addEventListener("change", update);
    $("status").addEventListener("change", update);
    $("reset").addEventListener("click", () => { $("state").value = ""; $("status").value = ""; update(); });
    $("prev").addEventListener("click", () => { page--; render(); });
    $("next").addEventListener("click", () => { page++; render(); });
    $("download").addEventListener("click", downloadCSV);
    update();
  } catch (error) {
    console.error(error);
    $("message").className = "error";
    $("message").textContent = "The company list could not be loaded. Check your connection, run the site through a local server, and refresh.";
  }
}

start();
