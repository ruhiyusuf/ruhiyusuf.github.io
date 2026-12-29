---
layout: page
title: "Balanced Homodyne Photodetector PCB"
description: "Led the redesign of a hand-soldered balanced photodetector into low-noise surface-mount PCBs (high- and low-gain versions) for homodyne detection in quantum optics experiments, covering LTSpice simulation, EasyEDA layout, assembly, and experimental validation. Built a free-space interferometer to characterize noise and bandwidth, achieving signal-to-noise ratios of approximately 25 dB and 12 dB for the high- and low-gain detectors, respectively, at a fabrication cost of under USD 20 per detector, roughly 100 times less than a commercial equivalent."
image: /assets/img/photodetector_closeup.png
img_original: true # phone photo with a rotation flag; the auto-resized version comes out sideways
image2: /assets/img/photodetector_setup.png
year: 2025
importance: 2.7
img_side: right
categories: [photonics, instrumentation]
setting: "Quantum Engineering Lab"
img_size: 290
---

## Overview

Led the redesign of a hand-soldered balanced photodetector into low-noise surface-mount PCBs (high- and low-gain versions) for homodyne detection in quantum optics experiments, covering simulation, layout, assembly, and experimental validation.

## What I worked on

- Designed the detector circuit in LTSpice
- Built the PCB in EasyEDA
- Built a free-space interferometer and measured gain, bandwidth, and noise performance
- Integrated the detector into an optical setup for characterization

<div class="row">
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/photodetector_closeup.png" title="Balanced photodetector PCB" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-6 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/photodetector_setup.png" title="Optical testing setup" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  Left: fabricated balanced photodetector PCB. Right: optical setup used for detector testing and characterization.
</div>

## Outcome

Achieved SNRs of approximately 25 dB (high-gain) and 12 dB (low-gain), at under USD 20 in components per detector versus roughly USD 2,000 for a commercial balanced detector.
