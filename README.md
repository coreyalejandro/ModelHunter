# ModelHunter: Niche Intelligence v3.1

ModelHunter is a specialized web application designed to help developers and AI researchers discover high-performance, niche LLMs (Large Language Models) that are often overlooked in favor of mainstream options. It provides technical analysis and actionable strategies for accessing these models via free tiers and research platforms.

## 🏗 Architecture

```mermaid
graph TD
    User[User Use Case] --> App[React Frontend]
    App --> Service[Gemini 3.1 Pro Service]
    Service --> Thinking[Thinking Mode: HIGH]
    Service --> Search[Google Search Grounding]
    Thinking --> Analysis[Expert Analysis & Model Matching]
    Search --> Hacks[Real-time Free Access Hacks]
    Analysis --> Results[Scannable Dashboard]
    Hacks --> Results
    Results --> Vault[Intelligence Vault: LocalStorage]
    Vault --> SearchVault[Global Search & Notes]
```

## 🚀 Key Features

- **Forensic Discovery Engine**: Powered by Gemini 3.1 Pro with High Thinking Mode to analyze complex use cases and match them with niche model architectures.
- **Real-time Search Grounding**: Integrates live Google Search data to find emerging models and verify the latest free access methods (Groq, Hugging Face, etc.).
- **Free Tier Discovery**: Provides specific, actionable instructions on how to access premium-grade niche models at zero cost using legitimate research and developer tiers.
- **Intelligence Vault**: A privacy-first, local-only storage system for archiving search results directly in your browser.
- **Forensic Notes**: Allows users to add personal annotations and technical context to their archived intelligence.
- **Global Vault Search**: Instantly retrieve archived reports by searching through use cases, notes, or specific model names.
- **High-Density UI**: A "viewfinder" aesthetic designed for maximum scannability and technical depth.

## 🛠 Tech Stack

- **Framework**: React 19 + Vite
- **AI Engine**: Gemini 3.1 Pro (Thinking Mode + Search Grounding)
- **Styling**: Tailwind CSS 4.0
- **Animations**: Framer Motion (motion/react)
- **Icons**: Lucide React
- **Storage**: Browser LocalStorage (Privacy-First)

## 🚦 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- A Gemini API Key (Get one for free at [Google AI Studio](https://aistudio.google.com/))

### 2. Installation
```bash
git clone https://github.com/yourusername/modelhunter.git
cd modelhunter
npm install
```

### 3. Configuration
Create a `.env` file in the root directory and add your API key:
```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```

---

*Built for the unseen. Hunt the models that matter.*
