/* Renders the page from config.js. You should not need to edit this file. */
{
  if (!window.WORKSHOP) {
    document.getElementById("main").innerHTML = '<section><h2>Something in config.js needs fixing</h2><p>The page could not read <code>config.js</code>, usually because of a missing comma, quote or bracket in the last edit. Press F12 and open the Console to see the line number, or see “If the page goes blank” in README.md.</p></section>';
  }
  const W = window.WORKSHOP || {};
  const S = W.sections || {};
  const $ = (s, r = document) => r.querySelector(s);
  const list = (a) => (Array.isArray(a) ? a : []);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* theme colours */
  const t = W.theme || {};
  const root = document.documentElement.style;
  if (t.primary) root.setProperty("--p", t.primary);
  if (t.accent) root.setProperty("--a", t.accent);
  if (t.soft) root.setProperty("--soft", t.soft);
  if (t.hero) root.setProperty("--hero", t.hero);

  /* simple fields in the header, hero and footer */
  document.querySelectorAll("[data-f]").forEach((el) => {
    el.innerHTML = W[el.dataset.f] ?? "";
    if (el.dataset.href) el.href = W[el.dataset.href] || "#";
  });
  const isPh = (s) => /^\s*\[.*\]\s*$/.test(String(s || ""));
  const plain = (s) => String(s || "").replace(/<[^>]*>/g, "");
  document.title = [plain(W.shortName), plain(W.conference) + " workshop"].filter(Boolean).join(" · ");
  const meta = $('meta[name="description"]');
  if (meta) meta.content = plain(W.tagline);

  $("#ctas").innerHTML = [
    W.primaryButton && `<a class="btn main" href="${esc(W.primaryButton.href)}">${W.primaryButton.label}</a>`,
    W.secondaryButton && `<a class="btn ghost" href="${esc(W.secondaryButton.href)}">${W.secondaryButton.label}</a>`,
    W.paper && W.paper.file && `<a class="btn ghost" href="${esc(W.paper.file)}" download>↓ ${W.paper.label || "Workshop paper (PDF)"}</a>`
  ].filter(Boolean).join("");

  /* banner photo and its credit */
  if (W.heroImage) {
        const ban = $(".banner"), bg = document.createElement("div");
    bg.className = "banner-bg";
    bg.style.backgroundImage = `url("${String(W.heroImage).replace(/"/g, "")}")`;
    const blur = Number.isFinite(+W.heroBlur) ? +W.heroBlur : 6;
    bg.style.filter = `blur(${blur}px) saturate(.75)`;
    ban.style.setProperty("--shade", Number.isFinite(+W.heroDarkness) ? +W.heroDarkness : 0.72);
    ban.prepend(bg);
    ban.classList.add("has-photo");
  }
  if (W.heroCredit) $("#credit").innerHTML = W.heroCredit;

  /* date helpers: "2027-02-12" is formatted; anything else is shown as written */
  const parseDay = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const fmt = (d) => d.toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" });

  /* workshop paper box (About section) */
  const paperBox = () => {
    const P = W.paper;
    if (!P || (!P.file && !P.doi)) return "";
    const doi = String(P.doi || "").trim();
    return `<div class="paper">
      <div><h3>Read the workshop paper</h3>${P.citation ? `<p class="cite">${P.citation}${doi ? ` <a href="https://doi.org/${esc(doi)}">https://doi.org/${esc(doi)}</a>` : ""}</p>` : ""}</div>
      <div class="paper-btns">
        ${P.file ? `<a class="btn main" href="${esc(P.file)}" download>Download PDF</a>` : ""}
        ${doi ? `<a class="btn line" href="https://doi.org/${esc(doi)}">ACM Digital Library</a>` : ""}
      </div></div>`;
  };

  /* one renderer per section */
  const R = {
    about: (c) => `
      <h2>${c.heading || S.about}</h2>
      ${list(c.paragraphs).map((p, i) => `<p${i ? "" : ' class="lead"'}>${p}</p>`).join("")}
      ${paperBox()}
      ${list(c.goals).length ? `${c.goalsHeading ? `<h3 class="sub">${c.goalsHeading}</h3>` : ""}<ul class="goals">${c.goals.map((g) => `<li>${g}</li>`).join("")}</ul>` : ""}`,

    topics: (c) => list(c.items).length && `
      <h2>${c.heading || S.topics}</h2>
      ${c.intro ? `<p class="lead">${c.intro}</p>` : ""}
      <dl class="themes">${c.items.map((x) => `<div><dt>${x.title}</dt><dd>${x.text || ""}</dd></div>`).join("")}</dl>`,

    examples: (c, id = "examples") => list(c.items).length && `
      <h2>${c.heading || S[id]}</h2>
      ${c.intro ? `<p class="lead">${c.intro}</p>` : ""}
      <ul class="items">${c.items.map((x) => `<li class="${x.image ? "with-img" : ""}">
        ${x.image ? (x.url ? `<a class="shot" href="${esc(x.url)}"><img src="${esc(x.image)}" alt="" loading="lazy"></a>` : `<img class="shot" src="${esc(x.image)}" alt="" loading="lazy">`) : ""}
        <div><h3>${x.url ? `<a href="${esc(x.url)}">${x.title}</a>` : x.title}</h3>
        <p>${x.text || ""}</p>
        ${list(x.links).length ? `<p class="links">${x.links.map((l) => `<a href="${esc(l.url)}">${l.label}</a>`).join(" · ")}</p>` : ""}
        ${x.credit ? `<p class="img-credit">${x.credit}</p>` : ""}</div></li>`).join("")}</ul>`,

    call: (c) => `
      <h2>${c.heading || S.call}</h2>
      ${list(c.paragraphs).map((p) => `<p>${p}</p>`).join("")}
      ${list(c.formats).length ? `<ul class="formats">${c.formats.map((f) => `<li>${f.name}${f.detail ? ` (${f.detail})` : ""}</li>`).join("")}</ul>` : ""}
      ${list(c.facts).length ? `<dl class="kv">${c.facts.map((f) => `<div><dt>${f.k}</dt><dd>${f.v}</dd></div>`).join("")}</dl>` : ""}
      ${list(c.details).length ? `${c.detailsHeading ? `<h3 class="sub">${c.detailsHeading}</h3>` : ""}<ul class="details">${c.details.map((d) => `<li>${d}</li>`).join("")}</ul>` : ""}
      <div class="callbox">
        ${c.submitUrl ? (isPh(c.submitUrl)
          ? `<span class="btn main" aria-disabled="true">${c.submitLabel || "Submit"}</span><small>${c.submitUrl}</small>`
          : `<a class="btn main" href="${esc(c.submitUrl)}">${c.submitLabel || "Submit"}</a>`) : ""}
        ${list(c.templates).map((t) => `<a class="btn line" href="${esc(t.url)}">${t.label}</a>`).join("")}
        ${c.note ? `<small>${c.note}</small>` : ""}
      </div>`,

    dates: (c) => list(c.items).length && `
      <h2>${c.heading || S.dates}</h2>
      <ol class="tl">${c.items.map((x) => {
        const d = parseDay(x.date);
        const past = d && d < today;
        const was = parseDay(x.was);
        return `<li class="${past ? "past" : ""}"><span class="what">${x.label}</span><span class="when">${was ? `<s>${fmt(was)}</s> ` : ""}${d ? fmt(d) : x.date}</span></li>`;
      }).join("")}</ol>
      ${c.timezone ? `<p class="tz">${c.timezone}</p>` : ""}`,

    schedule: (c) => list(c.items).length && `
      <h2>${c.heading || S.schedule}</h2>
      <ol class="sched">${c.items.map((x) => {
        if (x.session && !x.title) return `<li class="sess">${x.session}</li>`;
        const brk = !x.detail && /break|lunch/i.test(plain(x.title));
        return `<li class="${brk ? "brk" : ""}"><time>${x.time}</time><div><div class="t">${x.title}</div>${x.detail ? `<div class="d">${x.detail}</div>` : ""}</div></li>`;
      }).join("")}</ol>
      ${c.note ? `<p class="tz">${c.note}</p>` : ""}`,

    organizers: (c, id = "organizers") => list(c.people).length && `
      <h2>${c.heading || S[id]}</h2>
      <div class="people">${c.people.map((p) => {
        const initials = plain(p.name).replace(/[\[\]]/g, "").split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
        const ava = p.photo
          ? `<img class="ava" src="${esc(p.photo)}" alt="${esc(plain(p.name))}" loading="lazy" data-i="${esc(initials)}">`
          : `<div class="ava" aria-hidden="true">${esc(initials)}</div>`;
        const name = p.url ? `<a href="${esc(p.url)}">${p.name}</a>` : p.name;
        return `<article class="person">${ava}<h3>${name}</h3><p class="aff">${p.affiliation || ""}</p>${p.bio ? `<p class="bio">${p.bio}</p>` : ""}</article>`;
      }).join("")}</div>`,

    committee: (c) => list(c.people).length && `
      <h2>${c.heading || S.committee}</h2>
      <ul class="pc">${c.people.map((p) => `<li>${p.name}${p.affiliation ? `, <span>${p.affiliation}</span>` : ""}</li>`).join("")}</ul>`,

    papers: (c) => list(c.items).length && `
      <h2>${c.heading || S.papers}</h2>
      <ul class="papers">${c.items.map((p) => `<li><div class="t">${p.url ? `<a href="${esc(p.url)}">${p.title}</a>` : p.title}</div><div class="au">${p.authors || ""}</div></li>`).join("")}</ul>`,

    faq: (c) => list(c.items).length && `
      <h2>${c.heading || S.faq}</h2>
      <div class="faq">${c.items.map((x) => `<details><summary>${x.q}</summary><div>${x.a}</div></details>`).join("")}</div>`,

    contact: (c) => `
      <h2>${c.heading || S.contact}</h2>
      ${c.text ? `<p>${c.text}</p>` : ""}
      ${c.email ? `<p><a class="mail" href="mailto:${esc(plain(c.email).replace(/[\[\]]/g, ""))}">${c.email}</a></p>` : ""}
      ${list(c.links).length ? `<p class="clinks">${c.links.map((l) => `<a href="${esc(l.url)}">${l.label}</a>`).join("")}</p>` : ""}`
  };

  R.speakers = (c) => R.organizers(c, "speakers");
  R.related = (c) => R.examples(c, "related");

  /* build sections and nav in the order of `sections` */
  const main = $("#main"), nav = $("#nav");
  let navHtml = "", body = "";
  for (const [id, label] of Object.entries(S)) {
    if (!label || !R[id] || !W[id]) continue;
    const html = R[id](W[id]);
    if (!html) continue;
    body += `<section id="${id}">${html}</section>`;
    navHtml += `<a href="#${id}">${label}</a>`;
  }
  main.innerHTML = body;

  /* side panel: key dates, the paper, submit and contact */
  const side = [];
  const D = W.dates || {};
  if (list(D.items).length) side.push(`<div class="box"><h2>Key dates</h2><ul class="kd">${D.items.map((x) => {
    const d = parseDay(x.date), past = d && d < today;
    return `<li class="${past ? "past" : ""}"><span>${x.label}</span><strong>${d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : x.date}</strong></li>`;
  }).join("")}</ul>${D.timezone ? `<p class="small">All deadlines AoE.</p>` : ""}</div>`);
  const C = W.call || {};
  if (C.submitUrl && !isPh(C.submitUrl)) side.push(`<a class="btn main wide" href="${esc(C.submitUrl)}">${C.submitLabel || "Submit"}</a>`);
  if (W.paper && W.paper.file) side.push(`<a class="btn line wide" href="${esc(W.paper.file)}" download>Download the workshop paper (PDF)</a>`);
  const K = W.contact || {};
  if (K.email) side.push(`<div class="box"><h2>Contact</h2><p><a href="mailto:${esc(plain(K.email).replace(/[\[\]]/g, ""))}">${K.email}</a></p></div>`);
  $("#side").innerHTML = side.join("");
  nav.innerHTML = navHtml;

  /* if a photo file is missing, show initials instead of a broken image */
  main.querySelectorAll("img.ava").forEach((img) => img.addEventListener("error", () => {
    const d = document.createElement("div");
    d.className = "ava"; d.textContent = img.dataset.i; d.setAttribute("aria-hidden", "true");
    img.replaceWith(d);
  }, { once: true }));

  /* highlight [placeholders] so unfinished text is easy to spot */
  if (W.highlightPlaceholders) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (walker.nextNode()) if (/\[[^\]]+\]/.test(walker.currentNode.nodeValue)) hits.push(walker.currentNode);
    for (const n of hits) {
      const frag = document.createDocumentFragment();
      n.nodeValue.split(/(\[[^\]]+\])/).forEach((part) => {
        if (!part) return;
        if (/^\[[^\]]+\]$/.test(part)) {
          const s = document.createElement("span");
          s.className = "ph"; s.textContent = part; s.title = "Placeholder: edit in config.js";
          frag.append(s);
        } else frag.append(part);
      });
      n.replaceWith(frag);
    }
  }

  /* mark the section in view */
  if ("IntersectionObserver" in window) {
    const links = new Map([...nav.querySelectorAll("a")].map((a) => [a.hash.slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) {
        links.forEach((a) => a.classList.remove("on"));
        const on = links.get(e.target.id);
        if (on) {
          on.classList.add("on");
          /* keep the active item visible in a sideways-scrolling menu, without touching the page scroll */
          if (nav.scrollWidth > nav.clientWidth) {
            const l = on.offsetLeft - nav.offsetLeft, r = l + on.offsetWidth;
            if (l < nav.scrollLeft || r > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = l - 16;
          }
        }
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    main.querySelectorAll("section").forEach((s) => spy.observe(s));
  }
}
