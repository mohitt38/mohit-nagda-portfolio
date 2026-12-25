import { faq } from "../data/faq"
import { SocialGlyph, StitchContactForm, StitchCopyEmail, StitchHeader, StitchSkills, StitchStackLine, StitchSystemMap, StitchTerminal } from "./StitchParts"

export function StitchPage() {
  return (
    <>
<div aria-hidden="true" className="page-field">
  <div className="page-field-grid" />
  <div className="page-orb page-orb-a" />
  <div className="page-orb page-orb-b" />
  <div className="page-beam page-beam-1" />
  <div className="page-beam page-beam-2" />
  <div className="page-beam page-beam-3" />
  <div className="page-dot page-dot-1" />
  <div className="page-dot page-dot-2" />
  <div className="page-dot page-dot-3" />
  <div className="page-dot page-dot-4" />
  <div className="page-dot page-dot-5" />
  <div className="page-dot page-dot-6" />
</div>
<StitchHeader /><main className="relative z-10 w-full pt-16 min-h-screen"><div className="flex flex-col w-full text-on-surface">
{/* PAGE */}

{/* 00 // HERO SECTION */}
<section className="relative w-full max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter py-space-xl lg:py-margin overflow-hidden" id="home">
<div className="relative grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
{/* Left column: introduction */}
<div className="lg:col-span-7 flex flex-col gap-space-lg">
{/* Live Status Metric Pill */}
<div className="flex flex-wrap items-center gap-space-sm">
<div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-high">
<span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
<span className="font-mono-meta text-mono-meta tracking-wider uppercase text-on-surface-variant">AI • FULL STACK • MOBILE</span>
</div>
<div className="inline-flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-low">
<span className="material-symbols-outlined text-primary text-[14px]">terminal</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">Open to AI and software roles</span>
</div>
</div>
{/* Hero Headline */}
<div className="flex flex-col gap-space-xs">
<h1 className="font-display-xl text-[32px] leading-[40px] tracking-tight text-on-surface sm:text-display-xl">
            Mohit Nagda
          </h1>
<p className="font-headline-md text-headline-md text-primary mt-space-xs">
            AI Engineer and Full-Stack Developer
          </p>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-space-sm">
            I am a final-year Computer Science (AI) student from Udaipur. I build complete products, from the Python backend and AI models to the app people use. My main project is <strong className="text-on-surface font-semibold whitespace-nowrap">UDR GO</strong>, a bilingual bus app for Udaipur with its own admin console and API.
          </p>
</div>
<StitchTerminal />
{/* Quick facts */}
<div className="grid grid-cols-1 gap-space-sm rounded bg-surface-container-low p-space-md shadow-sm sm:grid-cols-3">
<div className="flex flex-col">
<span className="font-mono-meta text-mono-meta text-outline uppercase">EDUCATION</span>
<span className="font-mono-metric text-mono-metric text-on-surface font-medium">B.Tech CS (AI)</span>
<span className="font-mono-meta text-mono-meta text-primary font-semibold">CGPA 9.0 / 10.0</span>
</div>
<div className="flex flex-col">
<span className="font-mono-meta text-mono-meta text-outline uppercase">LOCATION</span>
<span className="font-mono-metric text-mono-metric text-on-surface font-medium">Udaipur, India</span>
<span className="font-mono-meta text-mono-meta text-primary font-semibold">Remote or relocate</span>
</div>
<div className="flex flex-col">
<span className="font-mono-meta text-mono-meta text-outline uppercase">STATUS</span>
<span className="font-mono-metric text-mono-metric text-on-surface font-medium">Open to roles</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">AI Engineer</span>
</div>
</div>
{/* Action Matrix */}
<div className="flex flex-wrap items-center gap-space-md pt-space-xs">
<a className="inline-flex w-full items-center justify-center gap-space-sm px-space-lg py-space-sm sm:w-auto rounded font-mono-metric text-mono-metric font-medium bg-primary text-on-primary hover:bg-primary-fixed-dim transition-all shadow-md" href="#projects">
<span className="">Explore My Work</span>
<span className="material-symbols-outlined text-[16px]">arrow_downward</span>
</a>
<a className="inline-flex w-full items-center justify-center gap-space-sm px-space-lg py-space-sm sm:w-auto rounded font-mono-metric text-mono-metric text-on-surface bg-surface-container hover:bg-surface-container-high transition-colors" href="#contact">
<span className="">Let's Connect</span>
<span className="material-symbols-outlined text-[16px]">send</span>
</a>
<a className="inline-flex w-full items-center justify-center gap-space-xs py-space-sm sm:w-auto xl:px-space-md rounded font-mono-meta text-mono-meta text-primary hover:text-on-surface transition-colors" href="#system-map">
<span className="material-symbols-outlined text-[14px]">account_tree</span>
<span className="">View AI System Map →</span>
</a>
</div>
{/* Social Handles Strip */}
<div className="flex flex-wrap items-center gap-space-md pt-space-sm font-mono-meta text-mono-meta text-on-surface sm:gap-space-lg">
<a className="flex items-center gap-space-xs transition-colors hover:text-primary" href="https://github.com/mohitt38" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">code</span> GitHub
          </a>
<a className="flex items-center gap-space-xs transition-colors hover:text-primary" href="https://www.linkedin.com/in/mohitnagda/" rel="noopener noreferrer" target="_blank">
<SocialGlyph name="linkedin" /> LinkedIn
          </a>
<a className="flex items-center gap-space-xs transition-colors hover:text-primary" href="https://www.instagram.com/_.mohiittt__/" rel="noopener noreferrer" target="_blank">
<SocialGlyph name="instagram" /> Instagram
          </a>
<a className="flex items-center gap-space-xs transition-colors hover:text-primary" href="https://x.com/mohitt_19" rel="noopener noreferrer" target="_blank">
<SocialGlyph name="x" /> X
          </a>
<a className="flex items-center gap-space-xs transition-colors hover:text-primary" href="mailto:nagdamohit19@gmail.com">
<span className="material-symbols-outlined text-[16px]">mail</span> nagdamohit19@gmail.com
          </a>
</div>
</div>
{/* Right Column: portrait */}
<div className="lg:col-span-5 relative flex flex-col items-center lg:items-end">
{/* Blueprint Back-Glow Ambient Circle */}
<div className="absolute -inset-4 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"></div>
<div className="relative w-full max-w-[420px] rounded-xl bg-surface-container-low shadow-xl p-space-md flex flex-col gap-space-md overflow-hidden">
{/* Frame Meta Header */}
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-primary"></span>
<span className="font-mono-meta text-mono-meta uppercase tracking-wider text-on-surface-variant">AI / RAG / PYTHON</span>
</div>
<span className="font-mono-meta text-mono-meta text-primary">@mohitt38</span>
</div>
{/* Developer Avatar Frame */}
<div className="relative w-full aspect-square rounded-lg bg-surface-container-lowest flex items-center justify-center overflow-hidden">
<img alt="Illustrated portrait of Mohit Nagda, AI Engineer" className="w-full h-full object-cover object-center filter drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]" src="/stitch-portrait.jpg"/>
{/* Availability label */}
<div className="absolute bottom-2 right-2 z-20 max-w-[calc(100%-1rem)] rounded bg-[#0c0e11]/95 px-space-xs py-1 text-right font-mono-meta text-[10px] leading-snug text-[#e2e2e6] shadow-sm">
              OPEN TO ROLES<br />
              <span className="font-semibold text-[#adc6ff]">UDAIPUR • REMOTE • RELOCATE</span>
            </div>
<div className="scanline-effect absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-primary/20 to-transparent pointer-events-none z-10"></div><div className="absolute inset-0 pointer-events-none border border-primary/20 rounded-lg"></div></div>
{/* Affiliation and status */}
<div className="flex items-center justify-between font-mono-meta text-mono-meta p-space-sm rounded bg-surface-container">
<div className="flex flex-col">
<span className="text-outline uppercase text-[10px]">AFFILIATION</span>
<span className="text-on-surface font-medium">GITS CS (AI) • 2027</span>
</div>
<div className="flex flex-col text-right">
<span className="text-outline uppercase text-[10px]">STATUS</span>
<span className="text-primary font-medium">Open to roles</span>
</div>
</div>
</div>
</div>
</div>
</section>
<StitchStackLine />
{/* 01 // ABOUT SECTION */}
<section className="w-full bg-surface-container-lowest py-space-xl lg:py-margin" id="about">
<div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter flex flex-col gap-space-xl">
{/* Section Header */}
<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">01 // ABOUT</span>
<span className="text-outline">-</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">PROFILE</span>
</div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Curiosity drives the build.</h2>
</div>
<p className="font-mono-metric text-mono-metric text-outline max-w-md">
          AI models, Python backends, and the web and mobile apps built on top of them.
        </p>
</div>
{/* Narrative Context */}
<div className="p-space-lg rounded-lg bg-surface-container flex flex-col lg:flex-row gap-space-lg lg:gap-space-xl items-start shadow-md">
<div className="lg:w-2/3 flex flex-col gap-space-md text-on-surface-variant font-body-md text-body-md leading-relaxed">
<p className="">
            I am a final-year Computer Science and Engineering student specializing in Artificial Intelligence at Geetanjali Institute of Technical Studies (GITS), Udaipur, with a <strong className="text-on-surface whitespace-nowrap">9.0 / 10.0 CGPA</strong>. I like taking a real problem and turning it into a product that people can use.
          </p>
<p className="">
            In my internships I worked on an AI content platform, clinical language-model research and machine learning pipelines. In my own projects I build the whole system: data, model, API and interface. UDR GO is the largest of them, with a passenger app, an admin console and a backend.
          </p>
</div>
<div className="lg:w-1/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-space-sm w-full">
<div className="p-space-md rounded bg-surface-container-high flex flex-col gap-space-xs">
<span className="font-mono-meta text-mono-meta text-outline uppercase">CORE SPECIALIZATION</span>
<span className="font-headline-sm text-headline-sm text-on-surface">Generative AI &amp; Full Stack</span>
<span className="font-mono-meta text-mono-meta text-primary">Python • FastAPI • React</span>
</div>
<div className="p-space-md rounded bg-surface-container-high flex flex-col gap-space-xs">
<span className="font-mono-meta text-mono-meta text-outline uppercase">RESEARCH</span>
<span className="font-headline-sm text-headline-sm text-on-surface">1 Paper, 1 Book Chapter</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">Camera-ready • Under review</span>
</div>
</div>
</div>
{/* 3 Distinct Editorial Information Blocks */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
{/* Block 01: AI Systems */}
<div className="p-space-lg rounded-lg bg-surface-container-low hover:bg-surface-container transition-all flex flex-col justify-between gap-space-lg group">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">FOCUS 01</span>
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">psychology</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">AI Systems &amp; RAG</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Chatbots that search real documents before they answer. AgriNova uses this to give crop advice in Hindi, English and Punjabi.
            </p>
</div>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline pt-space-xs">
<span className="px-2 py-0.5 rounded bg-surface-container-highest">ChromaDB</span>
<span className="px-2 py-0.5 rounded bg-surface-container-highest">LangChain</span>
<span className="px-2 py-0.5 rounded bg-surface-container-highest">Gemini API</span>
</div>
</div>
{/* Block 02: Engineering */}
<div className="p-space-lg rounded-lg bg-surface-container-low hover:bg-surface-container transition-all flex flex-col justify-between gap-space-lg group">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">FOCUS 02</span>
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">developer_board</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Full-Stack Engineering</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Python APIs with a proper database, and the web and mobile apps that use them. UDR GO connects a passenger app and an admin console to one backend.
            </p>
</div>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline pt-space-xs">
<span className="px-2 py-0.5 rounded bg-surface-container-highest">FastAPI</span>
<span className="px-2 py-0.5 rounded bg-surface-container-highest">React</span>
<span className="px-2 py-0.5 rounded bg-surface-container-highest">PostgreSQL</span>
</div>
</div>
{/* Block 03: Research */}
<div className="p-space-lg rounded-lg bg-surface-container-low hover:bg-surface-container transition-all flex flex-col justify-between gap-space-lg group">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">FOCUS 03</span>
<span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">biotech</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Clinical AI Research</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Studying how well language models write clinical SOAP notes, with a focus on accuracy and diagnostic reasoning.
            </p>
</div>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline pt-space-xs">
<span className="px-2 py-0.5 rounded bg-surface-container-highest">Clinical NLP</span>
<span className="px-2 py-0.5 rounded bg-surface-container-highest">SOAP Notes</span>
<span className="px-2 py-0.5 rounded bg-surface-container-highest">Agentic AI</span>
</div>
</div>
</div>
</div>
</section>
{/* 02 // CAREER TIMELINE SECTION */}
<section className="w-full py-space-xl lg:py-margin" id="experience">
<div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter flex flex-col gap-space-xl">
{/* Section Header */}
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">02 // EXPERIENCE</span>
<span className="text-outline">-</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">INTERNSHIPS</span>
</div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Learning by building.</h2>
</div>
{/* Experience Stream */}
<div className="flex flex-col gap-space-md">
{/* Role 01: Toba Tech Solutions */}
<div className="p-space-lg rounded-lg bg-surface-container-low hover:bg-surface-container transition-all flex flex-col lg:flex-row gap-space-lg justify-between shadow-sm">
<div className="lg:w-1/3 flex flex-col gap-space-xs">
<div className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded bg-surface-container-highest w-fit">
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">FULL STACK INTERNSHIP</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Full Stack Intern</h3>
<span className="font-mono-metric text-mono-metric text-primary">Toba Tech Solutions</span>
<span className="font-mono-meta text-mono-meta text-outline">Udaipur, Rajasthan • <span className="whitespace-nowrap">July 2026 - November 2026</span></span>
</div>
<div className="lg:w-2/3 flex flex-col gap-space-md">
<ul className="flex flex-col gap-space-sm text-body-md font-body-md text-on-surface-variant list-none">
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span className="">Built frontend and Python backend features for <strong className="text-on-surface">ContentX</strong>, an AI content platform.</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span className="">Worked on AI image generation features for the platform.</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span className="">Worked on the generation workflow from script input to finished content, and helped the team maintain it.</span>
</li>
</ul>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline pt-space-xs">
<span className="px-2 py-1 rounded bg-surface-container">Frontend</span>
<span className="px-2 py-1 rounded bg-surface-container">Python</span>
<span className="px-2 py-1 rounded bg-surface-container">FastAPI</span>
<span className="px-2 py-1 rounded bg-surface-container">ContentX</span>
<span className="px-2 py-1 rounded bg-surface-container">AI Image Pipelines</span>
</div>
</div>
</div>
{/* Role 02: Tech Adaptive Pandit */}
<div className="p-space-lg rounded-lg bg-surface-container-low hover:bg-surface-container transition-all flex flex-col lg:flex-row gap-space-lg justify-between shadow-sm">
<div className="lg:w-1/3 flex flex-col gap-space-xs">
<div className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded bg-surface-container-highest w-fit">
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">RESEARCH INTERNSHIP</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">AI Research Intern</h3>
<span className="font-mono-metric text-mono-metric text-primary">Tech Adaptive Pandit Pty Ltd</span>
<span className="font-mono-meta text-mono-meta text-outline">Australia • Remote • <span className="whitespace-nowrap">Jan 2026 - June 2026</span></span>
</div>
<div className="lg:w-2/3 flex flex-col gap-space-md">
<ul className="flex flex-col gap-space-sm text-body-md font-body-md text-on-surface-variant list-none">
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span className="">Researched how well language models write <strong className="text-on-surface">clinical SOAP notes</strong> and reason about diagnoses.</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span className="">Wrote the paper “Comparative Evaluation of LLM Models for Clinically Realistic SOAP Documentation”, now in camera-ready submission.</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span className="">Co-authored the book chapter “Agentic AI-Based Clinical Automation Framework for Healthcare Systems”, now under peer review.</span>
</li>
</ul>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline pt-space-xs">
<span className="px-2 py-1 rounded bg-surface-container">Clinical NLP</span>
<span className="px-2 py-1 rounded bg-surface-container">LLM Benchmarking</span>
<span className="px-2 py-1 rounded bg-surface-container">SOAP Notes</span>
<span className="px-2 py-1 rounded bg-surface-container">Agentic Systems</span>
</div>
</div>
</div>
{/* Role 03: Grass Solutions */}
<div className="p-space-lg rounded-lg bg-surface-container-low hover:bg-surface-container transition-all flex flex-col lg:flex-row gap-space-lg justify-between shadow-sm">
<div className="lg:w-1/3 flex flex-col gap-space-xs">
<div className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded bg-surface-container-highest w-fit">
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">ML INTERNSHIP</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">AI/ML Intern</h3>
<span className="font-mono-metric text-mono-metric text-primary">Grass Solutions Pvt. Ltd.</span>
<span className="font-mono-meta text-mono-meta text-outline">Udaipur, Rajasthan • <span className="whitespace-nowrap">June 2025 - August 2025</span></span>
</div>
<div className="lg:w-2/3 flex flex-col gap-space-md">
<ul className="flex flex-col gap-space-sm text-body-md font-body-md text-on-surface-variant list-none">
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span className="">Built end-to-end machine learning pipelines: data ingestion, feature engineering, training and evaluation.</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span className="">Trained supervised and unsupervised models with scikit-learn, Pandas and NumPy.</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span className="">Explored TensorFlow and Keras neural networks for business prediction tasks.</span>
</li>
</ul>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline pt-space-xs">
<span className="px-2 py-1 rounded bg-surface-container">Scikit-learn</span>
<span className="px-2 py-1 rounded bg-surface-container">Pandas &amp; NumPy</span>
<span className="px-2 py-1 rounded bg-surface-container">Model Evaluation</span>
<span className="px-2 py-1 rounded bg-surface-container">Data Pipelines</span>
</div>
</div>
</div>
</div>
</div>
</section>
<StitchSystemMap />
{/* 03 // SELECTED WORK (PROJECTS) */}
<section className="w-full py-space-xl lg:py-margin" id="projects">
<div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter flex flex-col gap-space-xl">
{/* Section Header */}
<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">03 // PROJECTS</span>
<span className="text-outline">-</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">SELECTED WORK</span>
</div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Ideas into working systems.</h2>
</div>
<p className="font-mono-metric text-mono-metric text-outline max-w-md">
          City transport, weather sensors, farming, business operations and document tools.
        </p>
</div>
{/* Projects Grid */}
<div className="flex flex-col gap-space-xl">
{/* PROJECT 01: UDR GO */}
<div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col lg:flex-row gap-space-xl items-center shadow-lg">
<div className="lg:w-1/2 w-full flex flex-col gap-space-md">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold shrink-0">PROJECT // 01</span>
<span className="text-outline">•</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">MOBILE APP • FULL STACK</span>
</div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">UDR GO - Udaipur City Bus App</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              A public transport platform for Udaipur that I designed and built: a passenger app, an admin console for staff, and the backend behind both. Riders can find buses, plan a trip and save their daily commute in English or Hindi.
            </p>
<ul className="flex flex-col gap-space-sm font-body-md text-body-md text-on-surface-variant list-none">
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span>Route search and trip planner that also work offline</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span>Share My Bus, stop-arrival alerts and one-tap SOS for safety</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span>Admin console with two-step sign-in for routes, buses and notices</span>
</li>
<li className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[18px] mt-[3px] shrink-0">check_circle</span>
<span>FastAPI and PostGIS backend with Google sign-in and rate limits</span>
</li>
</ul>
<div className="grid grid-cols-2 gap-space-sm p-space-sm rounded bg-surface-container">
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Coverage</span>
<span className="font-mono-metric text-mono-metric text-on-surface font-medium">21 routes, 310 stops</span>
</div>
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Platforms</span>
<span className="font-mono-metric text-mono-metric text-primary font-medium">Android, Web, API</span>
</div>
</div>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline">
<span className="px-2 py-1 rounded bg-surface-container">React Native (Expo)</span>
<span className="px-2 py-1 rounded bg-surface-container">Next.js</span>
<span className="px-2 py-1 rounded bg-surface-container">TypeScript</span>
<span className="px-2 py-1 rounded bg-surface-container">FastAPI</span>
<span className="px-2 py-1 rounded bg-surface-container">PostgreSQL + PostGIS</span>
<span className="px-2 py-1 rounded bg-surface-container">Redis</span>
</div>
<div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs pt-space-xs">
<a className="inline-flex items-center gap-space-xs font-mono-metric text-mono-metric text-primary hover:text-on-surface transition-colors" href="#contact">
<span className="material-symbols-outlined text-[16px]">smartphone</span>
<span className="">Ask for a Demo →</span>
</a>
<span className="font-mono-meta text-mono-meta text-outline">PRIVATE REPOSITORY</span>
</div>
</div>
<div className="lg:w-1/2 w-full p-space-md rounded-lg bg-surface-container-lowest font-mono-meta text-[12px] flex flex-col gap-space-md shadow-inner">
<div className="flex items-center justify-between gap-space-sm">
<span className="text-outline">UDR GO // PASSENGER APP</span>
<span className="text-primary text-right">ENGLISH + हिंदी</span>
</div>
<div className="mx-auto grid w-full max-w-[520px] grid-cols-2 gap-space-md lg:max-w-none">
<img alt="UDR GO home screen showing nearby Udaipur bus stops and the buses at each stop" className="w-full rounded-xl border border-outline-variant/40" height={1280} loading="lazy" src="/udr-go-home.jpg" width={640}/>
<img alt="UDR GO trip planner showing a direct bus from Sukhadia Circle to Dabok Airport" className="w-full rounded-xl border border-outline-variant/40" height={1280} loading="lazy" src="/udr-go-plan.jpg" width={640}/>
</div>
</div>
</div>
{/* PROJECT 02: SKYGUARD AI */}
<div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col lg:flex-row-reverse gap-space-xl items-center shadow-lg">
<div className="lg:w-1/2 w-full flex flex-col gap-space-md">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold shrink-0">PROJECT // 02</span>
<span className="text-outline">•</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">ML • ANOMALY DETECTION</span>
</div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">SkyGuard AI - Weather Sensor Fault Detection</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Checks temperature, pressure and humidity readings from automatic weather stations, flags likely sensor faults and explains each alert. A final-year project by a team of three, where I worked on the detection models and APIs.
            </p>
<div className="grid grid-cols-2 gap-space-sm p-space-sm rounded bg-surface-container">
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Detection</span>
<span className="font-mono-metric text-mono-metric text-on-surface font-medium">Rules + Isolation Forest</span>
</div>
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">My Part</span>
<span className="font-mono-metric text-mono-metric text-primary font-medium">AI/ML, detection, APIs</span>
</div>
</div>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline">
<span className="px-2 py-1 rounded bg-surface-container">Python</span>
<span className="px-2 py-1 rounded bg-surface-container">FastAPI</span>
<span className="px-2 py-1 rounded bg-surface-container">scikit-learn</span>
<span className="px-2 py-1 rounded bg-surface-container">SHAP</span>
<span className="px-2 py-1 rounded bg-surface-container">WebSocket</span>
<span className="px-2 py-1 rounded bg-surface-container">React</span>
</div>
<div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs pt-space-xs">
<a className="inline-flex items-center gap-space-xs font-mono-metric text-mono-metric text-primary hover:text-on-surface transition-colors" href="https://skyguardai-live.vercel.app" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">open_in_new</span>
<span className="">Live Demo →</span>
</a>
<a className="inline-flex items-center gap-space-xs font-mono-metric text-mono-metric text-primary hover:text-on-surface transition-colors" href="https://github.com/mohitt38/SkyGuard-AI" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">code</span>
<span className="">Source Repository →</span>
</a>
</div>
</div>
<div className="lg:w-1/2 w-full p-space-md rounded-lg bg-surface-container-lowest font-mono-meta text-[12px] flex flex-col gap-space-sm shadow-inner">
<div className="flex items-center justify-between gap-space-sm pb-space-xs">
<span className="text-outline">EXAMPLE // SENSOR CHECK</span>
<span className="text-primary text-right">SAMPLE DATA</span>
</div>
<div className="p-space-sm rounded bg-surface-container flex flex-col gap-1">
<span className="text-outline uppercase text-[10px]">&gt; Reading</span>
<p className="text-on-surface">Temperature 55.4 °C</p>
</div>
<div className="p-space-sm rounded bg-surface-container-low flex flex-col gap-1">
<span className="text-primary uppercase text-[10px]">&gt; Checks</span>
<p className="text-on-surface">Range • Sudden spike • Frozen value • Dew point • Isolation Forest</p>
</div>
<div className="p-space-sm rounded bg-surface-container flex flex-col gap-1">
<span className="text-outline uppercase text-[10px]">&gt; Result</span>
<p className="text-on-surface">Alert raised, with the reason, a severity level and a suggested value</p>
</div>
</div>
</div>
{/* PROJECT 03: AGRINOVA */}
<div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col lg:flex-row gap-space-xl items-center shadow-lg">
<div className="lg:w-1/2 w-full flex flex-col gap-space-md">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold shrink-0">PROJECT // 03</span>
<span className="text-outline">•</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">GENERATIVE AI • RAG</span>
</div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">AgriNova - Farming Advice Chatbot</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Answers crop questions in Hindi, English and Punjabi. It searches stored farming knowledge first, so the answers stay tied to real information instead of guesses.
            </p>
<div className="grid grid-cols-2 gap-space-sm p-space-sm rounded bg-surface-container">
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Retrieval</span>
<span className="font-mono-metric text-mono-metric text-on-surface font-medium">LangChain + ChromaDB</span>
</div>
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Languages</span>
<span className="font-mono-metric text-mono-metric text-primary font-medium">Hindi, English, Punjabi</span>
</div>
</div>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline">
<span className="px-2 py-1 rounded bg-surface-container">Gemini API</span>
<span className="px-2 py-1 rounded bg-surface-container">LangChain</span>
<span className="px-2 py-1 rounded bg-surface-container">ChromaDB</span>
<span className="px-2 py-1 rounded bg-surface-container">Streamlit</span>
<span className="px-2 py-1 rounded bg-surface-container">Python</span>
</div>
<div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs pt-space-xs">
<a className="inline-flex items-center gap-space-xs font-mono-metric text-mono-metric text-primary hover:text-on-surface transition-colors" href="https://github.com/mohitt38/AgriNova-chatbot" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">code</span>
<span className="">Source Repository →</span>
</a>
</div>
</div>
<div className="lg:w-1/2 w-full p-space-md rounded-lg bg-surface-container-lowest font-mono-meta text-[12px] flex flex-col gap-space-sm shadow-inner">
<div className="flex items-center justify-between gap-space-sm pb-space-xs">
<span className="text-outline">EXAMPLE // HOW IT ANSWERS</span>
<span className="text-primary text-right">HINDI</span>
</div>
<div className="p-space-sm rounded bg-surface-container flex flex-col gap-1">
<span className="text-outline uppercase text-[10px]">&gt; Question</span>
<p className="text-on-surface">"गेहूं की पत्तियों पर पीले धब्बे दिख रहे हैं, इसका क्या इलाज है?"</p>
</div>
<div className="p-space-sm rounded bg-surface-container-low flex flex-col gap-1">
<span className="text-primary uppercase text-[10px]">&gt; Knowledge found</span>
<p className="text-on-surface">Yellow Rust (Puccinia striiformis) • Fungicide dosage guide</p>
</div>
<div className="p-space-sm rounded bg-surface-container flex flex-col gap-1">
<span className="text-outline uppercase text-[10px]">&gt; Answer</span>
<p className="text-on-surface">"यह पीला रतुआ (Yellow Rust) हो सकता है। प्रोपिकोनाजोल 25% ईसी का 0.1% घोल (1 मिली प्रति लीटर पानी) छिड़कें।"</p>
</div>
</div>
</div>
{/* PROJECT 04: INTERNAL BUSINESS PORTALS (company name kept private) */}
<div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col lg:flex-row-reverse gap-space-xl items-center shadow-lg">
<div className="lg:w-1/2 w-full flex flex-col gap-space-md">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold shrink-0">PROJECT // 04</span>
<span className="text-outline">•</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">BUSINESS SOFTWARE</span>
</div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">Order and Purchase Portals</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Internal web apps for a pharmaceutical company. One takes a sales order from entry to dispatch and payment. The other follows a purchase from a department’s request to goods received.
            </p>
<div className="grid grid-cols-2 gap-space-sm p-space-sm rounded bg-surface-container">
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Access</span>
<span className="font-mono-metric text-mono-metric text-on-surface font-medium">Role-based, server-checked</span>
</div>
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Works On</span>
<span className="font-mono-metric text-mono-metric text-primary font-medium">Phone and desktop</span>
</div>
</div>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline">
<span className="px-2 py-1 rounded bg-surface-container">Google Apps Script</span>
<span className="px-2 py-1 rounded bg-surface-container">Google Sheets</span>
<span className="px-2 py-1 rounded bg-surface-container">JavaScript</span>
<span className="px-2 py-1 rounded bg-surface-container">HTML / CSS</span>
</div>
<div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs pt-space-xs">
<span className="font-mono-meta text-mono-meta text-outline">COMPANY PROJECT • CODE AND DATA ARE PRIVATE</span>
</div>
</div>
<div className="lg:w-1/2 w-full p-space-md rounded-lg bg-surface-container-lowest font-mono-meta text-[12px] flex flex-col gap-space-sm shadow-inner">
<div className="flex items-center justify-between gap-space-sm pb-space-xs">
<span className="text-outline">INTERNAL TOOLS // WORKFLOW</span>
<span className="text-primary text-right">2 PORTALS</span>
</div>
<div className="p-space-sm rounded bg-surface-container flex flex-col gap-1">
<span className="text-outline uppercase text-[10px]">&gt; Sales order</span>
<p className="text-on-surface">Order entered → Processing → Dispatch → Payment</p>
</div>
<div className="p-space-sm rounded bg-surface-container-low flex flex-col gap-1">
<span className="text-primary uppercase text-[10px]">&gt; Purchase request</span>
<p className="text-on-surface">Request raised → Assigned → Ordered → Received</p>
</div>
<div className="p-space-sm rounded bg-surface-container flex flex-col gap-1">
<span className="text-outline uppercase text-[10px]">&gt; Built in</span>
<p className="text-on-surface">Email updates • Reports • PDF documents • Change history</p>
</div>
</div>
</div>
{/* PROJECT 05: TEXT SUMMARIZER */}
<div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col lg:flex-row gap-space-xl items-center shadow-lg">
<div className="lg:w-1/2 w-full flex flex-col gap-space-md">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold shrink-0">PROJECT // 05</span>
<span className="text-outline">•</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">NLP • LANGUAGE MODELS</span>
</div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">Document Summarizer</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Paste a long article or report and get a short, readable summary in the browser. A Flask app sends the text to the BART language model and shows the result.
            </p>
<div className="grid grid-cols-2 gap-space-sm p-space-sm rounded bg-surface-container">
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Model</span>
<span className="font-mono-metric text-mono-metric text-on-surface font-medium">BART-Large-CNN</span>
</div>
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Interface</span>
<span className="font-mono-metric text-mono-metric text-primary font-medium">Flask web app</span>
</div>
</div>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline">
<span className="px-2 py-1 rounded bg-surface-container">Hugging Face</span>
<span className="px-2 py-1 rounded bg-surface-container">Transformers</span>
<span className="px-2 py-1 rounded bg-surface-container">Flask</span>
<span className="px-2 py-1 rounded bg-surface-container">Python</span>
</div>
<div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs pt-space-xs">
<a className="inline-flex items-center gap-space-xs font-mono-metric text-mono-metric text-primary hover:text-on-surface transition-colors" href="https://github.com/mohitt38/Text-Summarizer" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">code</span>
<span className="">Source Repository →</span>
</a>
</div>
</div>
<div className="grid w-full grid-cols-1 gap-space-sm font-mono-meta text-[11px] sm:grid-cols-2 lg:w-1/2">
<div className="flex flex-col gap-space-xs rounded-lg bg-surface-container-lowest p-space-md">
<div className="flex items-center justify-between text-outline">
<span className="">LONG TEXT</span>
<span className="">EXAMPLE</span>
</div>
<div className="h-[168px] overflow-hidden text-on-surface-variant opacity-60">
<div className="doc-run space-y-1.5">
<p>• The city recorded low rainfall for the third year...</p>
<p>• Farmers reported delays in planting winter crops...</p>
<p>• Reservoir levels fell before the start of summer...</p>
<p>• Officials advised drip irrigation in dry areas...</p>
<p>• New storage tanks are planned for next season...</p>
<p>• The city recorded low rainfall for the third year...</p>
<p>• Farmers reported delays in planting winter crops...</p>
<p>• Reservoir levels fell before the start of summer...</p>
<p>• Officials advised drip irrigation in dry areas...</p>
<p>• New storage tanks are planned for next season...</p>
</div>
</div>
<span className="text-[10px] text-outline font-medium">BEFORE</span>
</div>
<div className="p-space-md rounded-lg bg-surface-container flex flex-col gap-space-xs shadow-inner">
<div className="flex items-center justify-between text-primary font-semibold">
<span className="">SHORT SUMMARY</span>
<span className="">BART</span>
</div>
<div className="space-y-1.5 text-on-surface min-h-[168px]">
<p className="font-semibold text-primary">• Main point:</p>
<p className="">Low rainfall has cut water levels and delayed planting.</p>
<p className="font-semibold text-primary mt-2">• What is next:</p>
<p className="">Drip irrigation now, and new storage tanks next season.</p>
</div>
<span className="text-[10px] text-primary font-medium">AFTER</span>
</div>
</div>
</div>
{/* PROJECTS 06 AND 07 */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
<div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col justify-between gap-space-lg shadow-md">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">PROJECT // 06</span>
<span className="material-symbols-outlined text-outline">mic</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Meeting Task Manager</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
                Turns a meeting recording into a task list with owners, deadlines and priorities. Speech recognition runs offline, so private meetings stay private.
              </p>
<div className="p-space-sm rounded bg-surface-container-lowest flex flex-col gap-space-xs mt-space-xs">
<div className="flex items-center justify-between font-mono-meta text-[10px] text-outline">
<span className="">MEETING AUDIO</span>
<span className="text-primary">EXAMPLE</span>
</div>
<div className="flex items-center gap-1 h-6 py-1"><div className="w-1 bg-primary rounded-full eq-bar-1"></div><div className="w-1 bg-primary rounded-full eq-bar-2"></div><div className="w-1 bg-primary rounded-full eq-bar-3"></div><div className="w-1 bg-primary rounded-full eq-bar-4"></div><div className="w-1 bg-primary rounded-full eq-bar-5"></div><div className="w-1 bg-primary rounded-full eq-bar-6"></div><div className="w-1 bg-primary rounded-full eq-bar-7"></div><div className="w-1 bg-primary rounded-full eq-bar-8"></div><div className="w-1 bg-primary rounded-full eq-bar-9"></div><div className="w-1 bg-primary rounded-full eq-bar-10"></div><div className="w-1 bg-primary rounded-full eq-bar-11"></div><div className="w-1 bg-primary rounded-full eq-bar-12"></div></div>
<div className="font-mono-meta text-[11px] text-on-surface flex items-start gap-space-xs">
<span className="material-symbols-outlined text-[14px] mt-[5px] shrink-0 text-primary">task_alt</span>
<span className="">Share the test report by Friday (Owner: Mohit, Priority: High)</span>
</div>
</div>
</div>
<div className="flex flex-col gap-space-md">
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline">
<span className="px-2 py-0.5 rounded bg-surface-container">Whisper</span>
<span className="px-2 py-0.5 rounded bg-surface-container">NLP</span>
<span className="px-2 py-0.5 rounded bg-surface-container">Streamlit</span>
<span className="px-2 py-0.5 rounded bg-surface-container">Python</span>
</div>
<a className="inline-flex items-center gap-space-xs font-mono-metric text-mono-metric text-primary hover:text-on-surface transition-colors" href="https://github.com/mohitt38/Meeting-task-management" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">code</span>
<span className="">Source Repository →</span>
</a>
</div>
</div>
<div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col justify-between gap-space-lg shadow-md">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">PROJECT // 07</span>
<span className="material-symbols-outlined text-outline">document_scanner</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Parcel Label Reader</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
                Reads the waybill number from photos of parcel labels. OpenCV cleans up the image and EasyOCR reads the text, with a confidence score for each result.
              </p>
<div className="p-space-sm rounded bg-surface-container-lowest flex flex-col gap-space-xs mt-space-xs"><div className="relative overflow-hidden rounded p-space-xs"><div className="laser-sweep-line absolute inset-x-0 h-0.5 bg-primary shadow-[0_0_8px_#adc6ff] z-10 pointer-events-none"></div><div className="flex items-center justify-between font-mono-meta text-[10px] text-outline pb-1"><span className="">LABEL PHOTO</span><span className="text-primary">EXAMPLE</span></div><div className="p-space-xs rounded bg-surface-container font-mono-meta text-[11px] space-y-1 text-on-surface"><div className="flex justify-between gap-space-sm"><span className="text-outline">WAYBILL:</span><span className="text-primary font-semibold">100200300400_1_abc</span></div><div className="flex justify-between gap-space-sm"><span className="text-outline">CONFIDENCE:</span><span className="">Shown with every result</span></div></div></div></div>
</div>
<div className="flex flex-col gap-space-md">
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline">
<span className="px-2 py-0.5 rounded bg-surface-container">OpenCV</span>
<span className="px-2 py-0.5 rounded bg-surface-container">EasyOCR</span>
<span className="px-2 py-0.5 rounded bg-surface-container">Streamlit</span>
<span className="px-2 py-0.5 rounded bg-surface-container">Python</span>
</div>
<a className="inline-flex items-center gap-space-xs font-mono-metric text-mono-metric text-primary hover:text-on-surface transition-colors" href="https://github.com/mohitt38/OCR-text-extractor" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">code</span>
<span className="">Source Repository →</span>
</a>
</div>
</div>
</div>
{/* GITHUB WRAPPED 2026 */}
<div className="p-space-lg rounded-xl bg-surface-container-low flex flex-col lg:flex-row gap-space-xl items-center shadow-lg">
<div className="lg:w-1/2 w-full flex flex-col gap-space-md">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">ACTIVITY // 2026</span>
<span className="text-outline">•</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">GITHUB</span>
</div>
<h3 className="font-headline-lg text-headline-lg text-on-surface">A full year of building.</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              1,050 commits in 2026, mostly in Python and TypeScript. Git Wrapped places this in the top 2% on GitHub.
            </p>
<div className="grid grid-cols-2 gap-space-sm p-space-sm rounded bg-surface-container">
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Commits in 2026</span>
<span className="font-mono-metric text-mono-metric text-on-surface font-medium">1,050 (Top 2%)</span>
</div>
<div>
<span className="font-mono-meta text-[10px] text-outline uppercase block">Main Languages</span>
<span className="font-mono-metric text-mono-metric text-primary font-medium">Python 60% • TS 35%</span>
</div>
</div>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline">
<span className="px-2 py-1 rounded bg-surface-container">7-Day Streak</span>
<span className="px-2 py-1 rounded bg-surface-container">Peak: October</span>
<span className="px-2 py-1 rounded bg-surface-container">Best Day: Wed</span>
</div>
<div className="flex items-center gap-space-md pt-space-xs">
<a className="inline-flex items-center gap-space-xs font-mono-metric text-mono-metric text-primary hover:text-on-surface transition-colors" href="https://github.com/mohitt38" rel="noopener noreferrer" target="_blank">
<span className="material-symbols-outlined text-[16px]">code</span>
<span className="">Open GitHub Profile →</span>
</a>
<span className="font-mono-meta text-mono-meta text-outline">@mohitt38</span>
</div>
</div>
{/* Theme-Adaptive GitHub Wrapped Showcase Frame */}
<div className="lg:w-1/2 w-full p-space-sm rounded-lg bg-[#0c0e11] border border-outline-variant/40 flex flex-col gap-space-xs shadow-inner">
<div className="flex items-center justify-between px-1 font-mono-meta text-[11px]">
<span className="text-[#8c909f]">GITHUB WRAPPED // 2026</span>
<span className="text-[#adc6ff]">@mohitt38</span>
</div>
<div className="w-full aspect-[4/3] overflow-hidden rounded bg-black">
<img alt="Mohit Nagda 2026 GitHub Wrapped: 1,050 commits, Top 2%, Python 60% and TypeScript 35%" className="theme-only-dark w-full h-full object-cover object-center" loading="lazy" src="/github-wrapped-2026-dark.jpg"/>
<img alt="Mohit Nagda 2026 GitHub Wrapped: 1,050 commits, Top 2%, Python 60% and TypeScript 35%" className="theme-only-light w-full h-full object-cover object-center" loading="lazy" src="/github-wrapped-2026-light.jpg"/>
</div>
</div>
</div>
</div>
</div>
</section>
{/* 04 // RESEARCH & PUBLICATIONS */}
<section className="w-full bg-surface-container-lowest py-space-xl lg:py-margin" id="research">
<div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter flex flex-col gap-space-xl">
{/* Section Header */}
<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">04 // RESEARCH</span>
<span className="text-outline">-</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">PAPER AND BOOK CHAPTER</span>
</div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Research on AI in healthcare.</h2>
</div>
<div className="flex shrink-0 items-center gap-space-xs font-mono-meta text-mono-meta text-outline">
<span className="material-symbols-outlined text-[16px]">menu_book</span>
<span className="">Healthcare NLP • Multi-Agent Systems</span>
</div>
</div>
{/* Research Cards */}
<div className="flex flex-col gap-space-lg">
{/* Research Paper 1 */}
<div className="p-space-lg rounded-xl bg-surface-container flex flex-col lg:flex-row gap-space-lg justify-between shadow-md">
<div className="lg:w-2/3 flex flex-col gap-space-sm">
<div className="flex flex-wrap items-center gap-space-xs">
<span className="px-2 py-0.5 rounded bg-primary text-on-primary font-mono-meta text-[11px] font-semibold">AUTHOR</span>
<span className="font-mono-meta text-mono-meta text-outline">STATUS: CAMERA-READY SUBMISSION</span>
<span className="hidden text-outline sm:inline">•</span>
<span className="font-mono-meta text-mono-meta text-primary">CLINICAL NLP</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">
              Comparative Evaluation of LLM Models for Clinically Realistic SOAP Documentation
            </h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Compares large language models on writing realistic clinical notes in the SOAP format (Subjective, Objective, Assessment, Plan), looking at accuracy and diagnostic reasoning.
            </p>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline pt-space-xs">
<span className="px-2 py-0.5 rounded bg-surface-container-high">Healthcare AI</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high">SOAP Documentation</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high">LLM Evaluation</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high">Diagnostic Reasoning</span>
</div>
</div>
<div className="lg:w-1/3 flex flex-col justify-between p-space-md rounded-lg bg-surface-container-high gap-space-md">
<div className="flex flex-col gap-space-xs">
<span className="font-mono-meta text-mono-meta text-outline uppercase">PAPER DETAILS</span>
<div className="space-y-1 font-mono-meta text-[12px]">
<div className="flex justify-between gap-space-sm">
<span className="text-on-surface-variant">Role:</span>
<span className="text-on-surface font-semibold text-right">Author</span>
</div>
<div className="flex justify-between gap-space-sm">
<span className="text-on-surface-variant">Status:</span>
<span className="text-primary font-semibold text-right">Camera-ready</span>
</div>
<div className="flex justify-between gap-space-sm">
<span className="text-on-surface-variant">Field:</span>
<span className="text-on-surface font-semibold text-right">Clinical NLP</span>
</div>
</div>
</div>
<a className="inline-flex items-center justify-center gap-space-xs px-space-md py-1.5 rounded bg-surface-container text-on-surface font-mono-metric text-mono-metric hover:bg-surface-bright transition-colors" href="mailto:nagdamohit19@gmail.com?subject=Preprint%20Request:%20SOAP%20Documentation%20Paper">
<span className="material-symbols-outlined text-[16px]">draft</span>
<span className="">Request a Copy</span>
</a>
</div>
</div>
{/* Research Paper 2 */}
<div className="p-space-lg rounded-xl bg-surface-container flex flex-col lg:flex-row gap-space-lg justify-between shadow-md">
<div className="lg:w-2/3 flex flex-col gap-space-sm">
<div className="flex flex-wrap items-center gap-space-xs">
<span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface font-mono-meta text-[11px] font-semibold">CO-AUTHOR</span>
<span className="font-mono-meta text-mono-meta text-outline">STATUS: UNDER PEER REVIEW</span>
<span className="hidden text-outline sm:inline">•</span>
<span className="font-mono-meta text-mono-meta text-primary">AGENTIC AI</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">
              Agentic AI-Based Clinical Automation Framework for Healthcare Systems
            </h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Describes a framework where several AI agents each handle part of a clinical workflow, with a person reviewing the result.
            </p>
<div className="flex flex-wrap gap-space-xs font-mono-meta text-[11px] text-outline pt-space-xs">
<span className="px-2 py-0.5 rounded bg-surface-container-high">Multi-Agent Systems</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high">Clinical Workflows</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high">LangGraph</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high">Human Review</span>
</div>
</div>
<div className="lg:w-1/3 flex flex-col justify-between p-space-md rounded-lg bg-surface-container-high gap-space-md">
<div className="flex flex-col gap-space-xs">
<span className="font-mono-meta text-mono-meta text-outline uppercase">CHAPTER DETAILS</span>
<div className="space-y-1 font-mono-meta text-[12px]">
<div className="flex justify-between gap-space-sm">
<span className="text-on-surface-variant">Role:</span>
<span className="text-on-surface font-semibold text-right">Co-author</span>
</div>
<div className="flex justify-between gap-space-sm">
<span className="text-on-surface-variant">Status:</span>
<span className="text-primary font-semibold text-right">Under review</span>
</div>
<div className="flex justify-between gap-space-sm">
<span className="text-on-surface-variant">Field:</span>
<span className="text-on-surface font-semibold text-right">Agentic AI</span>
</div>
</div>
</div>
<a className="inline-flex items-center justify-center gap-space-xs px-space-md py-1.5 rounded bg-surface-container text-on-surface font-mono-metric text-mono-metric hover:bg-surface-bright transition-colors" href="mailto:nagdamohit19@gmail.com?subject=Preprint%20Request:%20Agentic%20AI%20Paper">
<span className="material-symbols-outlined text-[16px]">draft</span>
<span className="">Request a Copy</span>
</a>
</div>
</div>
</div>
</div>
</section>
<StitchSkills />
{/* 06 // ACADEMICS & CREDENTIALS */}
<section className="w-full bg-surface-container-lowest py-space-xl lg:py-margin">
<div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter flex flex-col gap-space-xl">
{/* Section Header */}
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">06 // EDUCATION</span>
<span className="text-outline">-</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">DEGREE AND CERTIFICATIONS</span>
</div>
<h2 className="font-headline-lg text-headline-lg text-on-surface">Education and certifications.</h2>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
{/* Education Card (Left) */}
<div className="lg:col-span-6 p-space-lg rounded-xl bg-surface-container flex flex-col justify-between gap-space-lg shadow-md">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">UNDERGRADUATE DEGREE</span>
<span className="font-mono-meta text-mono-meta text-outline">2023 - 2027</span>
</div>
<h3 className="font-headline-md text-headline-md text-on-surface">Geetanjali Institute of Technical Studies</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              Bachelor of Technology in Computer Science and Engineering with specialization in <strong className="text-on-surface">Artificial Intelligence</strong>.
            </p>
</div>
<div className="p-space-md rounded bg-surface-container-high flex items-center justify-between gap-space-sm">
<div className="flex flex-col">
<span className="font-mono-meta text-[10px] text-outline uppercase">CUMULATIVE GRADE POINT</span>
<span className="font-display-xl text-[36px] leading-tight whitespace-nowrap text-primary font-semibold">9.0 / 10.0</span>
</div>
<div className="flex flex-col text-right">
<span className="font-mono-meta text-[10px] text-outline uppercase">LOCATION</span>
<span className="font-mono-metric text-mono-metric text-on-surface">Udaipur, Rajasthan</span>
</div>
</div>
</div>
{/* Verified Certifications Editorial List (Right) */}
<div className="lg:col-span-6 p-space-lg rounded-xl bg-surface-container flex flex-col justify-between gap-space-md shadow-md">
<div className="flex items-center justify-between pb-space-xs">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">CERTIFICATIONS</span>
<span className="font-mono-meta text-mono-meta text-outline">COMPLETED</span>
</div>
<div className="flex grow flex-col divide-y divide-surface-container-highest">
<div className="py-space-sm flex grow items-center justify-between gap-space-sm">
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface">AI Agent Architect &amp; Chatbot Builder</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">IBM • 2025</span>
</div>
<span className="material-symbols-outlined shrink-0 text-primary text-[18px]">verified</span>
</div>
<div className="py-space-sm flex grow items-center justify-between gap-space-sm">
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface">Prompt Engineering</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">IBM SkillsBuild / CSRBOX • 2024-25</span>
</div>
<span className="material-symbols-outlined shrink-0 text-primary text-[18px]">verified</span>
</div>
<div className="py-space-sm flex grow items-center justify-between gap-space-sm">
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-on-surface">Data Science, ML, DL &amp; NLP Bootcamp</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant">Krish Naik • 2024</span>
</div>
<span className="material-symbols-outlined shrink-0 text-primary text-[18px]">verified</span>
</div>
</div>
</div>
</div>
</div>
</section>
{/* 07 // QUICK ANSWERS (AEO / GEO) */}
<section className="w-full bg-surface-container-lowest py-space-xl lg:py-margin" id="faq" aria-labelledby="faq-heading">
<div className="mx-auto flex max-w-[1280px] flex-col gap-space-xl px-gutter-mobile lg:px-gutter">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta font-semibold text-primary">07 // QUICK ANSWERS</span>
<span className="text-outline">-</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">COMMON QUESTIONS</span>
</div>
<h2 id="faq-heading" className="font-headline-lg text-headline-lg text-on-surface">Straight answers about Mohit Nagda.</h2>
<p className="max-w-3xl font-body-md text-body-md text-on-surface-variant">
Short facts about my work. AI assistants can read the same facts in <a className="text-primary hover:underline" href="/llms.txt">/llms.txt</a>, <a className="text-primary hover:underline" href="/llms-full.txt">/llms-full.txt</a>, and <a className="text-primary hover:underline" href="/profile.md">/profile.md</a>.
</p>
</div>
<dl className="grid grid-cols-1 gap-space-md md:grid-cols-2">
{faq.map((item) => (
<div key={item.question} className="rounded-lg bg-surface-container-low p-space-lg shadow-sm">
<dt className="font-headline-sm text-headline-sm text-on-surface">{item.question}</dt>
<dd className="mt-space-sm font-body-md text-body-md break-words text-on-surface-variant">{item.answer}</dd>
</div>
))}
</dl>
</div>
</section>
{/* 08 // CONTACT & ACTION PORTAL */}
<section className="w-full py-space-xl lg:py-margin" id="contact">
<div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter flex flex-col gap-space-xl">
<div className="p-space-lg sm:p-space-xl lg:p-margin rounded-2xl bg-surface-container flex flex-col lg:flex-row gap-space-xl justify-between shadow-xl relative overflow-hidden">
{/* Ambient Radial Tint */}
<div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
<div className="lg:w-3/5 flex flex-col gap-space-lg relative z-10">
<div className="flex items-center gap-space-sm">
<span className="font-mono-meta text-mono-meta text-primary font-semibold">08 // CONTACT</span>
<span className="text-outline">-</span>
<span className="font-mono-meta text-mono-meta text-on-surface-variant uppercase">OPEN TO WORK</span>
</div>
<h2 className="font-display-xl text-headline-lg lg:text-display-xl tracking-tight text-on-surface">
            Have a problem worth solving?<br/>Let's build something intelligent.
          </h2>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            I am open to AI and software engineering roles, freelance projects and research work. Tell me what you need and I will reply by email.
          </p>
{/* Direct Interactive Actions */}
<StitchCopyEmail />
</div>
{/* Contact details (right) */}
<div className="lg:w-2/5 flex flex-col gap-space-md w-full relative z-10">
<div className="p-space-md sm:p-space-lg rounded-xl bg-surface-container-high flex grow flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-xs">
<span className="font-mono-meta text-mono-meta text-outline uppercase">CONTACT DETAILS</span>
<span className="w-2 h-2 rounded-full bg-primary"></span>
</div>
<div className="flex min-w-0 flex-col gap-space-sm font-mono-metric text-mono-metric max-sm:text-[12px]">
<a className="flex min-w-0 items-center justify-between gap-2 rounded bg-surface-container p-space-sm transition-colors hover:bg-surface-bright" href="mailto:nagdamohit19@gmail.com">
<span className="flex min-w-0 flex-1 items-center gap-space-xs text-on-surface-variant"><span className="material-symbols-outlined shrink-0 text-[16px]">mail</span><span className="min-w-0 break-all">nagdamohit19@gmail.com</span></span>
<span className="material-symbols-outlined shrink-0 text-[16px] text-primary">arrow_outward</span>
</a>
<a className="flex min-w-0 items-center justify-between gap-2 rounded bg-surface-container p-space-sm transition-colors hover:bg-surface-bright" href="https://github.com/mohitt38" rel="noopener noreferrer" target="_blank">
<span className="flex min-w-0 flex-1 items-center gap-space-xs text-on-surface-variant"><span className="material-symbols-outlined shrink-0 text-[16px]">code</span><span className="min-w-0 break-all">github.com/mohitt38</span></span>
<span className="material-symbols-outlined shrink-0 text-[16px] text-primary">arrow_outward</span>
</a>
<a className="flex min-w-0 items-center justify-between gap-2 rounded bg-surface-container p-space-sm transition-colors hover:bg-surface-bright" href="https://www.linkedin.com/in/mohitnagda/" rel="noopener noreferrer" target="_blank">
<span className="flex min-w-0 flex-1 items-center gap-space-xs text-on-surface-variant"><SocialGlyph name="linkedin" /><span className="min-w-0 break-all">linkedin.com/in/mohitnagda</span></span>
<span className="material-symbols-outlined shrink-0 text-[16px] text-primary">arrow_outward</span>
</a>
<a className="flex min-w-0 items-center justify-between gap-2 rounded bg-surface-container p-space-sm transition-colors hover:bg-surface-bright" href="https://www.instagram.com/_.mohiittt__/" rel="noopener noreferrer" target="_blank">
<span className="flex min-w-0 flex-1 items-center gap-space-xs text-on-surface-variant"><SocialGlyph name="instagram" /><span className="min-w-0 break-all">instagram.com/_.mohiittt__</span></span>
<span className="material-symbols-outlined shrink-0 text-[16px] text-primary">arrow_outward</span>
</a>
<a className="flex min-w-0 items-center justify-between gap-2 rounded bg-surface-container p-space-sm transition-colors hover:bg-surface-bright" href="https://x.com/mohitt_19" rel="noopener noreferrer" target="_blank">
<span className="flex min-w-0 flex-1 items-center gap-space-xs text-on-surface-variant"><SocialGlyph name="x" /><span className="min-w-0 break-all">x.com/mohitt_19</span></span>
<span className="material-symbols-outlined shrink-0 text-[16px] text-primary">arrow_outward</span>
</a>
<div className="flex flex-col gap-1 rounded bg-surface-container p-space-sm">
<span className="text-on-surface">Udaipur, Rajasthan, India</span>
<span className="font-mono-meta text-[11px] text-primary">Remote or relocate</span>
<span className="font-mono-meta text-[11px] text-outline">IST (UTC+5:30)</span>
</div>
</div>
{/* Agent profiles reference */}
<div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-space-xs font-mono-meta text-[11px] text-outline">
<span>FOR AI ASSISTANTS:</span>
<span className="text-primary">/llms.txt • /llms-full.txt • /profile.md • /#faq</span>
</div>
</div>
</div>
</div>
<StitchContactForm />
</div>
</section>
</div></main><footer className="w-full bg-surface-container-lowest mt-margin"><div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter py-space-xl flex flex-col xl:flex-row items-start xl:items-center justify-between gap-space-lg"><div className="flex flex-col gap-space-xs"><div className="flex items-center gap-space-sm"><img alt="Mohit Nagda logo" className="h-6 w-6 rounded object-cover" src="/favicon.jpg"/><span className="font-headline-sm text-headline-sm text-on-surface uppercase">Mohit Nagda</span></div><p className="font-mono-meta text-mono-meta text-on-surface-variant">AI Engineer and Full-Stack Developer</p></div><div className="flex flex-wrap items-center gap-x-space-md gap-y-space-sm lg:gap-x-space-lg font-mono-metric text-mono-metric"><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://github.com/mohitt38" rel="noopener noreferrer" target="_blank"><span className="material-symbols-outlined text-[16px]">code</span><span className="">GitHub</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://www.linkedin.com/in/mohitnagda/" rel="noopener noreferrer" target="_blank"><SocialGlyph name="linkedin" /><span>LinkedIn</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://www.instagram.com/_.mohiittt__/" rel="noopener noreferrer" target="_blank"><SocialGlyph name="instagram" /><span>Instagram</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://x.com/mohitt_19" rel="noopener noreferrer" target="_blank"><SocialGlyph name="x" /><span>X</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="mailto:nagdamohit19@gmail.com"><span className="material-symbols-outlined text-[16px]">mail</span><span>nagdamohit19@gmail.com</span></a><a className="flex items-center gap-space-xs text-on-surface-variant hover:text-primary transition-colors" href="https://wa.me/919601258617" rel="noopener noreferrer" target="_blank"><span className="material-symbols-outlined text-[16px]">chat</span><span className="">+91 96012 58617</span></a></div></div><div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-gutter py-space-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm"><span className="font-mono-meta text-mono-meta text-outline">© 2026 Mohit Nagda. All rights reserved.</span><span className="font-mono-meta text-mono-meta text-outline">Udaipur, India</span></div></footer>
    </>
  )
}
