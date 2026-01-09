# 🌱 GreenLoan Compass  
**ESG-aware Loan Monitoring Dashboard (Desktop Prototype)**

---

## 1. Product Overview

**GreenLoan Compass** is a desktop-based prototype that enables banks and lenders to **monitor, assess, and demonstrate ESG alignment across their loan portfolio**.

The product focuses on **visibility and explainability**, not automated decisioning — making it ideal for:
- ESG reporting
- Credit & risk review
- Sustainability-linked lending oversight
- Management and regulator-facing dashboards

The current version is a **demo-ready v1.0**, optimized for clarity, realism, and architectural honesty.

---

## 2. Key Capabilities

### 📊 Portfolio Overview
- Total loans and aggregate exposure
- Total principal (₹ Cr)
- Green exposure percentage
- ESG exposure breakdown:
  - Green
  - Transition
  - Non-Green

### 🧾 Loan-Level Insights
For each loan:
- Borrower, type, status, interest rate
- Loan health indicator (Green / Amber / Red)
- ESG category and score
- ESG drift indicator (On-track / Critical / —)

### 🌿 ESG & Covenant Monitoring
- ESG scorecard (Environmental, Social, Governance context)
- Covenant status (OK / Watch / Breach)
- Covenant timeline (review, breach, remediation)
- Sustainability milestones and progress tracking

### 📄 Reporting
- Portfolio ESG report preview
- PDF export for offline sharing
- Basic audit log for report exports

---

## 3. What This Prototype Intentionally Does NOT Do

This version **does not**:
- Execute ESG scoring algorithms
- Run compliance or rule engines
- Connect to databases
- Perform automated credit or risk decisions
- Claim regulatory-grade ESG computation

These exclusions are **intentional**, ensuring:
- Architectural honesty
- No overstatement of compliance or AI capability
- Focus on UX, explainability, and clarity

---

## 4. Architecture Overview

### 🖥️ Frontend (Renderer)
- **React + TypeScript**
- Vite for fast builds
- Stateless UI components
- Strong typing for loans, ESG, and covenants

Key layers:
- `components/` → Dashboard, loan views, ESG visuals, covenant panels
- `services/loanService.ts` → UI-focused data enrichment
- `routes.tsx` → Lightweight route identifiers (no routing framework dependency)

### 📦 Backend (Local / Static)
- JSON-based sample data:
  - Loans
  - ESG metrics
  - Covenants
- No database
- No APIs
- No rule engines

### 🧠 Logic Philosophy
- All calculations are:
  - Deterministic
  - Traceable
  - Demo-safe
- UI never depends on phantom engines or placeholder rules

---

## 5. Data Model Highlights

- `principalAmount` stored in **rupees** (normalized)
- Unit conversion (₹ → Cr) handled only in the UI layer
- ESG categories:
  - `GREEN`
  - `TRANSITION`
  - `NON_GREEN`
- Covenant statuses:
  - `OK`
  - `WATCH`
  - `BREACH`

Defensive data handling ensures:
- No `NaN` values
- Stable KPIs
- Predictable demo behavior

---

## 6. UX & Design Principles

- Clean, enterprise-style layout
- Card-based dashboard structure
- Color-coded health and ESG states
- No empty panels or placeholder screens
- Optimized for **at-a-glance decision support**

Designed for:
- Relationship managers
- Credit officers
- ESG and sustainability teams
- Executives and auditors

---

## 7. Current Status

**GreenLoan Compass v1.0**
- ✅ Feature-complete for demos
- ✅ Zero empty runtime files
- ✅ No dead imports
- ✅ No misleading or phantom logic
- ✅ Stable, reproducible build

Ready for:
- Product demos
- Stakeholder walkthroughs
- Architecture reviews
- Pitch decks and showcases

---

## 8. Future Extension Paths (Optional)

The architecture cleanly supports future enhancements such as:
- ESG scoring engines
- Rule-based covenant monitoring
- Database-backed persistence
- AI-driven document ingestion
- Regulatory reporting alignment

None of these are implied or implemented in v1.0.

---

## ✔ Bottom Line

**GreenLoan Compass** is a **credible, explainable ESG loan monitoring prototype** — intentionally scoped, visually complete, and architecturally honest.

It demonstrates *how ESG transparency can be operationalized* without overclaiming automation or compliance logic.
