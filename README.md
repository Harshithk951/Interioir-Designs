# 🏯 AuraSpace Interiors

> **Transforming Spaces into Timeless Experiences.**
>
> *A premium interior design studio website featuring cinematic parallax effects and **Aura**—a context-aware AI Design Consultant powered by Google Gemini.*

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fauraspace-interiors)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

---

## 🌟 Overview

**AuraSpace Interiors** is not just a portfolio website; it is an immersive digital experience. Designed for a high-end studio in Hyderabad, the application bridges the gap between inspiration and consultation.

Visitors can explore a curated gallery of residential and commercial projects, understand the design process, and interact with **Aura**, an AI agent that provides real-time design advice, cost estimations, and style recommendations based on the studio's actual portfolio data.

### ✨ Key Features

-   **🤖 AI Design Consultant**: Integrated Google Gemini API to answer queries about design styles, budget planning, and AuraSpace services.
-   **🎨 Cinematic UI**: Smooth parallax scrolling, reveal animations, and a "Luxury Navy & Gold" aesthetic using Tailwind CSS.
-   **📱 Responsive & Adaptive**: Flawless experience across 4K desktops, tablets, and mobile devices.
-   **⚡ High Performance**: Powered by Vite for instant HMR (Hot Module Replacement) and optimized production builds.
-   **🖼️ Dynamic Portfolio**: Data-driven project showcase with detailed case studies and image galleries.

---

## 🚀 Tech Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18 | Component-based UI architecture |
| **Styling Engine** | Tailwind CSS | Utility-first styling for rapid, bespoke designs |
| **Build Tool** | Vite | Next-generation frontend tooling |
| **AI Intelligence** | Google Gemini API | Powers the "Aura" conversational assistant |
| **Routing** | React Router v6 | Client-side routing for SPA feel |
| **Icons** | Lucide React | Lightweight, consistent SVG iconography |

---

## 🛠️ Getting Started

Follow these instructions to set up the project on your local machine.

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/auraspace-interiors.git
    cd auraspace-interiors
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env` file in the root directory. You need a Google Gemini API key to use the AI assistant.
    ```env
    API_KEY=your_google_gemini_api_key_here
    ```
    > **Note:** You can get a free API key from [Google AI Studio](https://aistudio.google.com/).

4.  **Run Development Server**
    ```bash
    npm run dev
    ```
    The application will launch at `http://localhost:5173`.

---

## 📂 Project Structure

```
auraspace-interiors/
├── public/              # Static assets (favicons, etc.)
├── src/
│   ├── components/      # UI Components (GeminiAssistant, Layout, Navbar)
│   ├── pages/           # Page Views (Home, Portfolio, Services, Contact)
│   ├── types.ts         # TypeScript interfaces for data consistency
│   ├── content.ts       # Centralized data store (Projects, Services text)
│   ├── App.tsx          # Main application router
│   └── index.tsx        # Application entry point
├── index.html           # HTML entry with Open Graph tags
├── vite.config.ts       # Vite build configuration
└── package.json         # Project dependencies
```

---

## 📦 Deployment

This project is optimized for deployment on **Vercel**.

1.  Push your code to GitHub.
2.  Import the project into Vercel.
3.  **Crucial Step:** In Vercel Project Settings, add the Environment Variable:
    *   Key: `API_KEY`
    *   Value: `Your_Gemini_API_Key`
4.  Click **Deploy**.

---

<p align="center">
  Built with ❤️ for AuraSpace Interiors
</p>
