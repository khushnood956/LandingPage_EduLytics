# EduLatics &mdash; Modern AI-Powered School Management Landing Page

A fast, responsive, and modern landing page for **EduLatics**, built with **React**, **TypeScript**, and **Vite**.

---

## 🚀 Features

- **Hero & Command Center Mockup**: Live simulated dashboards and mobile student portal with smooth floating animations.
- **Enterprise Core Modules**: 11 core functional modules including Student Information, Digital Attendance, Academics, Exam Management, Fee Challans & Ledgers, Communication, and AI Assistant.
- **Role-Based Experience**: Interactive switcher showcasing tailored portal capabilities for Principals, Teachers, Students, Parents, and Accountants.
- **Interactive AI Co-Pilot Differentiator**: Live simulation console for Principal queries, Teacher lesson generation, multi-channel notice broadcasting, and Student academic tutoring.
- **Single Cumulative Pricing**: 4 distinct institutional tiers (**Standard**, **Professional**, **Premium**, **Custom**) with clear student-band sizing and quote requests.
- **Dedicated Forms**:
  - **Book a Demo (`DemoPage`)**: Structured sales and onboarding request form with interactive feature selection.
  - **Contact Us (`ContactPage`)**: General inquiries with institution contact details and working hours.
- **Resilient Form Delivery**: Primary endpoint POSTing with fallback to Formspree / Form3Space and client-side validation.
- **Accessibility & Motion**: Full support for responsive viewports and `prefers-reduced-motion`.

---

## 📁 Directory Structure

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages automated deployment
├── public/
│   ├── CNAME                   # Custom domain mapping (edulatics.com)
│   └── EDULATICS-LOGO-BLACK_FONT.png # Brand logo asset
├── src/
│   ├── pages/
│   │   ├── LandingPage.tsx     # Main landing page & pricing section
│   │   ├── DemoPage.tsx        # Book a Demo inquiry form
│   │   └── ContactPage.tsx     # Contact Us form & details
│   ├── styles/
│   │   ├── LandingPage.css     # Design system, layout, motion & responsive rules
│   │   └── index.css           # Global reset & baseline styles
│   ├── utils/
│   │   └── formSubmit.ts       # Form delivery & fallback handler
│   ├── App.tsx                 # Root view router & section scroll manager
│   └── main.tsx                # React application entry point
├── .env.example                # Example environment variables
├── .gitignore                  # Git ignore configuration
├── CNAME                       # Custom domain mapping
├── index.html                  # Vite HTML entry
├── package.json                # Project dependencies and scripts
├── tsconfig.json               # Root TypeScript configuration
├── tsconfig.app.json           # Application TypeScript compiler options
├── tsconfig.node.json          # Node/Vite TypeScript configuration
└── vite.config.ts              # Vite bundler configuration
```

---

## 🛠️ Development & Build

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## ⚙️ Environment Variables

Create a `.env` file based on `.env.example`:

```env
VITE_FORMS_ENDPOINT=/api/forms
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

---

## 📄 License

&copy; 2026 EduLatics School Management Ecosystem. All rights reserved.
