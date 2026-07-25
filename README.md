# AI Interviewer 🤖🎤

**AI Interviewer** is a real-time, voice-enabled AI mock interview coach designed to help software engineers practice LeetCode-style coding problems and System Design architectural interviews.

---

## 🌟 Key Features

- **Dual Interview Modes**:
  - 💻 **Coding Mode**: Practice algorithmic problem-solving with an in-browser code editor supporting Python, JavaScript, TypeScript, C++, Java, and Go.
  - 🏗️ **System Design Mode**: Solve high-level architectural questions with an interactive visual whiteboard, components, and live diagram feedback.

- **Curated Problem Pools & Filtering**:
  - 🔥 **Blind 75 Set**: Practice the most essential interview algorithms.
  - 📚 **Comprehensive Question Bank**: Filter by difficulty (**Easy**, **Medium**, **Hard**) across both Coding and System Design tracks.
  - 🎲 **Random Problem Assignment**: Instantly pick a random question matching your target difficulty.

- **Diverse Interviewer Personas**:
  - Choose your preferred interviewer style, ranging from supportive coaches to strict FAANG staff engineers.

- **Real-Time Voice & Live Audio**:
  - Powered by Google Gemini Live WebSockets for natural voice conversations and real-time feedback during your practice session.

- **In-Depth Performance Feedback**:
  - Receive actionable scoring on code correctness, communication, time/space complexity, edge cases, and architectural trade-offs upon interview completion.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Motion, Lucide React
- **Backend**: Node.js, Express, WebSockets (`ws`)
- **AI Integration**: Google Gen AI SDK (`@google/genai`) powered by Gemini 2.0 / Flash models

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm** or **bun**
- **Google Gemini API Key**: Obtainable from [Google AI Studio](https://aistudio.google.com/)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/anastasiya-chabotska/ai-interviewer.git
   cd ai-interviewer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (or copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
   Add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

---

## 📜 Available Scripts

- `npm run dev`: Starts the Express + Vite server in development mode.
- `npm run build`: Bundles the client app with Vite and compiles `server.ts` with esbuild.
- `npm run start`: Runs the production CommonJS bundle (`dist/server.cjs`).
- `npm run lint`: Performs TypeScript type checks across the codebase.

---

## 📄 License

This project is licensed under the MIT License.
