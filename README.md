# Mohit Nagda - Portfolio

**Live site:** [mohit-nagda.vercel.app](https://mohit-nagda.vercel.app)

Personal portfolio for **Mohit Nagda**, an AI engineer, full-stack developer and final-year B.Tech Computer Science (Artificial Intelligence) student. Featured projects: UDR GO, SkyGuard AI, AgriNova, internal business portals, Document Summarizer, Meeting Task Manager and Parcel Label Reader.

- **Live site:** [https://mohit-nagda.vercel.app](https://mohit-nagda.vercel.app)
- **Resume:** [Mohit-Nagda-Resume.pdf](https://mohit-nagda.vercel.app/Mohit-Nagda-Resume.pdf)
- **LinkedIn:** [linkedin.com/in/mohitnagda](https://www.linkedin.com/in/mohitnagda/)
- **GitHub:** [github.com/mohitt38](https://github.com/mohitt38)
- **X:** [x.com/mohitt_19](https://x.com/mohitt_19)

---

## Featured Tech Stack

All 19 tool and framework logos showcased on the portfolio:

<p align="left">
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mohitt38/mohitt38/main/icons/cursor-dark.svg" /><img src="public/icons/cursor.svg" width="24" height="24" alt="Cursor" title="Cursor" /></picture>&nbsp;
  <img src="public/icons/claude.svg" width="24" height="24" alt="Claude" title="Claude" />&nbsp;
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mohitt38/mohitt38/main/icons/chatgpt-dark.svg" /><img src="public/icons/chatgpt.svg" width="24" height="24" alt="ChatGPT" title="ChatGPT" /></picture>&nbsp;
  <img src="public/icons/python.svg" width="24" height="24" alt="Python" title="Python" />&nbsp;
  <img src="public/icons/fastapi.svg" width="24" height="24" alt="FastAPI" title="FastAPI" />&nbsp;
  <img src="public/icons/flask.svg" width="24" height="24" alt="Flask" title="Flask" />&nbsp;
  <img src="public/icons/langchain.svg" width="24" height="24" alt="LangChain" title="LangChain" />&nbsp;
  <img src="public/icons/googlegemini.svg" width="24" height="24" alt="Gemini" title="Gemini" />&nbsp;
  <img src="public/icons/huggingface.svg" width="24" height="24" alt="Hugging Face" title="Hugging Face" />&nbsp;
  <img src="public/icons/pytorch.svg" width="24" height="24" alt="PyTorch" title="PyTorch" />&nbsp;
  <img src="public/icons/scikitlearn.svg" width="24" height="24" alt="scikit-learn" title="scikit-learn" />&nbsp;
  <img src="public/icons/spacy.svg" width="24" height="24" alt="spaCy" title="spaCy" />&nbsp;
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mohitt38/mohitt38/main/icons/pandas-dark.svg" /><img src="public/icons/pandas.svg" width="24" height="24" alt="Pandas" title="Pandas" /></picture>&nbsp;
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mohitt38/mohitt38/main/icons/numpy-dark.svg" /><img src="public/icons/numpy.svg" width="24" height="24" alt="NumPy" title="NumPy" /></picture>&nbsp;
  <img src="public/icons/streamlit.svg" width="24" height="24" alt="Streamlit" title="Streamlit" />&nbsp;
  <img src="public/icons/opencv.svg" width="24" height="24" alt="OpenCV" title="OpenCV" />&nbsp;
  <img src="public/icons/git.svg" width="24" height="24" alt="Git" title="Git" />&nbsp;
  <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/mohitt38/mohitt38/main/icons/github-dark.svg" /><img src="public/icons/github.svg" width="24" height="24" alt="GitHub" title="GitHub" /></picture>&nbsp;
  <img src="public/icons/linux.svg" width="24" height="24" alt="Linux" title="Linux" />
</p>

**Site engineering stack:**
- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion (`framer-motion`)
- Lucide React + Material Symbols

---

## Features

- Dual **Dark (`#111317`) and Light (`#f7f8fa`)** themes with instant CSS token switching
- Interactive hero terminal, live tech stack marquee, and AI architecture system map
- Seven project cards with app screenshots, worked examples, and live demo and source links
- Theme-adaptive **2026 GitHub Wrapped** showcase card
- Research publications, filterable skills section (`stitch/`), academics, and visible FAQ (`#faq`)
- Machine-readable endpoints (`/llms.txt`, `/llms-full.txt`, `/profile.md`, `/sitemap.xml`)

---

## 2026 GitHub Wrapped

<p align="center">
  <a href="https://mohit-nagda.vercel.app/#projects">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/github-wrapped-2026-dark.jpg" />
      <source media="(prefers-color-scheme: light)" srcset="public/github-wrapped-2026-light.jpg" />
      <img src="public/github-wrapped-2026-light.jpg" width="560" alt="Mohit Nagda 2026 GitHub Wrapped: 1,050 commits, Top 2%, Python 60% and TypeScript 35%" />
    </picture>
  </a>
</p>

---

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

```bash
npm run build
npm run preview
npm run lint
```

---

## Project structure

```text
src/
  stitch/        Main StitchPage layout and interactive StitchParts components
  components/    Shared UI primitives and ContributionGraph
  sections/      Modular page sections
  data/          Experience, projects, research, skills, FAQ
  config/        Site metadata, contact details, verified links
  theme/         Dark / Light ThemeProvider
  hooks/         Scroll and active-section hooks
public/
  icons/         19 SVG tech stack logos
  udr-go-*.jpg   UDR GO app screenshots
  *.jpg / *.png  Portrait, favicon, OG image, and 2026 GitHub Wrapped dark/light cards
  Mohit-Nagda-Resume.pdf
```

---

## Deployment

Deployed on Vercel (`npm run build` -> `dist/`). Security headers, cache policies, and agent discovery link headers are configured in `vercel.json`.

## Author

**Mohit Nagda**  
Udaipur, Rajasthan, India  
[nagdamohit19@gmail.com](mailto:nagdamohit19@gmail.com) · [LinkedIn](https://www.linkedin.com/in/mohitnagda/) · [GitHub](https://github.com/mohitt38)

## License

MIT. See `LICENSE`.
