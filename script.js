/* =========================================================
   Portfolio d'Adem BOURKI
   Le texte français est écrit directement dans index.html.
   Ce fichier contient la traduction anglaise et les interactions.
   ========================================================= */

const EN = {
  "skip": "Skip to content",
  "menu": "Open menu",
  "nav.about": "about",
  "nav.skills": "skills",
  "nav.projects": "projects",
  "nav.path": "background",
  "nav.terminal": "terminal",
  "nav.contact": "contact",

  "hero.roleSr": "Future systems, network and cybersecurity expert, aiming for a CISO role",
  "hero.lead": "First-year Bachelor student at <strong>SUPINFO</strong> and member of the <strong>infrastructure team</strong> of the school's IT lab. I deploy, monitor and secure: Windows and Linux servers, networks, ITSM tools.",
  "hero.cta1": "./see_projects",
  "hero.cta2": "./contact_me",
  "hero.b1": "SUPINFO lab · infra team",
  "hero.b2": "TryHackMe · learning",
  "hero.b3": "SUPINFO ambassador",
  "hero.photoAlt": "Photo of Adem BOURKI",

  "about.title": "cat about_me.txt",
  "about.p1": "I chose IT to understand how systems work, and then how to protect them. My goal: become a true <strong>expert in systems, networks and cybersecurity</strong>, then move into leadership roles such as <strong>CISO</strong> (Chief Information Security Officer).",
  "about.p2": "At SUPINFO, I have already built complete infrastructures with a teammate: a GLPI helpdesk over HTTPS on Windows Server, a Zabbix monitoring setup with alerts, and MySQL databases. At the IT lab, I joined the <strong>infrastructure team</strong> to practise on real projects.",
  "about.p4": "I am also part of the <strong>SUPINFO ambassadors</strong> group. When my schedule allows, I represent the school at <strong>open days</strong> and <strong>education fairs</strong>, and present SUPINFO to prospective students.",
  "about.p3": "On the side, I am building my offensive and defensive security skills on <strong>TryHackMe</strong>, step by step.",
  "about.k1": "school",
  "about.k2": "lab",
  "about.v2": "Infrastructure team",
  "about.k5": "involvement",
  "about.v5": "SUPINFO ambassador",
  "about.k3": "goal",
  "about.v3": "Sys/network & cyber expert → CISO",
  "about.k4": "languages",
  "about.v4": "FR · EN (B2) · ES (A2)",

  "skills.title": "ls ./skills",
  "skills.sys": "Systems & services",
  "skills.cert": "AD CS certificates · HTTPS",
  "skills.vm": "Virtualisation (VMs)",
  "skills.sup": "Monitoring & ITSM",
  "skills.triggers": "Triggers & alerts",
  "skills.inv": "IT asset inventory",
  "skills.ticket": "Ticketing",
  "skills.cyber": "Networking & cybersecurity",
  "skills.ip": "Static IP addressing",
  "skills.threats": "Threats & attacks",
  "skills.cia": "CIA · AAA · MFA",
  "skills.fw": "Firewalls · Wi-Fi (WPA2/3)",
  "skills.db": "Databases",
  "skills.web": "Web development",
  "skills.api": "APIs (fetch)",
  "skills.resp": "Responsive design",
  "skills.a11y": "Accessibility (RGAA)",
  "skills.soft": "Soft skills",
  "skills.team": "Pair work",
  "skills.oral": "Oral presentations",
  "skills.public": "Public speaking",
  "skills.doc": "Technical writing",
  "skills.curious": "Curiosity",

  "projects.title": "./projects --all",
  "projects.filterLabel": "Filter projects",
  "projects.fAll": "all",
  "projects.fDb": "db",
  "projects.note": "// School projects: code and screenshots available on request.",
  "p.duo": "pair project",
  "p.solo": "solo",
  "status.done": "completed",
  "status.wip": "in progress",
  "status.oral": "defence Dec. 2026",
  "status.started": "started",

  "p.glpi.module": "1WICY · Cybersecurity & networks",
  "p.glpi.title": "Secure GLPI helpdesk",
  "p.glpi.desc": "Proof of concept of a request and incident tracking tool for a company, on a Windows Server environment with Windows client machines.",
  "p.glpi.list": "<li>GLPI hosted on an <strong>IIS</strong> web server</li><li>Certificate issued with <strong>AD CS</strong>: site served over <strong>HTTPS</strong>, HTTP → HTTPS redirect</li><li>User-friendly URL for clients through <strong>DNS</strong></li><li>Automatic <strong>inventory</strong> of workstations</li><li>Script that opens a <strong>ticket</strong> when a disk drops below 5% free space</li>",

  "p.zbx.module": "1SYNE · Monitoring",
  "p.zbx.title": "Zabbix monitoring of a web service",
  "p.zbx.desc": "Monitoring setup to keep the internal web service of a fictional company, SupCorp, available.",
  "p.zbx.list": "<li>3 VMs (Debian + Windows Server) with <strong>static IP addressing</strong></li><li><strong>Zabbix</strong> server + MySQL + Nginx/PHP on Debian</li><li>Zabbix agents on Windows (MSI) and Linux, with templates</li><li><strong>Triggers</strong>: IIS service (w3svc), ping, CPU load, disk space</li><li>Distinct severities and real incident tests (IIS stopped, VM shut down)</li>",

  "p.sgbd.module": "1SGBD · Databases",
  "p.sgbd.desc": "Relational database design and operation project, based on MySQL's <code>world</code> sample database (countries, cities, languages).",
  "p.sgbd.list": "<li>Data modelling with the <strong>Merise</strong> method</li><li><strong>SQL</strong> scripts per region, with foreign key integrity checks</li><li>Analysis of the existing model's limits</li>",

  "p.cine.module": "1WEB1 · JavaScript",
  "p.cine.desc": "Website for a cinema: visitors browse the catalogue and search for films in real time.",
  "p.cine.list": "<li>Film data fetched from an <strong>API</strong> (<code>fetch</code>)</li><li>Live search without page reload, with typing delay (debounce)</li><li>Error handling for a reliable site</li>",

  "p.html.module": "1HTML · Web integration",
  "p.html.title": "Online shop for a boxing club",
  "p.html.desc": "Complete e-commerce website in HTML/CSS, built as a school project themed around the Ami Boxing association in Herblay (unofficial site).",
  "p.html.list": "<li>Home, 4 categories, 8 product pages, cart, support, 404 page</li><li><strong>Responsive</strong>: desktop, tablet and mobile</li><li><strong>Accessibility</strong> following RGAA, with a WCAG compliance report</li><li>Contact form connected to a mailbox</li>",

  "p.lab.module": "SUPINFO IT lab",
  "p.lab.title": "Infra team & TryHackMe",
  "p.lab.desc": "At SUPINFO's IT lab, I work with the infrastructure team on infrastructure projects. On the side, I train on TryHackMe to grow my cybersecurity skills.",
  "p.lab.soon": "// upcoming projects will land here",

  "path.title": "history | background",
  "path.t1when": "2026 → today",
  "path.t1": "Bachelor in Computer Science · SUPINFO",
  "path.t1d": "1st year: systems, networks, cybersecurity, databases, web development.",
  "path.t2when": "2026 → today",
  "path.t2": "SUPINFO IT lab · infrastructure team",
  "path.t2d": "Team infrastructure projects outside of class.",
  "path.t4when": "2026 → today",
  "path.t4": "SUPINFO ambassador",
  "path.t4d": "Representing the school at open days and education fairs: presenting the programmes and talking with prospective students.",
  "path.t3when": "High school",
  "path.t3": "French Baccalauréat (general track)",
  "path.t3d": "Majors in Mathematics, Computer Science (NSI) and English, Contemporary World (AMC).",

  "term.title": "./interactive_terminal",
  "term.hint": "Type <code>help</code> to see the available commands.",
  "term.label": "Interactive terminal",

  "contact.title": "ping adem",
  "contact.lead": "A question, a project, an opportunity? Write to me, I answer quickly.",
  "footer": "handmade, hosted on GitHub Pages"
};

/* ---------- Langue ---------- */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* stockage indisponible */ } }
};

const FR = {};
document.querySelectorAll("[data-i18n]").forEach(el => { FR[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll("[data-i18n-aria]").forEach(el => { FR[el.dataset.i18nAria] = el.getAttribute("aria-label") || ""; });
document.querySelectorAll("[data-i18n-alt]").forEach(el => { FR[el.dataset.i18nAlt] = el.alt; });
FR["menu"] = FR["menu"] || "Ouvrir le menu";

let lang = store.get("lang") || ((navigator.language || "fr").startsWith("fr") ? "fr" : "en");

function setLang(l) {
  lang = l;
  const dict = l === "en" ? EN : FR;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const v = dict[el.dataset.i18n]; if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const v = dict[el.dataset.i18nAria]; if (v) el.setAttribute("aria-label", v);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => {
    const v = dict[el.dataset.i18nAlt]; if (v) el.alt = v;
  });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
  store.set("lang", l);
  restartTyping();
  resetTerminal();
}
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

/* ---------- Texte qui s'écrit tout seul ---------- */
const ROLES = {
  fr: ["futur expert systèmes, réseaux & cyber", "objectif : RSSI", "passionné de cybersécurité", "membre du pôle infra · labo SUPINFO"],
  en: ["future systems, network & cyber expert", "goal: CISO", "cybersecurity enthusiast", "infra team member · SUPINFO lab"]
};
const typedEl = document.getElementById("typed");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let typingTimer = null;

function restartTyping() {
  clearTimeout(typingTimer);
  const list = ROLES[lang];
  if (reduced) { typedEl.textContent = list[0]; return; }
  let i = 0, j = 0, deleting = false;
  (function tick() {
    const word = list[i];
    typedEl.textContent = word.slice(0, j);
    if (!deleting && j < word.length) { j++; typingTimer = setTimeout(tick, 55); }
    else if (!deleting) { deleting = true; typingTimer = setTimeout(tick, 1800); }
    else if (j > 0) { j--; typingTimer = setTimeout(tick, 28); }
    else { deleting = false; i = (i + 1) % list.length; typingTimer = setTimeout(tick, 300); }
  })();
}

/* ---------- Menu mobile ---------- */
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
}));

/* ---------- Filtres des projets ---------- */
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(b => { b.classList.toggle("active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
  const f = btn.dataset.filter;
  projects.forEach(p => p.classList.toggle("hidden", f !== "all" && !p.dataset.cat.split(" ").includes(f)));
}));

/* ---------- Apparition au défilement ---------- */
const revealEls = document.querySelectorAll(".section .card, .timeline li, .section h2");
if ("IntersectionObserver" in window && !reduced) {
  revealEls.forEach(el => el.classList.add("reveal"));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
}

/* ---------- Terminal interactif ---------- */
const out = document.getElementById("term-out");
const form = document.getElementById("term-form");
const input = document.getElementById("term-cmd");
const history = []; let hIndex = 0;

const T = {
  fr: {
    welcome: "Bienvenue sur le terminal d'Adem. Tape 'help' pour commencer.",
    help: [
      "Commandes disponibles :",
      "  whoami      qui suis-je",
      "  skills      mes compétences",
      "  projects    mes projets",
      "  contact     me contacter",
      "  lang        changer de langue (fr/en)",
      "  clear       effacer l'écran"
    ],
    whoami: ["Adem BOURKI", "Étudiant en Bachelor 1 à SUPINFO · pôle infra du labo", "Ambassadeur SUPINFO (JPO, salons)", "Objectif : expert systèmes, réseaux & cybersécurité, puis RSSI / CISO"],
    skills: ["[sys]    Windows Server, IIS, Debian, DNS, AD CS", "[sup]    Zabbix, GLPI, inventaire, ticketing", "[cyber]  menaces, CIA/AAA, pare-feu, Wi-Fi, TryHackMe", "[bdd]    SQL, MySQL, Merise", "[web]    HTML, CSS, JavaScript"],
    projects: ["glpi-helpdesk     ✔ terminé   (Windows Server, IIS, HTTPS)", "zabbix-monitoring ✔ terminé   (Debian, triggers, alertes)", "supsimulation     … en cours  (MySQL, Merise)", "cinevallee        … soutenance (JavaScript, API)", "boutique-boxe     ✔ terminé   (HTML/CSS, RGAA)"],
    contact: ["email    : adembourki2@hotmail.com", "linkedin : linkedin.com/in/adem-bourki", "github   : github.com/adembourki"],
    sudo: "Bien essayé 😉 Cet incident sera signalé… à Adem.",
    notFound: c => `commande introuvable : ${c} (tape 'help')`
  },
  en: {
    welcome: "Welcome to Adem's terminal. Type 'help' to start.",
    help: [
      "Available commands:",
      "  whoami      who I am",
      "  skills      my skills",
      "  projects    my projects",
      "  contact     get in touch",
      "  lang        switch language (fr/en)",
      "  clear       clear the screen"
    ],
    whoami: ["Adem BOURKI", "1st-year Bachelor student at SUPINFO · lab infra team", "SUPINFO ambassador (open days, fairs)", "Goal: systems, network & cybersecurity expert, then CISO"],
    skills: ["[sys]    Windows Server, IIS, Debian, DNS, AD CS", "[mon]    Zabbix, GLPI, inventory, ticketing", "[cyber]  threats, CIA/AAA, firewalls, Wi-Fi, TryHackMe", "[db]     SQL, MySQL, Merise", "[web]    HTML, CSS, JavaScript"],
    projects: ["glpi-helpdesk     ✔ done        (Windows Server, IIS, HTTPS)", "zabbix-monitoring ✔ done        (Debian, triggers, alerts)", "supsimulation     … in progress (MySQL, Merise)", "cinevallee        … defence     (JavaScript, API)", "boxing-shop       ✔ done        (HTML/CSS, RGAA)"],
    contact: ["email    : adembourki2@hotmail.com", "linkedin : linkedin.com/in/adem-bourki", "github   : github.com/adembourki"],
    sudo: "Nice try 😉 This incident will be reported… to Adem.",
    notFound: c => `command not found: ${c} (type 'help')`
  }
};

function print(text, cls = "out") {
  (Array.isArray(text) ? text : [text]).forEach(t => {
    const d = document.createElement("div");
    d.className = "line " + cls;
    d.textContent = t;
    out.appendChild(d);
  });
  out.scrollTop = out.scrollHeight;
}
function resetTerminal() { out.innerHTML = ""; print(T[lang].welcome, "hl"); }

function run(raw) {
  const cmd = raw.trim().toLowerCase();
  print("adem@supinfo:~$ " + raw, "in");
  if (!cmd) return;
  const t = T[lang];
  const [name, arg] = cmd.split(/\s+/);
  switch (name) {
    case "help": case "aide": print(t.help); break;
    case "whoami": print(t.whoami); break;
    case "skills": case "competences": print(t.skills); break;
    case "projects": case "projets": case "ls": print(t.projects); break;
    case "contact": print(t.contact); break;
    case "clear": case "cls": out.innerHTML = ""; break;
    case "lang": setLang(arg === "en" || arg === "fr" ? arg : (lang === "fr" ? "en" : "fr")); break;
    case "sudo": print(t.sudo, "err"); break;
    default: print(t.notFound(name), "err");
  }
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const v = input.value;
  if (v.trim()) { history.push(v); }
  hIndex = history.length;
  input.value = "";
  run(v);
});
input.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && hIndex > 0) { hIndex--; input.value = history[hIndex]; e.preventDefault(); }
  if (e.key === "ArrowDown") { hIndex = Math.min(history.length, hIndex + 1); input.value = history[hIndex] || ""; e.preventDefault(); }
});
document.querySelector(".term").addEventListener("click", () => input.focus());

/* ---------- Démarrage ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
setLang(lang);
