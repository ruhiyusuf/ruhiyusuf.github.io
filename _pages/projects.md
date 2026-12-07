---
layout: page
title: projects
permalink: /projects/
description: A selection of research and engineering projects.
nav: true
nav_order: 3
display_categories: [research, hardware, software]
---

<div class="projects">

{% assign sorted_projects = site.projects | sort: "importance" %}

{% for project in sorted_projects %}
  <div class="proj-item {% if project.img_side == 'right' %}image-right{% elsif project.img_side == 'left' %}image-left{% endif %}">
    {% if project.image %}
      {% if project.img_carousel and project.image2 %}
        <div class="proj-thumb-row proj-carousel" style="width: {{ project.img_size | default: 180 }}px;">
          <div class="proj-carousel-track">
            <img class="active" src="{{ project.image | relative_url }}" alt="{{ project.title }}">
            <img src="{{ project.image2 | relative_url }}" alt="{{ project.title }} second image">
          </div>
          <button type="button" class="proj-carousel-btn prev" aria-label="Previous image">&#8249;</button>
          <button type="button" class="proj-carousel-btn next" aria-label="Next image">&#8250;</button>
          <div class="proj-carousel-dots"><span class="active"></span><span></span></div>
        </div>
      {% else %}
      <div class="proj-thumb-row{% if project.img_stack %} stacked{% endif %}">
        <img
          src="{{ project.image | relative_url }}"
          alt="{{ project.title }}"
          style="width: {{ project.img_size | default: 180 }}px;"
        >
        {% if project.image2 %}
          <img
            src="{{ project.image2 | relative_url }}"
            alt="{{ project.title }} second image"
            style="width: {{ project.img_size | default: 180 }}px;"
          >
        {% endif %}
      </div>
      {% endif %}
    {% endif %}
    <div class="proj-info">
      <p class="proj-meta">{{ project.year }} · {{ project.category }}</p>
      <h3 class="proj-title">{{ project.title }}</h3>
      <p class="proj-desc">{{ project.description }}</p>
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
