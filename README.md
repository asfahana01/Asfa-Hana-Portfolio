# Asfa Hana | Personal Portfolio

A modern, responsive developer portfolio showcasing my journey, technical skills, projects, experience, and interests in Full Stack Development and Generative AI.

Built with **React 19, Vite, Tailwind CSS 4, Framer Motion, and Lenis**, featuring interactive animations, smooth scrolling, a dedicated projects page, and an AI-powered portfolio assistant.

---

## Overview

This portfolio serves as a central place to explore my technical background, development projects, and professional journey.

I am **Asfa Hana**, a final-year Computer Science Engineering student at **Dr. T. Thimmaiah Institute of Technology**. I am passionate about building full-stack applications, exploring Generative AI, and developing practical solutions to real-world problems.

**Areas of interest:**
- Software Development
- Full Stack Web Development
- Data Structures and Algorithms
- Generative AI and Large Language Models
- Retrieval-Augmented Generation (RAG)
- Machine Learning

---

## Live Portfolio

- **Portfolio:** Add your deployed portfolio URL here.
- **GitHub:** https://github.com/asfahana01
- **LinkedIn:** https://www.linkedin.com/in/asfahana/

---

## Features

### User Interface and Experience
- Modern, responsive single-page portfolio.
- Custom five-color plum and dusty-pink theme.
- Animated preloader with progress and visual effects.
- Sticky navigation with active section highlighting.
- Responsive mobile navigation.
- Smooth scrolling powered by Lenis.
- Page transitions and interactive animations.
- Custom cursor interactions and magnetic elements.
- Reduced-motion accessibility support.

### Portfolio Sections
- **Hero:** Introduction, professional headline, and resume access.
- **About:** Background, interests, and development journey.
- **Skills:** Programming languages, frameworks, tools, and technologies.
- **Projects:** Featured projects with descriptions, technology stacks, and architecture visuals.
- **Experience:** Internship and professional development experience.
- **Education:** Academic background.
- **Achievements:** Technical and extracurricular accomplishments.
- **Contact:** Contact form interface with optional EmailJS integration.
- **Social:** Professional and developer profiles.
- **Footer:** Additional navigation and portfolio information.

### Dedicated Projects Page
- Separate `/projects` route.
- Detailed project descriptions.
- Project preview images and architecture diagrams.
- Technology stack highlights.
- Key project features.
- GitHub repository links.
- Live demonstration links where available.

### AIRA – AI Portfolio Assistant
- Floating AI-powered portfolio assistant.
- Answers questions about my portfolio and professional background.
- Local FAQ fallback when the backend is not configured.
- Optional backend API integration.
- Portfolio-focused responses.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, JavaScript |
| Build Tool | Vite |
| Styling | Tailwind CSS 4, CSS |
| Animations | Framer Motion |
| Smooth Scrolling | Lenis |
| Routing | React Router DOM |
| Icons | Lucide React |
| Contact Integration | EmailJS |
| Deployment Configuration | Vercel |
| Version Control | Git, GitHub |

---

## Featured Projects

### 1. HomelyHub

**Full-Stack Rental Platform | MERN Stack + Generative AI**

A full-stack rental platform developed from scratch that enables users to explore properties, manage bookings, and complete online payments. It also integrates AI-powered travel planning and property description generation.

**Key Features**
- Property listing, searching, and filtering.
- Date-aware property availability.
- Booking and cancellation management.
- Online payment integration and verification.
- Secure authentication and protected routes.
- Admin property management.
- AI-powered Trip Planner.
- AI-generated property descriptions.
- Interactive maps.

**Technologies:** React, Vite, Redux Toolkit, Node.js, Express.js, MongoDB, Razorpay, Groq AI, ImageKit.

- [GitHub Repository](https://github.com/asfahana01/HomelyHub)
- [Live Demo](https://homelyhub-c8km.onrender.com/)

### 2. KalaamGPT

**Generative AI | Retrieval-Augmented Generation**

A domain-specific AI-powered question-answering application inspired by the knowledge and philosophy of Dr. A. P. J. Abdul Kalam.

Uses Retrieval-Augmented Generation to retrieve relevant information from a curated knowledge base and generate contextual responses.

**Key Features**
- Retrieval-Augmented Generation pipeline.
- Semantic search and contextual retrieval.
- Vector database integration.
- Knowledge base containing 8 books and 33 speeches.
- More than 276,000 words of indexed content.
- Context-aware AI responses.

**Technologies:** Python, Flask, Groq API, LLaMA 3.3 70B, ChromaDB, Sentence Transformers.

- [GitHub Repository](https://github.com/asfahana01/KalaamGPT--)

### 3. Food-Genie

**Full-Stack Food Ordering Application | MERN Stack**

A full-stack food ordering application that allows users to explore restaurants, browse menus, add items to their cart, and place orders.

**Key Features**
- Restaurant browsing.
- Menu management.
- Shopping cart functionality.
- Order management.
- Online payment integration.
- Responsive user interface.

**Technologies:** MongoDB, Express.js, React, Node.js, Redux, Stripe, Cloudinary.

- [GitHub Repository](https://github.com/asfahana01/FoodOrderingWebApp)

### 4. AI/ML Internship Projects

**Machine Learning | Predictive Modeling and Classification**

A collection of machine learning projects developed during an AI/ML internship, covering classification, predictive modeling, and text/tabular detection pipelines.

**Projects Included**
- Wine Quality Classification.
- AI-Based Hiring Prediction.
- Fake Job Posting Detection.

**Technologies:** Python, Scikit-learn, Pandas, NumPy, Machine Learning.

- [GitHub Repository](https://github.com/asfahana01/3Skill-AI-ML-Internship)

---

## Project Structure

```text
Portfolio/
│
├── public/
│   ├── icons/
│   ├── images/
│   │   ├── homelyhub-cover.png
│   │   ├── homelyhub-arch.png
│   │   ├── kalaamgpt-cover.png
│   │   ├── kalaamgpt-arch.png
│   │   ├── foodgenie-cover.png
│   │   ├── foodgenie-arch.png
│   │   ├── aiml-cover.png
│   │   └── aiml-arch.png
│   └── resume.pdf
│
├── src/
│   ├── components/
│   │   ├── About/
│   │   ├── Chatbot/
│   │   ├── Common/
│   │   ├── Contact/
│   │   ├── Education/
│   │   ├── Experience/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── Navbar/
│   │   ├── Projects/
│   │   ├── Skills/
│   │   └── Social/
│   │
│   ├── data/
│   │   ├── achievements.js
│   │   ├── experience.js
│   │   ├── personalInfo.js
│   │   ├── projects.js
│   │   └── skills.js
│   │
│   ├── hooks/
│   ├── Pages/
│   │   ├── HomeMain.jsx
│   │   └── ProjectPage.jsx
│   │
│   ├── services/
│   │   └── chatApi.js
│   │
│   ├── utils/
│   │   └── session.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
├── vite.config.js
└── README.md
```

---

## Getting Started

Follow these instructions to run the portfolio locally.

### Prerequisites

- Node.js and npm.
- Git.
- A code editor such as Visual Studio Code.

### 1. Clone the repository

```bash
git clone https://github.com/asfahana01/Portfolio.git
```

```bash
cd Portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local `.env` file using the example configuration.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

### 4. Configure optional integrations

Open `.env` and configure the following variables if you want to enable the integrations.

```env
# EmailJS Configuration
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=

# Optional AIRA Chatbot Backend
VITE_API_BASE_URL=
```

**EmailJS:** Configure the service ID, template ID, and public key to enable contact form email delivery.

**AIRA Chatbot:** Set the backend base URL if you have deployed a compatible chatbot backend. When unset, the local portfolio FAQ fallback is used.

These integrations are optional. Do not place private API keys, passwords, or server-side secrets in Vite environment variables.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates an optimized production build. |
| `npm run preview` | Previews the production build locally. |
| `npm run lint` | Runs ESLint to check the project. |

---

## Build for Production

To generate the production-ready build:

```bash
npm run build
```

Vite generates the optimized output inside:

```text
dist/
```

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment

The project includes a `vercel.json` configuration for client-side routing.

### Deploy using Vercel

1. Push the project to GitHub.
2. Sign in to [Vercel](https://vercel.com/).
3. Import the portfolio GitHub repository.
4. Configure the build settings:

   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

5. Add optional environment variables if EmailJS or the chatbot backend is configured.
6. Deploy the project.

The rewrite configuration in `vercel.json` directs application routes to `index.html`, allowing React Router routes such as `/projects` to work when accessed directly.

---

## Customization

The portfolio content is organized into separate data files to make updates easier.

| File | Purpose |
|---|---|
| `src/data/personalInfo.js` | Personal details, introduction, and social links. |
| `src/data/skills.js` | Technical skills and categories. |
| `src/data/projects.js` | Project descriptions, links, features, and images. |
| `src/data/experience.js` | Experience details. |
| `src/data/achievements.js` | Achievements and accomplishments. |
| `src/index.css` | Global styles, theme, and color palette. |

To customize the portfolio:

- Update personal information and social links.
- Add or modify project details in the project data file.
- Replace project preview images in `public/images/`.
- Update `public/resume.pdf` with your latest resume.
- Configure EmailJS if you want contact form email delivery.
- Configure the optional AIRA chatbot backend if required.

---

## Design Palette

The portfolio uses a custom plum and dusty-pink color palette.

| Color Name | Hex Code | Usage |
|---|---|---|
| Back in Black | `#16131F` | Primary background |
| Mountain Heather | `#F0D9E4` | Primary accent |
| Decanting | `#C1A0AC` | Secondary accent |
| Funkie Friday | `#4A3F4B` | Elevated surfaces |
| Moonscape | `#806C79` | Muted accents and borders |

---

## Connect With Me

I'm always interested in connecting with developers, learning about new technologies, collaborating on projects, and exploring software development opportunities.

- **GitHub:** https://github.com/asfahana01
- **LinkedIn:** https://www.linkedin.com/in/asfahana/

---

## License

This project is maintained as my personal developer portfolio. Please contact me before reusing substantial portions of its design or implementation.

---

**Designed and developed by Asfa Hana.**