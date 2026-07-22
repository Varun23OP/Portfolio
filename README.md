# Varun Vishwakarma — SQL DBA & Data Analytics Portfolio

> **Live Demo**: [varunsportfolio23.netlify.app](https://varunsportfolio23.netlify.app)  
> **Repository**: [Varun23OP/Portfolio](https://github.com/Varun23OP)

A modern, responsive, multi-page developer portfolio and engineering showcase designed around a **SQL Query Terminal** and **Big Data Analytics** aesthetic. Built with **React 19**, **Vite**, and **React Router DOM**, featuring interactive SQL simulators, deep-dive project detail views, real-time catalog search, and full mobile responsiveness.

---

## 🌟 Key Features & Highlights

- **⚡ Multi-Page Client-Side Routing**: Modular architecture powered by React Router v7 with deep link support (`/`, `/about`, `/experience`, `/projects`, `/projects/:id`, `/skills`, `/contact`, `*`).
- **💻 Interactive Hero SQL Terminal**: Visitors can toggle preset query tabs (`engineer.sql`, `skills.sql`, `history.sql`) to view live formatted database record outputs right on the landing page.
- **🛠️ Live Interactive SQL Skill Simulator**: Type custom SQL queries (or click query presets) on the `/skills` page to filter technical skill chips in real time (`SELECT * FROM skills WHERE category = 'database'`).
- **📂 Real-Time Project Search & Detail Views**: Search projects by name or tech stack keywords, filter by category tabs, and view deep-dive technical architecture notes and `schema_preview.sql` code blocks.
- **📱 Responsive Mobile Navigation**: Glassmorphism navbar with a mobile hamburger toggle button, slide-out drawer menu, and adaptive layout stacking down to 320px screen widths.
- **✉️ SQL Contact Form**: Interactive contact submission form with live validation and a committed SQL transaction state (`1 row inserted into conversations`).
- **⚠️ Custom 404 SQL Error Screen**: Terminal-styled `ERROR 404: TABLE_OR_ROUTE_NOT_FOUND` fallback.

---

## 🗺️ Application Routing Matrix

| Route | Page | Key Features |
| :--- | :--- | :--- |
| `/` | **HomePage** | Interactive SQL hero console, quick stats ticker, featured projects, and executive overview. |
| `/about` | **AboutPage** | Personal bio, B.Tech CSE Big Data academic breakdown at Ganpat University (7.20 CGPA), AWS Cloud Club leadership, languages, and interests. |
| `/experience` | **ExperiencePage** | Detailed career roadmap (Reliance Industries SQL DBA, AWS Cloud Club Event Manager, Jivanamasteya NGO) with category filters. |
| `/projects` | **ProjectsPage** | Full project catalog with instant keyword search bar and category filter tabs. |
| `/projects/:id` | **ProjectDetailPage** | Deep-dive pages (`e_library`, `aadhar`, `java_dbms`, `portfolio`) with architecture notes, code snippets, schema views, and pagination. |
| `/skills` | **SkillsPage** | Editable custom SQL skill console, skill dataset cards, and verified certification links. |
| `/contact` | **ContactPage** | Interactive message form, transaction committed state, direct email/social links. |
| `*` | **NotFoundPage** | Custom `404: TABLE_OR_ROUTE_NOT_FOUND` terminal fallback. |

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19, JavaScript (ES6+), HTML5, CSS3 Custom Properties (Vanilla CSS)
- **Routing**: `react-router-dom` (v7)
- **Icons**: `react-icons` (FontAwesome & HeroIcons)
- **Build Tool & Bundler**: Vite (v8)
- **Typography**: JetBrains Mono & Inter (Google Fonts)
- **Favicon**: Custom terminal SVG icon (`>_` prompt)

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher)

### Installation & Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Varun23OP/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173`.

4. **Lint code**:
   ```bash
   npm run lint
   ```

5. **Build production bundle**:
   ```bash
   npm run build
   ```

6. **Preview production build**:
   ```bash
   npm run preview
   ```

---

## 👨‍💻 About Varun Vishwakarma

- **Role**: SQL Database Administrator / Data Analyst / Computer Science Undergraduate (B.Tech CSE - Big Data Analytics)
- **Institution**: Institute of Computer Technology, Ganpat University
- **Experience**: SQL Database Administrator Intern @ Reliance Industries Limited (May 2026 — Jul 2026), Event Manager @ AWS Cloud Club
- **Location**: Ahmedabad / Jamnagar, Gujarat, India
- **Email**: varunvishwa2395@gmail.com
- **LinkedIn**: [linkedin.com/in/varun-vishwakarma-b563731b2](https://linkedin.com/in/varun-vishwakarma-b563731b2)
- **GitHub**: [github.com/Varun23OP](https://github.com/Varun23OP)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
