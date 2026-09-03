# EduLatics — Modern AI-Powered School Management Landing Page

A responsive, high-performance SaaS marketing landing page for **EduLatics**, built with **React 18**, **TypeScript**, and **Vite 5**.

---

## Features

- **Visual Chapter Rhythm**: Sequence of dark and light chapters providing a cohesive SaaS product narrative.
- **Large Hero Console**: Desktop 44/56 two-column layout with uncropped Principal executive dashboard preview and mobile stacked layout.
- **Live Portal Switcher**: Interactive live UI showcases for **Principal Executive Console**, **Teacher Academic Portal**, and **Administration Hub** with charts, schedules, and metrics.
- **AI School Assistant Simulation**: 4-domain natural language chat console demonstrating safe RAG querying across attendance, teacher exam prep, finance, and student profiles.
- **Role-Based Experience**: Tailored capability overviews for Leadership, Faculty, Students, Families, and Accountants.
- **Operational Modules & Future Roadmap**: Visual breakdowns of all core modules and planned expansion features.
- **4-Tier Responsive Pricing**: Desktop 4-column card grid and mobile 4-option tab selector with dedicated detail card.
- **Integrated Contact & Demo Form**: Direct on-page demo booking with form validation.
- **Full Mobile Responsiveness**: Zero horizontal overflow across all viewports down to 320px.

---

## Directory Structure

```
ComingSoon-Landing/
├── public/
│   ├── CNAME                     # Custom domain configuration (edulatics.com)
│   └── EDULATICS-LOGO-BLACK_FONT.png # Brand logo asset
├── src/
│   ├── assets/
│   │   ├── logo.png              # Primary dark logo asset
│   │   └── logo-white.png        # White font logo asset for dark sections
│   ├── pages/
│   │   └── LandingPage.tsx       # Unified landing page component
│   ├── styles/
│   │   ├── LandingPage.css       # Complete responsive design system
│   │   └── index.css             # Global reset and typography
│   ├── utils/
│   │   └── formSubmit.ts         # Form delivery handler
│   ├── App.tsx                   # Main application root
│   └── main.tsx                  # React DOM entrypoint
├── .env.example                  # Environment template
├── .gitignore                    # Git ignore rules
├── index.html                    # HTML entry template
├── package.json                  # NPM scripts & dependencies
└── vite.config.ts                # Vite bundler configuration
```

---

## Development & Build

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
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

## License
Proprietary & Confidential. Copyright &copy; EduLatics Inc. All rights reserved.
