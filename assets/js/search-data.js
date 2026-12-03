// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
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
        },{id: "nav-research-and-development",
          title: "Research and Development",
          description: "Research projects and the tools I build.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-statements",
          title: "Statements",
          description: "My research, teaching and diversity statements.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/statements/";
          },
        },{id: "nav-experience",
          title: "Experience",
          description: "My education and professional experience.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/resume/";
          },
        },{id: "nav-achievements",
          title: "Achievements",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/awards/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-contact",
          title: "Contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "post-data-version-control-dvc-the-action-and-the-reaction",
        
          title: "Data Version Control (DVC): The Action and The Reaction",
        
        description: "An empirical study on how open-source developers actually use DVC and how it impacts their workflow.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/dvc-action-reaction/";
          
        },
      },{id: "post-the-reality-check-why-ai-struggles-with-real-world-software-engineering",
        
          title: "The Reality Check: Why AI Struggles with Real-World Software Engineering",
        
        description: "A deep dive into my latest paper on the gap between synthetic benchmarks and real-world code generation.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/beyond-synthetic-benchmarks/";
          
        },
      },{id: "post-is-code-really-more-39-natural-39-than-english",
        
          title: "Is Code Really More &#39;Natural&#39; Than English?",
        
        description: "We revisited the famous &#39;Natural Software&#39; hypothesis and found that syntax rules—not logic—drive most of the repetition in code.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/natural-software-revisited/";
          
        },
      },{id: "post-why-your-ai-model-costs-more-on-a-different-machine",
        
          title: "Why Your AI Model Costs More on a Different Machine",
        
        description: "We tested 30 AI systems across different environments. The result? Your accuracy might stay safe, but your cloud bill won&#39;t.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/impact-of-env-configurations/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-paper-accepted-and-published-at-ease-2026-openclassgen-a-large-scale-corpus-of-real-world-python-classes-for-llm-research-doi-10-1145-3816483-3816547",
          title: 'Paper accepted and published at EASE 2026 — OpenClassGen: A Large-Scale Corpus of...',
          description: "",
          section: "News",},{id: "news-presented-at-the-doctoral-symposium-at-ease-2026-talk-title-from-observation-to-explanation-mechanistic-interpretability-of-llm-generated-code-for-principled-repair",
          title: 'Presented at the Doctoral Symposium at EASE 2026. Talk title: “From Observation to...',
          description: "",
          section: "News",},{id: "news-sieve-is-now-live-try-the-contamination-aware-github-corpus-builder-at-https-mrahman2025-sieve-hf-space",
          title: 'SIEVE is now live — try the contamination-aware GitHub corpus builder at https://mrahman2025-sieve.hf.space....',
          description: "",
          section: "News",},{id: "news-paper-accepted-at-empirical-software-engineering-emse-beyond-synthetic-benchmarks-evaluating-llm-performance-on-real-world-class-level-python-code-generation",
          title: 'Paper accepted at Empirical Software Engineering (EMSE) — Beyond Synthetic Benchmarks: Evaluating LLM...',
          description: "",
          section: "News",},{id: "news-open-to-research-scientist-and-research-engineer-roles-as-well-as-industrial-postdoc-and-faculty-positions-in-canada-and-the-us",
          title: 'Open to Research Scientist and Research Engineer roles, as well as industrial postdoc...',
          description: "",
          section: "News",},{id: "projects-ai-agent-code-in-open-source",
          title: 'AI Agent Code in Open Source',
          description: "Does code written by AI coding agents survive after it is merged?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/agent_code_survival/";
            },},{id: "projects-craft",
          title: 'CRAFT',
          description: "Contextual Repair Agent for Flaky Tests - A Multi-Agent VS Code extension.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/craft/";
            },},{id: "projects-detecting-llm-generated-code",
          title: 'Detecting LLM-Generated Code',
          description: "How detectable is code from contemporary LLMs, at function and class level?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/llm_code_detection/";
            },},{id: "projects-mechanistic-interpretability-of-code-llms",
          title: 'Mechanistic Interpretability of Code LLMs',
          description: "Why do code LLMs write failing code, and can that explanation repair it?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mech_interp/";
            },},{id: "projects-real-world-code-generation-benchmarks",
          title: 'Real-World Code Generation Benchmarks',
          description: "RealClassEval and OpenClassGen, testing LLMs on real classes instead of synthetic tasks.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/realworld_benchmarks/";
            },},{id: "projects-sieve",
          title: 'SIEVE',
          description: "A parameterized GitHub corpus builder for contamination-free, post-cutoff code evaluation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sieve/";
            },},{
        id: 'social-',
        title: '',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-',
        title: '',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-',
        title: '',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-',
        title: '',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-',
        title: '',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-',
        title: '',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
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
