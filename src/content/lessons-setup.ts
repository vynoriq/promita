import type { Lesson, TrackId, L, Quiz } from './types';

// § in text = backtick (keeps template strings simple).
const t = (s: string): string => s.replace(/§/g, '`');
const l = (en: string, ur: string): L => ({ en, ur });
const lb = (en: string, ur: string): L => ({ en: t(en.trim()), ur: t(ur.trim()) });
const Q = (qen: string, qur: string, opts: [string, string][], answer: number, wen: string, wur: string): Quiz => ({
  q: l(qen, qur),
  options: opts.map(([e, u]) => l(e, u)),
  answer,
  why: l(wen, wur),
});

interface Def {
  id: string; track: TrackId; minutes: number; level: Lesson['level'];
  title: [string, string]; summary: [string, string]; en: string; ur: string;
  tryIt: string; quiz: Quiz[]; sources: string[];
}
const mk = (d: Def): Lesson => ({
  id: d.id, track: d.track, title: l(...d.title), minutes: d.minutes, level: d.level,
  summary: l(...d.summary), body: lb(d.en, d.ur), tryIt: d.tryIt, quiz: d.quiz, updated: '2026-12', sources: d.sources,
});

export const LESSONS_SETUP: Lesson[] = [
  // ───────────────────────── CLAUDE ─────────────────────────
  mk({
    id: 'claude-account-first-chat', track: 'claude', minutes: 5, level: 'beginner',
    title: ['Make a Claude account and your first chat', 'Claude account banayein aur pehli chat karein'],
    summary: ['Sign up on claude.ai or the phone app and send your first message.', 'claude.ai ya phone app par sign up karein aur pehla message bhejein.'],
    en: `## Before you start

You must be 18 or older and live in a country where Claude is available.

## Steps on the web

1. Open **claude.ai** in your browser.
2. Choose how to sign up (for example with your Google account or an email address) and follow the screen.
3. If Claude asks you to verify your account, do it. The screens may change, so just follow the prompts.
4. Type a message in the box at the bottom and press Enter. That is your first chat.

## Steps on the phone

1. Open the App Store (iPhone) or Google Play (Android).
2. Search for **Claude** by Anthropic and install it.
3. Sign in with the same account. Your chats show on both devices.

## How to talk to Claude

Talk like you talk to a helpful friend. Say what you want, who it is for, and how long the answer should be.

> Start simple, then ask follow-up questions to improve the answer.

> The free plan has a limit that resets about every five hours. Paid plans give more usage.

!> Never type passwords, card numbers or ID numbers into any chat.

## Check your learning

Every chat has a model and a limit. In later lessons you will learn how to save your limit.`,
    ur: `## Shuru karne se pehle

Aapki umar 18 saal ya zyada honi chahiye aur aap aise mulk mein hon jahan Claude available hai.

## Web par steps

1. Browser mein **claude.ai** kholein.
2. Sign up ka tareeqa chunein (jaise Google account ya email) aur screen ke mutabiq chalein.
3. Agar Claude verify karne ko kahe to verify kar lein. Screens badal sakti hain, bas prompts follow karein.
4. Neeche box mein message likhein aur Enter dabayein. Yeh aapki pehli chat hai.

## Phone par steps

1. App Store (iPhone) ya Google Play (Android) kholein.
2. **Claude** (Anthropic) search karke install karein.
3. Usi account se sign in karein. Chats dono devices par nazar aati hain.

## Claude se baat kaise karein

Aise baat karein jaise madadgar dost se. Batayein ke kya chahiye, kis ke liye hai aur jawab kitna lamba ho.

> Pehle saada se shuru karein, phir follow-up sawal se jawab behtar karein.

> Free plan ki limit taqreeban har paanch ghante baad reset hoti hai. Paid plans mein zyada usage milta hai.

!> Kisi bhi chat mein password, card number ya ID number kabhi na likhein.

## Seekhne ki baat

Har chat ka ek model aur ek limit hoti hai. Agli lessons mein seekhein ge ke limit kaise bachani hai.`,
    tryIt: 'Explain what a prompt is in 3 short sentences for a beginner. Then give me 3 easy things I can ask you today.',
    quiz: [
      Q('What is the minimum age to use Claude?', 'Claude use karne ki kam az kam umar kya hai?', [['13', '13'], ['16', '16'], ['18', '18']], 2, 'Anthropic requires users to be at least 18.', 'Anthropic ke mutabiq user ki umar kam az kam 18 honi chahiye.'),
      Q('Which sensitive thing should you never type in a chat?', 'Chat mein kaun si cheez kabhi nahi likhni chahiye?', [['A question about cooking', 'Khane ke bare mein sawal'], ['Your password or card number', 'Apna password ya card number'], ['A story idea', 'Kahani ka idea']], 1, 'Private secrets can leak. Keep them out of chats.', 'Private raaz leak ho sakte hain. Chat se door rakhein.'),
    ],
    sources: ['https://support.claude.com/en/articles/8114491-setting-up-claude-for-the-first-time', 'https://claude.ai'],
  }),
  mk({
    id: 'claude-desktop-app', track: 'claude', minutes: 4, level: 'beginner',
    title: ['Claude desktop app for Windows and Mac', 'Windows aur Mac ke liye Claude desktop app'],
    summary: ['Install the desktop app and see what extra it gives you.', 'Desktop app install karein aur dekhein ke extra kya milta hai.'],
    en: `## Why use the desktop app?

It is the same Claude, but in its own window. It also adds features the browser does not have.

## Install steps

1. Go to **claude.ai/download**.
2. Pick your system (Windows or Mac) and click **Download**.
3. Open the downloaded file and finish the install.
4. Start Claude from the Start menu (Windows) or Applications folder (Mac).
5. Sign in with your account.

## Requirements

- Mac: macOS 13 (Ventura) or newer.
- Windows: Windows 10 or newer.

## What extra does it give?

- **Desktop extensions** let Claude connect to local apps and data. Look in Settings for the Desktop app section.
- **Cowork** (paid plans) lets Claude work with folders you choose on your computer, so you do not upload files by hand. It runs in a safe isolated space and can only use folders you connect.
- You can pick an update channel: Stable (default) or Latest.

> Choose Stable if you want fewer surprises.

!> Only connect folders and extensions you trust. Do not connect folders with passwords or private documents.

## Remember

Download only from the official page. Fake download sites exist.`,
    ur: `## Desktop app kyun use karein?

Yeh wahi Claude hai, bas apni alag window mein. Isme kuch extra features bhi hain jo browser mein nahi.

## Install ke steps

1. **claude.ai/download** par jayein.
2. Apna system (Windows ya Mac) chunein aur **Download** par click karein.
3. Download hui file kholein aur install mukammal karein.
4. Start menu (Windows) ya Applications folder (Mac) se Claude kholein.
5. Apne account se sign in karein.

## Zaroorat

- Mac: macOS 13 (Ventura) ya naya.
- Windows: Windows 10 ya naya.

## Extra kya milta hai?

- **Desktop extensions** Claude ko local apps aur data se jorti hain. Settings mein Desktop app wala hissa dekhein.
- **Cowork** (paid plans) Claude ko aapke chune hue folders par kaam karne deta hai, files haath se upload nahi karni parti. Yeh alag mehfooz jagah mein chalta hai aur sirf wohi folders use karta hai jo aap connect karein.
- Update channel chun sakte hain: Stable (default) ya Latest.

> Kam masle chahiye to Stable rakhein.

!> Sirf wohi folders aur extensions connect karein jin par bharosa ho. Password ya private documents wale folder connect na karein.

## Yaad rakhein

Download sirf official page se karein. Fake download sites bhi hoti hain.`,
    tryIt: 'I use Windows. Give me a checklist of 5 folders-on-my-computer tasks that an AI assistant can help with safely, and 3 things I should never let it touch.',
    quiz: [
      Q('Where do you download the desktop app?', 'Desktop app kahan se download karte hain?', [['Any random website', 'Koi bhi random website'], ['claude.ai/download', 'claude.ai/download'], ['A WhatsApp link', 'WhatsApp ka link']], 1, 'Always use the official page.', 'Hamesha official page use karein.'),
      Q('Which Windows version is needed?', 'Kaun sa Windows chahiye?', [['Windows 7', 'Windows 7'], ['Windows 10 or newer', 'Windows 10 ya naya'], ['Only Windows 11', 'Sirf Windows 11']], 1, 'The help page lists Windows 10 or higher.', 'Help page par Windows 10 ya us se upar likha hai.'),
    ],
    sources: ['https://support.claude.com/en/articles/10065433-installing-claude-desktop', 'https://claude.ai/download'],
  }),
  mk({
    id: 'claude-projects', track: 'claude', minutes: 4, level: 'beginner',
    title: ['Projects and project knowledge', 'Projects aur project knowledge'],
    summary: ['Keep files and instructions in one place so you do not paste them again.', 'Files aur instructions ek jagah rakhein taake dobara paste na karna paray.'],
    en: `## What is a Project?

A Project is a folder for one topic. It holds chats, files (knowledge) and instructions. Every chat inside it can use them.

Projects are available to all users. Free accounts can make up to five.

## Create a Project

1. Open **Projects** in the left panel (or go to claude.ai/projects).
2. Click **New Project**.
3. Type a name and short description. Claude cannot see these.
4. Open the project. On the right, use the **+** button in the knowledge area to add documents, text or code.
5. Click **Set project instructions** and write how Claude should behave. Save.

## Good instructions

- Who you are and what the project is for.
- Language and tone ("Reply in simple English").
- Length ("Max 150 words").

> Chats inside a project do not share memory with each other. Put important facts in the knowledge or instructions.

> Reused project files count less against your limit, and this saves usage. The saving can end after a long break.

!> Do not upload files with other people's private data unless you have permission.

## Idea

Make one Project per client, subject or job. Then new chats start ready.`,
    ur: `## Project kya hai?

Project ek topic ka folder hai. Isme chats, files (knowledge) aur instructions hote hain. Is ke andar har chat unhein use kar sakti hai.

Projects sab users ke liye hain. Free account par paanch tak bana sakte hain.

## Project banayein

1. Left panel mein **Projects** kholein (ya claude.ai/projects).
2. **New Project** par click karein.
3. Naam aur chhoti description likhein. Claude yeh nahi dekhta.
4. Project kholein. Right taraf knowledge wale hisse mein **+** se documents, text ya code add karein.
5. **Set project instructions** par click karke likhein ke Claude kaisa jawab de. Save karein.

## Achhe instructions

- Aap kaun hain aur project kis liye hai.
- Zabaan aur andaaz ("Simple English mein jawab do").
- Lambai ("Zyada se zyada 150 words").

> Project ki alag chats ek doosre ki memory share nahi karteen. Zaroori baatein knowledge ya instructions mein rakhein.

> Dobara use hone wali project files limit se kam count hoti hain, is se usage bachta hai. Lambe break ke baad yeh bachat khatam ho sakti hai.

!> Doosron ka private data upload na karein jab tak ijazat na ho.

## Idea

Har client, subject ya job ke liye ek Project banayein. Phir nayi chat tayyar mile gi.`,
    tryIt: 'Help me write short project instructions for a Claude Project called "{{project name}}". My goal is {{goal}}. Make them under 120 words.',
    quiz: [
      Q('How many projects can a free account create?', 'Free account kitne projects bana sakta hai?', [['1', '1'], ['5', '5'], ['Unlimited', 'Be-hisaab']], 1, 'The help page says free users can create up to five.', 'Help page ke mutabiq free users paanch tak bana sakte hain.'),
      Q('Where should important facts go?', 'Zaroori baatein kahan rakhein?', [['Only in one old chat', 'Sirf ek purani chat mein'], ['In project knowledge or instructions', 'Project knowledge ya instructions mein'], ['Nowhere', 'Kahin nahi']], 1, 'Chats in a project do not share context unless it is in knowledge.', 'Project ki chats context share nahi karteen, jab tak knowledge mein na ho.'),
    ],
    sources: ['https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects'],
  }),
  mk({
    id: 'claude-styles-memory-preferences', track: 'claude', minutes: 4, level: 'beginner',
    title: ['Styles, memory and custom instructions', 'Styles, memory aur custom instructions'],
    summary: ['Tell Claude once how you like answers, so you stop repeating yourself.', 'Claude ko ek baar batayein ke jawab kaisa chahiye, baar baar dohrana na paray.'],
    en: `## Three ways to personalise Claude

1. **Profile preferences (instructions for Claude):** apply to all your chats.
2. **Project instructions:** apply only inside one Project.
3. **Styles and skills:** change tone and format, for example short and formal, or friendly and simple.

## Set profile preferences

1. Click your initials (bottom left) and open **Settings**.
2. Find the section about you or your Claude, and the Instructions box. Menu names can change.
3. Write short rules and save.

Example: "I am a beginner. Use simple English. Give steps as a numbered list. Keep answers under 200 words."

## Memory

Paid plans can use memory and search in past chats, so you do not repeat background. The free plan can also import memory from another AI app, but conversation history cannot be imported. Check Settings to see what is on for your plan, and turn it off if you prefer.

> Shorter instructions work better. Ten clear lines beat one long page.

> Long instructions are read in every chat, so they use tokens each time.

!> Do not put private facts (ID numbers, bank details) in memory or instructions.

## Practice

Write three rules for how you want answers. Test them in a new chat.`,
    ur: `## Claude ko apne mutabiq banane ke teen tareeqe

1. **Profile preferences (instructions for Claude):** aapki saari chats par lagti hain.
2. **Project instructions:** sirf ek Project ke andar lagti hain.
3. **Styles aur skills:** tone aur format badalte hain, jaise chhota aur formal, ya dostana aur saada.

## Profile preferences set karein

1. Neeche left mein apne initials par click karke **Settings** kholein.
2. Apne bare mein / Your Claude wala hissa aur Instructions box dhundein. Menu ke naam badal sakte hain.
3. Chhote rules likhein aur save karein.

Misal: "Main beginner hoon. Simple English use karo. Steps numbered list mein do. Jawab 200 words se kam rakho."

## Memory

Paid plans memory aur purani chats mein search use kar sakte hain, taake background dobara na batana paray. Doosri AI app se memory import bhi ho sakti hai, lekin conversation history import nahi hoti. Settings mein dekhein ke aapke plan par kya on hai, aur chahein to band kar dein.

> Chhote instructions behtar chalte hain. Das saaf lines ek lambay page se behtar hain.

> Lambay instructions har chat mein parhe jate hain, is liye har dafa tokens lagte hain.

!> Private baatein (ID number, bank details) memory ya instructions mein na likhein.

## Mashq

Jawab ke liye teen rules likhein. Nayi chat mein test karein.`,
    tryIt: 'Turn these wishes into 5 short rules I can paste into Claude settings: I am a beginner, I like short answers, I want examples, I do not like jargon, I read on my phone.',
    quiz: [
      Q('Which setting applies to ALL your chats?', 'Kaun si setting saari chats par lagti hai?', [['Project instructions', 'Project instructions'], ['Profile preferences', 'Profile preferences'], ['A single message', 'Ek message']], 1, 'Profile instructions apply to all conversations.', 'Profile instructions saari conversations par lagti hain.'),
      Q('Why keep instructions short?', 'Instructions chhote kyun rakhein?', [['They are read every chat and use tokens', 'Har chat mein parhe jate hain aur tokens lagte hain'], ['Claude cannot read long text', 'Claude lamba text nahi parh sakta'], ['No reason', 'Koi wajah nahi']], 0, 'More text means more tokens each time.', 'Zyada text matlab har dafa zyada tokens.'),
    ],
    sources: ['https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features', 'https://support.claude.com/en/articles/8114491-setting-up-claude-for-the-first-time'],
  }),
  mk({
    id: 'claude-files-artifacts-connectors', track: 'claude', minutes: 4, level: 'beginner',
    title: ['Files, Artifacts and connectors', 'Files, Artifacts aur connectors'],
    summary: ['Upload a file, get a made thing back, and connect other apps.', 'File upload karein, bana hua kaam wapas lein, aur doosri apps connect karein.'],
    en: `## Files

Use the **+** button in the message box to attach files such as PDFs, documents, spreadsheets or images. Then ask a question about them.

> Upload only the pages you need. Big files use a lot of your limit.

## Artifacts

An **Artifact** is something Claude makes for you in a side window: a document, a web page, a small tool, a chart. You can read it, copy it and ask for changes.

Ask clearly: "Make a one-page price list as an artifact. I will edit it later."

## Connectors

Connectors let Claude read from other apps you choose, such as your calendar, email or documents, when you allow it. The list and the setup screens change often, so open **Settings** and look for connectors or integrations.

## Safety rules

!> Connect only what you need. A connected app means Claude can read that data.

!> Files from unknown people can hide instructions. If an answer looks strange after reading a file, stop and check.

!> Do not upload private documents of customers or family.

## Steps to try

1. Open a new chat.
2. Click **+** and attach a short text file.
3. Ask: "Summarise this in 5 bullets."
4. Ask for the answer as an artifact if you want to edit it.`,
    ur: `## Files

Message box ke **+** button se PDF, documents, spreadsheets ya images attach karein. Phir un ke bare mein sawal poochein.

> Sirf zaroori pages upload karein. Bari files aapki limit bohat kharch karti hain.

## Artifacts

**Artifact** woh cheez hai jo Claude side window mein bana ke deta hai: document, web page, chhota tool, chart. Aap isay parh, copy aur badalwa sakte hain.

Saaf kahein: "Ek page ki price list artifact mein banao. Baad mein main edit karoon ga."

## Connectors

Connectors Claude ko un apps se parhne dete hain jo aap chunein, jaise calendar, email ya documents, jab aap ijazat dein. List aur setup screens aksar badalti hain, is liye **Settings** kholein aur connectors ya integrations dhundein.

## Safety rules

!> Sirf wohi connect karein jo zaroori ho. Connected app ka matlab Claude us data ko parh sakta hai.

!> Anjaan logon ki files mein chhupe instructions ho sakte hain. File parhne ke baad jawab ajeeb lage to ruk jayein aur check karein.

!> Customers ya ghar walon ke private documents upload na karein.

## Aazmayein

1. Nayi chat kholein.
2. **+** dabayein aur chhoti text file attach karein.
3. Poochein: "Isay 5 bullets mein summarise karo."
4. Edit karna ho to jawab artifact mein manga lein.`,
    tryIt: 'I will paste a long text next. First, tell me how to ask you for a 5-bullet summary, a one-page artifact version, and a list of questions I should still ask.',
    quiz: [
      Q('What is an Artifact?', 'Artifact kya hai?', [['A virus', 'Ek virus'], ['Something Claude makes in a side window', 'Side window mein Claude ka banaya hua kaam'], ['A paid plan', 'Paid plan']], 1, 'Artifacts are documents, pages or tools Claude creates for you.', 'Artifacts documents, pages ya tools hain jo Claude banata hai.'),
      Q('What is a smart way to upload?', 'Upload ka samajhdar tareeqa?', [['Whole book every time', 'Har dafa poori kitab'], ['Only the pages you need', 'Sirf zaroori pages'], ['Random files', 'Random files']], 1, 'Smaller uploads save limit.', 'Chhote uploads limit bachate hain.'),
    ],
    sources: ['https://support.claude.com/en/articles/9797557-usage-limit-best-practices', 'https://support.claude.com/en/articles/8114491-setting-up-claude-for-the-first-time'],
  }),
  mk({
    id: 'claude-code-install', track: 'claude', minutes: 6, level: 'intermediate',
    title: ['Claude Code: what it is and how to install', 'Claude Code: yeh kya hai aur install kaise karein'],
    summary: ['Install Claude Code on Windows or Mac, log in and run it for the first time.', 'Windows ya Mac par Claude Code install karein, login karein aur pehli dafa chalayein.'],
    en: `## What is Claude Code?

Claude Code is a coding helper that runs in your terminal. It can read your project files, explain them, and change them when you approve.

You need a Claude paid plan (Pro, Max, Ultra, Team or Enterprise), a Claude Console account (API credits), or a supported cloud provider. A free claude.ai account is not in the list.

## Install on Windows (PowerShell)

1. Open **PowerShell**. The prompt starts with PS C:\\.
2. Paste this and press Enter:

§§§
irm https://claude.ai/install.ps1 | iex
§§§

3. Wait. There is no progress bar.
4. Close the window, open a new one, and run §claude --version§. A version number means it worked.

Using CMD instead? The docs give a separate curl command for CMD. Winget also works: §winget install Anthropic.ClaudeCode§.

## Install on Mac

§§§
curl -fsSL https://claude.ai/install.sh | bash
§§§

Then open a new terminal and run §claude --version§.

> Git for Windows is recommended on Windows. Without it Claude Code uses PowerShell.

## First run and login

1. In the terminal, go to your project folder: §cd path\\to\\folder§.
2. Type §claude§ and press Enter.
3. Follow the login prompts. Your browser opens to sign in.
4. Ask: "what does this project do?"

Type §/help§ to see commands. Use §/login§ to switch accounts.

!> If §claude§ is not recognised, the install folder is not in your PATH. Open a new terminal first, then check the official troubleshooting page.`,
    ur: `## Claude Code kya hai?

Claude Code coding madadgar hai jo aapke terminal mein chalta hai. Yeh aapke project ki files parh sakta hai, samjha sakta hai, aur aapki manzoori par badal bhi sakta hai.

Aapko Claude paid plan (Pro, Max, Ultra, Team ya Enterprise), Claude Console account (API credits) ya supported cloud provider chahiye. Free claude.ai account list mein nahi hai.

## Windows par install (PowerShell)

1. **PowerShell** kholein. Prompt PS C:\\ se shuru hota hai.
2. Yeh paste karke Enter dabayein:

§§§
irm https://claude.ai/install.ps1 | iex
§§§

3. Intezar karein. Progress bar nahi aata.
4. Window band karke nayi kholein aur §claude --version§ chalayein. Version number aaye to kaam ho gaya.

CMD use kar rahe hain? Docs mein CMD ke liye alag curl command hai. Winget bhi chalta hai: §winget install Anthropic.ClaudeCode§.

## Mac par install

§§§
curl -fsSL https://claude.ai/install.sh | bash
§§§

Phir naya terminal kholein aur §claude --version§ chalayein.

> Windows par Git for Windows ka mashwara diya gaya hai. Uske baghair Claude Code PowerShell use karta hai.

## Pehli dafa chalana aur login

1. Terminal mein apne project folder mein jayein: §cd path\\to\\folder§.
2. §claude§ likhein aur Enter dabayein.
3. Login ke prompts follow karein. Browser sign in ke liye khulta hai.
4. Poochein: "what does this project do?"

§/help§ se commands dekhein. Account badalne ke liye §/login§.

!> Agar §claude§ pehchana na jaye to install folder PATH mein nahi hai. Pehle naya terminal kholein, phir official troubleshooting page dekhein.`,
    tryIt: 'I just installed Claude Code. Give me a 5-step first-day plan to learn it safely on a small test folder, with one command to try at each step.',
    quiz: [
      Q('How do you check the install worked?', 'Install theek hua ya nahi kaise dekhein?', [['Run claude --version', 'claude --version chalayein'], ['Restart the phone', 'Phone restart karein'], ['Open Word', 'Word kholein']], 0, 'A working install prints a version number.', 'Theek install version number dikhata hai.'),
      Q('Which shell runs the Windows PowerShell install line?', 'Windows wali install line kahan chalti hai?', [['PowerShell', 'PowerShell'], ['Excel', 'Excel'], ['Browser address bar', 'Browser address bar']], 0, 'The irm ... | iex line is for PowerShell.', 'irm ... | iex line PowerShell ke liye hai.'),
    ],
    sources: ['https://code.claude.com/docs/en/quickstart'],
  }),
  mk({
    id: 'claude-code-daily', track: 'claude', minutes: 6, level: 'intermediate',
    title: ['Claude Code daily use and good habits', 'Claude Code rozana use aur achhi aadatein'],
    summary: ['CLAUDE.md, plan mode, /clear, /compact, permissions and safe habits.', 'CLAUDE.md, plan mode, /clear, /compact, permissions aur mehfooz aadatein.'],
    en: `## A simple daily routine

1. Open your project folder in a terminal and run §claude§.
2. Ask for a small clear task with exact file names.
3. Read what Claude plans to change before you approve it.
4. Check the result (run the app or tests).
5. Use §/clear§ when you start a new task.

## CLAUDE.md

§CLAUDE.md§ is a short file in your project. Claude reads it at the start of every session. Put project rules there: how to run tests, coding style, things never to touch. Keep it short, because it is read every session. Typing §/init§ can help you create a starting file.

## Plan mode and permissions

Press **Shift+Tab** to cycle permission modes. One of them is plan mode, where Claude thinks and shows a plan without editing. Use it for big changes. The permission mode decides what Claude may do without asking you.

## Keeping context clean

- §/clear§ starts a fresh conversation. You can come back with §/resume§.
- §/compact§ shortens the old conversation to a summary.
- Claude also compacts automatically before the context fills.

## Good habits

- One task per session.
- Give exact paths: "fix the bug in src/login.ts".
- Make a copy or use Git before big changes.

!> Do not approve commands you do not understand. Never let it read your secret files or keys.

> Ask "what could go wrong?" before a big change.`,
    ur: `## Rozana ka aasaan routine

1. Terminal mein project folder kholein aur §claude§ chalayein.
2. Chhota saaf kaam maangein aur file ke exact naam dein.
3. Manzoori se pehle parhein ke Claude kya badalne wala hai.
4. Nateeja check karein (app ya tests chalayein).
5. Naya kaam shuru karte waqt §/clear§ use karein.

## CLAUDE.md

§CLAUDE.md§ aapke project ki chhoti file hai. Claude har session ke shuru mein isay parhta hai. Project ke rules yahan likhein: tests kaise chalte hain, coding style, kin cheezon ko haath nahi lagana. Chhoti rakhein kyun ke har session mein parhi jati hai. §/init§ likhne se shuruati file banane mein madad mil sakti hai.

## Plan mode aur permissions

**Shift+Tab** dabane se permission modes badalte hain. Inme se ek plan mode hai, jahan Claude edit kiye baghair plan dikhata hai. Bari tabdeeliyon ke liye use karein. Permission mode tay karta hai ke Claude baghair poochay kya kar sakta hai.

## Context saaf rakhna

- §/clear§ nayi conversation shuru karta hai. Wapas jane ke liye §/resume§.
- §/compact§ purani conversation ko summary bana deta hai.
- Context bharne se pehle Claude khud bhi compact karta hai.

## Achhi aadatein

- Ek session mein ek kaam.
- Exact path dein: "src/login.ts ka bug theek karo".
- Bari tabdeeli se pehle copy ya Git use karein.

!> Aisi command manzoor na karein jo samajh na aaye. Apni secret files ya keys kabhi na parhne dein.

> Bari tabdeeli se pehle poochein: "kya galat ho sakta hai?"`,
    tryIt: 'Write a short CLAUDE.md for a small {{type of}} project. Include: how to run it, how to test it, 3 coding rules, and 2 things never to change. Max 15 lines.',
    quiz: [
      Q('What does /clear do?', '/clear kya karta hai?', [['Deletes your project', 'Project delete karta hai'], ['Starts a fresh conversation', 'Nayi conversation shuru karta hai'], ['Logs you out', 'Logout karta hai']], 1, '/clear starts a new conversation; /resume can bring back the old one.', '/clear nayi conversation shuru karta hai; /resume purani wapas la sakta hai.'),
      Q('Why keep CLAUDE.md short?', 'CLAUDE.md chhoti kyun rakhein?', [['It is read every session', 'Har session mein parhi jati hai'], ['Files cannot be long', 'Files lambi nahi ho sakteen'], ['It is secret', 'Yeh secret hai']], 0, 'Every extra line costs tokens in every session.', 'Har extra line har session mein tokens leti hai.'),
    ],
    sources: ['https://code.claude.com/docs/en/quickstart', 'https://code.claude.com/docs/en/best-practices'],
  }),
  mk({
    id: 'claude-api-key-first-request', track: 'claude', minutes: 6, level: 'intermediate',
    title: ['Claude API key: sign-up, billing and first request', 'Claude API key: sign-up, billing aur pehli request'],
    summary: ['Make a Console account, create a secret key and send one request with curl.', 'Console account banayein, secret key banayein aur curl se ek request bhejein.'],
    en: `## What is the API?

The API lets your own app or script talk to Claude. You pay for what you use (tokens). It is separate from the claude.ai chat plan.

## Steps

1. Open **platform.claude.com** and sign up for a Claude Console account.
2. Add billing or credits in the Console. The screen names can change, so look for Billing.
3. Open the API keys area and click create key. Give it a name.
4. Copy the key once and save it in a safe place. It starts with §sk-ant-§.
5. Set it as an environment variable. On Mac or Linux: §export ANTHROPIC_API_KEY="your key"§.

## First request with curl

§§§
curl https://api.anthropic.com/v1/messages \\
  -H "content-type: application/json" \\
  -H "x-api-key: $ANTHROPIC_API_KEY" \\
  -H "anthropic-version: 2026-10-21" \\
  -d '{"model": "claude-sonnet-5-6", "max_tokens": 300, "messages": [{"role": "user", "content": "Say hello in one line"}]}'
§§§

The answer is JSON. The reply text is inside content, and §usage§ shows the tokens used. On Windows, curl lines may need small changes in PowerShell, or use WSL.

> Start with a small §max_tokens§ so a mistake costs little.

## Keep the key secret

!> Treat the key like a password. Never post it in chats, videos, screenshots, GitHub or inside a phone app.

!> If a key leaks, delete it in the Console and make a new one.

- Use a separate key for each project.
- Set a spending limit if the Console offers one.`,
    ur: `## API kya hai?

API aapki apni app ya script ko Claude se baat karne deti hai. Aap jitna use karein (tokens) utna pay karte hain. Yeh claude.ai chat plan se alag hai.

## Steps

1. **platform.claude.com** kholein aur Claude Console account banayein.
2. Console mein billing ya credits add karein. Screen ke naam badal sakte hain, Billing dhundein.
3. API keys wala hissa kholein aur create key par click karein. Naam dein.
4. Key sirf ek dafa copy karke mehfooz jagah rakhein. Yeh §sk-ant-§ se shuru hoti hai.
5. Isay environment variable bana dein. Mac ya Linux par: §export ANTHROPIC_API_KEY="your key"§.

## curl se pehli request

§§§
curl https://api.anthropic.com/v1/messages \\
  -H "content-type: application/json" \\
  -H "x-api-key: $ANTHROPIC_API_KEY" \\
  -H "anthropic-version: 2026-10-21" \\
  -d '{"model": "claude-sonnet-5-6", "max_tokens": 300, "messages": [{"role": "user", "content": "Say hello in one line"}]}'
§§§

Jawab JSON mein aata hai. Reply ka text content ke andar hota hai aur §usage§ istemal hue tokens dikhata hai. Windows PowerShell mein curl line mein chhoti tabdeeli ho sakti hai, ya WSL use karein.

> Chhota §max_tokens§ rakhein taake ghalti sasti paray.

## Key ko secret rakhein

!> Key ko password ki tarah samjhein. Chat, video, screenshot, GitHub ya phone app mein kabhi na daalein.

!> Key leak ho jaye to Console mein delete karke nayi bana lein.

- Har project ki alag key rakhein.
- Agar Console spending limit de to laga dein.`,
    tryIt: 'Explain what each part of this API request does in simple words: URL, headers, model, max_tokens, messages. Then tell me what the usage field shows.',
    quiz: [
      Q('Where should an API key live?', 'API key kahan rakhni chahiye?', [['In a public post', 'Public post mein'], ['In a safe place or environment variable', 'Mehfooz jagah ya environment variable mein'], ['In a screenshot', 'Screenshot mein']], 1, 'Keys are secrets, like passwords.', 'Keys password ki tarah secret hoti hain.'),
      Q('What does max_tokens limit?', 'max_tokens kya limit karta hai?', [['Length of the answer', 'Jawab ki lambai'], ['Your internet speed', 'Internet speed'], ['Your age', 'Aapki umar']], 0, 'It caps output tokens, which also caps cost.', 'Yeh output tokens cap karta hai, is se cost bhi cap hoti hai.'),
    ],
    sources: ['https://platform.claude.com/docs/en/get-started', 'https://platform.claude.com/docs/en/get-api-key'],
  }),
  mk({
    id: 'claude-which-model', track: 'claude', minutes: 5, level: 'beginner',
    title: ['Which Claude model should you choose?', 'Kaun sa Claude model chunein?'],
    summary: ['Fable, Opus, Sonnet and Haiku: strength, price and when to use each.', 'Fable, Opus, Sonnet aur Haiku: taqat, qeemat aur kab kaun sa.'],
    en: `## The idea

A bigger model is smarter but costs more and uses your limit faster. A smaller model is faster and cheaper. Use the smallest one that does the job well.

## Models and API prices (Dec 2026, per million tokens)

- **Claude Fable 5.2** (§claude-fable-5-2§): $8 input, $40 output.
- **Claude Opus 5.6** (§claude-opus-5-6§): $4 input, $20 output.
- **Claude Sonnet 5.6** (§claude-sonnet-5-6§): $2 input, $10 output.
- **Claude Haiku 5.5** (§claude-haiku-5-5§): $0.10 input, $0.50 output (for prompts up to 100K tokens).

## Simple guide

- **Haiku:** quick simple jobs: sorting, short replies, labels, translations of small text.
- **Sonnet:** your daily choice for writing, coding and analysis.
- **Opus:** harder problems that need more careful thinking.
- **Fable:** the most demanding work. Try it only when a cheaper model fails.

## How to choose

1. Start with Sonnet.
2. If answers are too weak, go up one step.
3. If answers are already good and the job is easy, try Haiku.

> Prices change. Check the official models page before you plan a budget.

> In claude.ai you pick the model in the chat box. Which models you can use depends on your plan.

!> A new tokenizer can make the same text about 30% more tokens than older models. Test your own text.`,
    ur: `## Asal baat

Bara model zyada samajhdar hai lekin mehnga hai aur limit jaldi khatam karta hai. Chhota model tez aur sasta hai. Jo sab se chhota kaam theek kare wohi use karein.

## Models aur API prices (Dec 2026, har million tokens par)

- **Claude Fable 5.2** (§claude-fable-5-2§): $8 input, $40 output.
- **Claude Opus 5.6** (§claude-opus-5-6§): $4 input, $20 output.
- **Claude Sonnet 5.6** (§claude-sonnet-5-6§): $2 input, $10 output.
- **Claude Haiku 5.5** (§claude-haiku-5-5§): $0.10 input, $0.50 output (100K tokens tak ke prompts ke liye).

## Aasaan rehnumai

- **Haiku:** tez saade kaam: sorting, chhote jawab, labels, chhoti text ka tarjuma.
- **Sonnet:** rozana ka intikhab: writing, coding, analysis.
- **Opus:** mushkil masle jinhein ghaur se sochna ho.
- **Fable:** sab se mushkil kaam. Tab try karein jab sasta model fail ho.

## Chunne ka tareeqa

1. Sonnet se shuru karein.
2. Jawab kamzor hon to ek darja upar jayein.
3. Jawab pehle hi achhe hon aur kaam aasaan ho to Haiku try karein.

> Prices badalti rehti hain. Budget banane se pehle official models page dekhein.

> claude.ai mein model chat box se chunte hain. Kaun se models milte hain, yeh aapke plan par hai.

!> Naya tokenizer wohi text taqreeban 30% zyada tokens mein badal sakta hai. Apni text par test karein.`,
    tryIt: 'I have these jobs: {{list 4 jobs}}. For each one, tell me whether a small, medium or large AI model is enough, and why. Keep each answer to one line.',
    quiz: [
      Q('Which model is cheapest?', 'Sab se sasta model kaun sa hai?', [['Fable 5.2', 'Fable 5.2'], ['Sonnet 5.6', 'Sonnet 5.6'], ['Haiku 5.5', 'Haiku 5.5']], 2, 'Haiku is $0.10 input / $0.50 output per million tokens.', 'Haiku $0.10 input / $0.50 output per million tokens hai.'),
      Q('Which model do you try first for daily work?', 'Rozana kaam ke liye pehle kaun sa?', [['Always the biggest', 'Hamesha sab se bara'], ['Sonnet, then move up or down', 'Sonnet, phir upar ya neeche'], ['Random', 'Random']], 1, 'Start in the middle and adjust.', 'Beech se shuru karke adjust karein.'),
    ],
    sources: ['https://platform.claude.com/docs/en/models/overview', 'https://platform.claude.com/docs/en/about-claude/pricing'],
  }),

  // ───────────────────────── TOKENS ─────────────────────────
  mk({
    id: 'tokens-why-limits-run-out', track: 'tokens', minutes: 4, level: 'beginner',
    title: ['Why your limit runs out', 'Aapki limit kyun khatam ho jati hai'],
    summary: ['Long chats make Claude re-read everything, so each new message costs more.', 'Lambi chat mein Claude sab kuch dobara parhta hai, is liye har naya message mehnga hota hai.'],
    en: `## What is a token?

A token is a small piece of text, a word or part of a word. AI reads and writes in tokens. You pay for tokens (API) or you use up a limit (apps).

## The big secret

A chat model does not remember by itself. With every new message, the whole chat so far is sent again: your old questions, its old answers, files, everything. So:

- Message 1 reads a little.
- Message 20 reads message 1 to 19 again, plus the new one.

A long chat gets more costly with every turn.

## What else uses limit?

- Big file uploads.
- Long answers.
- Tools such as web search.
- Bigger models and extra thinking.
- Artifacts and multi-step tasks.

On free plans the limit resets about every five hours. Paid plans have a session limit and a weekly limit, and you can see progress in Settings, Usage.

> Short chat, small files, small model: the simple formula to last longer.

!> Repeating "continue" or "try again" many times in one huge chat is the fastest way to burn your limit.

## Exercise

Count how many messages your longest chat has. Next time, start a new chat at about 10 messages.`,
    ur: `## Token kya hai?

Token text ka chhota hissa hai, ek lafz ya lafz ka hissa. AI tokens mein parhta aur likhta hai. API mein tokens ka paisa dete hain, apps mein limit kharch hoti hai.

## Bara raaz

Chat model khud yaad nahi rakhta. Har naye message ke saath ab tak ki poori chat dobara bheji jati hai: purane sawal, purane jawab, files, sab kuch. Is liye:

- Message 1 thora sa parhta hai.
- Message 20 message 1 se 19 dobara parhta hai, aur naya bhi.

Lambi chat har baar mehngi hoti jati hai.

## Aur kya limit khata hai?

- Bari file uploads.
- Lambay jawab.
- Tools jaise web search.
- Bare models aur extra thinking.
- Artifacts aur multi-step kaam.

Free plan ki limit taqreeban har paanch ghante baad reset hoti hai. Paid plans mein session limit aur weekly limit hoti hai, progress Settings, Usage mein dekhein.

> Chhoti chat, chhoti files, chhota model: limit lambi chalane ka aasaan formula.

!> Ek bari chat mein baar baar "continue" ya "try again" likhna limit jalane ka sab se tez tareeqa hai.

## Mashq

Apni sab se lambi chat ke messages ginein. Agli dafa 10 messages ke qareeb nayi chat shuru karein.`,
    tryIt: 'Explain with a simple example why a 30-message chat costs much more than ten 3-message chats. Use numbers and keep it under 120 words.',
    quiz: [
      Q('Why do long chats cost more?', 'Lambi chats mehngi kyun hoti hain?', [['The whole chat is re-read each message', 'Har message par poori chat dobara parhi jati hai'], ['The internet is slower', 'Internet slow hota hai'], ['Claude gets tired', 'Claude thak jata hai']], 0, 'History is sent again every turn.', 'History har turn par dobara bheji jati hai.'),
      Q('What is a token?', 'Token kya hai?', [['A coin', 'Ek sikka'], ['A small piece of text', 'Text ka chhota hissa'], ['A password', 'Password']], 1, 'Tokens are pieces of words.', 'Tokens lafzon ke tukray hain.'),
    ],
    sources: ['https://support.claude.com/en/articles/9797557-usage-limit-best-practices'],
  }),
  mk({
    id: 'tokens-save-claude-chat', track: 'tokens', minutes: 4, level: 'beginner',
    title: ['Save tokens in Claude chat', 'Claude chat mein tokens bachayein'],
    summary: ['Seven habits that make your limit last longer.', 'Saat aadatein jo limit lambi chalati hain.'],
    en: `## Seven habits

1. **New chat for each topic.** Do not mix cooking, coding and homework in one chat.
2. **Edit your message instead of sending a follow-up.** If the answer missed the point, edit your earlier message and resend. The wrong answer is removed from the history, so it is not re-read.
3. **Use Projects.** Put repeated files and rules in a Project instead of pasting them every time. Reused project content counts less against your limit.
4. **Combine questions.** Ask three related things in one message, not three messages.
5. **Ask for short answers.** Say "max 100 words" or "only the final answer".
6. **Upload only the pages you need.** Cut a 200-page PDF to the 10 pages that matter.
7. **Choose the right model.** Do not use the biggest one for easy jobs.

## Give full details at once

A clear first message means fewer back-and-forth rounds. Say what you want, who it is for, and the format.

> Phrases like "as mentioned earlier" let you refer back without repeating text.

> The project saving can end after a long break, because the cache expires.

!> Turn off extra tools you do not need (like web search) for simple questions.

## Tracking

On paid plans open Settings, Usage to see your session and weekly progress.`,
    ur: `## Saat aadatein

1. **Har topic ki nayi chat.** Khana, coding aur homework ek chat mein na milayein.
2. **Follow-up ke bajaye apna message edit karein.** Jawab ghalat ho to purana message edit karke dobara bhejein. Ghalat jawab history se nikal jata hai, dobara nahi parha jata.
3. **Projects use karein.** Baar baar wali files aur rules Project mein rakhein, har dafa paste na karein. Dobara use hone wala project content limit se kam count hota hai.
4. **Sawal jama karein.** Teen related baatein ek message mein poochein, teen messages mein nahi.
5. **Chhote jawab maangein.** "Max 100 words" ya "sirf final jawab" likhein.
6. **Sirf zaroori pages upload karein.** 200 page ki PDF se 10 zaroori pages kaat lein.
7. **Sahi model chunein.** Aasaan kaam ke liye sab se bara model na lagayein.

## Poori detail ek saath dein

Saaf pehla message matlab kam baar-baar ke rounds. Batayein kya chahiye, kis ke liye hai, aur format kya ho.

> "As mentioned earlier" jaise lafz se text dohraye baghair pichli baat ka hawala de sakte hain.

> Lambe break ke baad project ki bachat khatam ho sakti hai, kyun ke cache expire ho jata hai.

!> Aasaan sawal ke liye extra tools (jaise web search) band rakhein.

## Nigrani

Paid plans mein Settings, Usage mein session aur weekly progress dekhein.`,
    tryIt: 'Rewrite this messy request into one clear message with all details, under 80 words: {{paste your request}}',
    quiz: [
      Q('Answer missed the point. Best move?', 'Jawab theek nahi aaya. Behtar kya hai?', [['Send 5 follow-ups', '5 follow-ups bhejein'], ['Edit your earlier message and resend', 'Purana message edit karke dobara bhejein'], ['Delete the app', 'App delete karein']], 1, 'Editing removes the wrong turn from history.', 'Edit karne se ghalat turn history se nikal jata hai.'),
      Q('Where do repeated files belong?', 'Baar baar wali files kahan rakhein?', [['Pasted every time', 'Har dafa paste'], ['In a Project', 'Project mein'], ['In a new chat each time', 'Har dafa nayi chat mein']], 1, 'Projects reuse content and it counts less.', 'Projects content dobara use karte hain aur kam count hota hai.'),
    ],
    sources: ['https://support.claude.com/en/articles/9797557-usage-limit-best-practices', 'https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects'],
  }),
  mk({
    id: 'tokens-save-claude-code', track: 'tokens', minutes: 4, level: 'intermediate',
    title: ['Save tokens in Claude Code', 'Claude Code mein tokens bachayein'],
    summary: ['Clean context, short CLAUDE.md, exact paths and the right model.', 'Saaf context, chhoti CLAUDE.md, exact paths aur sahi model.'],
    en: `## Why Claude Code can use a lot

Claude Code reads files, runs commands and keeps the whole session in context. Every step adds text, and the next step reads it all again.

## Habits that save tokens

1. **/clear between tasks.** A new task should start with a clean conversation.
2. **/compact for long sessions.** It turns old history into a short summary. Claude also compacts automatically before the context fills.
3. **Keep CLAUDE.md short.** It is read every session. Only the rules that matter.
4. **Use a smaller model for simple work.** Typos, renames and small edits do not need the biggest model. Use the model command inside Claude Code to switch.
5. **Give exact file paths.** "Fix the date bug in src/utils/date.ts" is cheaper than "find the date bug somewhere".
6. **Avoid huge logs.** Do not paste 5,000 lines of errors. Paste the first error and the few lines around it, or ask Claude to read only the end of the log.
7. **One task, one session.** Mixed tasks fill the context.
8. **Plan first for big jobs.** A short plan avoids a long wrong attempt.

> Ask: "Reply with only what changed, no long explanation."

> Check usage regularly if your plan shows it, so no surprise.

!> If you use an API key with Claude Code, you pay per token. Keep an eye on the Console usage page.

## Quick test

Next session, run §/clear§ before every new task and compare how long your limit lasts.`,
    ur: `## Claude Code zyada kyun kharch karta hai

Claude Code files parhta hai, commands chalata hai aur poori session context mein rakhta hai. Har step text barhata hai aur agla step sab dobara parhta hai.

## Tokens bachane ki aadatein

1. **Kaamon ke beech /clear.** Naya kaam saaf conversation se shuru karein.
2. **Lambi session mein /compact.** Yeh purani history ki chhoti summary bana deta hai. Context bharne se pehle Claude khud bhi compact karta hai.
3. **CLAUDE.md chhoti rakhein.** Har session mein parhi jati hai. Sirf zaroori rules.
4. **Aasaan kaam ke liye chhota model.** Typo, rename aur chhoti edits ko sab se bara model nahi chahiye. Claude Code ke andar model command se badlein.
5. **Exact file path dein.** "src/utils/date.ts ka date bug theek karo" "kahin date bug dhundo" se sasta hai.
6. **Bare logs se bachein.** 5,000 lines ke errors paste na karein. Pehla error aur uske aas paas ki lines dein, ya kahein ke log ka sirf aakhri hissa parhe.
7. **Ek kaam, ek session.** Mili jali baatein context bhar deti hain.
8. **Bare kaam se pehle plan.** Chhota plan lambi ghalat koshish se bachata hai.

> Kahein: "Sirf batao kya badla, lambi wazahat nahi."

> Agar plan usage dikhata hai to baar baar check karein, taake hairat na ho.

!> Claude Code ke saath API key use karein to har token ka paisa lagta hai. Console ka usage page dekhte rahein.

## Chhota test

Agli session mein har naye kaam se pehle §/clear§ chalayein aur dekhein limit kitni der chalti hai.`,
    tryIt: 'Here is a long error log: {{paste}}. Show me which 10 lines matter most and explain what to send to Claude Code instead of the whole log.',
    quiz: [
      Q('What does /compact do?', '/compact kya karta hai?', [['Summarises old history', 'Purani history ki summary banata hai'], ['Deletes files', 'Files delete karta hai'], ['Updates Windows', 'Windows update karta hai']], 0, 'It shortens history to a summary.', 'Yeh history ko summary mein chhota karta hai.'),
      Q('Which request is cheaper?', 'Kaun si request sasti hai?', [['Fix the bug somewhere', 'Kahin ka bug theek karo'], ['Fix the date bug in src/utils/date.ts', 'src/utils/date.ts ka date bug theek karo'], ['Check the whole computer', 'Poora computer check karo']], 1, 'Exact paths save searching.', 'Exact path dhundne ka kharch bachata hai.'),
    ],
    sources: ['https://code.claude.com/docs/en/best-practices', 'https://code.claude.com/docs/en/quickstart'],
  }),
  mk({
    id: 'tokens-save-money-api', track: 'tokens', minutes: 7, level: 'intermediate',
    title: ['Save money on the API, with a cost example', 'API par paisa bachayein, cost ki misal ke saath'],
    summary: ['Model choice, prompt caching, Batch, max_tokens and counting first.', 'Model ka intikhab, prompt caching, Batch, max_tokens aur pehle ginti.'],
    en: `## Five ways to cut cost

1. **Pick the right model.** Haiku 5.5 costs $0.10 in / $0.50 out per million tokens; Sonnet 5.6 costs $2 / $10. That is 20 times cheaper for easy jobs.
2. **Prompt caching.** If many requests start with the same long text (rules, a document), cached reads cost far less: about 0.1x of input price, and about 0.05x on Opus and Sonnet 5.5 and newer. Writing to the cache costs a bit more the first time.
3. **Batch API.** For jobs that can wait, Batch is 50% off.
4. **Set max_tokens.** It caps the length of the answer, so a runaway reply cannot cost much.
5. **Count tokens first.** Use the token counting feature in the docs to check size before you send a big job.

## Worked example

Job: 1,000 requests. Each has 10,000 input tokens and 1,000 output tokens.

**Sonnet 5.6** ($2 in / $10 out):
- Input per request: 10,000 / 1,000,000 x $2 = $0.02
- Output per request: 1,000 / 1,000,000 x $10 = $0.01
- Per request $0.03, so 1,000 requests = **$30**.

**Same job in Batch (50% off):** **$15**.

**Same job on Haiku 5.5** ($0.10 / $0.50): $0.001 + $0.0005 = $0.0015, so 1,000 requests = **$1.50**.

**Sonnet with caching:** if 8,000 of the 10,000 input tokens are the same each time and read from cache at 0.05x: cached part = 8,000 / 1,000,000 x $2 x 0.05 = $0.0008; fresh input 2,000 tokens = $0.004; output $0.01. About $0.0148 per request, so about **$14.80** (plus a small first-time cache write cost).

> Always test quality on 10 examples before moving a whole job to a cheaper model.

!> The newer Claude tokenizer can make about 30% more tokens for the same text. Count with the model you will really use.`,
    ur: `## Cost kam karne ke paanch tareeqe

1. **Sahi model chunein.** Haiku 5.5 $0.10 in / $0.50 out per million tokens hai; Sonnet 5.6 $2 / $10. Aasaan kaamon ke liye 20 guna sasta.
2. **Prompt caching.** Agar bohat si requests ek hi lambay text (rules, document) se shuru hoti hain to cached parhna bohat sasta hai: input price ka taqreeban 0.1x, aur Opus aur Sonnet 5.5 ya naye par taqreeban 0.05x. Cache mein likhna pehli dafa thora mehnga hota hai.
3. **Batch API.** Jo kaam intezar kar sakte hain un par Batch 50% off hai.
4. **max_tokens set karein.** Yeh jawab ki lambai cap karta hai, is liye be-qaboo reply zyada kharch nahi karta.
5. **Pehle tokens ginein.** Bara kaam bhejne se pehle docs ka token counting feature use karein.

## Misal ke saath hisaab

Kaam: 1,000 requests. Har ek mein 10,000 input tokens aur 1,000 output tokens.

**Sonnet 5.6** ($2 in / $10 out):
- Har request ka input: 10,000 / 1,000,000 x $2 = $0.02
- Har request ka output: 1,000 / 1,000,000 x $10 = $0.01
- Ek request $0.03, yani 1,000 requests = **$30**.

**Wahi kaam Batch mein (50% off):** **$15**.

**Wahi kaam Haiku 5.5 par** ($0.10 / $0.50): $0.001 + $0.0005 = $0.0015, yani 1,000 requests = **$1.50**.

**Sonnet caching ke saath:** agar 10,000 input tokens mein se 8,000 har dafa wahi hon aur cache se 0.05x par parhe jayein: cached hissa = 8,000 / 1,000,000 x $2 x 0.05 = $0.0008; naye 2,000 tokens = $0.004; output $0.01. Taqreeban $0.0148 per request, yani taqreeban **$14.80** (aur pehli dafa cache likhne ka chhota extra kharch).

> Poora kaam sasts model par dalne se pehle 10 misalon par quality test karein.

!> Naya Claude tokenizer wohi text par taqreeban 30% zyada tokens bana sakta hai. Jo model asal mein use karna hai usi se ginein.`,
    tryIt: 'My job: {{describe job}}, about {{number}} requests a day, each with about {{input tokens}} input tokens and {{output tokens}} output tokens. Calculate the cost on Haiku ($0.10/$0.50 per MTok) and Sonnet ($2/$10 per MTok), per day and per month. Show the math.',
    quiz: [
      Q('Batch API gives how much off?', 'Batch API par kitna off milta hai?', [['10%', '10%'], ['50%', '50%'], ['90%', '90%']], 1, 'Batch is 50% off for jobs that can wait.', 'Jo kaam intezar kar sakein un par Batch 50% off hai.'),
      Q('In the example, Sonnet costs how much per request (no caching)?', 'Misal mein Sonnet ek request par kitna leta hai (caching ke baghair)?', [['$0.03', '$0.03'], ['$3', '$3'], ['$0.0015', '$0.0015']], 0, '$0.02 input plus $0.01 output.', '$0.02 input aur $0.01 output.'),
      Q('What does max_tokens help with?', 'max_tokens kis mein madad karta hai?', [['Caps answer length and cost', 'Jawab ki lambai aur cost cap karta hai'], ['Makes the model smarter', 'Model ko zyada samajhdar banata hai'], ['Hides the key', 'Key chhupata hai']], 0, 'It stops runaway output.', 'Yeh be-qaboo output rokta hai.'),
    ],
    sources: ['https://platform.claude.com/docs/en/about-claude/pricing', 'https://platform.claude.com/docs/en/models/overview'],
  }),
  mk({
    id: 'tokens-plan-or-api', track: 'tokens', minutes: 4, level: 'beginner',
    title: ['Plan or API: which is cheaper for whom?', 'Plan ya API: kis ke liye kaun sa sasta?'],
    summary: ['A simple way to decide between a monthly chat plan and pay-per-token API.', 'Mahana chat plan aur pay-per-token API mein faisla karne ka aasaan tareeqa.'],
    en: `## Two different ways to pay

- **Chat plan** (claude.ai, ChatGPT, Gemini apps): a fixed monthly price (or free) and a usage limit. Easy and predictable.
- **API:** no monthly fee for chat. You pay for every token. Good for your own apps, scripts and automation.

We do not list consumer plan prices here because they change. Check the official pricing page: [claude.com/pricing](https://claude.com/pricing).

## Who should choose what?

- **Just chatting, learning, writing:** start free. Move to a paid plan only if you hit the limit often and it blocks real work.
- **Using Claude Code daily:** a paid plan is supported, and so is an API key. A plan has a fixed price; an API key can cost more or less depending on how much you run.
- **Building an app or script:** the API. Your users should not share your chat plan.
- **Small occasional automation (a few hundred requests):** the API with a cheap model is often very low cost.
- **Heavy daily use of a big model:** do the maths. Count your tokens for one typical day, multiply by prices, and compare with the plan price.

## How to compare

1. Note tokens for one typical day (use the Console usage page or the usage field).
2. Multiply by 30 days.
3. Apply the prices from the models lesson.
4. Compare with the official plan price.

> A plan is a good start. The API is a tool for builders.

!> Never share your account or API key with strangers who promise cheap access. This is a common scam and can get you banned.`,
    ur: `## Paisa dene ke do alag tareeqe

- **Chat plan** (claude.ai, ChatGPT, Gemini apps): fixed mahana price (ya free) aur usage limit. Aasaan aur andaza lagane wala.
- **API:** chat ka mahana fee nahi. Har token ka paisa dete hain. Apni apps, scripts aur automation ke liye behtar.

Consumer plan ki prices yahan nahi likh rahe kyun ke badalti rehti hain. Official pricing page dekhein: [claude.com/pricing](https://claude.com/pricing).

## Kis ke liye kya?

- **Sirf chat, seekhna, likhna:** free se shuru karein. Paid plan tab lein jab limit baar baar asli kaam rokay.
- **Rozana Claude Code:** paid plan supported hai aur API key bhi. Plan ka price fixed hai; API key ka kharch is par hai ke kitna chalate hain.
- **App ya script banana:** API. Aapke users aapka chat plan share na karein.
- **Chhoti kabhi kabhar ki automation (kuch sau requests):** API aur sasta model aksar bohat kam kharch hota hai.
- **Bare model ka rozana bhaari use:** hisaab lagayein. Ek aam din ke tokens ginein, prices se guna karein aur plan price se compare karein.

## Compare kaise karein

1. Ek aam din ke tokens note karein (Console usage page ya usage field se).
2. 30 din se guna karein.
3. Models wali lesson ki prices lagayein.
4. Official plan price se compare karein.

> Plan achha aaghaz hai. API banane walon ka tool hai.

!> Jo log sasta access dene ka wada karein un se apna account ya API key share na karein. Yeh aam scam hai aur ban ho sakta hai.`,
    tryIt: 'Help me decide between a monthly AI chat plan and the pay-per-token API. Ask me 5 questions about how I use AI, then give a clear recommendation and tell me how to check the official prices.',
    quiz: [
      Q('Who should use the API?', 'API kis ko use karni chahiye?', [['People building apps or scripts', 'App ya script banane wale'], ['Only people who chat once', 'Sirf ek baar chat karne wale'], ['Nobody', 'Koi nahi']], 0, 'The API is for builders and automation.', 'API banane walon aur automation ke liye hai.'),
      Q('Where do you check current plan prices?', 'Plan ki taza prices kahan dekhein?', [['A friend\'s message', 'Dost ka message'], ['The official pricing page', 'Official pricing page'], ['A random video', 'Koi random video']], 1, 'Prices change, so use the official page.', 'Prices badalti hain, official page dekhein.'),
    ],
    sources: ['https://claude.com/pricing', 'https://code.claude.com/docs/en/quickstart', 'https://platform.claude.com/docs/en/about-claude/pricing'],
  }),
  mk({
    id: 'tokens-clean-prompts', track: 'tokens', minutes: 4, level: 'beginner',
    title: ['Clean prompts: remove filler and repeats', 'Saaf prompts: faltu lafz aur dohrao hatayein'],
    summary: ['Shorter prompts cost less and often work better. See a before and after.', 'Chhote prompts sasty hotay hain aur aksar behtar chalte hain. Pehle aur baad dekhein.'],
    en: `## What to remove

- **Filler words:** "please kindly if possible", "I was wondering if you could", "as you know".
- **Repeats:** the same rule written three times.
- **Odd spaces and blank lines:** many empty lines, spaces at line ends.
- **Pasted junk:** email signatures, menus, page numbers, ads.

## Before and after

**Before** (about 60 tokens):

§§§
Hello!!! I was wondering if you could please kindly help me, if it is possible, to write a short   email.    The email should be short. It is for my boss. The email is about leave tomorrow. Please make it polite and also short.
§§§

**After** (about 25 tokens):

§§§
Write a short, polite email to my boss asking for leave tomorrow.
§§§

Same result. Less than half the tokens. The counts are rough, because each model counts differently. A common rule of thumb is that 1 token is about 4 letters of English text.

## Steps to clean a prompt

1. Write what you want in one line.
2. Add only what is needed: who it is for, format, length.
3. Delete repeated sentences.
4. Remove extra spaces and blank lines.
5. Keep the important rules. Do not cut meaning to save a few tokens.

> Use the Vynoriq Studio editor to see your prompt in five blocks and trim each block.

!> Shorter is not always better. A missing detail can cost a whole new request.`,
    ur: `## Kya hatana hai

- **Faltu lafz:** "please kindly if possible", "I was wondering if you could", "as you know".
- **Dohrao:** ek hi rule teen baar likha hua.
- **Ajeeb spaces aur khali lines:** bohat sari khali lines, line ke aakhir mein spaces.
- **Paste ka kachra:** email signatures, menus, page numbers, ads.

## Pehle aur baad

**Pehle** (taqreeban 60 tokens):

§§§
Hello!!! I was wondering if you could please kindly help me, if it is possible, to write a short   email.    The email should be short. It is for my boss. The email is about leave tomorrow. Please make it polite and also short.
§§§

**Baad mein** (taqreeban 25 tokens):

§§§
Write a short, polite email to my boss asking for leave tomorrow.
§§§

Nateeja wahi. Aadhe se kam tokens. Ginti andaazi hai kyun ke har model alag ginta hai. Aam andaza: 1 token English ke taqreeban 4 harf.

## Prompt saaf karne ke steps

1. Jo chahiye ek line mein likhein.
2. Sirf zaroori cheez dein: kis ke liye, format, lambai.
3. Dohraye hue jumlay hatayein.
4. Extra spaces aur khali lines hatayein.
5. Zaroori rules rakhein. Chand tokens bachane ke liye matlab na kaatein.

> Vynoriq Studio editor mein apna prompt paanch blocks mein dekh kar har block chhota karein.

!> Chhota hamesha behtar nahi hota. Ek kami hui detail poori nayi request kharch kara sakti hai.`,
    tryIt: 'Clean this prompt. Remove filler, repeats and extra spaces, but keep every real requirement. Show the cleaned version and list what you removed: {{paste your prompt}}',
    quiz: [
      Q('Which should you remove?', 'Kya hatana chahiye?', [['The main task', 'Asal kaam'], ['Filler words and repeats', 'Faltu lafz aur dohrao'], ['The format you need', 'Zaroori format']], 1, 'Filler and repeats add tokens without meaning.', 'Faltu aur dohrao bina matlab ke tokens barhate hain.'),
      Q('Roughly how long is 1 English token?', 'English ka 1 token taqreeban kitna hota hai?', [['About 4 letters', 'Taqreeban 4 harf'], ['A whole page', 'Poora page'], ['One sentence', 'Ek jumla']], 0, 'A common rule of thumb is about 4 characters.', 'Aam andaza taqreeban 4 characters hai.'),
    ],
    sources: ['https://support.claude.com/en/articles/9797557-usage-limit-best-practices', 'https://platform.claude.com/docs/en/about-claude/pricing'],
  }),
  mk({
    id: 'tokens-chatgpt-gemini', track: 'tokens', minutes: 4, level: 'beginner',
    title: ['Save tokens in ChatGPT and Gemini too', 'ChatGPT aur Gemini mein bhi tokens bachayein'],
    summary: ['The same habits work in every AI app, plus a few special ones.', 'Wahi aadatein har AI app mein chalti hain, aur kuch khaas bhi.'],
    en: `## The same rules everywhere

Every chat AI re-reads the conversation. So the habits are the same in ChatGPT, Gemini and others:

1. New chat for each topic.
2. Edit your message instead of long follow-ups.
3. Ask for short answers.
4. Upload only what you need.
5. Do not paste the same text again and again.

## ChatGPT

- Use **Projects** to keep files and instructions for one job. Project files and instructions apply only inside that project.
- Use **custom instructions** once, instead of repeating rules.
- Memory can help, but also fills your answers with old facts. You can manage or turn it off in Settings, Personalization.
- Use a **Temporary Chat** for a quick one-off question that should not use or save memory.

## Gemini

- Use **Gems** (saved helpers with instructions) for jobs you repeat. Note that Google says Gems on personal accounts are being converted to skills from November 2026, so look for the new name in the app.
- Use the free **Google AI Studio** and its free tier for experiments instead of paying.
- Pick the lighter model when the job is easy, if the app offers a choice.

> Free limits and model names change often. Open the app Help page to see today's rules.

!> Never paste private data (ID cards, bank details, client secrets) into any AI app just to save time.`,
    ur: `## Har jagah wahi rules

Har chat AI conversation dobara parhta hai. Is liye ChatGPT, Gemini aur doosron mein aadatein wahi hain:

1. Har topic ki nayi chat.
2. Lambay follow-ups ke bajaye message edit karein.
3. Chhote jawab maangein.
4. Sirf zaroori cheez upload karein.
5. Wahi text baar baar paste na karein.

## ChatGPT

- Ek kaam ki files aur instructions ke liye **Projects** use karein. Project ki files aur instructions sirf usi project mein lagti hain.
- Rules baar baar likhne ke bajaye **custom instructions** ek baar likhein.
- Memory madad deti hai, lekin jawabon mein purani baatein bhi bhar deti hai. Settings, Personalization mein manage ya band kar sakte hain.
- Jaldi ke ek sawal ke liye **Temporary Chat** use karein jo memory use ya save na kare.

## Gemini

- Jo kaam dohrate hain un ke liye **Gems** (instructions wale saved helpers) use karein. Google ke mutabiq personal accounts par Gems November 2026 se skills mein badal rahe hain, is liye app mein naya naam dhundein.
- Tajurbon ke liye free **Google AI Studio** aur uska free tier use karein.
- Kaam aasaan ho to halka model chunein, agar app choice de.

> Free limits aur model ke naam aksar badalte hain. Aaj ke rules ke liye app ka Help page dekhein.

!> Waqt bachane ke liye bhi private data (ID card, bank details, client ke raaz) kisi AI app mein paste na karein.`,
    tryIt: 'Make me a one-page habit card: 8 short rules to save usage in any AI chat app. Use very simple words.',
    quiz: [
      Q('What is a Temporary Chat for?', 'Temporary Chat kis liye hai?', [['A quick question that should not use memory', 'Jaldi ka sawal jo memory use na kare'], ['Buying things', 'Cheezein khareedna'], ['Deleting your account', 'Account delete karna']], 0, 'Temporary chats do not create or update memories.', 'Temporary chats memory banati ya badalti nahi.'),
      Q('Which habit works in every chat AI?', 'Kaun si aadat har chat AI mein chalti hai?', [['New chat per topic', 'Har topic ki nayi chat'], ['One giant chat forever', 'Hamesha ek bari chat'], ['Repeat the same text', 'Wahi text dohrana']], 0, 'All chat AIs re-read the conversation.', 'Har chat AI conversation dobara parhta hai.'),
    ],
    sources: ['https://help.openai.com/en/articles/8590148-memory-faq', 'https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt', 'https://support.google.com/gemini/answer/15146780', 'https://aistudio.google.com/docs/api-key'],
  }),

  // ───────────────────────── CHATGPT ─────────────────────────
  mk({
    id: 'chatgpt-account-first-chat', track: 'chatgpt', minutes: 4, level: 'beginner',
    title: ['ChatGPT: account, first chat and phone app', 'ChatGPT: account, pehli chat aur phone app'],
    summary: ['Make an account on chatgpt.com and chat on web and phone.', 'chatgpt.com par account banayein aur web aur phone par chat karein.'],
    en: `## Web steps

1. Open **chatgpt.com** in your browser.
2. Click **Sign up**. Use an email address or a sign-in option the page offers.
3. Verify your email or phone if it asks.
4. Type your question in the box and press Enter.

## Phone steps

1. Open the App Store or Google Play.
2. Search for **ChatGPT** and check the publisher is OpenAI.
3. Install it and sign in with the same account. Your chats sync.

## Using it well

- Start a **New chat** for each topic.
- Say what you want, for whom, and how long.
- Ask follow-ups to improve the answer.

> The free plan has lower limits than paid plans. Limits and available models change, so open the Help page inside the app for today's rules.

!> ChatGPT can sound sure and still be wrong. Check facts, numbers and links before you use them.

!> Fake ChatGPT apps exist. Check the publisher name before installing.

## Practice

Ask: "Explain what ChatGPT can and cannot do, in 5 bullets, for a beginner."`,
    ur: `## Web par steps

1. Browser mein **chatgpt.com** kholein.
2. **Sign up** par click karein. Email ya page ka diya hua sign-in option use karein.
3. Agar maange to email ya phone verify karein.
4. Box mein sawal likhein aur Enter dabayein.

## Phone par steps

1. App Store ya Google Play kholein.
2. **ChatGPT** search karein aur dekhein ke publisher OpenAI hai.
3. Install karke usi account se sign in karein. Chats sync hoti hain.

## Achhe tareeqe se use

- Har topic ke liye **New chat** shuru karein.
- Batayein kya chahiye, kis ke liye, kitna lamba.
- Jawab behtar karne ke liye follow-up poochein.

> Free plan ki limits paid se kam hoti hain. Limits aur models badalte rehte hain, aaj ke rules ke liye app ke andar Help page dekhein.

!> ChatGPT yaqeen se bol kar bhi ghalat ho sakta hai. Facts, numbers aur links istemal se pehle check karein.

!> Fake ChatGPT apps hoti hain. Install se pehle publisher ka naam dekhein.

## Mashq

Poochein: "Explain what ChatGPT can and cannot do, in 5 bullets, for a beginner."`,
    tryIt: 'Explain what ChatGPT can and cannot do, in 5 bullets, for a complete beginner. Then give me 3 safe first tasks.',
    quiz: [
      Q('What should you check before installing the phone app?', 'Phone app install se pehle kya dekhein?', [['The publisher is OpenAI', 'Publisher OpenAI hai'], ['The colour of the icon', 'Icon ka rang'], ['Nothing', 'Kuch nahi']], 0, 'Fake apps exist.', 'Fake apps hoti hain.'),
      Q('Can ChatGPT be wrong?', 'Kya ChatGPT ghalat ho sakta hai?', [['Never', 'Kabhi nahi'], ['Yes, so check important facts', 'Haan, is liye zaroori facts check karein'], ['Only on Mondays', 'Sirf Peer ko']], 1, 'Always verify important facts.', 'Zaroori facts hamesha verify karein.'),
    ],
    sources: ['https://help.openai.com/en/articles/8590148-memory-faq', 'https://chatgpt.com'],
  }),
  mk({
    id: 'chatgpt-instructions-memory-projects-gpts', track: 'chatgpt', minutes: 5, level: 'beginner',
    title: ['ChatGPT: custom instructions, memory, Projects and GPTs', 'ChatGPT: custom instructions, memory, Projects aur GPTs'],
    summary: ['Make ChatGPT know you and your work, and control what it remembers.', 'ChatGPT ko apne aur apne kaam ke bare mein batayein aur yaad rakhne par control rakhein.'],
    en: `## Custom instructions

These are rules that apply to all chats, such as "Use simple English" or "Keep answers short". Look in **Settings > Personalization** to write them. Menu names can change a little.

## Memory

ChatGPT can use saved memories and past chats to personalise replies. In **Settings > Personalization > Memory** you can review, correct or remove items. Turning memory off stops new memories, but it does not delete your past chats. Delete items in all places if you want them fully gone.

## Temporary Chat

Use it when you want a chat without memory: it does not create or update memories.

## Projects

A Project keeps chats, files and instructions for one job together.

1. On the web, hover over **Projects** in the sidebar and click the plus icon.
2. On mobile, tap the plus icon.
3. Name it and click **Create project**.
4. Open the project's more options (three dots), choose **Project settings**, and write instructions. They apply only in that project and override your global custom instructions.
5. Add files. Free accounts get 5 files per project, Go and Plus get 25, other paid plans 40. Only 10 can be uploaded at once.

## GPTs

GPTs are custom versions of ChatGPT made by people. You can open one from the explore area of the app, if your account has it. Treat a GPT from a stranger like any app: do not give it private data.

!> Do not save private details (ID numbers, passwords) in memory or instructions.`,
    ur: `## Custom instructions

Yeh woh rules hain jo saari chats par lagte hain, jaise "Simple English use karo" ya "Jawab chhote rakho". Likhne ke liye **Settings > Personalization** dekhein. Menu ke naam thore badal sakte hain.

## Memory

ChatGPT saved memories aur purani chats se jawab apne mutabiq bana sakta hai. **Settings > Personalization > Memory** mein items dekh, theek ya hata sakte hain. Memory band karne se nayi memories banna band hoti hain, lekin purani chats delete nahi hoteen. Poora hatana ho to har jagah se items delete karein.

## Temporary Chat

Jab memory ke baghair chat chahiye to use karein: yeh memories banati ya badalti nahi.

## Projects

Project ek kaam ki chats, files aur instructions ek jagah rakhta hai.

1. Web par sidebar mein **Projects** par hover karke plus icon dabayein.
2. Mobile par plus icon dabayein.
3. Naam dein aur **Create project** dabayein.
4. Project ke more options (teen nuqtay) mein **Project settings** chunein aur instructions likhein. Yeh sirf usi project mein lagte hain aur global custom instructions ko override karte hain.
5. Files add karein. Free account ko har project mein 5 files, Go aur Plus ko 25, doosre paid plans ko 40. Ek saath sirf 10 upload hoti hain.

## GPTs

GPTs logon ke banaye hue ChatGPT ke custom versions hain. App ke explore wale hisse se khol sakte hain, agar aapke account mein ho. Anjaan insaan ke GPT ko bhi kisi app ki tarah samjhein: private data na dein.

!> Private details (ID numbers, passwords) memory ya instructions mein save na karein.`,
    tryIt: 'Help me write custom instructions for ChatGPT in 6 short lines. About me: {{who you are}}. I want: {{style of answers}}. Keep it under 80 words.',
    quiz: [
      Q('Do project instructions override global custom instructions?', 'Kya project instructions global custom instructions ko override karte hain?', [['Yes, inside that project', 'Haan, usi project mein'], ['No, never', 'Nahi, kabhi nahi'], ['Only on phone', 'Sirf phone par']], 0, 'The help page says project instructions override global ones within the project.', 'Help page ke mutabiq project instructions project ke andar global ko override karte hain.'),
      Q('Does turning off Memory delete past chats?', 'Kya Memory band karne se purani chats delete hoti hain?', [['Yes', 'Haan'], ['No', 'Nahi'], ['Only the first chat', 'Sirf pehli chat']], 1, 'It stops new memories but does not delete chats.', 'Nayi memories band hoti hain, chats delete nahi hoteen.'),
    ],
    sources: ['https://help.openai.com/en/articles/8590148-memory-faq', 'https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt'],
  }),
  mk({
    id: 'chatgpt-files-images-voice', track: 'chatgpt', minutes: 4, level: 'beginner',
    title: ['ChatGPT: files, images and voice', 'ChatGPT: files, images aur voice'],
    summary: ['Ask about documents and photos, and talk instead of typing.', 'Documents aur photos ke bare mein poochein, aur likhne ke bajaye bolein.'],
    en: `## Files

1. Click the **+** or paperclip button in the message box.
2. Choose a PDF, document, spreadsheet or image from your device.
3. Ask a clear question: "Summarise this in 5 bullets" or "Find the total in this table".

> Upload only what you need. Smaller files are faster and use less of your limit.

## Images

You can upload a photo and ask about it: "What is written on this sign?" or "Explain this chart." If your plan offers image creation, describe the picture: subject, style, colours, and what to avoid.

## Voice

On the phone app, tap the voice or microphone option to talk. Good for practising a language, brainstorming while walking, or asking quick questions. Voice options and features differ by plan and country, so open the app to see what you have.

## Safety

!> Do not upload ID cards, bank statements, medical reports or client files unless you understand the privacy settings. Check Settings for the data controls and the option about using your chats to improve models.

!> A photo can show names, addresses or faces of other people. Think before you upload.

## Try it

Upload a short, non-private document. Ask for a summary, then ask three questions about it.`,
    ur: `## Files

1. Message box ka **+** ya paperclip button dabayein.
2. Apne device se PDF, document, spreadsheet ya image chunein.
3. Saaf sawal poochein: "Isay 5 bullets mein summarise karo" ya "Is table ka total nikalo".

> Sirf zaroori cheez upload karein. Chhoti files tez hoti hain aur limit kam khaati hain.

## Images

Photo upload karke poochein: "Is board par kya likha hai?" ya "Is chart ko samjhao." Agar aapka plan image creation deta hai to tasveer bayan karein: subject, style, rang aur kya nahi chahiye.

## Voice

Phone app mein voice ya microphone option se bol sakte hain. Zabaan seekhne, chalte hue idea sochne ya jaldi ke sawal ke liye achha hai. Voice ki options aur features plan aur mulk ke hisaab se alag hain, is liye app kholkar dekhein.

## Hifazat

!> ID card, bank statement, medical reports ya client files upload na karein jab tak privacy settings na samajh lein. Data controls aur chats ko models behtar karne ke liye use karne wali option Settings mein dekhein.

!> Photo mein doosron ke naam, pate ya chehre ho sakte hain. Upload se pehle sochein.

## Aazmayein

Chhota, private nahi wala document upload karein. Summary maangein, phir us par teen sawal poochein.`,
    tryIt: 'I will upload a short document. First, tell me the best 3 questions to ask about any document, and how to tell if your summary missed something important.',
    quiz: [
      Q('Which file is risky to upload?', 'Kaun si file upload karna khatarnak hai?', [['A public recipe', 'Public recipe'], ['A bank statement', 'Bank statement'], ['A blank page', 'Khali page']], 1, 'Private financial documents should stay private.', 'Private maali documents private rehne chahiye.'),
      Q('Where do you find data controls?', 'Data controls kahan milte hain?', [['In Settings', 'Settings mein'], ['In the phone camera', 'Phone camera mein'], ['Nowhere', 'Kahin nahi']], 0, 'Open Settings to review data and privacy options.', 'Data aur privacy options ke liye Settings kholein.'),
    ],
    sources: ['https://help.openai.com/en/articles/8590148-memory-faq', 'https://help.openai.com/en/articles/10169521-using-projects-in-chatgpt'],
  }),
  mk({
    id: 'chatgpt-api-key-basics', track: 'chatgpt', minutes: 4, level: 'intermediate',
    title: ['OpenAI API key basics', 'OpenAI API key ki buniyadi baatein'],
    summary: ['Create a secret key on platform.openai.com and keep it safe.', 'platform.openai.com par secret key banayein aur mehfooz rakhein.'],
    en: `## What is it for?

The OpenAI API lets your own app or script use OpenAI models. It is billed by use and is separate from your ChatGPT chat plan.

## Steps

1. Open **platform.openai.com** and sign in or sign up.
2. Set up billing on the platform. The exact screen names can change, so look for Billing in the settings.
3. Go to **platform.openai.com/api-keys**.
4. Create a new secret key and give it a name.
5. Copy it right away. OpenAI says a full secret key is shown only when you create it. If you lose it, create a new one and update your app.
6. Save it in a safe place, for example an environment variable.

## Limiting cost

When you create or replace a project key, OpenAI's help page points to project settings where you can cap monthly spending. Check your usage page often.

## Keep it secret

!> Do not share your API key with anyone. Never put it in a public post, a screenshot, GitHub or a mobile app.

!> If you think it leaked, delete it (trash icon next to the key) and make a new one. Apps that used the old key will stop working until you update them.

> Use a separate key for each project so you can delete one without breaking others.

## Quick check

A key you can read in a public place is a key someone else can use on your bill.`,
    ur: `## Yeh kis liye hai?

OpenAI API se aapki apni app ya script OpenAI ke models use karti hai. Bill istemal ke mutabiq banta hai aur yeh ChatGPT chat plan se alag hai.

## Steps

1. **platform.openai.com** kholein aur sign in ya sign up karein.
2. Platform par billing set karein. Screen ke naam badal sakte hain, settings mein Billing dhundein.
3. **platform.openai.com/api-keys** par jayein.
4. Nayi secret key banayein aur naam dein.
5. Foran copy karein. OpenAI ke mutabiq poori secret key sirf banate waqt dikhti hai. Kho jaye to nayi banayein aur app update karein.
6. Mehfooz jagah rakhein, jaise environment variable.

## Kharch par control

Project key banate ya badalte waqt OpenAI ka help page project settings ki taraf ishara karta hai jahan mahana kharch ki hadd lagayi ja sakti hai. Usage page aksar dekhein.

## Secret rakhein

!> API key kisi ke saath share na karein. Public post, screenshot, GitHub ya mobile app mein na daalein.

!> Leak ka shak ho to delete karein (key ke saath trash icon) aur nayi banayein. Purani key wali apps update hone tak band rahengi.

> Har project ki alag key rakhein taake ek delete karne se doosre na tootein.

## Chhota check

Jo key public jagah par parh li jaye, uska bill koi aur bhi bhar sakta hai, matlab aapko.`,
    tryIt: 'Explain in 6 simple points how to keep an API key safe, including what to do the minute I notice it leaked.',
    quiz: [
      Q('When is the full secret key shown?', 'Poori secret key kab dikhti hai?', [['Only when created', 'Sirf banate waqt'], ['Every day', 'Rozana'], ['Never', 'Kabhi nahi']], 0, 'Copy it when you create it.', 'Banate waqt hi copy karein.'),
      Q('Key leaked. What now?', 'Key leak ho gayi. Ab kya?', [['Ignore it', 'Nazar andaz karein'], ['Delete it and create a new one', 'Delete karke nayi banayein'], ['Post it to friends', 'Dosto ko bhejein']], 1, 'Delete the old key and update your apps.', 'Purani key delete karein aur apps update karein.'),
    ],
    sources: ['https://help.openai.com/en/articles/4936850-where-do-i-find-my-openai-api-key', 'https://platform.openai.com/api-keys'],
  }),

  // ───────────────────────── GEMINI ─────────────────────────
  mk({
    id: 'gemini-account-phone', track: 'gemini', minutes: 4, level: 'beginner',
    title: ['Gemini: account, website and phone', 'Gemini: account, website aur phone'],
    summary: ['Use Gemini with your Google account on the web and phone.', 'Apne Google account se Gemini web aur phone par use karein.'],
    en: `## What you need

A Google account. If you use Gmail or an Android phone, you already have one. Personal accounts need you to be 13 or older (or the age in your country). Work or school accounts may have different rules.

## Web steps

1. Open **gemini.google.com**.
2. Sign in with your Google account.
3. Accept the terms if asked.
4. Type your question in the box and press Enter.

## Phone steps

1. Android: Gemini may already be on your phone. If not, install **Gemini** from Google Play. iPhone: install it from the App Store.
2. Sign in with the same Google account.
3. Tap the microphone to speak, or the camera or plus option to add photos and files, if shown.

## Tips

- Start a new chat for a new topic.
- Open **Settings** to see your activity and privacy controls.
- Features, models and limits differ by country, age and plan, and change often. Use the Help link in the app for today's details.

!> Gemini can make mistakes. Check important facts, health, money and legal answers with a real expert.

!> Your chats may be saved to your Google account. Check the activity settings if you want to control this.

## Practice

Ask: "Teach me 5 things I can do with Gemini today, in simple words."`,
    ur: `## Kya chahiye

Google account. Gmail ya Android phone use karte hain to account pehle se hai. Personal account ke liye umar 13 saal (ya aapke mulk ki umar) honi chahiye. Work ya school accounts ke rules alag ho sakte hain.

## Web par steps

1. **gemini.google.com** kholein.
2. Apne Google account se sign in karein.
3. Maange to terms accept karein.
4. Box mein sawal likhein aur Enter dabayein.

## Phone par steps

1. Android: Gemini phone mein pehle se ho sakta hai. Na ho to Google Play se **Gemini** install karein. iPhone: App Store se install karein.
2. Usi Google account se sign in karein.
3. Bolne ke liye microphone, ya photos aur files ke liye camera ya plus option dabayein, agar nazar aaye.

## Tips

- Naye topic par nayi chat shuru karein.
- **Settings** mein activity aur privacy controls dekhein.
- Features, models aur limits mulk, umar aur plan ke hisaab se alag hain aur aksar badalte hain. Aaj ki tafseel ke liye app ka Help link dekhein.

!> Gemini ghalti kar sakta hai. Zaroori facts, sehat, paisa aur qanooni jawab asli maahir se check karein.

!> Aapki chats Google account mein save ho sakti hain. Control chahiye to activity settings dekhein.

## Mashq

Poochein: "Teach me 5 things I can do with Gemini today, in simple words."`,
    tryIt: 'Teach me 5 useful things I can do with Gemini today, in simple words, with one example prompt for each.',
    quiz: [
      Q('What do you need to start with Gemini?', 'Gemini shuru karne ke liye kya chahiye?', [['A Google account', 'Google account'], ['A credit card', 'Credit card'], ['A new SIM', 'Nayi SIM']], 0, 'You sign in with a Google account.', 'Google account se sign in hota hai.'),
      Q('Where is the Gemini website?', 'Gemini ki website kaun si hai?', [['gemini.google.com', 'gemini.google.com'], ['gemini-free-money.com', 'gemini-free-money.com'], ['whatsapp.com', 'whatsapp.com']], 0, 'Always use the official address.', 'Hamesha official address use karein.'),
    ],
    sources: ['https://support.google.com/gemini/answer/15146780', 'https://gemini.google.com'],
  }),
  mk({
    id: 'gemini-gems-google-apps', track: 'gemini', minutes: 4, level: 'beginner',
    title: ['Gems and Google apps in Gemini', 'Gemini mein Gems aur Google apps'],
    summary: ['Save a helper with instructions, and use Gemini with your Google apps.', 'Instructions wala helper save karein aur Gemini ko Google apps ke saath use karein.'],
    en: `## Gems

A Gem is a saved version of Gemini with your own instructions, for a job you repeat: a writing coach, a study buddy, a menu planner.

### Create a Gem

1. Go to **gemini.google.com**.
2. Open **Settings** and find **Gems** (the place can change; look in the side menu too).
3. Click **New Gem**.
4. Enter a name and instructions. Gemini can help rewrite your instructions.
5. Optionally add knowledge files.
6. Preview it, then click **Save**.

> Gems cannot be used with Gemini Live (the voice mode).

!> Google says that from November 2026, Gems on personal Google accounts are being converted to skills. If you do not see Gems, look for skills or helpers in the app and follow the Help page. Your steps may differ.

## Google apps

Depending on your account and settings, Gemini can work with Google apps such as Gmail, Drive, Docs or Calendar, when you allow it. In the settings area look for apps or extensions, and turn on only the ones you need.

### Good uses

- Ask for a summary of a document in Drive.
- Ask for a draft reply to an email, then edit it yourself.
- Ask for a plan from your calendar.

!> When an app is connected, Gemini can read that app's data. Do not connect work or school accounts without permission. Review the connected apps from time to time.

## Practice

Create a Gem called "Simple Explainer" with this instruction: "Explain things in plain words, with one example, under 100 words."`,
    ur: `## Gems

Gem Gemini ka saved version hai jis mein aapke apne instructions hotay hain, aise kaam ke liye jo aap dohrate hain: writing coach, study buddy, menu planner.

### Gem banayein

1. **gemini.google.com** par jayein.
2. **Settings** kholein aur **Gems** dhundein (jagah badal sakti hai; side menu mein bhi dekhein).
3. **New Gem** par click karein.
4. Naam aur instructions likhein. Gemini instructions behtar likhne mein madad kar sakta hai.
5. Chahein to knowledge files add karein.
6. Preview dekhein, phir **Save** karein.

> Gems Gemini Live (voice mode) ke saath use nahi hote.

!> Google ke mutabiq November 2026 se personal Google accounts par Gems skills mein badal rahe hain. Gems na nazar aayein to app mein skills ya helpers dhundein aur Help page follow karein. Aapke steps alag ho sakte hain.

## Google apps

Aapke account aur settings ke hisaab se, ijazat dene par Gemini Google apps jaise Gmail, Drive, Docs ya Calendar ke saath kaam kar sakta hai. Settings mein apps ya extensions dhundein aur sirf zaroori on karein.

### Achhe istemal

- Drive ke document ki summary maangein.
- Email ka jawab ka draft maangein, phir khud edit karein.
- Calendar se plan banwayein.

!> App connect ho to Gemini us app ka data parh sakta hai. Ijazat ke baghair work ya school account connect na karein. Connected apps waqt waqt se dekhte rahein.

## Mashq

"Simple Explainer" naam ka Gem banayein aur instruction likhein: "Explain things in plain words, with one example, under 100 words."`,
    tryIt: 'Write instructions for a Gem called "{{name}}". Purpose: {{what it does}}. Use 5 short rules and a friendly tone. Under 100 words.',
    quiz: [
      Q('What is a Gem?', 'Gem kya hai?', [['A saved Gemini helper with your instructions', 'Aapke instructions wala saved Gemini helper'], ['A phone', 'Ek phone'], ['A virus', 'Ek virus']], 0, 'Gems are saved customised versions of Gemini.', 'Gems Gemini ke saved customised versions hain.'),
      Q('What should you do before connecting Google apps?', 'Google apps connect karne se pehle kya karein?', [['Connect everything', 'Sab connect karein'], ['Turn on only what you need', 'Sirf zaroori on karein'], ['Share your password', 'Password share karein']], 1, 'Connected apps share data with Gemini.', 'Connected apps ka data Gemini ko milta hai.'),
    ],
    sources: ['https://support.google.com/gemini/answer/15146780', 'https://gemini.google.com'],
  }),
  mk({
    id: 'gemini-ai-studio-api-key', track: 'gemini', minutes: 5, level: 'intermediate',
    title: ['Google AI Studio and your Gemini API key', 'Google AI Studio aur Gemini API key'],
    summary: ['Get a Gemini API key from AI Studio and keep it safe.', 'AI Studio se Gemini API key lein aur mehfooz rakhein.'],
    en: `## What is Google AI Studio?

AI Studio is Google's place to try Gemini models and get an API key for your own apps. Google also has a free tier for the Gemini API, though limits and model access change, so check the official pages.

## Get an API key

1. Go to **aistudio.google.com/apikey** and sign in with your Google account.
2. Accept the Terms of Service. New users get a default Google Cloud project and key automatically.
3. If you already have Google Cloud projects, import them in the Projects view first, then open API Keys.
4. Click **Create API key**.
5. Copy the key and save it as the environment variable §GEMINI_API_KEY§.
6. If a brand-new key gives a 401 error, wait about a minute and try again.

> Imported projects may need verification before using the free tier, or you can set up billing for the paid tier.

## Keep it safe

!> Treat the key like a password. A leaked key can use up your quota and cause unexpected charges.

!> Never commit keys to Git. Do not put keys inside a website or phone app, because users can extract them.

- Set billing alerts if you use a paid tier.
- If a key leaks, create a new one, update your app, test it, then disable the old key.

## Try in AI Studio

Open a new prompt in AI Studio, type a question, and run it. Change the model or settings to see the difference.`,
    ur: `## Google AI Studio kya hai?

AI Studio Google ki jagah hai jahan Gemini models try karte hain aur apni apps ke liye API key lete hain. Gemini API ka free tier bhi hai, lekin limits aur model access badalte hain, is liye official pages dekhein.

## API key lein

1. **aistudio.google.com/apikey** par jayein aur Google account se sign in karein.
2. Terms of Service accept karein. Naye users ko default Google Cloud project aur key khud mil jati hai.
3. Pehle se Google Cloud projects hain to Projects view mein pehle import karein, phir API Keys kholein.
4. **Create API key** par click karein.
5. Key copy karke environment variable §GEMINI_API_KEY§ mein rakhein.
6. Nayi key 401 error de to taqreeban ek minute ruk kar dobara try karein.

> Import kiye hue projects ko free tier se pehle verification chahiye ho sakti hai, ya paid tier ke liye billing set kar sakte hain.

## Mehfooz rakhein

!> Key ko password ki tarah samjhein. Leak hui key aapka quota khatam kar sakti hai aur ghair mutawaqe charges la sakti hai.

!> Keys Git mein commit na karein. Website ya phone app ke andar na rakhein, kyun ke users nikaal sakte hain.

- Paid tier par billing alerts lagayein.
- Key leak ho to nayi banayein, app update karein, test karein, phir purani disable karein.

## AI Studio mein aazmayein

AI Studio mein naya prompt kholein, sawal likhein aur run karein. Model ya settings badal kar farq dekhein.`,
    tryIt: 'Explain the difference between using Gemini in the chat app and using the Gemini API through Google AI Studio. Give 3 examples of when each is better.',
    quiz: [
      Q('Where do you create a Gemini API key?', 'Gemini API key kahan banate hain?', [['aistudio.google.com/apikey', 'aistudio.google.com/apikey'], ['A random website', 'Koi random website'], ['WhatsApp', 'WhatsApp']], 0, 'Use Google AI Studio.', 'Google AI Studio use karein.'),
      Q('Can you put an API key inside a phone app?', 'Kya API key phone app ke andar rakh sakte hain?', [['Yes, it is safe', 'Haan, mehfooz hai'], ['No, users can extract it', 'Nahi, users nikaal sakte hain'], ['Only on Sundays', 'Sirf Itwaar ko']], 1, 'Keys in client code can be extracted.', 'Client code mein rakhi key nikali ja sakti hai.'),
    ],
    sources: ['https://aistudio.google.com/docs/api-key', 'https://ai.google.dev'],
  }),
  mk({
    id: 'gemini-notebooklm', track: 'gemini', minutes: 4, level: 'beginner',
    title: ['NotebookLM: study from your own documents', 'NotebookLM: apne documents se parhein'],
    summary: ['Add your sources and get answers with citations.', 'Apne sources add karein aur citations ke saath jawab lein.'],
    en: `## What is NotebookLM?

NotebookLM (Google's page also calls it Gemini Notebook) is a research and study helper. It answers using the sources you give it, and shows in-line citations so you can check where an answer came from.

## What can you add?

PDFs, websites, YouTube videos, audio files, Google Docs and Google Slides. You can also search for new sources inside the tool.

## Steps

1. Open **notebooklm.google.com** and sign in with your Google account. If the address redirects, follow it.
2. Create a new notebook.
3. Add your sources, such as class notes, a book chapter or a report.
4. Ask a question in the chat, like "Explain chapter 2 in simple words".
5. Click the citations to check the original text.

## Good uses

- Make a study summary.
- Ask quiz questions about your notes.
- Compare two documents.
- Find where a topic appears in a long file.

> Ask "Which source says this?" if an answer seems too sure.

!> If NotebookLM cannot answer, the reason may be a safety flag, an unclear question, or because the information is not in your sources.

!> Do not upload private documents of other people. Check limits and privacy information on the official help pages.

## Practice

Add one short article and ask for a 5-question quiz with answers.`,
    ur: `## NotebookLM kya hai?

NotebookLM (Google ke page par Gemini Notebook bhi kehte hain) research aur parhai ka madadgar hai. Yeh sirf aapke diye hue sources se jawab deta hai aur in-line citations dikhata hai taake jawab ka source check kar sakein.

## Kya add kar sakte hain?

PDFs, websites, YouTube videos, audio files, Google Docs aur Google Slides. Tool ke andar naye sources bhi search kar sakte hain.

## Steps

1. **notebooklm.google.com** kholein aur Google account se sign in karein. Address redirect ho to follow karein.
2. Naya notebook banayein.
3. Apne sources add karein, jaise class notes, kitab ka chapter ya report.
4. Chat mein sawal poochein, jaise "Explain chapter 2 in simple words".
5. Citations par click karke asal text check karein.

## Achhe istemal

- Parhai ki summary banayein.
- Apne notes par quiz sawal poochein.
- Do documents ka muqabla karein.
- Lambi file mein topic ki jagah dhundein.

> Jawab zyada yaqeeni lage to poochein: "Which source says this?"

!> NotebookLM jawab na de to wajah safety flag, ghair saaf sawal, ya aapke sources mein maloomat ka na hona ho sakti hai.

!> Doosron ke private documents upload na karein. Limits aur privacy official help pages par dekhein.

## Mashq

Ek chhota article add karein aur jawabon ke saath 5 sawalon ka quiz maangein.`,
    tryIt: 'Create a study plan for these notes: {{paste notes or topic}}. Give a 5-question quiz with answers and say which part of the notes each answer comes from.',
    quiz: [
      Q('What does NotebookLM use to answer?', 'NotebookLM jawab kis se deta hai?', [['Only the sources you add', 'Sirf aapke add kiye sources'], ['Random guesses', 'Random andaze'], ['Your phone gallery', 'Phone gallery']], 0, 'It is grounded in your sources with citations.', 'Yeh aapke sources par mabni hota hai, citations ke saath.'),
      Q('How do you check an answer?', 'Jawab kaise check karein?', [['Click the citation', 'Citation par click karein'], ['Trust blindly', 'Aankhein band karke'], ['Delete it', 'Delete karein']], 0, 'Citations show the original passage.', 'Citations asal hissa dikhate hain.'),
    ],
    sources: ['https://support.google.com/notebooklm/answer/16164461', 'https://notebooklm.google.com'],
  }),

  // ───────────────────────── PLATFORMS ─────────────────────────
  mk({
    id: 'platforms-copilot', track: 'platforms', minutes: 3, level: 'beginner',
    title: ['Microsoft Copilot', 'Microsoft Copilot'],
    summary: ['What Copilot is and where to find it on Windows, web and Office.', 'Copilot kya hai aur Windows, web aur Office mein kahan milta hai.'],
    en: `## What is it?

Microsoft Copilot is Microsoft's AI assistant. You can find it on the web, in the Windows system, in the Edge browser, in a phone app, and inside some Microsoft 365 apps such as Word and Excel.

## Steps to try it

1. Open **copilot.microsoft.com** or the Copilot app in Windows.
2. Sign in with a Microsoft account if asked.
3. Type your question, like in any chat AI.
4. In Edge, look for the Copilot button to ask about the page you are reading.

## Good for

- People who already live in Windows, Edge and Office.
- Quick help with emails, summaries and spreadsheets (in Microsoft 365, features depend on your plan).
- Questions where web results are useful.

## Remember

> Which Copilot features you get depends on your account type, country and plan. Open the app and read its Help page for today's list.

!> Work or school accounts follow your organisation's rules. Do not paste company secrets unless your IT team allows it.

!> Check facts. Copilot can be wrong too.

## Practice

Ask: "Summarise this page in 5 bullets and list 3 questions I should still ask."`,
    ur: `## Yeh kya hai?

Microsoft Copilot Microsoft ka AI assistant hai. Yeh web par, Windows system mein, Edge browser mein, phone app mein aur kuch Microsoft 365 apps (Word, Excel) ke andar milta hai.

## Aazmane ke steps

1. **copilot.microsoft.com** ya Windows ki Copilot app kholein.
2. Maange to Microsoft account se sign in karein.
3. Kisi bhi chat AI ki tarah sawal likhein.
4. Edge mein Copilot button dhundein taake jo page parh rahe hain us ke bare mein poochein.

## Kis ke liye achha

- Jo log pehle se Windows, Edge aur Office mein kaam karte hain.
- Emails, summaries aur spreadsheets mein jaldi madad (Microsoft 365 mein features plan par depend karte hain).
- Jahan web results kaam ke hon.

## Yaad rakhein

> Aapko kaun se Copilot features milte hain yeh account type, mulk aur plan par hai. Aaj ki list ke liye app kholein aur Help page parhein.

!> Work ya school accounts organisation ke rules follow karte hain. IT team ki ijazat ke baghair company ke raaz paste na karein.

!> Facts check karein. Copilot bhi ghalat ho sakta hai.

## Mashq

Poochein: "Summarise this page in 5 bullets and list 3 questions I should still ask."`,
    tryIt: 'I use Windows and Microsoft Office. List 6 daily tasks where an AI assistant like Copilot can save me time, and one safety rule for each.',
    quiz: [
      Q('Where can you find Copilot?', 'Copilot kahan milta hai?', [['Web, Windows, Edge and some Office apps', 'Web, Windows, Edge aur kuch Office apps'], ['Only on TV', 'Sirf TV par'], ['Nowhere', 'Kahin nahi']], 0, 'It is built into several Microsoft products.', 'Yeh kai Microsoft products mein hai.'),
      Q('What about company secrets?', 'Company ke raaz ka kya?', [['Paste freely', 'Azaadi se paste karein'], ['Only if your organisation allows it', 'Sirf agar organisation ijazat de'], ['Post publicly', 'Public post karein']], 1, 'Follow your organisation rules.', 'Organisation ke rules follow karein.'),
    ],
    sources: ['https://copilot.microsoft.com', 'https://support.microsoft.com/copilot'],
  }),
  mk({
    id: 'platforms-perplexity', track: 'platforms', minutes: 3, level: 'beginner',
    title: ['Perplexity: research with sources', 'Perplexity: sources ke saath research'],
    summary: ['An AI search tool that shows where its answers come from.', 'AI search tool jo dikhata hai ke jawab kahan se aaye.'],
    en: `## What is it?

Perplexity is an AI answer engine. You ask a question, and it searches the web and writes an answer with links to its sources. This makes it handy for research.

## Steps to try it

1. Open **perplexity.ai** or install the app.
2. Type a clear question: "What are the main differences between X and Y? Give sources."
3. Read the answer, then open the source links.
4. Ask a follow-up to narrow down.

## Good for

- News and current topics.
- Comparing products or ideas.
- Starting research, then reading the sources yourself.

## How to use it well

1. Ask one question at a time.
2. Name the country or year if it matters.
3. Open at least two sources for anything important.
4. Check that the source really says what the answer says.

> Prefer official and well known sources over unknown blogs.

!> A source link is not proof by itself. The summary can still misread the page.

!> Free and paid features change. Check the plan page for today's limits.

## Practice

Ask: "What changed in {{topic}} this year? Give 3 sources and tell me which one is the most official."`,
    ur: `## Yeh kya hai?

Perplexity AI answer engine hai. Aap sawal poochte hain, yeh web search karke sources ke links ke saath jawab likhta hai. Is liye research mein kaam ka hai.

## Aazmane ke steps

1. **perplexity.ai** kholein ya app install karein.
2. Saaf sawal likhein: "What are the main differences between X and Y? Give sources."
3. Jawab parhein, phir source links kholein.
4. Mazeed tang karne ke liye follow-up poochein.

## Kis ke liye achha

- Khabrein aur mojooda topics.
- Products ya ideas ka muqabla.
- Research shuru karna, phir sources khud parhna.

## Achhe tareeqe se use

1. Ek waqt mein ek sawal.
2. Mulk ya saal batayein agar matlab rakhta ho.
3. Zaroori cheez ke liye kam az kam do sources kholein.
4. Dekhein ke source waqai wohi kehta hai jo jawab mein hai.

> Anjaan blogs ke bajaye official aur mashhoor sources ko tarjeeh dein.

!> Source ka link khud saboot nahi. Summary page ko ghalat bhi samajh sakti hai.

!> Free aur paid features badalte hain. Aaj ki limits plan page par dekhein.

## Mashq

Poochein: "What changed in {{topic}} this year? Give 3 sources and tell me which one is the most official."`,
    tryIt: 'Research {{topic}}. Give me a 6-line summary, then list the sources and tell me which are official and which are opinions.',
    quiz: [
      Q('What makes Perplexity useful for research?', 'Research ke liye Perplexity kyun kaam ka hai?', [['It shows source links', 'Yeh source links dikhata hai'], ['It never errs', 'Yeh kabhi ghalti nahi karta'], ['It is offline', 'Yeh offline hai']], 0, 'Sources let you verify.', 'Sources se verify kar sakte hain.'),
      Q('For something important, you should', 'Zaroori cheez ke liye', [['Trust the first line', 'Pehli line par bharosa'], ['Open at least two sources', 'Kam az kam do sources kholein'], ['Skip checking', 'Check na karein']], 1, 'Always verify important facts.', 'Zaroori facts hamesha verify karein.'),
    ],
    sources: ['https://www.perplexity.ai'],
  }),
  mk({
    id: 'platforms-meta-ai', track: 'platforms', minutes: 3, level: 'beginner',
    title: ['Meta AI in WhatsApp and Instagram: basics and privacy', 'WhatsApp aur Instagram mein Meta AI: buniyad aur privacy'],
    summary: ['What Meta AI is and how to stay careful with your chats.', 'Meta AI kya hai aur apni chats mein ehtiyat kaise karein.'],
    en: `## What is it?

Meta AI is the AI assistant that Meta puts inside apps such as WhatsApp, Instagram and Facebook Messenger, and in its own app and website. Availability and features depend on your country and app version.

## How to try it

1. In the app, look for the Meta AI icon (often a coloured circle) or the search bar with an AI option.
2. Open it and type a question, or start a chat with it.
3. In a group chat, you can usually call it by name, but only do this if everyone is comfortable.

## Privacy: be careful

!> Treat what you write to Meta AI as shared with Meta. Do not type passwords, ID numbers, bank details or other people's secrets.

!> Your normal chats with friends are separate from Meta AI. But if you mention the AI in a chat, that message can be sent to it. Know which one you are talking to.

> Open the app's Settings and Privacy area and look for AI settings and options to delete your AI chats. The names change by country, so read the official help pages.

## Good uses

- Quick ideas, short text, simple questions.
- Fun image ideas, if the feature is on in your country.

## Not good for

- Medical, legal or money decisions.
- Private or sensitive talk.

## Practice

Find out in your app where the AI settings are, and write the steps you found.`,
    ur: `## Yeh kya hai?

Meta AI woh AI assistant hai jo Meta apni apps jaise WhatsApp, Instagram aur Facebook Messenger mein, aur apni app aur website mein deta hai. Dastiyabi aur features aapke mulk aur app version par hain.

## Aazmane ka tareeqa

1. App mein Meta AI icon (aksar rangeen gol) ya AI option wala search bar dhundein.
2. Kholein aur sawal likhein, ya us se chat shuru karein.
3. Group chat mein aam taur par naam se bula sakte hain, lekin tab karein jab sab ko theek lage.

## Privacy: ehtiyat karein

!> Jo kuch aap Meta AI ko likhte hain usay Meta ke saath shared samjhein. Password, ID number, bank details ya doosron ke raaz na likhein.

!> Dosto ke saath aapki aam chats Meta AI se alag hain. Lekin chat mein AI ka zikr karein to wo message usay ja sakta hai. Jaan lein ke aap kis se baat kar rahe hain.

> App ki Settings aur Privacy mein AI settings aur apni AI chats delete karne ke options dhundein. Naam mulk ke hisaab se badalte hain, official help pages parhein.

## Achhe istemal

- Jaldi ke idea, chhota text, saade sawal.
- Mazaiya image ideas, agar aapke mulk mein feature on ho.

## In ke liye theek nahi

- Medical, qanooni ya paise ke faislay.
- Private ya hassas baat.

## Mashq

Apni app mein dekhein ke AI settings kahan hain aur jo steps milein likh lein.`,
    tryIt: 'Give me a short checklist of what I should never type into any AI chat inside a social app, and 5 safe things I can ask instead.',
    quiz: [
      Q('What should you never type to Meta AI?', 'Meta AI ko kya kabhi nahi likhna chahiye?', [['A recipe question', 'Recipe ka sawal'], ['Passwords or bank details', 'Password ya bank details'], ['A joke request', 'Mazaq ki farmaish']], 1, 'Assume AI chats are shared with the company.', 'AI chats ko company ke saath shared samjhein.'),
      Q('Where do you find AI privacy options?', 'AI privacy options kahan milte hain?', [['In the app Settings and Privacy area', 'App ki Settings aur Privacy mein'], ['On the TV', 'TV par'], ['Nowhere', 'Kahin nahi']], 0, 'Names differ by country, so read the help pages.', 'Naam mulk ke hisaab se alag hain, help pages parhein.'),
    ],
    sources: ['https://www.meta.com/help/artificial-intelligence/', 'https://faq.whatsapp.com'],
  }),
  mk({
    id: 'platforms-deepseek-grok-mistral', track: 'platforms', minutes: 3, level: 'beginner',
    title: ['DeepSeek, Grok and Mistral: overview and data caution', 'DeepSeek, Grok aur Mistral: jaiza aur data ki ehtiyat'],
    summary: ['Other AI chat tools exist. Know the basics and protect your data.', 'Doosre AI chat tools bhi hain. Buniyad jaanein aur data bachayein.'],
    en: `## Other AI tools

- **DeepSeek:** a Chinese AI company known for strong models that it often releases openly.
- **Grok:** the assistant from xAI, closely connected to the X (Twitter) platform.
- **Mistral (Le Chat):** a French AI company with its own chat app and models, some open.

These names and offers change fast. Always open the official site and read the current terms.

## Before you use any new AI tool

1. Find the **official** website or app. Copycat apps are common.
2. Read the privacy policy: where is data stored, is it used to train models, can you delete it?
3. Start with harmless questions.
4. Check if there are limits or country restrictions.

## Data caution

!> Never put private or work secrets, ID numbers, passwords, client files or source code you do not own into a tool you do not know.

!> Some organisations and governments restrict certain AI apps on work devices. Follow your employer's rules.

> Open models can often be run on your own computer, so your text stays with you. This needs a capable PC and technical steps.

## Compare calmly

Use the same question in two tools. Check the facts. Prefer the one that is clearer and safer for your need, not the one that is loudest in the news.

## Practice

Write a 5-point personal checklist for trying any new AI tool.`,
    ur: `## Doosre AI tools

- **DeepSeek:** chini AI company jo mazboot models ke liye jani jati hai aur aksar unhein open release karti hai.
- **Grok:** xAI ka assistant, jo X (Twitter) platform se qareeb hai.
- **Mistral (Le Chat):** French AI company jis ki apni chat app aur models hain, kuch open.

Yeh naam aur offers tezi se badalte hain. Hamesha official site kholein aur mojooda terms parhein.

## Naya AI tool use karne se pehle

1. **Official** website ya app dhundein. Naqal wali apps aam hain.
2. Privacy policy parhein: data kahan rakha jata hai, kya models train karne mein use hota hai, kya delete ho sakta hai?
3. Be-zarar sawalon se shuru karein.
4. Dekhein ke limits ya mulk ki pabandiyan to nahi.

## Data ki ehtiyat

!> Anjaan tool mein private ya kaam ke raaz, ID numbers, passwords, client files ya woh source code jo aapka nahi, kabhi na daalein.

!> Kuch idaray aur hukoomatein work devices par kuch AI apps rokti hain. Apne employer ke rules follow karein.

> Open models aksar apne computer par bhi chal sakte hain, is liye text aapke paas rehta hai. Iske liye mazboot PC aur technical steps chahiye.

## Pur-sukoon muqabla

Wahi sawal do tools mein poochein. Facts check karein. Wohi chunein jo aapki zaroorat ke liye saaf aur mehfooz ho, woh nahi jo khabron mein zyada shor kare.

## Mashq

Koi bhi naya AI tool try karne ke liye 5 nukaat ki apni checklist likhein.`,
    tryIt: 'Make me a 5-point checklist to judge any new AI tool for privacy, safety and honesty before I sign up. Use very simple words.',
    quiz: [
      Q('First step with a new AI tool?', 'Naye AI tool ka pehla step?', [['Find the official site or app', 'Official site ya app dhundein'], ['Upload your ID', 'ID upload karein'], ['Share your password', 'Password share karein']], 0, 'Copycat apps are common.', 'Naqal wali apps aam hain.'),
      Q('What can you safely start with?', 'Shuru mein kya safe hai?', [['Private secrets', 'Private raaz'], ['Harmless questions', 'Be-zarar sawal'], ['Bank details', 'Bank details']], 1, 'Test with harmless content first.', 'Pehle be-zarar content se test karein.'),
    ],
    sources: ['https://chat.mistral.ai', 'https://www.deepseek.com', 'https://x.ai'],
  }),
  mk({
    id: 'platforms-pick-right-tool', track: 'platforms', minutes: 4, level: 'beginner',
    title: ['How to pick the right AI tool for a job', 'Kaam ke liye sahi AI tool kaise chunein'],
    summary: ['A simple comparison by task, plus a way to decide.', 'Kaam ke hisaab se aasaan muqabla aur faisla karne ka tareeqa.'],
    en: `## Think job first

No tool wins at everything, and features change often. Choose by the job, then test with your own example.

## A rough guide by task

- **Writing, editing, long documents, coding:** Claude, ChatGPT and Gemini are all strong. Try two and compare.
- **Research with sources:** Perplexity, or any chat with web search, then open the links.
- **Studying your own notes and PDFs:** NotebookLM (answers come from your sources).
- **Work inside Office and Windows:** Microsoft Copilot.
- **Work inside Google apps:** Gemini.
- **Coding in your project folder:** Claude Code.
- **Building your own app:** the API of Claude, OpenAI or Gemini. Google AI Studio has a free tier to experiment.
- **Quick questions inside a chat app:** Meta AI, with privacy care.

## How to decide

1. Write the job in one line.
2. Pick two tools.
3. Give both the same prompt.
4. Check facts, clarity and cost.
5. Keep the winner for that job. Re-test now and then.

> Use the smallest, cheapest model that does the job well.

> Keep one free option and one paid option, so you are never stuck.

!> A tool that promises "unlimited free, no limits" or asks for your password is a warning sign.

!> Do not pay for a tool before you tried the free version on a real job.

## Practice

Pick one real task from this week and test it in two tools.`,
    ur: `## Pehle kaam socho

Koi tool har kaam mein jeet nahi paata aur features aksar badalte hain. Kaam ke hisaab se chunein, phir apni misal se test karein.

## Kaam ke hisaab se mota andaza

- **Likhna, edit, lambay documents, coding:** Claude, ChatGPT aur Gemini teeno mazboot hain. Do try karke muqabla karein.
- **Sources ke saath research:** Perplexity, ya web search wali koi bhi chat, phir links kholein.
- **Apne notes aur PDFs se parhai:** NotebookLM (jawab aapke sources se aate hain).
- **Office aur Windows ke andar kaam:** Microsoft Copilot.
- **Google apps ke andar kaam:** Gemini.
- **Apne project folder mein coding:** Claude Code.
- **Apni app banana:** Claude, OpenAI ya Gemini ki API. Google AI Studio mein tajurbe ke liye free tier hai.
- **Chat app ke andar jaldi ke sawal:** Meta AI, privacy ki ehtiyat ke saath.

## Faisla kaise karein

1. Kaam ek line mein likhein.
2. Do tools chunein.
3. Dono ko wahi prompt dein.
4. Facts, wazahat aur cost check karein.
5. Us kaam ke liye jeetne wala rakhein. Kabhi kabhi dobara test karein.

> Jo sab se chhota aur sasta model kaam theek kare wohi use karein.

> Ek free aur ek paid option rakhein taake kabhi atak na jayein.

!> Jo tool "unlimited free, no limits" ka wada kare ya password maange wo khatre ki nishani hai.

!> Asal kaam par free version aazmaye baghair paisa na dein.

## Mashq

Is hafte ka ek asal kaam lein aur do tools mein test karein.`,
    tryIt: 'My job is: {{describe job}}. Suggest which type of AI tool suits it (chat, search with sources, document study, coding, image, video), and design a 4-step test where I try two tools with the same prompt.',
    quiz: [
      Q('How do you choose between two tools?', 'Do tools mein se kaise chunein?', [['Same prompt in both, then compare', 'Dono mein wahi prompt, phir muqabla'], ['Pick the one with the best ad', 'Jis ka ad achha ho'], ['Flip a coin', 'Sikka uchhalein']], 0, 'A fair test uses the same prompt.', 'Munsifana test mein wahi prompt hota hai.'),
      Q('Which tool answers only from your own documents?', 'Kaun sa tool sirf aapke documents se jawab deta hai?', [['NotebookLM', 'NotebookLM'], ['A random bot', 'Koi random bot'], ['A calculator', 'Calculator']], 0, 'NotebookLM grounds answers in your sources.', 'NotebookLM jawab aapke sources par rakhta hai.'),
    ],
    sources: ['https://support.google.com/notebooklm/answer/16164461', 'https://code.claude.com/docs/en/quickstart', 'https://aistudio.google.com/docs/api-key'],
  }),
];
