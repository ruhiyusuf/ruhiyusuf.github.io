// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "list of publications",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "A selection of research and engineering projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "news-cleo-2026",
          title: 'CLEO 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_1/";
            },},{id: "news-silicon-nitride-on-sapphire-preprint",
          title: 'Silicon nitride on sapphire preprint',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_4/";
            },},{id: "news-lightmatter",
          title: 'Lightmatter',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-new-arxiv-preprint",
          title: 'New arXiv preprint',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_3/";
            },},{id: "projects-laser-characterization-and-control-lightmatter",
          title: 'Laser Characterization and Control, Lightmatter',
          description: "Summer 2026 Embedded Laser Intern at Lightmatter. Worked on automated characterization and control-parameter optimization for a multi-wavelength laser system used in optical interconnects for AI infrastructure, including experimental data pipelines and controller performance evaluation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/0_project/";
            },},{id: "projects-cryogenic-optomechanical-mount-design-amp-integration",
          title: 'Cryogenic Optomechanical Mount Design &amp;amp; Integration',
          description: "Collaboratively designed and simulated a ribbon-supported mounting structure for optomechanical components inside a dilution refrigerator, evaluating vibration sensitivity and thermal performance under cryogenic conditions with COMSOL and SolidWorks, and identifying design trade-offs in ribbon geometry and thermal anchoring (e.g., copper braids) for mechanical stability and efficient cooling. Coordinated with an overseas manufacturer to fabricate the part; installation in the fridge is pending.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10_project/";
            },},{id: "projects-cryogenic-measurement-automation-amp-vna-control",
          title: 'Cryogenic Measurement Automation &amp;amp; VNA Control',
          description: "Developed the backend for an automated VNA measurement system for cryogenic experiments, including sweep control, instrument communication, file handling, and dataset logging. Integrated Bluefors API polling to pair S-parameter measurements with temperature and pressure data during extended experimental runs.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/11_project/";
            },},{id: "projects-integrated-photonics-device-characterization",
          title: 'Integrated Photonics Device Characterization',
          description: "Characterize silicon nitride photonic integrated circuits, including fiber-to-chip coupling, polarization optimization, and resonance-alignment and detuning scans, using EDFAs and bidirectional pumping. Extract quality factors, integrated dispersion, and TE/TM mode structure through resonance fitting and spectral analysis, and explore nonlinear processes including second-harmonic generation. For disk resonators, where many mode families overlap, I extended our fitting code to pick out one family at a time and plot its dispersion, and I built an interactive view for correcting the code&#39;s guesses by hand. This helps us tell whether a mode is a whispering-gallery or a bouncing mode from a classical transmission measurement alone.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/12_project/";
            },},{id: "projects-pipelined-processor-amp-compute-in-memory-sram",
          title: 'Pipelined Processor &amp;amp; Compute-in-Memory SRAM',
          description: "Collaborated on the design and physical implementation of a 2-stage pipelined processor with compute-in-memory SRAM in a TSMC process. I focused on layout, including block-level datapath, top-level layout, and custom floorplanning and routing, and we achieved DRC/LVS-clean chip-level integration.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/13_project/";
            },},{id: "projects-micro-nano-device-fabrication-amp-characterization",
          title: 'Micro/Nano Device Fabrication &amp;amp; Characterization',
          description: "Worked through the full NMOS workflow of fabrication, simulation, and electrical testing in the Micro/Nano Device Fabrication and Characterization course. In the University of Michigan&#39;s Lurie Nanofabrication Facility cleanroom, built the gate-oxide, polysilicon, and aluminum layers of an MOS test chip using thermal oxidation, LPCVD polysilicon, aligned contact photolithography, reactive-ion and buffered-HF etching, and aluminum metallization. Modeled the NMOS process flow in Silvaco Athena, extracting junction depths, sheet resistances, and doping profiles, and characterized test chips on a probe station, measuring sheet and contact resistance, diode I–V, MOS capacitor C–V, and transistor threshold voltage.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/14_project/";
            },},{id: "projects-dual-wavelength-transfer-cavity-for-laser-stabilization",
          title: 'Dual-Wavelength Transfer Cavity for Laser Stabilization',
          description: "Built a Fabry–Pérot transfer cavity with two teammates to stabilize 490 nm light against a 556 nm reference laser for ytterbium experiments. I coupled the 556 nm light into fiber at 67% efficiency, helped align both beams into the cavity and debug the Pound–Drever–Hall electronics, and turned our measurements into the report figures. The cavity (finesse about 520) stayed locked to the 556 nm laser for over an hour. Closing the 490 nm loop is planned once the Ti:sapphire etalon lock is running.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/15_project/";
            },},{id: "projects-zero-knowledge-proof-for-image-authentication",
          title: 'Zero-Knowledge Proof for Image Authentication',
          description: "Built a Zero-Knowledge Proof-based image authentication system to verify that photo transformations (cropping, redaction) are valid without revealing the original image. Implemented ZK-SNARK circuits in Circom to encode image transformations as mathematical constraints, enabling cryptographic proof generation and verification. Developed as part of Carnegie Mellon&#39;s OurCS 2024 conference, targeting applications in photojournalism, forensic evidence, and AI-generated image detection.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-quantum-autoencoders-tutorial-amp-live-demo-ieee-isit-2025",
          title: 'Quantum Autoencoders - Tutorial &amp;amp; Live Demo, IEEE ISIT 2025',
          description: "Designed and delivered a 1-hour tutorial on quantum autoencoders at the IEEE ISIT 75th Anniversary Quantum Hackathon. Covered QAE architecture, variational circuit design, fidelity-based loss functions, and the Transverse Field Ising Model as a structured quantum data source. Closed with a live Qiskit implementation and demo. Built for an audience ranging from quantum beginners to practitioners.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-balanced-homodyne-photodetector-pcb",
          title: 'Balanced Homodyne Photodetector PCB',
          description: "Led the redesign of a hand-soldered balanced photodetector into low-noise surface-mount PCBs (high- and low-gain versions) for homodyne detection in quantum optics experiments, covering LTSpice simulation, EasyEDA layout, assembly, and experimental validation. Built a free-space interferometer to characterize noise and bandwidth, achieving signal-to-noise ratios of approximately 25 dB and 12 dB for the high- and low-gain detectors, respectively, at a fabrication cost of under USD 20 per detector, roughly 100 times less than a commercial equivalent.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-liquid-nitrogen-monitoring-system-esp32",
          title: 'Liquid Nitrogen Monitoring System (ESP32)',
          description: "Developed an ESP32-based system to monitor liquid nitrogen levels using weight sensing. Implemented data logging and alert mechanisms to track cryogen usage and ensure reliable operation of lab systems.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-enhancing-soliton-microcomb-stability-with-custom-waveform-control",
          title: 'Enhancing Soliton Microcomb Stability with Custom Waveform Control',
          description: "Solitons in Si₃N₄ microrings are hard to reach because the resonance shifts thermally as the pump laser is tuned into it. I built a Red Pitaya-based control system that generates a custom waveform for the pump-laser detuning, which helps catch the soliton step and hold there. This gave the lab its first single-soliton state, with longer soliton steps and a more stable comb.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-driver-camera-and-retroreflective-vision-jetson-nano",
          title: 'Driver Camera and Retroreflective Vision (Jetson Nano)',
          description: "Developed a C++ and GStreamer-based dual-camera vision system with retroreflective target detection for driver assistance.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-chesscam-real-world-chess-ai-system",
          title: 'ChessCam - Real-World Chess AI System',
          description: "Collaboratively built a computer vision system to recognize physical chessboards and recommend moves using trained ML models.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-haptic-feedback-robotic-gripper",
          title: 'Haptic Feedback Robotic Gripper',
          description: "Designed a pressure-sensitive robotic gripper capable of classifying soft and hard materials using force sensors and Arduino-based feedback control. Implemented signal acquisition and threshold calibration to dynamically adjust grip strength, improving precision handling in remote sensing and robotics applications.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-virtual-reality-biofeedback-for-stress-and-cardiac-response",
          title: 'Virtual Reality Biofeedback for Stress and Cardiac Response',
          description: "Collaboratively integrated real-time heart-rate sensing with Unity and designed custom VR environments visualizing live biofeedback for stress and cardiac research, in collaboration with Santa Clara University&#39;s BioInnovation Lab.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%72%75%68%69%79@%75%6D%69%63%68.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ruhiyusuf", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/ruhiy", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=-iiwmKsAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
