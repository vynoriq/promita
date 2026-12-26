<p align="center"><img src="build/icon.png" width="112" alt="Vynoriq Promita icon"></p>

<h1 align="center">Vynoriq Promita</h1>
<p align="center"><b>Free, open-source prompt engineering studio and AI academy.</b><br>
Write better prompts, spend fewer tokens, and learn Claude, ChatGPT, Gemini and AI video step by step, in English and Roman Urdu.</p>

<p align="center"><img src="docs/screenshots/02-studio.png" alt="Promita Studio: a prompt in five blocks with a live score, token count and cost" width="900"></p>

## What is Promita?

Promita is a free Windows app that helps anyone get better answers from AI tools like Claude, ChatGPT and Gemini. You do not need to know anything about AI to start.

It does three jobs:

1. **Helps you write a good prompt.** A prompt is the message you send to an AI. Most people write one short line and get a weak answer. Promita splits a prompt into 5 simple parts: who the AI should be, what to do, background facts, an example, and how the answer should look. It then joins them into one strong prompt that you copy into any AI.
2. **Saves tokens and money.** AI tools count your text in "tokens", and paid plans and APIs charge for them. Promita shows how many tokens your prompt uses and what it costs. It can also clean out extra words without changing the meaning.
3. **Teaches you AI, step by step.** A built-in academy with 63 short lessons and quizzes covers setting up Claude, ChatGPT and Gemini, making AI images and videos, saving money, and honest ways to earn with AI. Every lesson is in English and Roman Urdu.

## How it works

1. **Install and open** the app. No sign-up, no account, no payment.
2. **Pick a start:** open one of the 200 ready templates (for example "Polite email reply" or "Debug an error"), or press **New prompt**.
3. **Fill the 5 boxes.** Words in `{{double braces}}`, like `{{customer_name}}`, become small fields you fill in each time.
4. **Watch the score.** A score from 0 to 100 updates as you type and tells you what is missing, for example "no output format" or "vague word: short".
5. **Choose the AI** you will use (Claude, ChatGPT, Gemini or plain). Promita writes the prompt in the style that AI follows best.
6. **Copy and paste** the finished prompt into the AI's website or app. Or press **Open in Claude / ChatGPT / Gemini**.
7. **Optional:** add your own API key in Settings. Then **Improve with AI** can rewrite your prompt for you, and **Test run** shows the real answer and the real token count inside Promita.

Everything except the optional AI features works offline. Your prompts are saved on your own PC.

## Screens

| Screen | What you get |
|---|---|
| **Studio** | Build a prompt in 5 blocks (role, task, context, examples, output format), `{{variables}}`, a live score, the finished prompt written for Claude (XML tags), ChatGPT, Gemini or plain text, A/B compare, version history, export. |
| **Templates** | 200 ready prompts in 11 groups: writing, coding and Claude Code, study, business, marketing, images and video, Excel, Urdu content, system prompts, career and daily life. |
| **Checker** | Paste any prompt and see a 0–100 score, what is missing and how to fix it. Works offline. |
| **Tokens** | Token counter for Claude, ChatGPT and Gemini, a prompt cleaner that removes filler and repeats, and a cost calculator with caching and batch discounts. |
| **Academy** | 63 lessons in 9 tracks with quizzes: AI basics, prompt engineering, Claude (web, desktop, Projects, Claude Code, API), saving tokens and money, ChatGPT, Gemini, other platforms, AI images and videos, and honest ways to earn with AI. |
| **Setup** | Step-by-step setup guides for each AI tool, from account to first good answer. |
| **Library** | All your prompts with folders, search, rename, duplicate, import and export. |

**Improve with AI** and **Test run** use *your own* API key (Anthropic, OpenAI or Google; Google AI Studio gives a free key). In the Windows app the key is encrypted by Windows and never leaves your PC except to the AI you chose. There is no Vynoriq server and no account.

The whole guide is also in this repo as plain pages: [English](guide/english/README.md) · [Roman Urdu](guide/roman-urdu/README.md) · [200 templates](guide/templates.md).

## Screenshots

| | |
|---|---|
| ![Home](docs/screenshots/01-home.png) | ![Academy](docs/screenshots/06-academy.png) |
| ![Lesson](docs/screenshots/07-lesson.png) | ![Tokens](docs/screenshots/05-tokens.png) |
| ![Templates](docs/screenshots/03-templates.png) | ![Setup](docs/screenshots/08-setup.png) |
| ![Roman Urdu](docs/screenshots/ur-02-studio.png) | ![Light theme](docs/screenshots/11-studio-light.png) |
| ![Menu](docs/screenshots/13-menu.png) | ![Settings](docs/screenshots/10-settings.png) |

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm start          # build and open the Windows app (Electron)
npm run dev        # web version in your browser
npm test           # engine, content and UI tests
npm run dist       # Windows installer in release/
npm run guide      # rebuild the Markdown guide from the lessons
```

## How it is built

- Electron + TypeScript + Vite, no UI framework. Runs offline; only AI calls (with your key) and the update check go online.
- `src/engine/`: prompt model and renderers, offline checker, cleaner, token counter ([gpt-tokenizer](https://github.com/niieani/gpt-tokenizer), MIT), prices, AI bridge.
- `src/content/`: lessons and templates as typed data (`types.ts` explains the format). Each lesson lists its official sources and the month its facts were checked.
- `electron/`: main process. API keys are stored with Electron `safeStorage`; requests go only to `api.anthropic.com`, `api.openai.com` and `generativelanguage.googleapis.com`.

OpenAI token counts are exact (o200k). Claude and Gemini counts are estimates offline; with your key the app can ask Claude or Gemini for the exact count.

## Roman Urdu mein

**Vynoriq Promita** free aur open-source app hai jo AI istemal karna sikhata hai. Behtar prompts likhein, tokens aur paise bachayein, aur Claude, ChatGPT, Gemini aur AI videos qadam ba qadam seekhein. Har lesson English aur Roman Urdu dono mein hai. AI wale features ke liye apni API key Settings mein daalein. Key aapke PC par hi rehti hai, Vynoriq ko kuch nahi jaata.

## Contributing

Fixes to lessons are very welcome, especially when a product changes its screens. Please link an official source for any fact you change. Run `npm test` before you open a pull request.

## Licence and credits

MIT, see [LICENSE](LICENSE). Third-party licences and the projects we took ideas from are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Claude, ChatGPT, Gemini, Midjourney and other names belong to their owners; this project is not made by or linked to them. The Vynoriq name, the V logo and the Promita icon are not covered by the MIT licence: if you publish a changed version, please give it your own name and icon.

Made by [Vynoriq](https://vynoriq.com).
