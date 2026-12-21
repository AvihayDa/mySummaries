/* ==========================================================================
   Site content – edit ONLY this block to add booklets or courses.
   See README.md ("Updating the site") for step-by-step instructions.
   ========================================================================== */
const COURSES = [
  {
    number: "2340124",
    title: "מבוא לתכנות מערכות (מת״מ)",
    booklets: [
      {
        id: "python",                 // short name used in the visit statistics
        title: "שפת Python",
        description: "כל חומר ה-Python של הקורס, מיסודות השפה ועד התחביר המתקדם, עם דוגמאות קוד צבעוניות.",
        pdf: "_pdf/Python Summary - 12.2026.pdf",
        cover: "assets/covers/python.webp",
        status: "available",          // "available" | "soon"
        pages: 39,
        size: "418 KB",
        updated: "2026-12-07"         // YYYY-MM-DD
      },
      {
        id: "cpp",
        title: "שפת C++",
        description: "כל חומר ה-C++ של הקורס, ממחלקות ותבניות ועד STL ומצביעים חכמים.",
        pdf: "",
        cover: "assets/covers/cpp.webp",
        status: "soon",
        pages: null,
        size: "",
        updated: ""
      }
    ]
  }
];

/* ==========================================================================
   Rendering – no need to touch anything below.
   ========================================================================== */
(function () {
  const root = document.getElementById("courses");
  if (!root) return;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Keep Latin runs such as "C++" in left-to-right order inside Hebrew text.
  const txt = (s) => String(s).split(/([A-Za-z][A-Za-z0-9]*(?:\+\+|#)?)/)
    .map((part, i) => i % 2 ? `<span dir="ltr">${esc(part)}</span>` : esc(part)).join("");
  const url = (p) => encodeURI(p);
  const fileName = (p) => p.split("/").pop();
  const monthYear = (iso) => {
    const d = new Date(iso + "T12:00:00");
    return isNaN(d) ? "" : new Intl.DateTimeFormat("he-IL", { month: "long", year: "numeric" }).format(d);
  };

  const icon = {
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg>'
  };

  const card = (b) => {
    const soon = b.status !== "available";
    const meta = soon
      ? '<li>בכתיבה</li>'
      : [b.pages ? `<li>${b.pages} עמודים</li>` : "",
         b.updated ? `<li>עודכן ב${esc(monthYear(b.updated))}</li>` : ""].join("");
    const actions = soon
      ? '<p class="card__later">החוברת תעלה לכאן ברגע שתהיה מוכנה.</p>'
      : `<div class="card__actions">
           <a class="btn btn--primary" href="${url(b.pdf)}" target="_blank" rel="noopener" data-stat="${esc(b.id)}-view">${icon.eye}<span>צפייה</span></a>
           <a class="btn btn--ghost" href="${url(b.pdf)}" download="${esc(fileName(b.pdf))}" data-stat="${esc(b.id)}-download">${icon.down}<span>הורדה</span>${b.size ? `<small dir="ltr">${esc(b.size)}</small>` : ""}</a>
         </div>`;
    return `
      <article class="card${soon ? " card--soon" : ""}">
        <div class="card__cover">
          <img src="${url(b.cover)}" alt="כריכת החוברת ${esc(b.title)}" width="640" height="906" loading="lazy" decoding="async">
          ${soon ? '<span class="badge">בקרוב</span>' : ""}
        </div>
        <div class="card__body">
          <p class="card__kicker">חוברת לימוד</p>
          <h3 class="card__title">${txt(b.title)}</h3>
          <p class="card__desc">${txt(b.description)}</p>
          <ul class="card__meta">${meta}</ul>
          ${actions}
        </div>
      </article>`;
  };

  root.innerHTML = COURSES.map((c, i) => `
    <section class="course" aria-labelledby="course-${i}">
      <header class="course__head">
        <h2 id="course-${i}" class="course__title">
          <span class="course__num">${esc(c.number)}</span>
          <span class="course__sep" aria-hidden="true">–</span>
          <span>${esc(c.title)}</span>
        </h2>
      </header>
      <div class="cards">${c.booklets.map(card).join("")}</div>
    </section>`).join("");

  // Count clicks on "view" / "download" in GoatCounter (private dashboard, no cookies).
  root.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-stat]");
    if (a && window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: a.dataset.stat, title: a.dataset.stat, event: true });
    }
  });

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
