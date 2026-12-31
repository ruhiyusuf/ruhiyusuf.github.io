---
layout: about
title: about
permalink: /
subtitle: <a href='https://ece.engin.umich.edu/'>EE @ UMich</a> · Integrated Photonics · Soliton Microcombs · Lightmatter '26

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false

selected_papers: true
social: true

announcements:
  enabled: true
  scrollable: true
  limit: 5

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

I'm an electrical engineering undergraduate at the University of Michigan, working on silicon nitride photonics in Prof. Zheshen Zhang's <a href='https://quantumlab.engin.umich.edu/'>Quantum Engineering Lab</a>. I use simulations and experiments to study how microring design affects dispersion and frequency-comb generation. I built the waveform-control system that gave our lab its first single-soliton state.

I'm a co-author on an <i>Optics Letters</i> paper, two preprints (one on silicon nitride on sapphire, one on AI agents that learn to run physics experiments), and two <a href='https://cleoconference.org/'>CLEO 2026</a> papers, one of which I presented as a talk on wafer-scale Si₃N₄ circuits. I also build the hardware and software around the experiments, including low-noise photodetectors and cryogenic measurement software. I was selected for Michigan's Undergraduate Research in Quantum (MURiQ) program.

In Summer 2026 I worked on laser characterization and control at <a href='https://lightmatter.co/'>Lightmatter</a>. I plan to apply to PhD programs in integrated and quantum photonics in Fall 2027.

---

## selected projects

<div class="selected-projects-grid">
  {% assign featured_projects = site.projects | where: "featured", true | sort: "importance" %}
  {% for project in featured_projects %}
    <a href="{{ '/projects/' | relative_url }}#proj-{{ project.importance | append: '' | replace: '.', '-' }}" class="project-card">
      {% if project.image %}
        <div class="project-image">
          <img src="{{ project.image | replace: '.jpeg', '-800.webp' | replace: '.jpg', '-800.webp' | replace: '.png', '-800.webp' | relative_url }}" onerror="this.onerror=null;this.src='{{ project.image | relative_url }}'" alt="{{ project.title }}">
          <div class="project-overlay">
            <h3 class="project-title">{{ project.title }}</h3>
          </div>
        </div>
      {% else %}
        <div class="project-placeholder">
          <h3 class="project-title">{{ project.title }}</h3>
        </div>
      {% endif %}
    </a>
  {% endfor %}
</div>

<p class="projects-link">
  <a href="{{ '/projects/' | relative_url }}">Check out my projects here →</a>
</p>

<style>
.selected-projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1.4rem;
  margin-top: 1.8rem;
}

/* Project card */
.project-card {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  background: #111; /* fallback for no image */
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.25);
}

/* Image layer */
.project-image img {
  width: 100%;
  height: 170px;
  object-fit: cover;
  display: block;
  border-radius: 12px;
  filter: brightness(85%);
  transition: filter 0.3s ease;
}
.project-card:hover img {
  filter: brightness(100%);
}

/* Overlay (gradient and blur glass effect) */
.project-overlay {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 0.8rem 0.9rem;
  background: linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.05));
  backdrop-filter: blur(4px);
  border-radius: 0 0 12px 12px;
}

/* Title text */
.project-title {
  color: #fff;
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.2;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0,0,0,0.4);
}

/* Link below grid */
.projects-link {
  margin-top: 1.8rem;
  font-size: 1rem;
  font-weight: 600;
  text-align: left;
}
.projects-link a {
  color: var(--global-theme-color);
  text-decoration: none;
  transition: color 0.2s ease;
}
.projects-link a:hover {
  text-decoration: underline;
}
</style>

