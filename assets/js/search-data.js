// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-academic-activities",
          title: "Academic activities",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/academicactivities/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-our-dagstuhl-seminar-discrete-reconfiguration-of-geometric-graphs-drawings-and-arrangements-has-been-accepted",
          title: 'Our Dagstuhl seminar Discrete Reconfiguration of Geometric Graphs, Drawings, and Arrangements has been...',
          description: "",
          section: "News",},{id: "news-our-two-papers-disproving-two-conjectures-on-the-hamiltonicity-of-venn-diagrams-and-tilt-automata-gathering-particles-with-uniform-external-control-have-been-accepted-at-socg-2026",
          title: 'Our two papers Disproving two conjectures on the Hamiltonicity of Venn diagrams and...',
          description: "",
          section: "News",},{id: "news-our-two-papers-visualizing-the-cg-community-and-sliding-cubes-in-parallel-have-been-accepted-as-media-expositions-at-socg-2026",
          title: 'Our two papers “Visualizing” the CG community and Sliding cubes in parallel have...',
          description: "",
          section: "News",},{id: "news-three-of-our-papers-have-been-accepted-segment-watchman-routes-has-been-accepted-to-mfcs-2026-structural-properties-of-shortest-flip-sequences-between-plane-spanning-trees-has-been-accepted-to-gd-2026-and-sliding-cubes-in-parallel-has-been-accepted-to-esa-2026",
          title: 'Three of our papers have been accepted: Segment watchman routes has been accepted...',
          description: "",
          section: "News",},{id: "news-our-paper-coordinated-motion-planning-multi-agent-path-finding-in-a-densely-packed-bounded-domain-is-now-published-in-autonomous-agents-and-multi-agent-systems",
          title: 'Our paper Coordinated motion planning: Multi-agent path finding in a densely packed, bounded...',
          description: "",
          section: "News",},{id: "news-we-have-posted-two-papers-on-arxiv-the-first-joint-work-with-linda-and-ramin-studies-robust-guarding-of-polyominoes-the-second-brings-the-story-of-happy-edges-to-an-end-together-with-oswin-joseph-peter-and-birgit-we-give-counterexamples-to-the-happy-edge-conjecture-for-reconfiguring-plane-spanning-trees",
          title: 'We have posted two papers on arXiv. The first, joint work with Linda...',
          description: "",
          section: "News",},{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.uni-trier.de/pid/206/6818.html", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Mz7GqoIAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-0846-5163", "_blank");
        },
      },{
        id: 'social-arxiv',
        title: 'arXiv',
        section: 'Socials',
        handler: () => {
          window.open("https://arxiv.org/a/rieck_c_1.html", "_blank");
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
