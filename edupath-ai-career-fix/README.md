# EduPath AI — from zero knowledge to career ready

## Problem and audience
First-year students can feel overwhelmed by unfamiliar academics, technology and placement terminology. EduPath provides a beginner-first local workspace and an encouraging AI mentor, while preserving the original campus task, planner, focus, notes and insights features.

## Features
- Onboarding profile and an offline starter plan; AI can personalize a weekly plan and four-year roadmap.
- Introductory technical and essential-skills lessons with explanations, examples, exercises, quizzes and completion tracking. These are concise starter lessons, not comprehensive courses.
- Career discovery suggestions, guided projects, a placement glossary, a daily growth planner, streaks and weekly activity. The project generator sends the selected niche, idea and optional requirements to Gemini to produce an editable, downloadable project guide; generated code and electronics advice must be independently verified before use.
- Academic center includes a local subject-wise attendance tracker with configurable targets, present/absent marking and undo. Estimates are not a substitute for official attendance rules. It also extracts selectable PDF text in the browser (up to 8 MB / 30 pages). Scanned image PDFs require OCR and are not supported. Students may paste text instead. AI prompts help generate timetables, revisions and practice questions; an offline study tip is also provided. Assignment tracking uses the existing task manager.
- Tasks, due-date planner, focus timer, notes, insights, and JSON backup import/export.
- Resume maker with live preview, editable sections, optional Gemini wording suggestions and PDF download. The PDF font supports basic Latin text; other scripts may not render correctly. Resume data stays locally except the selected section and target role when the user requests an AI suggestion. Review AI suggestions and PDF output before sharing.
- EduPath Guide is powered by Gemini. Profile, completed lessons and open task details are sent to Gemini when a chat message is submitted. Syllabus text or notes are sent only when the user chooses an AI prompt and submits it. Avoid sensitive information. The application is not a substitute for academic, career or professional advice; career matches are suggestions, not guaranteed outcomes.

## Data and assumptions
The starter tasks are **demo data** and can be deleted. There is no account or shared database: profile, progress, notes, tasks, extracted syllabus, focus sessions and growth history are stored only in the browser on the current device. Chat history is temporary. Export a backup before clearing browser data or changing devices. Import replaces existing data. This prototype does not guarantee accuracy, institutional integration, full curricula or cross-device sync. Learning paths are generic; users should verify against their college syllabus and specific career requirements.

## Stack and run
React, Vite, Express, PDF.js, Lucide, and Gemini generateContent API. Node.js 20.19+ or 22.12+ recommended.
1. Run `npm install`.
2. Add `GEMINI_API_KEY=your_key` to a `.env` file; never commit it.
3. Run `npm run dev` and open the Vite URL. The API runs on port 3001.
4. Production: `npm run build` then `npm start`; configure `GEMINI_API_KEY` and optionally `PORT` in the hosting environment.

## Vercel
Import the repository into Vercel, set `GEMINI_API_KEY` as a server-side environment variable, and deploy. Vercel builds the Vite app and runs `api/chat.js` as a serverless function. Test the AI endpoint after deploying. Keep the key secret and never use a `VITE_` prefix for it.

## Before a public launch
Implement durable distributed rate limiting, abuse monitoring, quota/billing alerts, a privacy policy and terms. The included per-instance in-memory limit is not reliable across serverless instances. Restrict and rotate the API key; the testing key was shared in chat. Add authentication and a secure database if cross-device sync or collaboration is needed. A public repository and live deployment still need to be created separately for the challenge.
