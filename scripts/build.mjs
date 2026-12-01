// Generates every visual block of the profile README as self-hosted SVG,
// in a dark and a light version. No third-party image services: nothing breaks.
//
//   node scripts/build.mjs
//
// Edit the CONTENT section below and run it again.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, "..", "assets");
mkdirSync(OUT, { recursive: true });
const ICONS = JSON.parse(readFileSync(join(here, "icons.json"), "utf8"));

/* ═══════════════════════════ CONTENT ═══════════════════════════ */

const NAME = "Mario Herrero Delgado";
const ROLE = "Chief Technology Officer · Digital Architect";
const TAGLINES = [
  "Architecting the systems a growing organisation runs on.",
  "Turning manual operations into platforms that run themselves.",
  "Zoho One, custom platforms and applied AI, wired as one.",
];
const CHIPS = ["CTO @ Sinergia FP", "CEO @ IntegraciónCRM", "Open to work"];

const COMPANY = {
  name: "IntegraciónCRM", url: "integracioncrm.com", role: "Founder & CEO",
  pitch: "A CRM that fits your business, not the other way round.",
  text: "We start from the CRM you already have, like Zoho, or build one from scratch. On top we build your own app: a screen for every role, data organised the way your team works and a portal for your clients. Then we connect and automate it with the rest of your tools.",
  services: [
    ["Custom CRM & portals", "Your interface and client portal, with your brand"],
    ["Zoho CRM implementation", "Modules, pipelines, roles and processes"],
    ["Automation", "Leads, tasks and alerts with no manual work"],
    ["Integrations & APIs", "Connect the CRM to what you already use"],
    ["Data & reporting", "Clean data and dashboards you can trust"],
    ["Training centres", "Admissions, students, Moodle and paperwork"],
  ],
};

const METRICS = [
  { n: "8+", l: ["years building CRM/ERP", "& automation"] },
  { n: "–30%", l: ["management time cut", "through automation"] },
  { n: "50+", l: ["platforms & tools", "across the stack"] },
  { n: "1", l: ["unified operations platform", "for every department"] },
];

const FOCUS = [
  { i: "compass", t: "Strategy & architecture", d: "Tech roadmap, build-vs-buy calls, systems design, vendor selection and data governance." },
  { i: "layers", t: "Platform engineering", d: "In-house operations portal on Next.js, React and Postgres, layered on top of Zoho CRM." },
  { i: "plug", t: "Integration & automation", d: "CRM, LMS, telephony, e-signature, accounting and messaging, connected through APIs." },
  { i: "spark", t: "Applied AI", d: "LLM-powered document reading, call-quality reviews and drafting assistants. Human in the loop." },
  { i: "shield", t: "Security & governance", d: "Role-based access checked server-side, audit trails, secrets that never reach the browser." },
  { i: "people", t: "People & change", d: "Training, documentation and change management. Adoption is the real deliverable." },
];

const ARCH_HUB = { t: "Operations Platform", s: "Next.js · React · PostgreSQL" };
const ARCH_NODES = [
  { icon: "zoho", t: "Zoho One", s: "CRM · Books · Sign · WorkDrive" },
  { icon: "moodle", t: "Campus LMS", s: "Moodle" },
  { mono: "RO", t: "Telephony", s: "Ringover webphone" },
  { icon: "whatsapp", t: "Messaging", s: "WhatsApp · Sibila" },
  { icon: "claude", t: "Applied AI", s: "Claude API" },
  { icon: "stripe", t: "Payments", s: "Stripe · Zoho Books" },
  { icon: "supabase", t: "Data", s: "Postgres · Supabase" },
  { icon: "clerk", t: "Identity", s: "Clerk · Entra ID" },
];

// [label, iconKey | null, monogram?]
const STACK = [
  ["Zoho One", [
    ["Zoho CRM", "zoho"], ["Deluge", "zoho"], ["Zoho Books", "zoho"], ["Zoho Sign", "zoho"],
    ["WorkDrive", "zoho"], ["Zoho Analytics", "zoho"], ["Zoho Desk", "zoho"], ["Campaigns", "zoho"],
    ["Zoho Flow", "zoho"], ["Zoho Forms", "zoho"], ["Zoho Writer", "zoho"], ["Zoho Mail", "zoho"],
    ["Bookings", "zoho"], ["Zoho Creator", "zoho"],
  ]],
  ["Engineering", [
    ["JavaScript", "javascript"], ["Node.js", "nodedotjs"], ["Next.js", "nextdotjs"], ["React", "react"],
    ["Tailwind CSS", "tailwindcss"], ["Motion", null, "MO"], ["Magic UI", null, "MU"], ["Chart.js", "chartdotjs"],
    ["D3.js", "d3"], ["Leaflet", "leaflet"], ["OpenStreetMap", "openstreetmap"], ["pdf-lib", null, "PDF"],
  ]],
  ["Data & cloud", [
    ["PostgreSQL", "postgresql"], ["Supabase", "supabase"], ["Neon", null, "NE"], ["Vercel", "vercel"],
    ["Cloudflare", "cloudflare"], ["GitHub", "github"], ["GitHub Actions", "githubactions"], ["Git", "git"],
  ]],
  ["Identity", [
    ["Clerk", "clerk"], ["Microsoft Entra ID", null, "EN"], ["OAuth 2.0", null, "OA"],
  ]],
  ["Integrations", [
    ["Moodle", "moodle"], ["Ringover", null, "RO"], ["Sibila", null, "SB"], ["WhatsApp", "whatsapp"],
    ["Microsoft 365", null, "M3"], ["Stripe", "stripe"], ["ClickUp", "clickup"], ["REST & Webhooks", "openapiinitiative"],
  ]],
  ["Growth", [
    ["Meta Ads", "meta"], ["Google Ads", "googleads"], ["TikTok", "tiktok"], ["Instagram", "instagram"],
    ["Trustpilot", "trustpilot"], ["WordPress", "wordpress"], ["HubSpot", "hubspot"], ["Salesforce", null, "SF"],
  ]],
  ["AI", [
    ["Claude API", "claude"], ["Claude Code", "anthropic"],
  ]],
];

const JOURNEY = [
  { y: "2013", r: "Restaurant Manager", o: "Grupo VIPS · Alsea", x: "Later franchise openings consultant (VIPSmart)", p: "2013 – 2017" },
  { y: "2017", r: "VIP Hospitality & Trainer", o: "Centerplate", x: "Corporate boxes at the Metropolitano stadium", p: "2017 – 2020" },
  { y: "2018", r: "CRM/ERP Manager", o: "Grupo Colón · IECM", x: "Also ran training centres and taught digital skills", p: "2018 – 2024" },
  { y: "2024", r: "Senior Zoho Consultant", o: "Agencia Reinicia", x: "Zoho One implementations and web analytics", p: "2024 – 2025" },
  { y: "2025", r: "Chief Technology Officer", o: "Sinergia FP", x: "Digital strategy, data, platforms and AI", p: "2025 – present", now: true },
];

const PRINCIPLES = [
  ["Architecture before tools", "Map the process and the data first. Pick the pieces after."],
  ["One source of truth", "The CRM is the backbone. Everything else connects by API."],
  ["Automate the repeatable", "Done the same way twice? It's a flow, a script or an integration."],
  ["Secure by default", "Secrets stay server-side. Permissions are checked server-side."],
  ["Fail gracefully", "If a vendor goes down, the team keeps working and syncs later."],
  ["Adoption over launch", "A system nobody uses doesn't exist. Training ships with it."],
];

/* ═══════════════════════════ THEMES ═══════════════════════════ */

const THEMES = {
  dark: {
    bg: "#0d1117", card: "#121a26", card2: "#0f1622", border: "#223047", text: "#e6edf3",
    muted: "#8b9bb0", faint: "#4b5a70", a1: "#22d3ee", a2: "#8b5cf6", a3: "#38bdf8",
    heroA: "#0a1120", heroB: "#101c34", dot: "#ffffff", dotO: 0.06, glowO: 0.35, chip: "#162133",
    code: { kw: "#c792ea", key: "#82aaff", str: "#c3e88d", pun: "#89ddff", com: "#546e7a" },
    darkBrands: true,
  },
  light: {
    bg: "#ffffff", card: "#f7f9fc", card2: "#ffffff", border: "#e2e8f0", text: "#0b1220",
    muted: "#526072", faint: "#a3b0c2", a1: "#0891b2", a2: "#7c3aed", a3: "#0284c7",
    heroA: "#f5f9ff", heroB: "#eaf2ff", dot: "#0b1220", dotO: 0.07, glowO: 0.22, chip: "#ffffff",
    code: { kw: "#7c3aed", key: "#2563eb", str: "#15803d", pun: "#0e7490", com: "#94a3b8" },
    darkBrands: false,
  },
};

// Brand colours (lightened in dark mode where the original has poor contrast).
const BRAND = {
  zoho: ["#E42527", "#ff5a5c"], nextdotjs: ["#000000", "#ffffff"], react: ["#087ea4", "#61DAFB"],
  nodedotjs: ["#5FA04E", "#7cc36a"], postgresql: ["#4169E1", "#6b8cff"], javascript: ["#c9b000", "#F7DF1E"],
  tailwindcss: ["#06B6D4", "#38d6f0"], vercel: ["#000000", "#ffffff"], moodle: ["#F98012", "#ff9a3d"],
  claude: ["#D97757", "#e8906f"], anthropic: ["#191919", "#f0eee6"], hubspot: ["#FF7A59", "#ff8f73"],
  whatsapp: ["#1fa855", "#25D366"], wordpress: ["#21759B", "#4aa3d4"], git: ["#F05032", "#ff6a4f"],
  github: ["#181717", "#ffffff"], githubactions: ["#2088FF", "#4ea1ff"], supabase: ["#3ECF8E", "#3ECF8E"],
  clerk: ["#6C47FF", "#8c6dff"], stripe: ["#635BFF", "#8a84ff"], clickup: ["#7B68EE", "#9a8bff"],
  chartdotjs: ["#FF6384", "#ff7b97"], d3: ["#F9A03C", "#ffb35c"], leaflet: ["#199900", "#3cc71f"],
  openstreetmap: ["#5a9e4b", "#7EBC6F"], meta: ["#0467DF", "#3b8bff"], googleads: ["#4285F4", "#5e9bff"],
  tiktok: ["#000000", "#ffffff"], instagram: ["#FF0069", "#ff3d8b"], trustpilot: ["#00B67A", "#1fd394"],
  cloudflare: ["#F38020", "#ff9a45"], openapiinitiative: ["#6BA539", "#86c44f"],
};
const MONO = { MO: "#e5b800", MU: "#8b5cf6", PDF: "#e2483d", NE: "#00b87a", EN: "#0078d4", OA: "#475569",
  RO: "#00a3a3", SB: "#5b5bd6", M3: "#0078d4", SF: "#00A1E0" };

/* ═══════════════════════════ HELPERS ═══════════════════════════ */

const SANS = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', 'Helvetica Neue', Arial, sans-serif`;
const MONOF = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Rough text width for system sans (good enough for layout).
const tw = (s, size, weight = 400) => s.length * size * (weight >= 600 ? 0.64 : 0.59);

function wrap(text, max) {
  const out = [];
  let line = "";
  for (const w of text.split(" ")) {
    if ((line + " " + w).trim().length > max) { out.push(line.trim()); line = w; }
    else line += " " + w;
  }
  if (line.trim()) out.push(line.trim());
  return out;
}

function svg(w, h, body, t, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>
  text { font-family: ${SANS}; }
  .mono { font-family: ${MONOF}; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  @keyframes pulse { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
  @keyframes ring { 0% { r: 6; opacity: .7; } 100% { r: 18; opacity: 0; } }
  @keyframes blink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }
  @keyframes shimmer { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
  .in { animation: fadeUp .7s cubic-bezier(.2,.8,.2,1) both; }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
</style>
${body}
</svg>`;
}

function icon(key, x, y, size, t) {
  if (key === "zoho") {
    // Official Zoho logo (zoho.com/branding), 1024×450: drawn wider than the square slot
    const z = ICONS.zohoOfficial, w = size * 1.8, h = w * 352 / 1016;
    return `<svg x="${(x + size / 2 - w / 2).toFixed(2)}" y="${(y + size / 2 - h / 2).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" viewBox="${z.viewBox}">${z.paths.map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join("")}</svg>`;
  }
  const d = ICONS[key];
  if (!d) return "";
  const c = BRAND[key] ? BRAND[key][t.darkBrands ? 1 : 0] : t.text;
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24"><path fill="${c}" d="${d}"/></svg>`;
}
function mono(code, x, y, size) {
  const c = MONO[code] || "#64748b";
  const fs = code.length > 2 ? size * 0.36 : size * 0.46;
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${size * 0.26}" fill="${c}"/>
<text x="${x + size / 2}" y="${y + size / 2 + fs * 0.36}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff" letter-spacing="-.2">${code}</text>`;
}
const logo = (item, x, y, size, t) => (item.icon || item[1] ? icon(item.icon || item[1], x, y, size, t) : mono(item.mono || item[2], x, y, size));

const defs = (t) => `<defs>
  <linearGradient id="ga" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.a1}"/><stop offset="1" stop-color="${t.a2}"/></linearGradient>
  <linearGradient id="gv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.a1}"/><stop offset="1" stop-color="${t.a2}"/></linearGradient>
  <linearGradient id="fadeLine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${t.a1}" stop-opacity=".9"/><stop offset=".5" stop-color="${t.a2}" stop-opacity=".5"/><stop offset="1" stop-color="${t.a2}" stop-opacity="0"/></linearGradient>
  <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="${t.dot}" fill-opacity="${t.dotO}"/></pattern>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000" flood-opacity="${t === THEMES.dark ? 0.35 : 0.08}"/></filter>
</defs>`;

/* ═══════════════════════════ BLOCKS ═══════════════════════════ */

function hero(t) {
  const W = 1000, H = 400;
  const code = [
    [["kw", "const "], ["key", "mario"], ["pun", " = {"]],
    [["key", "  role"], ["pun", ": "], ["str", '"Chief Technology Officer"'], ["pun", ","]],
    [["key", "  company"], ["pun", ": "], ["str", '"Sinergia FP"'], ["pun", ","]],
    [["key", "  founder"], ["pun", ": "], ["str", '"IntegraciónCRM"'], ["pun", ","]],
    [["key", "  focus"], ["pun", ": ["], ["str", '"architecture"'], ["pun", ", "], ["str", '"automation"'], ["pun", ","]],
    [["pun", "          "], ["str", '"applied AI"'], ["pun", "],"]],
    [["key", "  stack"], ["pun", ": ["], ["str", '"Zoho One"'], ["pun", ", "], ["str", '"Next.js"'], ["pun", ","]],
    [["pun", "          "], ["str", '"Postgres"'], ["pun", ", "], ["str", '"Claude"'], ["pun", "],"]],
    [["key", "  openToWork"], ["pun", ": "], ["kw", "true"], ["pun", ","]],
    [["pun", "};"]],
  ];
  const cx = 560, cy = 78, cw = 404, ch = 290;
  const codeLines = code.map((parts, i) => {
    const spans = parts.map(([k, s]) => `<tspan fill="${t.code[k]}">${esc(s)}</tspan>`).join("");
    return `<text class="mono in" style="animation-delay:${0.35 + i * 0.07}s" x="${cx + 22}" y="${cy + 66 + i * 21}" font-size="12.6" xml:space="preserve">${spans}</text>`;
  }).join("\n");
  const cursorY = cy + 66 + (code.length - 1) * 21;

  // Rotating taglines (each visible 1/3 of a 12s cycle)
  const tl = TAGLINES.map((s, i) => `<text x="44" y="256" font-size="15" fill="${t.muted}" opacity="0">${esc(s)}
    <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.04;0.29;0.333;1" dur="12s" begin="${i * 4}s" repeatCount="indefinite"/></text>`).join("\n");

  let chipX = 44;
  const chips = CHIPS.map((c, i) => {
    const w = tw(c, 12.5, 600) + 30;
    const s = `<g class="in" style="animation-delay:${0.5 + i * 0.08}s"><rect x="${chipX}" y="282" width="${w}" height="30" rx="15" fill="${t.chip}" stroke="${t.border}"/>
      ${i === CHIPS.length - 1 ? `<circle cx="${chipX + 14}" cy="297" r="3" fill="#22c55e"/><circle cx="${chipX + 14}" cy="297" r="3" fill="none" stroke="#22c55e" stroke-width="1.5" style="animation: ring 2s ease-out infinite"/>` : `<circle cx="${chipX + 14}" cy="297" r="3" fill="${i === 0 ? t.a1 : t.a2}"/>`}
      <text x="${chipX + 24}" y="301.5" font-size="12.5" font-weight="600" fill="${t.text}">${esc(c)}</text></g>`;
    chipX += w + 8;
    return s;
  }).join("\n");

  const body = `${defs(t)}
<rect width="${W}" height="${H}" rx="22" fill="${t.heroA}"/>
<rect width="${W}" height="${H}" rx="22" fill="url(#dots)"/>
<circle cx="140" cy="40" r="170" fill="${t.a1}" opacity="${t.glowO}" filter="url(#blur)"/>
<circle cx="900" cy="380" r="200" fill="${t.a2}" opacity="${t.glowO}" filter="url(#blur)"/>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="21.5" fill="none" stroke="${t.border}"/>

<g class="in"><text class="mono" x="44" y="78" font-size="13" fill="${t.a1}" letter-spacing="1.6">HELLO, I&#8217;M</text></g>
<g class="in" style="animation-delay:.08s"><text x="41" y="132" font-size="50" font-weight="800" letter-spacing="-1.8" fill="${t.text}">Mario Herrero</text></g>
<g class="in" style="animation-delay:.16s"><text x="41" y="186" font-size="50" font-weight="800" letter-spacing="-1.8" fill="url(#ga)">Delgado</text></g>
<g class="in" style="animation-delay:.24s"><text x="44" y="226" font-size="17" font-weight="600" fill="${t.text}" opacity=".92">${esc(ROLE)}</text></g>
${tl}
${chips}
<g class="in" style="animation-delay:.6s">
<text class="mono" x="44" y="352" font-size="11.5" fill="${t.faint}">Madrid, Spain  ·  English &amp; Spanish  ·  Zoho One expert</text>
</g>

<g class="in" style="animation-delay:.25s" filter="url(#soft)">
  <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="14" fill="${t.card2}" stroke="${t.border}"/>
  <rect x="${cx}" y="${cy}" width="${cw}" height="38" rx="14" fill="${t.card}"/>
  <rect x="${cx}" y="${cy + 24}" width="${cw}" height="14" fill="${t.card}"/>
  <line x1="${cx}" y1="${cy + 38}" x2="${cx + cw}" y2="${cy + 38}" stroke="${t.border}"/>
  <circle cx="${cx + 20}" cy="${cy + 19}" r="5.5" fill="#ff5f57"/><circle cx="${cx + 38}" cy="${cy + 19}" r="5.5" fill="#febc2e"/><circle cx="${cx + 56}" cy="${cy + 19}" r="5.5" fill="#28c840"/>
  <text class="mono" x="${cx + cw / 2}" y="${cy + 23}" text-anchor="middle" font-size="11.5" fill="${t.muted}">cto.config.js</text>
</g>
${codeLines}
<rect x="${cx + 44}" y="${cursorY - 12}" width="7.5" height="15" fill="${t.a1}" style="animation: blink 1.1s steps(1) infinite"/>`;
  return svg(W, H, body, t, `${NAME} — ${ROLE}`);
}

function company(t) {
  const W = 1000, H = 356, lw = 430;
  const textLines = wrap(COMPANY.text, 52);
  const left = `
<g class="in">
<rect x="28" y="30" width="40" height="40" rx="12" fill="url(#gv)"/>
<g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="41" cy="44" r="4"/><circle cx="55" cy="56" r="4"/><path d="M44.5 46.5l7 7"/></g>
<text x="80" y="47" font-size="22" font-weight="800" letter-spacing="-.5" fill="${t.text}">${esc(COMPANY.name)}</text>
<text class="mono" x="80" y="66" font-size="11.5" fill="${t.a1}">${esc(COMPANY.role.toUpperCase())}  ·  ${esc(COMPANY.url)}</text>
</g>
<g class="in" style="animation-delay:.1s">
${wrap(COMPANY.pitch, 34).map((l, k) => `<text x="28" y="${110 + k * 24}" font-size="18" font-weight="700" letter-spacing="-.3" fill="${t.text}">${esc(l)}</text>`).join("")}
${textLines.map((l, k) => `<text x="28" y="${168 + k * 20}" font-size="13.2" fill="${t.muted}">${esc(l)}</text>`).join("")}
</g>
<g class="in" style="animation-delay:.2s">
<rect x="28" y="${H - 64}" width="232" height="40" rx="12" fill="url(#gv)"/>
<text x="144" y="${H - 39}" text-anchor="middle" font-size="13.5" font-weight="700" fill="#fff">Visit integracioncrm.com  →</text>
<text x="276" y="${H - 39}" font-size="12.5" fill="${t.muted}">Free initial CRM audit</text>
</g>`;
  const gx = lw + 40, gw = (W - gx - 28 - 12) / 2, gh = 82;
  const tiles = COMPANY.services.map(([h, d], i) => {
    const x = gx + (i % 2) * (gw + 12), y = 28 + Math.floor(i / 2) * (gh + 12);
    return `<g class="in" style="animation-delay:${0.15 + i * 0.06}s">
<rect x="${x + 0.5}" y="${y + 0.5}" width="${gw - 1}" height="${gh - 1}" rx="13" fill="${t.card2}" stroke="${t.border}"/>
<text class="mono" x="${x + 16}" y="${y + 26}" font-size="11" font-weight="700" fill="url(#ga)">${String(i + 1).padStart(2, "0")}</text>
<text x="${x + 42}" y="${y + 27}" font-size="14" font-weight="700" fill="${t.text}">${esc(h)}</text>
${wrap(d, 31).map((l, k) => `<text x="${x + 16}" y="${y + 51 + k * 17}" font-size="12.2" fill="${t.muted}">${esc(l)}</text>`).join("")}</g>`;
  }).join("\n");
  const body = `${defs(t)}
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.card}" stroke="${t.border}"/>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="20" fill="url(#dots)"/>
<circle cx="80" cy="300" r="140" fill="${t.a2}" opacity="${t.glowO * 0.5}" filter="url(#blur)"/>
${left}
${tiles}`;
  return svg(W, H, body, t, `${COMPANY.role} of ${COMPANY.name} (${COMPANY.url}): ${COMPANY.pitch} Services: ${COMPANY.services.map((x) => x[0]).join(", ")}`);
}

function openToWork(t) {
  const W = 1000, H = 84, g = "#22c55e";
  const body = `${defs(t)}
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="${g}" fill-opacity="${t === THEMES.dark ? 0.08 : 0.07}" stroke="${g}" stroke-opacity=".45"/>
<circle cx="40" cy="42" r="7" fill="${g}"/>
<circle cx="40" cy="42" r="7" fill="none" stroke="${g}" stroke-width="2" style="animation: ring 2s ease-out infinite"/>
<text x="64" y="37" font-size="17" font-weight="800" letter-spacing="-.2" fill="${t.text}">Open to work</text>
<text x="64" y="58" font-size="13.2" fill="${t.muted}">Open to new opportunities in technology leadership, CRM and digital transformation.</text>
<rect x="${W - 196}" y="23" width="172" height="38" rx="11" fill="${g}"/>
<text x="${W - 110}" y="47" text-anchor="middle" font-size="13.5" font-weight="700" fill="#052e16">Let's talk  →</text>`;
  return svg(W, H, body, t, "Open to work: open to new opportunities in technology leadership, CRM and digital transformation.");
}

function section(n, title, kicker, t) {
  const W = 1000, H = 70;
  const tx = 72 + tw(title, 24, 700) + 22;
  const body = `${defs(t)}
<text class="mono" x="2" y="44" font-size="14" fill="${t.a1}" font-weight="600">${n}</text>
<rect x="40" y="27" width="20" height="20" rx="6" fill="url(#gv)" opacity=".9"/>
<text x="72" y="45" font-size="24" font-weight="750" letter-spacing="-.5" fill="${t.text}">${esc(title)}</text>
<rect x="${tx}" y="36.25" width="${W - 10 - tw(kicker, 11.5) - 18 - tx}" height="1.5" rx=".75" fill="url(#fadeLine)"/>
<text class="mono" x="${W - 4}" y="41" text-anchor="end" font-size="11.5" fill="${t.faint}">${esc(kicker)}</text>`;
  return svg(W, H, body, t, title);
}

function metrics(t) {
  const W = 1000, H = 150, gap = 16, cw = (W - gap * 3) / 4;
  const body = `${defs(t)}` + METRICS.map((m, i) => {
    const x = i * (cw + gap);
    return `<g class="in" style="animation-delay:${i * 0.1}s">
<rect x="${x + 0.5}" y=".5" width="${cw - 1}" height="${H - 1}" rx="16" fill="${t.card}" stroke="${t.border}"/>
<rect x="${x + 20}" y="0" width="36" height="3" rx="1.5" fill="url(#ga)"/>
<text x="${x + 22}" y="74" font-size="44" font-weight="800" letter-spacing="-1.5" fill="url(#gv)">${esc(m.n)}</text>
<text x="${x + 22}" y="104" font-size="13.5" font-weight="600" fill="${t.text}">${esc(m.l[0])}</text>
<text x="${x + 22}" y="123" font-size="13.5" fill="${t.muted}">${esc(m.l[1])}</text></g>`;
  }).join("\n");
  return svg(W, H, body, t, METRICS.map((m) => `${m.n} ${m.l.join(" ")}`).join(" · "));
}

const GLYPH = {
  compass: `<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>`,
  layers: `<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>`,
  plug: `<path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 01-10 0zM12 16v5"/>`,
  spark: `<path d="M12 3l2 5.5L19.5 10 14 12l-2 6-2-6-5.5-2L10 8.5z"/>`,
  shield: `<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>`,
  people: `<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2c3 .3 5.5 2.6 5.5 5.8"/>`,
};

function focus(t) {
  const W = 1000, cols = 3, gap = 16, cw = (W - gap * 2) / 3, ch = 160;
  const rows = Math.ceil(FOCUS.length / cols), H = rows * ch + (rows - 1) * gap;
  const body = `${defs(t)}` + FOCUS.map((f, i) => {
    const x = (i % cols) * (cw + gap), y = Math.floor(i / cols) * (ch + gap);
    const lines = wrap(f.d, 38).map((l, j) => `<text x="${x + 24}" y="${y + 104 + j * 19}" font-size="13.2" fill="${t.muted}">${esc(l)}</text>`).join("");
    return `<g class="in" style="animation-delay:${i * 0.07}s">
<rect x="${x + 0.5}" y="${y + 0.5}" width="${cw - 1}" height="${ch - 1}" rx="16" fill="${t.card}" stroke="${t.border}"/>
<rect x="${x + 22}" y="${y + 22}" width="38" height="38" rx="11" fill="url(#gv)" opacity=".14"/>
<g transform="translate(${x + 30} ${y + 30}) scale(.92)" fill="none" stroke="url(#gv)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${GLYPH[f.i]}</g>
<text x="${x + 24}" y="${y + 84}" font-size="16" font-weight="700" letter-spacing="-.2" fill="${t.text}">${esc(f.t)}</text>
${lines}</g>`;
  }).join("\n");
  return svg(W, H, body, t, "What I lead: " + FOCUS.map((f) => f.t).join(", "));
}

function architecture(t) {
  const W = 1000, H = 540, cx = 500, cy = 270, rx = 352, ry = 196, nh = 64, hw = 270, hh = 92;
  const n = ARCH_NODES.length;
  // Point where the ray from the centre towards (dx,dy) leaves a box of half-size (bw,bh)
  const edge = (dx, dy, bw, bh) => { const k = Math.min(bw / Math.abs(dx || 1e-6), bh / Math.abs(dy || 1e-6)); return [dx * k, dy * k]; };
  let links = "", nodes = "";
  ARCH_NODES.forEach((node, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    const nw = Math.min(262, Math.max(214, Math.max(tw(node.t, 14.5, 700), tw(node.s, 12)) + 84));
    const dx = x - cx, dy = y - cy;
    const [hx, hy] = edge(dx, dy, hw / 2 + 8, hh / 2 + 8);
    const [ex, ey] = edge(-dx, -dy, nw / 2 + 6, nh / 2 + 6);
    const x1 = cx + hx, y1 = cy + hy, x2 = x + ex, y2 = y + ey;
    const c = i % 2 ? t.a2 : t.a1;
    links += `<path id="l${i}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-opacity=".28" stroke-width="1.6" fill="none"/>
<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-opacity=".7" stroke-width="1.6" stroke-dasharray="2 10" stroke-linecap="round" fill="none"><animate attributeName="stroke-dashoffset" from="0" to="${i % 2 ? 24 : -24}" dur="1.2s" repeatCount="indefinite"/></path>
<circle r="4" fill="${c}"><animateMotion dur="${2.4 + (i % 3) * 0.4}s" begin="${(i * 0.3).toFixed(1)}s" repeatCount="indefinite" keyPoints="${i % 2 ? "1;0" : "0;1"}" keyTimes="0;1" calcMode="linear"><mpath href="#l${i}"/></animateMotion></circle>
<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3" fill="${c}"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3" fill="${c}"/>`;
    const nx = x - nw / 2, ny = y - nh / 2;
    nodes += `<g class="in" style="animation-delay:${0.15 + i * 0.06}s">
<rect x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" width="${nw.toFixed(1)}" height="${nh}" rx="15" fill="${t.card}" stroke="${t.border}" filter="url(#soft)"/>
<rect x="${(nx + 14).toFixed(1)}" y="${ny + 14}" width="36" height="36" rx="10" fill="${t.chip}" stroke="${t.border}"/>
${logo(node, nx + 23, ny + 23, 18, t)}
<text x="${(nx + 62).toFixed(1)}" y="${ny + 29}" font-size="14.5" font-weight="700" fill="${t.text}">${esc(node.t)}</text>
<text x="${(nx + 62).toFixed(1)}" y="${ny + 47}" font-size="12" fill="${t.muted}">${esc(node.s)}</text></g>`;
  });
  const body = `${defs(t)}
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="20" fill="${t.card2}" stroke="${t.border}"/>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="20" fill="url(#dots)"/>
<circle cx="${cx}" cy="${cy}" r="150" fill="${t.a1}" opacity="${t.glowO * 0.55}" filter="url(#blur)"/>
${links}
<g class="in">
<rect x="${cx - hw / 2 - 7}" y="${cy - hh / 2 - 7}" width="${hw + 14}" height="${hh + 14}" rx="25" fill="none" stroke="url(#gv)" stroke-width="1.2" style="animation: pulse 3s ease-in-out infinite"/>
<rect x="${cx - hw / 2}" y="${cy - hh / 2}" width="${hw}" height="${hh}" rx="18" fill="url(#gv)"/>
<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="19" font-weight="800" letter-spacing="-.3" fill="#fff">${esc(ARCH_HUB.t)}</text>
<text class="mono" x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="11.5" fill="#ffffff" opacity=".9">${esc(ARCH_HUB.s)}</text></g>
${nodes}`;
  return svg(W, H, body, t, "Architecture: a central operations platform connected to " + ARCH_NODES.map((x) => x.t).join(", "));
}

function stack(t) {
  const W = 1000, labelW = 150, chipH = 34, gapX = 8, gapY = 10, rowGap = 22;
  let y = 0, body = "";
  STACK.forEach(([label, items], r) => {
    let x = labelW, rowY = y; const rowStart = y;
    let chips = "";
    items.forEach((it, i) => {
      const zo = it[1] === "zoho" ? 14 : 0;
      const w = Math.round(12 + 16 + 9 + zo + tw(it[0], 13, 600) + 14);
      if (x + w > W) { x = labelW; rowY += chipH + gapY; }
      chips += `<g class="in" style="animation-delay:${(r * 0.06 + i * 0.025).toFixed(2)}s">
<rect x="${x + 0.5}" y="${rowY + 0.5}" width="${w - 1}" height="${chipH - 1}" rx="10" fill="${t.card}" stroke="${t.border}"/>
${logo(it, x + 12 + zo / 2, rowY + 9, 16, t)}
<text x="${x + 37 + zo}" y="${rowY + 22}" font-size="13" font-weight="600" fill="${t.text}">${esc(it[0])}</text></g>`;
      x += w + gapX;
    });
    body += `<text class="mono" x="0" y="${y + 22}" font-size="12" font-weight="600" fill="${t.a1}" letter-spacing=".4">${esc(label.toUpperCase())}</text>
<text class="mono" x="0" y="${y + 39}" font-size="11" fill="${t.faint}">${items.length} tools</text>
${chips}`;
    y = Math.max(rowY + chipH, rowStart + 44) + rowGap;
    if (r < STACK.length - 1) body += `<line x1="0" y1="${y - rowGap / 2}" x2="${W}" y2="${y - rowGap / 2}" stroke="${t.border}" stroke-dasharray="2 4"/>`;
  });
  const H = y - rowGap + 8;
  return svg(W, H, defs(t) + body, t, "Tech stack: " + STACK.map(([l, it]) => `${l}: ${it.map((x) => x[0]).join(", ")}`).join(". "));
}

function journey(t) {
  const W = 1000, H = 262, n = JOURNEY.length, gap = 12, cw = (W - gap * (n - 1)) / n, lineY = 46;
  let body = `${defs(t)}
<line x1="${cw / 2}" y1="${lineY}" x2="${W - cw / 2}" y2="${lineY}" stroke="${t.border}" stroke-width="2"/>
<rect x="${cw / 2}" y="${lineY - 1}" width="0" height="2" rx="1" fill="url(#ga)"><animate attributeName="width" from="0" to="${W - cw}" dur="1.8s" begin="0.1s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1" keyTimes="0;1"/></rect>`;
  JOURNEY.forEach((j, i) => {
    const x = i * (cw + gap), mx = x + cw / 2;
    const role = wrap(j.r, 16), det = wrap(j.x, 23);
    const oy = 124 + (role.length - 1) * 19 + 26;
    body += `<g class="in" style="animation-delay:${0.2 + i * 0.22}s">
<text class="mono" x="${mx}" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="${j.now ? t.a1 : t.muted}">${j.y}</text>
${j.now ? `<circle cx="${mx}" cy="${lineY}" r="6" fill="none" stroke="${t.a1}" stroke-width="2" style="animation: ring 2s ease-out infinite"/>` : ""}
<circle cx="${mx}" cy="${lineY}" r="7" fill="${j.now ? t.a1 : t.card}" stroke="${j.now ? t.a1 : t.faint}" stroke-width="2"/>
<rect x="${x + 0.5}" y="82.5" width="${cw - 1}" height="178" rx="16" fill="${t.card}" stroke="${j.now ? t.a1 : t.border}" stroke-opacity="${j.now ? 0.7 : 1}"/>
${j.now ? `<rect x="${x + cw - 58}" y="94" width="44" height="20" rx="10" fill="${t.a1}" fill-opacity=".14"/><text class="mono" x="${x + cw - 36}" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="${t.a1}">NOW</text>` : ""}
${role.map((l, k) => `<text x="${x + 16}" y="${124 + k * 19}" font-size="14.5" font-weight="700" letter-spacing="-.2" fill="${t.text}">${esc(l)}</text>`).join("")}
<text x="${x + 16}" y="${oy}" font-size="12.5" font-weight="600" fill="${j.now ? t.a1 : t.a3}">${esc(j.o)}</text>
${det.map((l, k) => `<text x="${x + 16}" y="${oy + 20 + k * 16}" font-size="11.8" fill="${t.muted}">${esc(l)}</text>`).join("")}
<text class="mono" x="${x + 16}" y="244" font-size="11" fill="${t.faint}">${esc(j.p)}</text></g>`;
  });
  return svg(W, H, body, t, "Career: " + JOURNEY.map((j) => `${j.p} ${j.r} at ${j.o}`).join("; "));
}

function principles(t) {
  const W = 1000, cols = 3, gap = 16, cw = (W - gap * 2) / 3, ch = 128;
  const H = Math.ceil(PRINCIPLES.length / cols) * (ch + gap) - gap;
  const body = `${defs(t)}` + PRINCIPLES.map(([h, d], i) => {
    const x = (i % cols) * (cw + gap), y = Math.floor(i / cols) * (ch + gap);
    return `<g class="in" style="animation-delay:${i * 0.07}s">
<rect x="${x + 0.5}" y="${y + 0.5}" width="${cw - 1}" height="${ch - 1}" rx="16" fill="${t.card}" stroke="${t.border}"/>
<text class="mono" x="${x + 22}" y="${y + 36}" font-size="12.5" font-weight="700" fill="url(#ga)">${String(i + 1).padStart(2, "0")}</text>
<text x="${x + 22}" y="${y + 64}" font-size="16" font-weight="700" letter-spacing="-.2" fill="${t.text}">${esc(h)}</text>
${wrap(d, 40).map((l, k) => `<text x="${x + 22}" y="${y + 88 + k * 19}" font-size="13" fill="${t.muted}">${esc(l)}</text>`).join("")}</g>`;
  }).join("\n");
  return svg(W, H, body, t, "Principles: " + PRINCIPLES.map(([h]) => h).join(", "));
}

function button(kind, t) {
  const cfg = {
    linkedin: { label: "Connect on LinkedIn", sub: "linkedin.com/in/marioherrerod", w: 340 },
    email: { label: "Send me an email", sub: "herrerodelgadomario@gmail.com", w: 340 },
    web: { label: "IntegraciónCRM", sub: "integracioncrm.com", w: 260 },
  }[kind];
  const H = 64, W = cfg.w;
  const ic = kind === "web"
    ? `<rect x="16" y="16" width="32" height="32" rx="8" fill="url(#gv)"/><g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><circle cx="27" cy="29" r="3.2"/><circle cx="37" cy="37" r="3.2"/><path d="M29.5 31.5l5 4"/></g>`
    : kind === "linkedin"
    ? `<rect x="16" y="16" width="32" height="32" rx="8" fill="#0A66C2"/><text x="32" y="39" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" letter-spacing="-.5">in</text>`
    : `<rect x="16" y="16" width="32" height="32" rx="8" fill="url(#gv)"/><g fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"><rect x="23" y="25" width="18" height="14" rx="2"/><path d="M23.5 26l8.5 6.5 8.5-6.5"/></g>`;
  const body = `${defs(t)}
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="${t.card}" stroke="${t.border}"/>
${ic}
<text x="62" y="30" font-size="14.5" font-weight="700" fill="${t.text}">${cfg.label}</text>
<text class="mono" x="62" y="48" font-size="11.5" fill="${t.muted}">${cfg.sub}</text>
<path d="M${W - 30} 27l5 5-5 5" fill="none" stroke="${t.a1}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(W, H, body, t, cfg.label);
}

function footer(t) {
  const W = 1000, H = 90;
  const body = `${defs(t)}
<rect x="0" y="10" width="${W}" height="2" rx="1" fill="${t.border}"/>
<clipPath id="fc"><rect x="0" y="10" width="${W}" height="2"/></clipPath><g clip-path="url(#fc)"><rect x="0" y="10" width="${W}" height="2" fill="url(#ga)" style="animation: shimmer 4s linear infinite"/></g>
<text x="${W / 2}" y="52" text-anchor="middle" font-size="14" font-weight="600" fill="${t.text}">Building technology that teams adopt, not endure.</text>
<text class="mono" x="${W / 2}" y="76" text-anchor="middle" font-size="11.5" fill="${t.faint}">Mario Herrero Delgado · CTO · Madrid, Spain · references on request</text>`;
  return svg(W, H, body, t, "Footer");
}

/* ═══════════════════════════ WRITE ═══════════════════════════ */

const SECTIONS = [
  ["about", "01", "About", "who I am"],
  ["company", "02", "My company", "IntegraciónCRM"],
  ["lead", "03", "What I lead", "scope of the role"],
  ["architecture", "04", "The platform I run", "how the pieces connect"],
  ["stack", "05", "Tech stack", `${STACK.reduce((a, [, i]) => a + i.length, 0)} tools`],
  ["journey", "06", "Career", "from operations to technology"],
  ["principles", "07", "How I lead", "what I stand by"],
  ["contact", "08", "Let's talk", "get in touch"],
];

const written = {};
for (const [name, t] of Object.entries(THEMES)) {
  const files = {
    hero: hero(t), metrics: metrics(t), lead: focus(t), architecture: architecture(t),
    stack: stack(t), journey: journey(t), principles: principles(t), footer: footer(t),
    "btn-linkedin": button("linkedin", t), "btn-email": button("email", t), "btn-web": button("web", t),
    company: company(t), "open-to-work": openToWork(t),
  };
  for (const [id, n, title, k] of SECTIONS) files[`h-${id}`] = section(n, title, k, t);
  for (const [f, content] of Object.entries(files)) {
    // The content hash goes in the file name: GitHub's image CDN caches by path,
    // so a changed image must get a new path to show up straight away.
    const hash = createHash("sha256").update(content).digest("hex").slice(0, 8);
    written[`${f}-${name}`] = `${f}-${name}.${hash}.svg`;
    writeFileSync(join(OUT, written[`${f}-${name}`]), content);
  }
}
// Remove stale files and point the README at the new names.
const keep = new Set(Object.values(written));
for (const f of readdirSync(OUT)) if (f.endsWith(".svg") && !keep.has(f)) unlinkSync(join(OUT, f));
const readmePath = join(here, "..", "README.md");
const readme = readFileSync(readmePath, "utf8").replace(
  /\.\/assets\/([a-z-]+-(?:light|dark))(?:\.[0-9a-f]{8})?\.svg(?:\?v=\d+)?/g,
  (m, key) => (written[key] ? `./assets/${written[key]}` : m));
writeFileSync(readmePath, readme);
console.log("OK →", OUT, "· stack tools:", STACK.reduce((a, [, i]) => a + i.length, 0));
