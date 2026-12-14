(() => {
  const grid = document.getElementById("grid");
  const panel = document.getElementById("panel");
  const panelInner = document.getElementById("panel-inner");
  const works = document.getElementById("works");
  const countEl = document.getElementById("works-count");
  const filterBtns = document.querySelectorAll(".filter");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduceMotion ? "auto" : "smooth";
  const SWAP_MS = reduceMotion ? 0 : 380;

  let filter = "all";
  let currentId = null;
  let swapTimer = null;

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Helpers ---------- */
  const T = (v) => I18N.t(v); // project text in the current language
  const S = (k) => I18N.s(k); // fixed UI text
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const visible = () => PROJECTS.filter((p) => filter === "all" || (p.categories || []).includes(filter));
  const byId = (id) => PROJECTS.find((p) => p.id === id);

  /* ---------- Grid ---------- */
  function renderGrid() {
    const list = visible();
    countEl.textContent = `(${list.length})`;
    grid.innerHTML = list
      .map(
        (p) => `
      <li class="card${p.id === currentId ? " is-active" : ""}">
        <button class="card__btn" data-id="${p.id}" aria-controls="panel" aria-label="${esc(S("p.view"))} ${esc(T(p.title))}">
          <span class="card__media"><img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async"></span>
          <span class="card__info">
            <span class="card__title">${esc(T(p.title))}</span>
            <span class="card__cat">${esc(catLabel(p))}</span>
          </span>
        </button>
      </li>`
      )
      .join("");
  }

  function markActive() {
    grid.querySelectorAll(".card").forEach((li) => {
      li.classList.toggle("is-active", li.querySelector(".card__btn").dataset.id === currentId);
    });
  }

  /* ---------- Expanded project ---------- */
  const catLabel = (p) => (p.categories || []).map((c) => T(CATEGORIES[c])).join(" · ");

  // An item can be "path.jpg" / "path.mp4" or { src, fit: "contain", position: "top", poster }
  function mediaHTML(item, p) {
    const m = typeof item === "string" ? { src: item } : item || {};
    const style = [m.fit ? `object-fit:${m.fit}` : "", m.position ? `object-position:${m.position}` : ""].filter(Boolean).join(";");
    const st = style ? ` style="${esc(style)}"` : "";
    if (/\.(mp4|webm)$/i.test(m.src || ""))
      return `<video src="${esc(m.src)}"${m.poster ? ` poster="${esc(m.poster)}"` : ""} autoplay muted loop playsinline preload="metadata"${st}></video>`;
    return `<img src="${esc(m.src)}" alt="${esc(T(m.alt) || T(p.title))}" loading="lazy" decoding="async"${st}>`;
  }

  // Images in a row keep the same height; each width follows its own ratio
  function rowFigures(items, p, fallbackRatio = "1 / 1") {
    return items
      .map((it) => {
        const r = (typeof it === "object" && it.ratio) || fallbackRatio;
        const n = r.split("/").map(Number);
        const f = n.length === 2 ? n[0] / n[1] : 1;
        const fit = typeof it === "object" && it.fit ? ` data-fit="${esc(it.fit)}"` : "";
        const cls = f < 0.8 ? ` class="is-portrait"` : "";
        return `<figure${cls} style="aspect-ratio:${esc(r)};flex:${(f * 100).toFixed(2)} 1 0"${fit}>${mediaHTML(it, p)}</figure>`;
      })
      .join("");
  }

  // Slider: shows one image at a time, with arrows, dots and swipe
  function sliderHTML(items, p) {
    return `<div class="slider" data-index="0">
      <div class="slider__stage">
        ${items.map((it, k) => `<figure class="slider__slide${k === 0 ? " is-active" : ""}">${mediaHTML(it, p)}</figure>`).join("")}
      </div>
      <div class="slider__nav">
        <button class="carousel__btn" data-action="slide" data-dir="-1" aria-label="${esc(S("p.prev"))}">←</button>
        <div class="slider__dots">${items.map((_, k) => `<button class="slider__dot${k === 0 ? " is-active" : ""}" data-action="slide-to" data-to="${k}" aria-label="${k + 1}"></button>`).join("")}</div>
        <button class="carousel__btn" data-action="slide" data-dir="1" aria-label="${esc(S("p.nextImg"))}">→</button>
      </div>
    </div>`;
  }

  function goToSlide(slider, to) {
    const slides = slider.querySelectorAll(".slider__slide");
    const n = slides.length;
    const i = ((to % n) + n) % n;
    slider.dataset.index = i;
    slides.forEach((f, k) => f.classList.toggle("is-active", k === i));
    slider.querySelectorAll(".slider__dot").forEach((d, k) => d.classList.toggle("is-active", k === i));
  }

  function blockHTML(b, p, i) {
    const vars = [
      b.ratio ? `--ratio:${b.ratio}` : "",
      b.columns ? `--cols:${b.columns}` : "",
      b.bg ? `--fig-bg:${b.bg}` : "",
      b.fit ? `--fit:${b.fit}` : "",
    ].filter(Boolean).join(";");
    const style = vars ? ` style="${esc(vars)}"` : "";
    const label = b.title ? `<span class="label">${esc(T(b.title))}</span>` : "";

    if (b.type === "pair")
      return `<div class="project__pair${b.scroll ? " is-scroll" : ""}${b.columns ? " has-cols" : ""}${b.rounded ? " is-rounded" : ""}${b.mobile ? ` is-m-${b.mobile}` : ""}"${style}>
        ${(b.images || []).map((it) => `<figure>${mediaHTML(it, p)}</figure>`).join("")}</div>`;
    if (b.type === "banner") return `<figure class="project__banner">${mediaHTML(b.image || b.video, p)}</figure>`;
    if (b.type === "text") return `<div class="project__note">${label}<p>${esc(T(b.text))}</p></div>`;
    if (b.type === "split")
      return `<div class="project__split${b.wide ? " is-wide" : ""}${b.reverse ? " is-reverse" : ""}${b.mobileMediaFirst ? " is-m-media-first" : ""}"${style}>
        ${b.slider ? sliderHTML(b.images || [], p)
          : b.gallery ? `<div class="project__carousel is-two">
              <div class="carousel__track" tabindex="0">
                ${(b.images || []).map((it) => `<figure style="aspect-ratio:${esc((typeof it === "object" && it.ratio) || "3 / 4")}">${mediaHTML(it, p)}</figure>`).join("")}
              </div>
              <div class="carousel__nav">
                <button class="carousel__btn" data-action="carousel" data-dir="-1" aria-label="${esc(S("p.prev"))}">←</button>
                <button class="carousel__btn" data-action="carousel" data-dir="1" aria-label="${esc(S("p.nextImg"))}">→</button>
              </div>
            </div>`
          : `<div class="project__split-media${b.scroll ? " is-scroll" : ""}">${rowFigures(b.images || [b.image], p, b.ratio)}</div>`}
        <div class="project__split-text">${label}<p>${esc(T(b.text))}</p></div>
      </div>`;
    if (b.type === "row")
      {
      const m = b.mobile ? ` is-m-${b.mobile}` : "";
      let figs = rowFigures(b.images || [], p);
      if (b.mobile === "feature") {
        // mark the featured image (first by default) so it can span the full width on mobile
        let k = -1;
        figs = figs.replace(/<figure/g, (t) => (++k === (b.feature || 0) ? '<figure data-feature="1"' : t));
      }
      return `<div class="project__row${b.rounded ? " is-rounded" : ""}${m}">${figs}</div>`;
    }
    // Carousel: images at one height, scrolls sideways with arrows (swipe on mobile)
    if (b.type === "carousel")
      return `<div class="project__carousel">
        <div class="carousel__track" tabindex="0">
          ${(b.images || [])
            .map((it) => `<figure style="aspect-ratio:${esc((typeof it === "object" && it.ratio) || "4 / 5")}">${mediaHTML(it, p)}</figure>`)
            .join("")}
        </div>
        <div class="carousel__nav">
          <button class="carousel__btn" data-action="carousel" data-dir="-1" aria-label="${esc(S("p.prev"))}">←</button>
          <button class="carousel__btn" data-action="carousel" data-dir="1" aria-label="${esc(S("p.nextImg"))}">→</button>
        </div>
      </div>`;
    // A line of pages on desktop, a horizontal swipe gallery on mobile
    if (b.type === "gallery")
      return b.columns
        ? `<div class="project__gallery is-grid${b.rounded ? " is-rounded" : ""}" tabindex="0" style="--cols:${esc(b.columns)}">${(b.images || []).map((it) => `<figure style="aspect-ratio:${esc((typeof it === "object" && it.ratio) || b.ratio || "16 / 10")}">${mediaHTML(it, p)}</figure>`).join("")}</div>`
        : `<div class="project__gallery" tabindex="0">${rowFigures(b.images || [], p)}</div>`;
    if (b.type === "compare") {
      const opts = b.options || [];
      return `<div class="project__split project__compare"${style}>
        <div class="project__split-media is-scroll" data-compare-media>${rowFigures(opts[0]?.images || [], p)}</div>
        <div class="project__split-text">${label}<p>${esc(T(b.text))}</p>
          <div class="compare-tabs" role="group" aria-label="${esc(S("p.options"))}">
            ${opts
              .map(
                (o, k) =>
                  `<button class="compare-tab${k === 0 ? " is-active" : ""}" data-action="option" data-block="${i}" data-option="${k}" aria-pressed="${k === 0}">${esc(T(o.label))}</button>`
              )
              .join("")}
          </div>
        </div>
      </div>`;
    }
    return "";
  }

  function projectHTML(p) {
    const list = visible();
    const idx = Math.max(0, list.findIndex((x) => x.id === p.id));
    const next = list[(idx + 1) % list.length];
    const meta = [
      [S("p.client"), T(p.client)],
      [S("p.year"), T(p.year)],
      [S("p.discipline"), catLabel(p)],
      [S("p.role"), T(p.role)],
    ].filter(([, v]) => v);

    return `
      <article class="project" aria-labelledby="project-title">
        <div class="project__head">
          <div class="project__lead">
            <button class="project__back" data-action="close">
              <span class="project__back-arrow" aria-hidden="true">↖</span><span>${S("p.back")}</span>
            </button>
            <h3 id="project-title" class="project__title" tabindex="-1">${esc(T(p.title))}</h3>
          </div>

          <div class="project__details">
            <dl class="project__meta">
              ${meta.map(([k, v]) => `<div><dt class="label">${k}</dt><dd>${esc(v)}</dd></div>`).join("")}
            </dl>
            ${
              T(p.services)?.length
                ? `<div class="project__services"><span class="label">${S("p.services")}</span>
                     <ul>${T(p.services).map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`
                : ""
            }
            <div class="project__desc">
              <span class="label">${S("p.description")}</span>
              ${(T(p.description) || []).map((d) => `<p>${esc(d)}</p>`).join("")}
              ${[p.link, ...(p.links || [])].filter(Boolean).map((l) => `<a class="project__link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(T(l.label))} ↗</a>`).join("")}
            </div>
          </div>
        </div>

        <div class="project__blocks">
          ${(p.blocks || []).map((b, i) => blockHTML(b, p, i)).join("")}
        </div>

        <div class="project__actions">
          <button class="text-btn" data-action="close">${S("p.hide")} <span aria-hidden="true">↑</span></button>
          <span class="project__counter">${pad(idx + 1)} / ${pad(list.length)}</span>
          ${
            list.length > 1
              ? `<button class="text-btn text-btn--next" data-action="next" data-id="${next.id}">
                   <span class="label">${S("p.next")}</span>
                   <span>${esc(T(next.title))} <span aria-hidden="true">→</span></span>
                 </button>`
              : "<span></span>"
          }
        </div>
      </article>`;
  }

  // Hide the "scroll" hint on images that aren't tall enough to scroll
  function markScrollable(root) {
    root.querySelectorAll(".is-scroll img").forEach((img) => {
      const check = () => {
        const f = img.parentElement;
        const tall = img.naturalHeight / img.naturalWidth > (f.clientHeight / f.clientWidth) * 1.15;
        f.classList.toggle("no-scroll", !tall || f.dataset.fit === "contain");
      };
      img.complete ? check() : img.addEventListener("load", check);
    });
  }

  function switchOption(btn) {
    const p = byId(currentId);
    const block = p?.blocks?.[+btn.dataset.block];
    const opt = block?.options?.[+btn.dataset.option];
    if (!opt) return;
    const wrap = btn.closest(".project__compare");
    const media = wrap.querySelector("[data-compare-media]");
    wrap.querySelectorAll(".compare-tab").forEach((t) => {
      t.classList.toggle("is-active", t === btn);
      t.setAttribute("aria-pressed", t === btn);
    });
    media.classList.add("is-switching");
    setTimeout(() => {
      media.innerHTML = rowFigures(opt.images, p);
      media.querySelectorAll("img").forEach((img) => img.setAttribute("loading", "eager"));
      markScrollable(media);
      requestAnimationFrame(() => media.classList.remove("is-switching"));
    }, reduceMotion ? 0 : 250);
  }

  function scrollToPanel() {
    panel.scrollIntoView({ behavior, block: "start" });
  }

  function openProject(id, { scroll = true } = {}) {
    const p = byId(id);
    if (!p) return;

    const isOpen = panel.classList.contains("is-open");
    if (isOpen && id === currentId) {
      if (scroll) scrollToPanel();
      return;
    }

    const render = () => {
      panelInner.innerHTML = projectHTML(p);
      markScrollable(panelInner);
      panelInner.querySelectorAll("video").forEach((v) => {
        v.muted = true;
        v.play().catch(() => {});
      });
      currentId = id;
      markActive();
      panel.classList.add("is-open");
      panelInner.classList.remove("is-leaving");

      if (!reduceMotion) {
        panelInner.classList.add("is-entering");
        requestAnimationFrame(() => requestAnimationFrame(() => panelInner.classList.remove("is-entering")));
      }

      history.replaceState(null, "", "#" + id);
      if (scroll) scrollToPanel();
      panelInner.querySelector(".project__title")?.focus({ preventScroll: true });
    };

    clearTimeout(swapTimer);
    if (isOpen) {
      // A project is already open: slide it out, then bring in the new one
      panelInner.classList.add("is-leaving");
      if (scroll) scrollToPanel();
      swapTimer = setTimeout(render, SWAP_MS);
    } else {
      render();
    }
  }

  function closeProject({ scroll = true } = {}) {
    if (!panel.classList.contains("is-open")) return;
    const lastId = currentId;
    currentId = null;
    panel.classList.remove("is-open");
    markActive();
    history.replaceState(null, "", location.pathname + location.search);

    if (scroll) works.scrollIntoView({ behavior, block: "start" });
    grid.querySelector(`[data-id="${lastId}"]`)?.focus({ preventScroll: true });

    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
      if (!currentId) panelInner.innerHTML = "";
    }, 800);
  }

  /* ---------- Events ---------- */
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".card__btn");
    if (btn) openProject(btn.dataset.id);
  });

  panel.addEventListener("click", (e) => {
    const shot = e.target.closest(".is-scroll figure:not(.no-scroll)");
    if (shot && window.matchMedia("(hover: none), (max-width: 560px)").matches) shot.classList.toggle("is-scrolled");

    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    if (btn.dataset.action === "close") closeProject();
    if (btn.dataset.action === "next") openProject(btn.dataset.id);
    if (btn.dataset.action === "option") switchOption(btn);
    if (btn.dataset.action === "slide" || btn.dataset.action === "slide-to") {
      const slider = btn.closest(".slider");
      const cur = Number(slider.dataset.index);
      goToSlide(slider, btn.dataset.action === "slide" ? cur + Number(btn.dataset.dir) : Number(btn.dataset.to));
    }
    if (btn.dataset.action === "carousel") {
      const track = btn.closest(".project__carousel").querySelector(".carousel__track");
      track.scrollBy({ left: Number(btn.dataset.dir) * track.clientWidth * 0.8, behavior });
    }
  });

  let touchX = null;
  panel.addEventListener("touchstart", (e) => {
    if (e.target.closest(".slider__stage")) touchX = e.touches[0].clientX;
  }, { passive: true });
  panel.addEventListener("touchend", (e) => {
    const stage = e.target.closest(".slider__stage");
    if (!stage || touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 40) return;
    const slider = stage.closest(".slider");
    goToSlide(slider, Number(slider.dataset.index) + (dx < 0 ? 1 : -1));
  });

  filterBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      if (btn.dataset.filter === filter) return;
      filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on);
      });
      closeProject({ scroll: false });
      renderGrid();
    })
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProject();
  });

  window.addEventListener("hashchange", () => {
    const id = location.hash.slice(1);
    if (byId(id)) openProject(id);
  });

  // Language switch: redraw the grid and the open project in place
  I18N.onChange(() => {
    renderGrid();
    if (currentId && panel.classList.contains("is-open")) {
      panelInner.innerHTML = projectHTML(byId(currentId));
      markScrollable(panelInner);
      panelInner.querySelectorAll("video").forEach((v) => {
        v.muted = true;
        v.play().catch(() => {});
      });
    }
  });

  /* ---------- Init ---------- */
  renderGrid();
  const initial = location.hash.slice(1);
  if (byId(initial)) openProject(initial);
})();
