---
layout: page
title: projects
permalink: /projects/
description: A selection of research and engineering projects.
nav: true
nav_order: 3
display_categories: [photonics, fabrication, instrumentation, electronics]
category_labels:
  photonics: Photonics
  fabrication: Fabrication
  instrumentation: Instrumentation & Control
  electronics: Electronics & Computing
---

<div class="proj-highlights-label">Highlights</div>
<div class="proj-highlights">
{% assign hl_projects = site.projects | sort: "importance" %}
{% for project in hl_projects %}
  {% if project.short %}
    {% assign hl_image = project.short_image | default: project.image %}
    <button type="button" class="proj-hl" data-target="proj-{{ project.importance | append: '' | replace: '.', '-' }}"{% if project.short_also %} data-also="{{ project.short_also }}"{% endif %} aria-label="{{ project.title }}">
      <span class="proj-hl-circle"><img src="{{ hl_image | replace: '.jpeg', '-480.webp' | replace: '.jpg', '-480.webp' | replace: '.png', '-480.webp' | relative_url }}" onerror="this.onerror=null;this.src='{{ hl_image | relative_url }}'" alt=""></span>
      <span class="proj-hl-label">{{ project.short }}</span>
    </button>
  {% endif %}
{% endfor %}
</div>

<div class="proj-filters">
  <button type="button" class="proj-chip active" data-filter="all">All<span>{{ site.projects | size }}</span></button>
  {% for cat in page.display_categories %}
    {% assign cat_count = site.projects | where_exp: "p", "p.categories contains cat" | size %}
    <button type="button" class="proj-chip" data-filter="{{ cat }}">{{ page.category_labels[cat] }}<span>{{ cat_count }}</span></button>
  {% endfor %}
</div>

<div class="projects">

{% assign sorted_projects = site.projects | sort: "importance" %}

{% for project in sorted_projects %}
  <div class="proj-item {% if project.img_side == 'right' %}image-right{% elsif project.img_side == 'left' %}image-left{% endif %}" id="proj-{{ project.importance | append: '' | replace: '.', '-' }}" data-category="{{ project.categories | join: ' ' }}">
    {% if project.image %}
      {% if project.img_carousel and project.image2 %}
        <div class="proj-thumb-row proj-carousel{% if project.img_photo_first %} photo-first{% endif %}" style="width: {{ project.img_size | default: 180 }}px;">
          <div class="proj-carousel-track">
            <img class="active" src="{{ project.image | replace: '.jpeg', '-1400.webp' | replace: '.jpg', '-1400.webp' | replace: '.png', '-1400.webp' | relative_url }}" onerror="this.onerror=null;this.src='{{ project.image | relative_url }}'" alt="{{ project.title }}">
            <img src="{{ project.image2 | replace: '.jpeg', '-1400.webp' | replace: '.jpg', '-1400.webp' | replace: '.png', '-1400.webp' | relative_url }}" onerror="this.onerror=null;this.src='{{ project.image2 | relative_url }}'" alt="{{ project.title }} second image">
          </div>
          <button type="button" class="proj-carousel-btn prev" aria-label="Previous image">&#8249;</button>
          <button type="button" class="proj-carousel-btn next" aria-label="Next image">&#8250;</button>
          <div class="proj-carousel-dots"><span class="active"></span><span></span></div>
        </div>
      {% else %}
      <div class="proj-thumb-row{% if project.img_stack %} stacked{% endif %}">
        <img
          src="{% if project.img_original %}{{ project.image | relative_url }}{% else %}{{ project.image | replace: '.jpeg', '-1400.webp' | replace: '.jpg', '-1400.webp' | replace: '.png', '-1400.webp' | relative_url }}{% endif %}" onerror="this.onerror=null;this.src='{{ project.image | relative_url }}'"
          alt="{{ project.title }}"
          style="width: {{ project.img_size | default: 180 }}px;"
        >
        {% if project.image2 %}
          <img
            src="{{ project.image2 | replace: '.jpeg', '-1400.webp' | replace: '.jpg', '-1400.webp' | replace: '.png', '-1400.webp' | relative_url }}" onerror="this.onerror=null;this.src='{{ project.image2 | relative_url }}'"
            alt="{{ project.title }} second image"
            style="width: {{ project.img_size | default: 180 }}px;"
          >
        {% endif %}
      </div>
      {% endif %}
    {% endif %}
    <div class="proj-info">
      <p class="proj-meta">{{ project.year }}{% if project.setting %} · {{ project.setting }}{% endif %}</p>
      <h3 class="proj-title">{{ project.title }}</h3>
      <p class="proj-desc">{{ project.description }}</p>
      {% if project.report or project.slides %}
        <div class="proj-links">
          {% if project.report %}<a href="{{ project.report | relative_url }}" class="btn btn-sm z-depth-0 proj-link-main" role="button" target="_blank" rel="noopener">Read the report (PDF)</a>{% endif %}
          {% if project.slides %}<a href="{{ project.slides | relative_url }}" class="btn btn-sm z-depth-0" role="button" target="_blank" rel="noopener">View slides (PDF)</a>{% endif %}
        </div>
      {% endif %}
    </div>
  </div>
{% endfor %}

</div>

<style>
.projects {
  margin-top: 2rem;
}
.year-section {
  margin-bottom: 3rem;
}
.year {
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--global-divider-color);
  margin: 0 0 1.5rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--global-divider-color);
}
.proj-item {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  margin-bottom: 2.5rem;
}
.proj-item.image-right {
  flex-direction: row;
}
.proj-item.image-right .proj-thumb-row {
  order: 2;
}
.proj-item.image-right .proj-info {
  order: 1;
}
.proj-item.image-left {
  flex-direction: row;
}
.proj-meta {
  margin: 0 0 0.35rem 0;
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--global-theme-color);
}
.proj-thumb-row {
  display: flex;
  gap: 0.75rem;
  flex-shrink: 0;
}
.proj-thumb-row.stacked {
  flex-direction: column;
}
.proj-thumb-row img {
  height: auto;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  object-fit: cover;
}
.proj-info {
  flex: 1;
  min-width: 0;
}
.proj-title {
  margin: 0 0 0.35rem 0;
  font-size: 1.15rem;
  font-weight: 600;
}
.proj-desc {
  margin: 0;
  color: var(--global-text-color);
  font-size: 0.98rem;
  line-height: 1.5;
}
.proj-carousel {
  position: relative;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}
.proj-carousel-track {
  position: relative;
  width: 100%;
  aspect-ratio: 1.6;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  background: #fff;
  overflow: hidden;
}
.proj-thumb-row .proj-carousel-track img {
  position: absolute;
  inset: 0;
  width: 100% !important;
  max-width: none !important;
  height: 100%;
  object-fit: contain;
  border-radius: 0;
  box-shadow: none;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.proj-thumb-row .proj-carousel-track img.active {
  opacity: 1;
}
.proj-carousel-btn {
  position: absolute;
  top: calc(50% - 0.75rem);
  transform: translateY(-50%);
  width: 2rem;
  height: 2rem;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  font-size: 1.3rem;
  line-height: 2rem;
  padding: 0;
  cursor: pointer;
  opacity: 0.75;
  transition: opacity 0.2s;
}
.proj-carousel-btn:hover {
  opacity: 1;
}
.proj-carousel-btn.prev {
  left: 0.5rem;
}
.proj-carousel-btn.next {
  right: 0.5rem;
}
.proj-carousel-dots {
  display: flex;
  gap: 0.4rem;
}
.proj-carousel-dots span {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--global-divider-color);
  cursor: pointer;
}
.proj-carousel-dots span.active {
  background: var(--global-theme-color);
}
.proj-highlights-label {
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--global-text-color-light);
  margin: 1.5rem 0 0.6rem 0;
}
.proj-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 1.1rem;
  margin-bottom: 1.5rem;
}
.proj-hl {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  width: 5.5rem;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: var(--global-text-color);
}
.proj-hl-circle {
  width: 4.75rem;
  height: 4.75rem;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid var(--global-divider-color);
  transition: transform 0.15s ease, border-color 0.15s ease;
}
.proj-hl:hover .proj-hl-circle,
.proj-hl:focus-visible .proj-hl-circle {
  transform: scale(1.07);
  border-color: var(--global-theme-color);
}
.proj-hl-circle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.proj-hl-label {
  font-size: 0.8rem;
  line-height: 1.3;
  text-align: center;
  color: var(--global-text-color-light);
}
.proj-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.proj-thumb-row.photo-first .proj-carousel-track img:first-child {
  object-fit: cover;
}
.proj-thumb-row.photo-first .proj-carousel-track img:not(:first-child) {
  padding: 0.3rem 2.7rem;
}
.photo-first .proj-carousel-btn {
  background: rgba(0, 0, 0, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.75);
}
.proj-links {
  margin-top: 0.6rem;
}
.proj-links .btn {
  color: var(--global-text-color);
  border: 1px solid var(--global-text-color);
  font-size: 0.88rem;
  padding: 0.35rem 0.9rem;
  margin: 0 0.4rem 0 0;
}
.proj-links .proj-link-main {
  background: var(--global-theme-color);
  border-color: var(--global-theme-color);
  color: #fff;
}
.proj-links .proj-link-main:hover {
  opacity: 0.85;
  color: #fff;
}
.proj-links .btn:not(.proj-link-main):hover {
  color: var(--global-theme-color);
  border-color: var(--global-theme-color);
}
.proj-chip {
  font-size: 0.9rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--global-divider-color);
  background: transparent;
  color: var(--global-text-color-light);
  cursor: pointer;
}
.proj-chip span {
  margin-left: 0.4rem;
  font-size: 0.8rem;
  opacity: 0.75;
}
.proj-chip.active span {
  color: inherit;
}
.proj-chip.active {
  background: var(--global-theme-color);
  border-color: var(--global-theme-color);
  color: #fff;
}
.proj-item.is-hidden {
  display: none;
}
.proj-item.proj-flash {
  outline: 2px solid var(--global-theme-color);
  outline-offset: 6px;
  border-radius: 6px;
}
@media (max-width: 700px) {
  .proj-carousel {
    width: 100% !important;
  }
  .proj-item,
  .proj-item.image-right,
  .proj-item.image-left {
    flex-direction: column;
    align-items: flex-start;
  }
  .year {
    position: static;
    margin-bottom: 1rem;
    font-size: 1.5rem;
  }
  .proj-thumb-row {
    flex-wrap: wrap;
  }
  .proj-thumb-row img {
    width: 100% !important;
    max-width: 220px;
  }
}
</style>

<script>
  document.querySelectorAll(".proj-carousel").forEach(function (c) {
    var imgs = c.querySelectorAll(".proj-carousel-track img");
    var dots = c.querySelectorAll(".proj-carousel-dots span");
    var i = 0;
    function show(n) {
      i = (n + imgs.length) % imgs.length;
      imgs.forEach(function (im, k) {
        im.classList.toggle("active", k === i);
      });
      dots.forEach(function (d, k) {
        d.classList.toggle("active", k === i);
      });
    }
    c.querySelector(".prev").addEventListener("click", function () {
      show(i - 1);
    });
    c.querySelector(".next").addEventListener("click", function () {
      show(i + 1);
    });
    dots.forEach(function (d, k) {
      d.addEventListener("click", function () {
        show(k);
      });
    });
  });
</script>

<script>
  (function () {
    var chips = document.querySelectorAll(".proj-chip");
    var items = document.querySelectorAll(".proj-item");
    function setFilter(f) {
      chips.forEach(function (c) {
        c.classList.toggle("active", c.getAttribute("data-filter") === f);
      });
      items.forEach(function (it) {
        var show = f === "all" || (" " + it.getAttribute("data-category") + " ").indexOf(" " + f + " ") !== -1;
        it.classList.toggle("is-hidden", !show);
        it.classList.remove("proj-flash");
      });
    }
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        setFilter(c.getAttribute("data-filter"));
      });
    });
    function goTo(id, behavior, also) {
      setFilter("all");
      var t = document.getElementById(id);
      if (!t) return;
      t.classList.add("proj-flash");
      t.scrollIntoView({ behavior: behavior, block: "center" });
      var t2 = also ? document.getElementById(also) : null;
      if (t2) t2.classList.add("proj-flash");
      setTimeout(function () {
        t.classList.remove("proj-flash");
        if (t2) t2.classList.remove("proj-flash");
      }, 2500);
    }
    document.querySelectorAll(".proj-hl").forEach(function (b) {
      b.addEventListener("click", function () {
        goTo(b.getAttribute("data-target"), "smooth", b.getAttribute("data-also"));
      });
    });
    // Links from the homepage cards (/projects/#proj-N): wait for images so the scroll lands correctly
    window.addEventListener("load", function () {
      if (location.hash.indexOf("#proj-") === 0) goTo(location.hash.slice(1), "auto");
    });
  })();
</script>
