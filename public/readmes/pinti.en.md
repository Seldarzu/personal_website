# Pinti - Elite Personal Finance & Wealth Gamification

## 🌟 The Vision (Marketing & UX/UI)
Pinti is not just another budgeting app; it's a dynamic, gamified wealth-building platform designed to make financial management an engaging, highly visual experience. We've combined modern aesthetics with behavioral psychology to keep users motivated.

### ✨ Key UX/UI Highlights
- **Wealth Orbit**: A stunning, interactive visualization of your financial universe. Your assets and transactions orbit dynamically, providing a visually rich overview of your wealth.
- **Cinematic Animations**: Powered by Framer Motion and GSAP, every interaction—from page transitions to budget adjustments—feels smooth, premium, and alive.
- **Glassmorphism & Dark Mode**: A sleek, modern aesthetic with vibrant tailored colors, deep contrasts, and frosted glass effects that scream premium quality.
- **Gamified Financial Growth**: Keep your login streak alive, overcome financial "temptations" in our simulator, and customize your financial goals with personal icons and themes.
- **AI-Powered Insights**: Seamlessly scan receipts (OCR) or connect your Gmail to automatically track expenses without manual data entry.
- **Responsive Excellence**: A pixel-perfect experience across all devices, with specialized mobile layouts like horizontal touch-pan category bars.

## 🛠 Technical Architecture (Frontend)
Built for speed, scalability, and developer experience. Pinti leverages the bleeding edge of the React ecosystem.

### ⚙️ Tech Stack
- **Core**: React 19 + Vite (Ultra-fast HMR and optimized builds)
- **Styling**: Tailwind CSS + shadcn/ui for accessible, customizable components
- **Animations**: Framer Motion & GSAP
- **Data Visualization**: Recharts
- **State Management**: React Context API (FeatureContext, GoalsContext) + LocalStorage for optimistic UI updates
- **Network & API**: Axios with robust interceptors (handling JWT token refresh and 401/403 redirects seamlessly)
- **Internationalization**: i18next (Seamless switching between TR/EN)
- **Utilities**: `dnd-kit` for drag-and-drop, `jspdf` & `xlsx` for report exports, `lucide-react` for iconography.

### 🛡 Production Readiness
- **Optimistic UI**: Interactions like adding budgets or goals update the UI instantly while syncing in the background (`withLoadingScreen: false`), ensuring zero layout shift.
- **Resilient Error Handling**: Implementations of React Error Boundaries (`RouteErrorBoundary`) ensure that a failure in one widget doesn't crash the entire dashboard.
- **Secure Auth Flow**: Complete JWT handling with HTTP interceptors, securing both routing and data access.
- **Performance**: Dynamic code-splitting and asset optimization for instantaneous load times.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
1. Clone the repository and navigate into the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment:
   Copy `.env.example` to `.env` and set your variables (e.g., `VITE_API_BASE_URL`).
4. Run the Development Server:
   ```bash
   npm run dev
   ```

---
*Built with passion to redefine how we interact with our money.*
