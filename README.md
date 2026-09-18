# Suman Bisunkhe · Portfolio

> A focused portfolio for a Java backend developer building secure APIs, dependable services, and useful software systems.

[Portfolio](https://sumanbisunkhe.com.np) · [GitHub](https://github.com/sumanbisunkhe) · [LinkedIn](https://linkedin.com/in/sumanbisunkhe)

## Overview

This project is Suman Bisunkhe's personal portfolio and professional introduction. It presents selected work, technical skills, experience at Qpixel, education, and direct contact options through a responsive interface designed for recruiters, collaborators, and developers.

The portfolio also includes a streaming AI assistant that answers questions about Suman's verified experience, projects, and technical background.

## Highlights

- Responsive presentation across desktop, tablet, and mobile
- Project catalogue with expandable technical details and repository links
- Dedicated experience, skills, approach, and contact sections
- Streaming portfolio assistant with Gemini or any OpenAI-compatible provider
- Markdown rendering with code blocks and copy-to-clipboard actions
- Contextual project cards and contact actions in assistant responses
- Server-side rate limiting, timeouts, request cancellation, and upstream retries

## Technology

| Area | Tools |
| --- | --- |
| Frontend | React 19, TypeScript, Vite |
| Styling | Tailwind CSS 4, shadcn/ui, custom responsive CSS |
| Icons and motion | Lucide React, Framer Motion |
| Server | Node.js, Express, esbuild |
| AI integration | Gemini OpenAI-compatible API or another compatible provider |
| Testing and tooling | Vitest, TypeScript, Prettier, pnpm |

## Getting started

### Prerequisites

- Node.js 18 or newer
- pnpm
- An AI provider key if the assistant is enabled

### Install

```bash
pnpm install
cp .env.example .env
```

### Configure the assistant

For Gemini, set a valid full model identifier in `.env`:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.6-flash
```

The server uses Gemini's OpenAI-compatible endpoint by default. An alternative OpenAI-compatible provider can be configured with:

```env
OPENAI_API_KEY=your_api_key
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini
```

Keep `.env` private. API keys must remain server-side and must never be placed in client code.

## Local development

```bash
pnpm dev
```

Vite prints the local URL when the server starts, usually `http://localhost:5173`.

## Commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server |
| `pnpm check` | Run TypeScript validation |
| `pnpm test` | Run the Vitest test suite |
| `pnpm build` | Build the client and bundled server |
| `pnpm start` | Start the production server after building |
| `pnpm preview` | Preview the production client build |
| `pnpm format` | Format the repository with Prettier |

## Production

Build and start the application with:

```bash
pnpm build
pnpm start
```

The production server listens on port `3000` by default. Set `PORT` in `.env` to use another port.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Report API availability and active model |
| `POST` | `/api/chat` | Stream an assistant response as newline-delimited JSON |

## Repository structure

```text
client/       React application, pages, components, and styles
server/       Express server and AI chat route
shared/       Shared chat types and assistant system prompt
patches/      Package patches
```

## License

MIT
