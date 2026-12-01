/* IPMS Lab — 공통 레이아웃 & 렌더러 (빌드 도구 없이 GitHub Pages에서 바로 동작) */
(function () {
  "use strict";

  var NAV = [
    { href: "index.html", label: "Home", key: "home" },
    { label: "People", key: "people", children: [
      { href: "professor.html", label: "Professor", key: "professor" },
      { href: "members.html", label: "Students & Researchers", key: "members" },
    ]},
    { label: "Research", key: "research", children: [
      { href: "ai-driven-design.html", label: "AI-driven Design", key: "ai-driven-design" },
      { href: "robotics.html", label: "Robotics", key: "robotics" },
      { href: "smart-manufacturing.html", label: "Smart Manufacturing", key: "smart-manufacturing" },
      { href: "multi-functional-devices.html", label: "Multi-functional Devices", key: "multi-functional-devices" },
    ]},
    { href: "publications.html", label: "Publications", key: "publications" },
    { href: "teaching.html", label: "Teaching", key: "teaching" },
    { href: "gallery.html", label: "Gallery", key: "gallery" },
    { href: "contact.html", label: "Contact", key: "contact" },
  ];

  var body = document.body;
  var page = body.dataset.page || "";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- header ---------- */
  function isActive(item) {
    if (item.key === page) return true;
    return !!(item.children && item.children.some(function (c) { return c.key === page; }));
  }
  var navHtml = NAV.map(function (item) {
    var cls = isActive(item) ? " active" : "";
    if (!item.children) return '<li class="nav-item' + cls + '"><a href="' + item.href + '">' + item.label + "</a></li>";
    return '<li class="nav-item has-sub' + cls + '"><button type="button" class="nav-parent" aria-expanded="false">' +
      item.label + '<span class="caret" aria-hidden="true"></span></button><ul class="sub">' +
      item.children.map(function (c) {
        return '<li><a href="' + c.href + '"' + (c.key === page ? ' class="active"' : "") + ">" + c.label + "</a></li>";
      }).join("") + "</ul></li>";
  }).join("");

  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<div class="wrap header-inner">' +
      '<a class="brand" href="index.html"><img src="assets/img/logo.png" alt="" class="brand-logo" onerror="this.remove()">' +
      '<span class="brand-text"><strong>IPMS Lab.</strong><small>Pusan National University</small></span></a>' +
      '<button class="nav-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false"><span></span><span></span><span></span></button>' +
      '<nav class="site-nav" aria-label="주 메뉴"><ul>' + navHtml + "</ul></nav>" +
    "</div>";
  body.insertBefore(header, body.firstChild);

  var toggle = header.querySelector(".nav-toggle");
  toggle.addEventListener("click", function () {
    var open = body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open);
  });
  header.querySelectorAll(".nav-parent").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var li = btn.parentElement, open = !li.classList.contains("open");
      header.querySelectorAll(".has-sub.open").forEach(function (x) { x.classList.remove("open"); });
      if (open) li.classList.add("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  document.addEventListener("click", function (e) {
    if (!header.contains(e.target)) header.querySelectorAll(".has-sub.open").forEach(function (x) { x.classList.remove("open"); });
  });
  window.addEventListener("scroll", function () { header.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });

  /* ---------- page hero ---------- */
  var heroTitle = body.dataset.title;
  if (heroTitle) {
    var hero = document.createElement("section");
    hero.className = "page-hero";
    var img = body.dataset.hero || "assets/img/headers/default.jpg";
    hero.innerHTML = '<div class="page-hero-bg" style="background-image:url(\'' + img + '\')"></div>' +
      '<div class="wrap"><p class="eyebrow">' + esc(body.dataset.eyebrow || "IPMS Lab.") + "</p><h1>" + esc(heroTitle) + "</h1>" +
      (body.dataset.subtitle ? '<p class="lead">' + esc(body.dataset.subtitle) + "</p>" : "") + "</div>";
    header.insertAdjacentElement("afterend", hero);
  }

  /* ---------- footer ---------- */
  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="wrap footer-inner">' +
      '<div><strong>Intelligent Precision Manufacturing System Laboratory</strong>' +
      "<p>Room 806, Integrated Mechanical Engineering Bldg (#303), Pusan National University<br>" +
      "2, Busandaehak-ro 63beon-gil, Geumjeong-gu, Busan, South Korea</p></div>" +
      '<div class="footer-links"><a href="mailto:sangmin.park@pusan.ac.kr">sangmin.park@pusan.ac.kr</a>' +
      '<a href="tel:+82515102892">+82-51-510-2892</a>' +
      '<a href="https://www.youtube.com/@IPMSLab" target="_blank" rel="noopener">YouTube</a>' +
      '<a href="https://scholar.google.co.kr/citations?hl=ko&user=Bnxb4h8AAAAJ" target="_blank" rel="noopener">Google Scholar</a></div>' +
    '</div><div class="wrap copy">© ' + new Date().getFullYear() + " IPMS Lab., Pusan National University</div>";
  body.appendChild(footer);

  /* ---------- 깨진 이미지 처리 ---------- */
  document.addEventListener("error", function (e) {
    var t = e.target;
    if (t.tagName === "IMG" && !t.dataset.failed) {
      t.dataset.failed = "1";
      var fig = t.closest("figure, .media");
      if (fig) fig.classList.add("img-missing"); else t.style.visibility = "hidden";
    }
  }, true);

  /* ---------- Publications ---------- */
  function fmtAuthors(a) {
    return esc(a).replace(/Sang Min Park|박상민/g, "<b>$&</b>");
  }
  function pubItem(p) {
    var title = p.u ? '<a href="' + esc(p.u) + '" target="_blank" rel="noopener">' + esc(p.t) + "</a>" : esc(p.t);
    return '<li class="pub"><div class="pub-title">' + title + '</div><div class="pub-authors">' + fmtAuthors(p.a) +
      '</div><div class="pub-venue">' + esc(p.j) + (p.n ? ' <span class="pub-note">' + esc(p.n) + "</span>" : "") + "</div></li>";
  }
  var pubRoot = document.getElementById("publications-root");
  if (pubRoot && window.PUBLICATIONS) {
    var P = window.PUBLICATIONS;
    var total = P.international.reduce(function (s, g) { return s + g.items.length; }, 0);
    var html = "";
    if (P.covers && P.covers.length) {
      html += '<div class="covers">' + P.covers.map(function (c) {
        return '<a class="cover media" href="' + esc(c.u) + '" target="_blank" rel="noopener"><img loading="lazy" src="' + esc(c.img) + '" alt="' + esc(c.label) + ' cover"><span>' + esc(c.label) + "</span></a>";
      }).join("") + "</div>";
    }
    html += '<div class="pub-toolbar"><input type="search" id="pub-search" placeholder="제목·저자·저널 검색 (Search)" aria-label="논문 검색">' +
      '<span class="pub-count">International Journal <b>' + total + "</b> · Domestic <b>" + P.domestic.length + "</b> · Patents <b>" + P.patents.length + "</b></span></div>";
    html += '<p class="muted small">* Co-first authors &nbsp; ** Co-corresponding authors</p>';
    html += '<section class="pub-section"><h2>International Journal</h2>';
    P.international.forEach(function (g) {
      html += '<div class="pub-year"><h3>' + esc(g.year) + '</h3><ol class="pub-list">' + g.items.map(pubItem).join("") + "</ol></div>";
    });
    html += '</section><section class="pub-section"><h2>Domestic Journal</h2><ol class="pub-list">' + P.domestic.map(pubItem).join("") + "</ol></section>";
    html += '<section class="pub-section"><h2>Domestic and International Patents</h2><ol class="pub-list">' + P.patents.map(pubItem).join("") + "</ol></section>";
    pubRoot.innerHTML = html;

    var search = document.getElementById("pub-search");
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      pubRoot.querySelectorAll(".pub").forEach(function (li) {
        li.hidden = q && li.textContent.toLowerCase().indexOf(q) === -1;
      });
      pubRoot.querySelectorAll(".pub-year, .pub-section").forEach(function (sec) {
        sec.hidden = !!q && !sec.querySelector(".pub:not([hidden])");
      });
    });
  }

  /* 연구 페이지의 [Related works]: data-urls에 적힌 링크로 publications.js에서 찾아 표시 */
  document.querySelectorAll("ol[data-urls]").forEach(function (ol) {
    if (!window.PUBLICATIONS) return;
    var all = [];
    window.PUBLICATIONS.international.forEach(function (g) { all = all.concat(g.items); });
    ol.innerHTML = ol.dataset.urls.trim().split(/\s+/).map(function (u) {
      var p = all.filter(function (x) { return x.u === u; })[0];
      return p ? pubItem(p) : "";
    }).join("");
    ol.classList.add("pub-list");
  });

  /* ---------- Members ---------- */
  function initials(name) { return name.replace(/[^A-Z]/g, "").slice(-2) || name.slice(0, 1); }
  function memberCard(m) {
    var avatar = m.photo
      ? '<img src="assets/img/people/' + esc(m.photo) + '" alt="' + esc(m.name) + '">'
      : '<span class="avatar-initials">' + esc(initials(m.name)) + "</span>";
    return '<article class="member"><div class="avatar">' + avatar + '</div><div class="member-body"><h3>' + esc(m.name) + "</h3>" +
      '<p class="member-pos">' + esc(m.position) + "</p>" +
      (m.email ? '<p class="member-email"><a href="mailto:' + esc(m.email) + '">' + esc(m.email) + "</a></p>" : "") +
      (m.interest ? '<p class="member-int"><span>Research Interest</span>' + esc(m.interest) + "</p>" : "") +
      (m.pubs && m.pubs.length ? '<p class="member-int"><span>Selected Publication</span>' + m.pubs.map(esc).join("<br>") + "</p>" : "") +
      "</div></article>";
  }
  var memRoot = document.getElementById("members-root");
  if (memRoot && window.MEMBERS) {
    var M = window.MEMBERS, h = "";
    h += '<section><h2 class="section-title">Graduate Students</h2><div class="member-grid">' + M.graduate.map(memberCard).join("") + "</div></section>";
    h += '<section><h2 class="section-title">Undergraduate Students</h2><div class="member-grid">' + M.undergraduate.map(memberCard).join("") + "</div></section>";
    if (M.researchers && M.researchers.length)
      h += '<section><h2 class="section-title">Researchers</h2><div class="member-grid">' + M.researchers.map(memberCard).join("") + "</div></section>";
    function alum(a) {
      var name = a.link ? '<a href="' + esc(a.link) + '" target="_blank" rel="noopener">' + esc(a.name) + "</a>" : esc(a.name);
      return "<li><div><strong>" + name + "</strong>" + (a.note ? ' <span class="muted">(' + esc(a.note) + ")</span>" : "") +
        '<span class="alum-now">' + esc(a.now) + '</span></div><p class="muted">' + esc(a.topic) + "</p></li>";
    }
    h += '<section><h2 class="section-title">Alumni</h2><div class="alumni"><div><h3>Doctor of Philosophy</h3><ul class="alum-list">' +
      M.alumni.phd.map(alum).join("") + '</ul></div><div><h3>Master of Science</h3><ul class="alum-list">' + M.alumni.ms.map(alum).join("") + "</ul></div></div></section>";
    memRoot.innerHTML = h;
  }

  /* ---------- Gallery + lightbox ---------- */
  var galRoot = document.getElementById("gallery-root");
  if (galRoot && window.GALLERY) {
    galRoot.innerHTML = window.GALLERY.map(function (ev, i) {
      var first = "assets/img/gallery/" + ev.dir + "/01.jpg";
      return '<button type="button" class="album media" data-i="' + i + '"><img loading="lazy" src="' + first + '" alt="' + esc(ev.title) + '">' +
        '<span class="album-meta"><time>' + esc(ev.date) + "</time><strong>" + esc(ev.title) + "</strong><em>" + ev.count + " photos</em></span></button>";
    }).join("");

    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = '<button class="lb-close" aria-label="닫기">×</button><button class="lb-prev" aria-label="이전">‹</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure><button class="lb-next" aria-label="다음">›</button>';
    body.appendChild(lb);
    var cur = { ev: null, n: 0 };
    function show() {
      var ev = window.GALLERY[cur.ev], n = String(cur.n + 1).padStart(2, "0");
      lb.querySelector("img").src = "assets/img/gallery/" + ev.dir + "/" + n + ".jpg";
      lb.querySelector("figcaption").textContent = ev.date + "  " + ev.title + "  (" + (cur.n + 1) + "/" + ev.count + ")";
    }
    function step(d) { var c = window.GALLERY[cur.ev].count; cur.n = (cur.n + d + c) % c; show(); }
    function close() { lb.classList.remove("open"); body.classList.remove("no-scroll"); }
    galRoot.addEventListener("click", function (e) {
      var b = e.target.closest(".album"); if (!b) return;
      cur.ev = +b.dataset.i; cur.n = 0; show(); lb.classList.add("open"); body.classList.add("no-scroll");
    });
    lb.querySelector(".lb-close").onclick = close;
    lb.querySelector(".lb-prev").onclick = function () { step(-1); };
    lb.querySelector(".lb-next").onclick = function () { step(1); };
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") step(-1); else if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---------- Home: stats / recent publications / news (데이터 파일에서 자동 생성) ---------- */
  var statsEl = document.getElementById("home-stats");
  if (statsEl && window.PUBLICATIONS && window.MEMBERS) {
    var P2 = window.PUBLICATIONS, M2 = window.MEMBERS;
    var nIntl = P2.international.reduce(function (s, g) { return s + g.items.length; }, 0);
    var nNow = M2.graduate.length + M2.undergraduate.length + (M2.researchers || []).length;
    var nAlum = M2.alumni.phd.length + M2.alumni.ms.length;
    statsEl.innerHTML = [[nIntl, "국제학술지 논문", "Journal papers"], [P2.patents.length, "국내외 특허", "Patents"],
      [nNow, "재학생", "Members"], [nAlum, "졸업생", "Alumni"]].map(function (x) {
      return "<div><dt>" + x[1] + ' <span>' + x[2] + "</span></dt><dd>" + x[0] + "</dd></div>";
    }).join("");
  }
  var hp = document.getElementById("home-pubs");
  if (hp && window.PUBLICATIONS) {
    var recent = [];
    window.PUBLICATIONS.international.forEach(function (g) { g.items.forEach(function (it) { recent.push(it); }); });
    hp.innerHTML = recent.slice(0, 5).map(function (p) {
      var title = p.u ? '<a href="' + esc(p.u) + '" target="_blank" rel="noopener">' + esc(p.t) + "</a>" : esc(p.t);
      return '<li class="pub"><div class="pub-title">' + title + '</div><div class="pub-venue">' + esc(p.j) + "</div></li>";
    }).join("");
  }
  var hn = document.getElementById("home-news");
  if (hn && window.GALLERY) {
    hn.innerHTML = window.GALLERY.slice(0, 5).map(function (ev) {
      return '<a class="news-item" href="gallery.html"><span class="news-thumb media"><img loading="lazy" src="assets/img/gallery/' + ev.dir +
        '/01.jpg" alt=""></span><span><time>' + esc(ev.date) + "</time><strong>" + esc(ev.title) + "</strong></span></a>";
    }).join("");
  }
})();
