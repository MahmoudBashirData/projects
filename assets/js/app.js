/* ==========================================================================
   Projects page — rendering
   Reads window.SITE (data/site.js) and builds the page.
   You should not need to edit this file to add a project.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.SITE || {};
  var OWNER = S.owner || {};
  var PROJECTS = Array.isArray(S.projects) ? S.projects : [];
  var VIDEOS = Array.isArray(S.videos) ? S.videos : [];

  var lang = S.lang === "ar" ? "ar" : "en";
  var activeFilter = "all";

  var ICONS = {
    github:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.8 4.7 18.8 5 18.8 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM2.4 21h5.16V9.5H2.4V21zM9.9 9.5h4.95v1.57h.07c.69-1.24 2.38-2.55 4.9-2.55 5.24 0 6.2 3.15 6.2 7.25V21h-5.16v-5.6c0-1.34-.03-3.06-1.9-3.06-1.9 0-2.2 1.45-2.2 2.96V21H9.9V9.5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 7 9 6 9-6"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>',
    report:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.4-6.8c.6-.4.6-1.4 0-1.8L9.6 4.3C8.9 3.9 8 4.4 8 5.2z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13"/><path d="m12 5 7 7-7 7"/></svg>',
  };

  function t(key) {
    var ui = (S.ui && S.ui[lang]) || {};
    var fb = (S.ui && S.ui.en) || {};
    return ui[key] || fb[key] || key;
  }

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  function link(href, label, iconKey, extraClass) {
    var a = el("a", "link" + (extraClass ? " " + extraClass : ""));
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = (iconKey && ICONS[iconKey] ? ICONS[iconKey] : "") + "<span></span>";
    a.querySelector("span").textContent = label;
    return a;
  }

  function txt(p, field) {
    if (lang === "ar" && p.ar && p.ar[field]) return p.ar[field];
    return p[field] || "";
  }

  // A project with active: false stays in data/site.js but is not rendered.
  function visibleProjects() {
    return PROJECTS.filter(function (p) { return p.active !== false; });
  }

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  /* ---------------------------------------------------------------- chrome */

  function renderChrome() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var key = n.getAttribute("data-i18n");
      var val = t(key);
      if (val && val !== key) n.textContent = val;
    });

    document.querySelectorAll("[data-owner-name]").forEach(function (n) {
      n.textContent = OWNER.name || "";
    });
    document.querySelectorAll("[data-owner-role]").forEach(function (n) {
      n.textContent = OWNER.role || "";
    });

    var intro = document.querySelector("[data-owner-intro]");
    if (intro) {
      intro.textContent =
        (lang === "ar" && OWNER.introAr ? OWNER.introAr : OWNER.intro) || "";
    }

    document.title =
      (lang === "ar" ? "المشاريع" : "Projects") + " — " + (OWNER.name || "") +
      (OWNER.role ? ", " + OWNER.role : "");

    var years = visibleProjects().map(function (p) { return p.year; })
      .filter(Boolean)
      .sort();
    var range = document.getElementById("hero-range");
    if (range && years.length) {
      range.textContent = years[0] === years[years.length - 1]
        ? String(years[0])
        : years[0] + " — " + years[years.length - 1];
    }

    var upd = document.getElementById("axis-updated");
    if (upd) {
      var when = lang === "ar" && OWNER.updatedAr ? OWNER.updatedAr : OWNER.updated;
      upd.textContent = when ? t("updated") + " · " + when : "";
      upd.hidden = !when;
    }

    var gh = document.getElementById("hero-github");
    if (gh) { if (OWNER.github) gh.href = OWNER.github; else gh.hidden = true; }

    var li = document.getElementById("hero-linkedin");
    if (li) { if (OWNER.linkedin) li.href = OWNER.linkedin; else li.hidden = true; }

    var pf = document.getElementById("nav-portfolio");
    if (pf) {
      if (OWNER.portfolio) {
        pf.href = OWNER.portfolio;
        pf.hidden = false;
      } else {
        // No portfolio URL yet: hide it and drop the href so it is never a dead link.
        pf.removeAttribute("href");
        pf.hidden = true;
      }
    }
  }

  /* ----------------------------------------------------------------- stats */

  // The count always equals the number of rows on the page, so the number a
  // visitor reads matches what they can count below.
  function renderStats(animate) {
    var total = visibleProjects().length;
    var node = document.getElementById("stat-count");
    if (!node) return;

    var label = document.querySelector('[data-i18n="statProjects"]');
    if (label) {
      if (lang === "ar") {
        // Arabic has a dual form: two projects is "مشروعان", with no digit.
        if (total === 2) {
          label.textContent = "مشروعان";
          node.hidden = true;
        } else {
          label.textContent = total === 1 ? "مشروع" : "مشاريع";
          node.hidden = false;
        }
      } else {
        label.textContent = total === 1 ? "Project" : "Projects";
        node.hidden = false;
      }
    }

    var noMotion =
      !animate ||
      document.documentElement.classList.contains("still") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (noMotion) {
      node.textContent = String(total);
      return;
    }

    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var k = Math.min(1, (ts - start) / 650);
      node.textContent = String(Math.round(total * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------------------------------------------------------------- videos */

  function renderVideos() {
    var list = document.getElementById("video-list");
    var section = document.getElementById("videos");
    if (!list) return;
    list.innerHTML = "";

    if (!VIDEOS.length) {
      if (section) section.hidden = true;
      return;
    }
    if (section) section.hidden = false;

    VIDEOS.forEach(function (v) {
      var card = el("article", "video-card reveal");
      var player = el("div", "player");
      var facade = el("button", "player-facade");
      facade.type = "button";
      facade.setAttribute("aria-label", (t("play") || "Play video") + ": " + (v.title || ""));

      if (v.poster) {
        var img = el("img");
        img.src = v.poster;
        img.alt = "";
        img.loading = "lazy";
        facade.appendChild(img);
      }
      var btn = el("span", "play-btn");
      btn.innerHTML = ICONS.play;
      facade.appendChild(btn);
      facade.appendChild(el("span", "play-label",
        (lang === "ar" && v.titleAr ? v.titleAr : v.title) || ""));

      facade.addEventListener("click", function () {
        player.innerHTML = "";
        var src = v.src || "";
        if (v.provider === "youtube") {
          var f = el("iframe");
          f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(src) +
            "?autoplay=1&rel=0&modestbranding=1";
          f.title = v.title || "Video";
          f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
          f.allowFullscreen = true;
          player.appendChild(f);
        } else if (v.provider === "vimeo") {
          var vf = el("iframe");
          vf.src = "https://player.vimeo.com/video/" + encodeURIComponent(src) + "?autoplay=1";
          vf.title = v.title || "Video";
          vf.allow = "autoplay; fullscreen; picture-in-picture";
          vf.allowFullscreen = true;
          player.appendChild(vf);
        } else {
          var vid = el("video");
          vid.src = src;
          vid.controls = true;
          vid.autoplay = true;
          vid.playsInline = true;
          if (v.poster) vid.poster = v.poster;
          player.appendChild(vid);
          var pr = vid.play();
          if (pr && pr.catch) pr.catch(function () {});
        }
      });

      player.appendChild(facade);

      var vTitle = (lang === "ar" && v.titleAr ? v.titleAr : v.title) || "";
      var vDesc = (lang === "ar" && v.descriptionAr ? v.descriptionAr : v.description) || "";

      var meta = el("div", "video-meta");
      meta.appendChild(el("h3", "video-title", vTitle));
      meta.appendChild(el("p", "video-desc", vDesc));

      card.appendChild(player);
      card.appendChild(meta);
      list.appendChild(card);
    });

    observeReveals(list);
  }

  /* --------------------------------------------------------------- filters */

  function renderFilters() {
    var box = document.getElementById("filters");
    if (!box) return;
    box.innerHTML = "";

    var cats = [];
    visibleProjects().forEach(function (p) {
      if (p.category && cats.indexOf(p.category) === -1) cats.push(p.category);
    });

    var all = el("button", "chip", t("all"));
    all.type = "button";
    all.setAttribute("role", "tab");
    all.addEventListener("click", function () {
      activeFilter = "all";
      syncChips();
      renderGrid();
    });
    box.appendChild(all);

    var catAr = (S.ui && S.ui.ar && S.ui.ar.categories) || {};

    cats.forEach(function (c) {
      var b = el("button", "chip", (lang === "ar" && catAr[c]) || c);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.dataset.cat = c;
      b.addEventListener("click", function () {
        activeFilter = c;
        syncChips();
        renderGrid();
      });
      box.appendChild(b);
    });
    syncChips();
  }

  function syncChips() {
    document.querySelectorAll(".chip").forEach(function (c) {
      var isAll = !c.dataset.cat;
      var on = isAll ? activeFilter === "all" : c.dataset.cat === activeFilter;
      c.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  /* ------------------------------------------------------------------ rows */

  function buildRow(p, index, total) {
    var row = el("article", "row reveal");
    if (p.featured) row.classList.add("row--featured");
    if (p.status === "in-progress") row.classList.add("row--wip");
    row.style.transitionDelay = Math.min(index * 60, 300) + "ms";
    row.id = "project-" + p.id;

    var idxBox = el("div", "row-index");
    var idxNum = el("span", null, pad(index + 1) + " / " + pad(total));
    idxNum.setAttribute("dir", "ltr");   // keep 01 / 02 from flipping in RTL
    idxBox.appendChild(idxNum);
    row.appendChild(idxBox);

    var main = el("div", "row-main");

    if (p.tagline || p.year) {
      var head = el("div", "row-head");
      if (p.tagline) {
        var kicker = el("span", "row-kicker", txt(p, "tagline"));
        if (p.links && (p.links.demo || p.links.github)) kicker.classList.add("is-live");
        head.appendChild(kicker);
      }
      if (p.year) head.appendChild(el("span", "row-year", p.year));
      main.appendChild(head);
    }

    var title = el("h3", "row-title");
    title.appendChild(document.createTextNode(txt(p, "title")));
    if (p.links && (p.links.demo || p.links.github || p.links.report)) {
      var arrow = el("span", "arrow");
      arrow.innerHTML = ICONS.arrow;
      title.appendChild(arrow);
    }
    main.appendChild(title);

    var desc = txt(p, "description");
    if (desc) main.appendChild(el("p", "row-desc", desc));

    if (p.metric && p.metric.value) {
      var mrow = el("div", "row-metrics");
      [p.metric, p.metric2].forEach(function (m, i) {
        if (!m || !m.value) return;
        var arM = i === 0 ? p.metricAr : p.metric2Ar;
        var label = (lang === "ar" && arM && arM.label) ? arM.label : (m.label || "");
        var box = el("div", "metric");
        box.appendChild(el("b", null, m.value));
        box.appendChild(el("span", null, label));
        mrow.appendChild(box);
      });
      main.appendChild(mrow);
    }

    var foot = el("div", "row-foot");
    var stack = el("ul", "stack");
    (p.stack || []).forEach(function (s) { stack.appendChild(el("li", null, s)); });
    if (stack.children.length) foot.appendChild(stack);

    var L = p.links || {};
    var links = el("div", "row-links");
    var primary = false;
    if (L.demo) { links.appendChild(link(L.demo, t("linkDemo"), "external", "link--primary")); primary = true; }
    // L.githubHidden: true keeps the URL in data/site.js but hides the button.
    if (L.github && !L.githubHidden) {
      links.appendChild(link(L.github, t("linkCode"), "github", primary ? "" : "link--primary"));
      primary = true;
    }
    if (L.report) links.appendChild(link(L.report, t("linkReport"), "report"));
    if (L.video) links.appendChild(link(L.video, t("linkVideo"), "external"));
    if (links.children.length) foot.appendChild(links);

    if (foot.children.length) main.appendChild(foot);
    row.appendChild(main);

    var media = el("div", "row-media");
    if (p.image) {
      var img = el("img");
      img.src = p.image;
      img.alt = txt(p, "title");
      img.loading = index > 0 ? "lazy" : "eager";
      media.appendChild(img);
    }
    row.appendChild(media);

    return row;
  }

  function renderGrid() {
    var grid = document.getElementById("grid");
    var empty = document.getElementById("empty");
    if (!grid) return;
    grid.innerHTML = "";

    var shown = visibleProjects().filter(function (p) {
      return activeFilter === "all" || p.category === activeFilter;
    });
    if (!shown.length && activeFilter !== "all") {
      activeFilter = "all";
      shown = visibleProjects();
      syncChips();
    }

    shown.forEach(function (p, i) {
      grid.appendChild(buildRow(p, i, shown.length));
    });

    if (empty) empty.hidden = shown.length > 0;
    observeReveals(grid);
  }

  /* ------------------------------------------------------------------ about */

  function renderAbout() {
    var ul = document.getElementById("skills");
    if (!ul) return;
    ul.innerHTML = "";
    (OWNER.skills || []).forEach(function (s) {
      ul.appendChild(el("li", null, s));
    });
  }

  function renderContact() {
    var box = document.getElementById("contact-actions");
    if (!box) return;
    box.innerHTML = "";
    if (OWNER.email) {
      var a = el("a", "btn btn-accent");
      a.href = "mailto:" + OWNER.email;
      a.innerHTML = ICONS.mail + "<span></span>";
      a.querySelector("span").textContent = t("emailMe");
      box.appendChild(a);
    }
    [["github", OWNER.github, "linkGithub"], ["linkedin", OWNER.linkedin, "linkLinkedin"],
     ["external", OWNER.portfolio, "linkPortfolio"]].forEach(function (row) {
      if (!row[1]) return;
      var b = el("a", "btn btn-line");
      b.href = row[1];
      b.target = "_blank";
      b.rel = "noopener";
      b.innerHTML = ICONS[row[0]] + "<span></span>";
      b.querySelector("span").textContent = t(row[2]);
      box.appendChild(b);
    });
  }

  /* ----------------------------------------------------------------- reveal */

  var io = null;
  function observeReveals(root) {
    var nodes = (root || document).querySelectorAll(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
      );
    }
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ----------------------------------------------------------------- topbar */

  function initTopbar() {
    var bar = document.querySelector(".topbar");
    if (!bar) return;
    function onScroll() {
      bar.classList.toggle("is-stuck", window.scrollY > 6);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------ lang toggle */

  function initLang() {
    var btn = document.getElementById("lang-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      lang = lang === "ar" ? "en" : "ar";
      renderChrome();
      renderStats(false);
      renderVideos();
      renderFilters();
      renderGrid();
      renderContact();
    });
  }

  /* ------------------------------------------------------------------- boot */

  function boot() {
    if (location.search.indexOf("still") > -1) {
      document.documentElement.classList.add("still");
    }
    renderChrome();
    renderStats(true);
    renderVideos();
    renderFilters();
    renderGrid();
    renderAbout();
    renderContact();
    observeReveals(document);
    initTopbar();
    initLang();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
