import type { Lesson } from './types';

const F = '```';

const S_CLAUDE = 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview';
const S_OPENAI = 'https://platform.openai.com/docs/guides/prompt-engineering';
const S_GOOGLE = 'https://ai.google.dev/gemini-api/docs/prompting-strategies';

export const LESSONS_PROMPT: Lesson[] = [
  // ───────────────────────── START ─────────────────────────
  {
    id: 'start-what-is-ai-chatbot',
    track: 'start',
    title: { en: 'What an AI chatbot is (and is not)', ur: 'AI chatbot kya hai (aur kya nahi)' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'An AI chatbot predicts useful text from patterns; it is powerful but can be confidently wrong.',
      ur: 'AI chatbot patterns se kaam ka text banata hai; bohat taqatwar hai lekin poore yaqeen ke saath ghalat bhi ho sakta hai.',
    },
    body: {
      en: `## What it is

An AI chatbot (Claude, ChatGPT, Gemini) is a program trained on a huge amount of text. You type a message, and it writes the most useful reply it can. It does not "look up" an answer like Google. It builds the answer word by word.

## What it does well

- Writes and rewrites: emails, posts, essays, scripts.
- Explains hard ideas in simple words.
- Summarises long text.
- Helps with code, spreadsheets and formulas.
- Gives ideas, outlines and drafts you can improve.

## What it can get wrong

The big risk is a **hallucination**: the model says something false in a calm, confident voice. It may invent a book, a quote, a law, or a web link that does not exist.

${F}
You:   Give me 3 research papers about sleep and memory, with links.
Bot:   1. "Sleep and Memory Gains" - Dr. A. Khan, 2019, https://example.org/sk19
       (The paper and the link may be made up!)
${F}

It can also be out of date, miss your local rules, and do maths badly if it does not use a calculator tool.

## The safe habit

1. Treat the answer as a **draft from a smart helper**, not as the truth.
2. Check names, numbers, dates, laws and links yourself on an official site.
3. For serious topics (health, money, legal) ask a real professional.
4. Ask the model: "How sure are you? What should I verify?"

!> Never publish or send AI facts without checking them first.

> A good question to add: "If you are not sure, say so instead of guessing."`,
      ur: `## Ye kya hai

AI chatbot (Claude, ChatGPT, Gemini) ek program hai jo bohat zyada text par train hua hai. Aap message likhte hain, wo sab se kaam ka jawab likh deta hai. Ye Google ki tarah answer "dhoondta" nahi, balki lafz ba lafz banata hai.

## Ye kya acha karta hai

- Likhna aur dobara likhna: email, post, essay, script.
- Mushkil baat aasan lafzon mein samjhana.
- Lambe text ka khulasa.
- Code, spreadsheet aur formula mein madad.
- Ideas, outline aur draft jo aap behtar bana sakein.

## Ye kahan ghalti karta hai

Sab se bara khatra **hallucination** hai: model pooray yaqeen se jhoot bol deta hai. Wo aisi kitab, quote, law ya link bana sakta hai jo hai hi nahi.

${F}
You:   Neend aur yaadasht par 3 research papers links ke saath do.
Bot:   1. "Sleep and Memory Gains" - Dr. A. Khan, 2019, https://example.org/sk19
       (Paper aur link banawati ho sakte hain!)
${F}

Ye purani information de sakta hai, aap ke mulk ke qanoon nahi jaanta, aur calculator ke baghair hisaab mein ghalti kar sakta hai.

## Mehfooz aadat

1. Jawab ko **hoshiyar madadgaar ka draft** samjhein, sach nahi.
2. Naam, numbers, tareekh, law aur links khud official site par check karein.
3. Sehat, paisa, qanooni mamlon mein asli professional se poochein.
4. Model se poochein: "Kitna yaqeen hai? Mujhe kya verify karna chahiye?"

!> AI ki baat check kiye baghair kabhi publish ya send na karein.

> Ye line add karein: "Agar yaqeen na ho to guess karne ki bajaye bata do."`,
    },
    tryIt: 'Explain what a hallucination is in AI chatbots in 5 short sentences for a beginner. Then give me 3 ways to check if an answer you gave me is true.',
    quiz: [
      {
        q: { en: 'What is a hallucination?', ur: 'Hallucination kya hai?' },
        options: [
          { en: 'The model gives a false answer in a confident voice', ur: 'Model pooray yaqeen se ghalat jawab de' },
          { en: 'The app crashes', ur: 'App crash ho jaye' },
          { en: 'The answer is too long', ur: 'Jawab bohat lamba ho' },
        ],
        answer: 0,
        why: { en: 'Hallucinations sound sure but can be invented.', ur: 'Hallucination mein baat pakki lagti hai magar banawati ho sakti hai.' },
      },
      {
        q: { en: 'What should you do with names, numbers and links from a bot?', ur: 'Bot ke naam, numbers aur links ka kya karein?' },
        options: [
          { en: 'Trust them', ur: 'Bharosa kar lein' },
          { en: 'Check them on an official source', ur: 'Official source par check karein' },
          { en: 'Post them quickly', ur: 'Jaldi post kar dein' },
        ],
        answer: 1,
        why: { en: 'Always verify facts before using them.', ur: 'Istemal se pehle facts hamesha verify karein.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'start-tokens-context',
    track: 'start',
    title: { en: 'Tokens and context windows, simply', ur: 'Tokens aur context window, aasan lafzon mein' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'Tokens are small pieces of text the model counts; the context window is how many it can hold at once.',
      ur: 'Token text ke chotay tukde hain jo model ginta hai; context window wo hadd hai jitna wo aik waqt mein yaad rakh sakta hai.',
    },
    body: {
      en: `## What is a token?

A model does not read letters or whole words. It reads **tokens**: small pieces of text. In English, one token is about 4 letters, or about three quarters of a word.

${F}
"Hello" -> 1 token
"Unbelievable" -> 3 tokens (Un + believ + able)
100 English words -> about 130 tokens
A 1-page email (300 words) -> about 400 tokens
${F}

Roman Urdu and other languages often need **more** tokens for the same meaning, so they cost a bit more and fill the window faster.

## What is a context window?

The context window is the model's **working memory** for one chat. It includes your messages, the model's replies, uploaded files and instructions. If a model has a 200,000-token window, that is roughly 150,000 words, about a few books.

When the chat gets too long, old parts are dropped or the model forgets details. Quality can also fall in very long chats.

## Why it matters for money

On paid plans and the API you pay per token, for both input and output. Output tokens usually cost more than input tokens. On app plans you get message limits instead, and long chats use up your limit faster because the whole chat is re-read each time.

> Tip: Start a **new chat** for a new topic. Paste a short summary instead of the whole old chat.

!> Token counts above are rough. Different models count a little differently, and newer tokenizers can give more tokens for the same text.`,
      ur: `## Token kya hai?

Model letters ya poore lafz nahi parhta. Wo **tokens** parhta hai: text ke chotay tukde. English mein aik token takreeban 4 letters, ya aik lafz ka teen chauthai hissa hota hai.

${F}
"Hello" -> 1 token
"Unbelievable" -> 3 tokens (Un + believ + able)
100 English words -> takreeban 130 tokens
1 page ki email (300 words) -> takreeban 400 tokens
${F}

Roman Urdu aur doosri zubanon mein wohi matlab ke liye aksar **zyada** tokens lagte hain, is liye thora mehnga hota hai aur window jaldi bharti hai.

## Context window kya hai?

Context window aik chat ke liye model ki **working memory** hai. Is mein aap ke messages, model ke jawab, upload ki hui files aur instructions sab aate hain. Agar window 200,000 tokens ki ho to ye takreeban 150,000 lafz, yani kuch kitabon jitni hai.

Chat bohat lambi ho jaye to purani baatein nikal jati hain ya model details bhool jata hai. Bohat lambi chat mein quality bhi kam ho sakti hai.

## Paison ke liye kyun zaroori hai

Paid plan aur API par aap input aur output dono tokens ke hisaab se dete hain. Output tokens aam tor par input se mehnge hote hain. App plans mein limit messages ki hoti hai, aur lambi chat limit jaldi khatam karti hai kyunke har dafa poori chat dobara parhi jati hai.

> Tip: Naye topic ke liye **nayi chat** kholein. Purani chat ki jagah chota khulasa paste karein.

!> Upar ke token numbers andaza hain. Har model thora alag ginta hai, aur naye tokenizers same text par zyada tokens de sakte hain.`,
    },
    tryIt: 'I will paste a long text below. First tell me roughly how many words it has. Then summarise it in 5 bullet points so I can start a fresh chat with only the summary.\n\n{{long_text}}',
    quiz: [
      {
        q: { en: 'About how many English words is 100 tokens?', ur: '100 tokens takreeban kitne English words hote hain?' },
        options: [
          { en: 'About 75 words', ur: 'Takreeban 75 words' },
          { en: 'About 400 words', ur: 'Takreeban 400 words' },
          { en: 'Exactly 100 words', ur: 'Theek 100 words' },
        ],
        answer: 0,
        why: { en: 'One token is about three quarters of a word.', ur: 'Aik token takreeban aik lafz ka teen chauthai hota hai.' },
      },
      {
        q: { en: 'What is a context window?', ur: 'Context window kya hai?' },
        options: [
          { en: 'The size of your screen', ur: 'Aap ki screen ka size' },
          { en: 'How much text the model can hold in one chat', ur: 'Aik chat mein model kitna text sambhal sakta hai' },
          { en: 'The price of the plan', ur: 'Plan ki qeemat' },
        ],
        answer: 1,
        why: { en: 'It is the working memory of one chat.', ur: 'Ye aik chat ki working memory hai.' },
      },
      {
        q: { en: 'How can you save tokens in a long chat?', ur: 'Lambi chat mein tokens kaise bachayein?' },
        options: [
          { en: 'Start a new chat with a short summary', ur: 'Chotay khulase ke saath nayi chat shuru karein' },
          { en: 'Keep adding to the same chat forever', ur: 'Usi chat mein hamesha likhte rahein' },
        ],
        answer: 0,
        why: { en: 'A fresh chat does not re-read the old history.', ur: 'Nayi chat purani history dobara nahi parhti.' },
      },
    ],
    updated: '2026-12',
    sources: [
      'https://docs.claude.com/en/docs/build-with-claude/context-windows',
      'https://platform.openai.com/tokenizer',
      'https://ai.google.dev/gemini-api/docs/tokens',
    ],
  },
  {
    id: 'start-free-vs-paid',
    track: 'start',
    title: { en: 'Free vs paid plans of the big apps', ur: 'Bari apps ke free aur paid plans' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'Free plans are enough to learn; paid plans give higher limits and stronger models.',
      ur: 'Seekhne ke liye free plan kaafi hai; paid plan mein limits zyada aur models taqatwar hote hain.',
    },
    body: {
      en: `## The general picture

Claude, ChatGPT and Gemini all work in a similar way. They offer a **free plan** and one or more **paid plans**. Names and prices change often, so always read the official pricing page before you pay.

## Usually free

- Chat with a good everyday model.
- A small daily or hourly message limit.
- Some basic extras (file upload, simple image tools), often with tight limits.

## Usually paid

- Much higher message limits.
- Access to the strongest models and "thinking" modes.
- More file, image and video features.
- Larger projects, memory and tools.
- Higher "pro" or "max" tiers for heavy daily work.

## App plan vs API

${F}
App plan  -> fixed monthly price, message limits, easy to use.
API       -> pay per token, no monthly fee, needs an API key,
             good for building your own tools.
${F}

They are billed separately. A paid app plan does **not** give you free API use.

## How to choose

1. Start free. Learn prompts first; good prompts matter more than a paid plan.
2. Upgrade only when you hit limits again and again and it blocks real work.
3. Pay for **one** tool first, not three.
4. Check if there is a student or local-price plan.
5. Cancel inside the app if you stop using it.

!> Only pay on the official website or official app. Fake "cheap premium" sellers often steal accounts or money.

> Prices, limits and plan names can change. This lesson gives the general idea, not today's exact price.`,
      ur: `## Aam tasveer

Claude, ChatGPT aur Gemini taqreeban aik jaisay kaam karte hain. Teeno ka aik **free plan** aur aik ya zyada **paid plans** hote hain. Naam aur qeematein aksar badalti hain, is liye paise dene se pehle official pricing page zaroor dekhein.

## Aam tor par free mein

- Acha roz marra ka model chat ke liye.
- Chhoti si daily ya ghantay ki message limit.
- Kuch basic extras (file upload, simple image tools), aksar tang limits ke saath.

## Aam tor par paid mein

- Message limits bohat zyada.
- Sab se taqatwar models aur "thinking" modes.
- Zyada file, image aur video features.
- Bare projects, memory aur tools.
- Bhari roz marra kaam ke liye "pro" ya "max" tiers.

## App plan aur API

${F}
App plan  -> mahana fixed qeemat, message limits, istemal aasan.
API       -> token ke hisaab se payment, mahana fee nahi,
             API key chahiye, apne tools banane ke liye.
${F}

Dono ka bill alag hota hai. Paid app plan se API free **nahi** milti.

## Kaise chunein

1. Free se shuru karein. Pehle prompts seekhein; acha prompt paid plan se zyada kaam aata hai.
2. Tab upgrade karein jab limit baar baar aaye aur asli kaam ruke.
3. Pehle **aik** tool ka paisa dein, teen ka nahi.
4. Student ya local-price plan dekhein.
5. Istemal band karein to app ke andar se cancel karein.

!> Sirf official website ya official app par payment karein. "Sasta premium" bechne walay aksar account ya paise chura lete hain.

> Qeematein, limits aur plan ke naam badal sakte hain. Ye lesson aam samajh deta hai, aaj ki exact qeemat nahi.`,
    },
    tryIt: 'I am a {{beginner/student/freelancer}} and I mostly want to {{what you want to do}}. Compare using a free AI plan versus a paid plan for my case. Give a simple rule for when to upgrade. Remind me to check official pricing pages.',
    quiz: [
      {
        q: { en: 'Does a paid app plan include free API use?', ur: 'Kya paid app plan mein API free milti hai?' },
        options: [
          { en: 'Yes, always', ur: 'Haan, hamesha' },
          { en: 'No, API is billed separately per token', ur: 'Nahi, API ka bill alag token ke hisaab se hota hai' },
        ],
        answer: 1,
        why: { en: 'App plans and API are separate products.', ur: 'App plan aur API alag products hain.' },
      },
      {
        q: { en: 'When is it a good time to upgrade?', ur: 'Upgrade karne ka acha waqt kab hai?' },
        options: [
          { en: 'On the first day', ur: 'Pehle din' },
          { en: 'When limits keep blocking real work', ur: 'Jab limits baar baar asli kaam rokein' },
          { en: 'When a stranger offers a cheap deal', ur: 'Jab koi ajnabi sasta deal de' },
        ],
        answer: 1,
        why: { en: 'Upgrade for a real need, from the official site.', ur: 'Asli zaroorat par, official site se upgrade karein.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://claude.com/pricing', 'https://openai.com/chatgpt/pricing/', 'https://gemini.google/subscriptions/'],
  },
  {
    id: 'start-safety-privacy',
    track: 'start',
    title: { en: 'Safety and privacy: what never to paste', ur: 'Safety aur privacy: kya kabhi paste na karein' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'Keep secrets out of chats and turn off history or training where the app lets you.',
      ur: 'Raaz chat se door rakhein aur jahan app ijazat de wahan history ya training band karein.',
    },
    body: {
      en: `## Never paste these

- Passwords, one-time codes (OTP), recovery codes.
- API keys and tokens.
- Bank card numbers, bank logins, ID card or passport numbers.
- Private client data: names, phone numbers, contracts, medical records.
- Your company's secret files, unless your employer allows it.

${F}
BAD:  "Here is my server login: admin / Pass@123, fix my site."
GOOD: "My site shows error 500 after I changed a plugin.
       Do not ask for passwords. Give me steps to check logs."
${F}

## Hide details first

Replace real data with fake placeholders before you paste.

${F}
Before: "Ali Raza, CNIC 35202-1234567-1, owes Rs 85,000 to ABC Traders."
After:  "[Client A], [ID], owes [Amount] to [Company]."
${F}

## Settings to look for

Each app is different and menus change, so open **Settings** and look for words like:

- **Chat history / memory**: turn off if you do not want chats saved.
- **Improve the model / training / data controls**: check whether your chats may be used to train models, and turn it off if the app offers that choice.
- **Temporary / incognito chat**: for one-off private questions.
- **Delete chats / export data**.

## More safe habits

1. Use a strong, unique password and two-step login on your AI account.
2. Never share your account or API key with others.
3. If an API key leaks, delete it and make a new one.
4. Be careful with browser add-ons and "free" AI sites that ask for your login.

!> If you use AI for a client or employer, read their rules first. Their data is not yours to paste.`,
      ur: `## Ye kabhi paste na karein

- Password, one-time code (OTP), recovery code.
- API key aur token.
- Bank card number, bank login, ID card ya passport number.
- Clients ka private data: naam, phone number, contract, medical record.
- Company ki khufia files, jab tak employer ijazat na de.

${F}
GHALAT: "Ye mere server ka login hai: admin / Pass@123, site theek karo."
SAHI:   "Plugin badalne ke baad meri site par error 500 aata hai.
         Password mat mango. Logs check karne ke steps do."
${F}

## Pehle details chhupayein

Paste karne se pehle asli data ki jagah jhoote placeholders rakhein.

${F}
Pehle:  "Ali Raza, CNIC 35202-1234567-1, ABC Traders ka Rs 85,000 deta hai."
Baad:   "[Client A], [ID], [Company] ka [Amount] deta hai."
${F}

## Settings mein kya dhoondein

Har app alag hai aur menu badalte rehte hain, is liye **Settings** kholein aur in jaisay lafz dhoondein:

- **Chat history / memory**: agar chats save nahi karwani to band karein.
- **Improve the model / training / data controls**: dekhein ke aap ki chats model train karne ke liye istemal ho sakti hain ya nahi; app option de to band karein.
- **Temporary / incognito chat**: aik dafa ke private sawal ke liye.
- **Delete chats / export data**.

## Aur mehfooz aadatein

1. AI account par mazboot, alag password aur two-step login rakhein.
2. Account ya API key kisi ko share na karein.
3. API key leak ho jaye to delete karke nayi banayein.
4. Browser add-ons aur aisi "free" AI sites se bachein jo aap ka login maangti hain.

!> Client ya employer ke liye AI istemal karein to unke rules pehle parhein. Un ka data aap ka nahi, paste karne ka haq nahi.`,
    },
    tryIt: 'Here is a text with private details. Rewrite it by replacing names, phone numbers, ID numbers and money amounts with safe placeholders like [Client A] or [Amount]. Keep the meaning. Then list what you replaced.\n\n{{text with private details}}',
    quiz: [
      {
        q: { en: 'Which is safe to paste into a chat?', ur: 'Chat mein kya paste karna mehfooz hai?' },
        options: [
          { en: 'Your bank password', ur: 'Bank ka password' },
          { en: 'An API key', ur: 'API key' },
          { en: 'A text where real names are replaced by placeholders', ur: 'Aisa text jis mein asli naam placeholders se badal diye gaye' },
        ],
        answer: 2,
        why: { en: 'Placeholders keep private data out.', ur: 'Placeholders private data ko bahar rakhte hain.' },
      },
      {
        q: { en: 'Where do you usually find the training and history options?', ur: 'Training aur history ke options aam tor par kahan milte hain?' },
        options: [
          { en: 'In the app Settings (data controls)', ur: 'App ki Settings mein (data controls)' },
          { en: 'In your phone camera', ur: 'Phone ke camera mein' },
        ],
        answer: 0,
        why: { en: 'Open Settings and look for data controls or history.', ur: 'Settings kholein aur data controls ya history dhoondein.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://privacy.claude.com/', 'https://help.openai.com/en/articles/7730893-data-controls-faq', 'https://support.google.com/gemini/answer/13594961'],
  },

  // ───────────────────────── PROMPT ─────────────────────────
  {
    id: 'prompt-five-blocks',
    track: 'prompt',
    title: { en: 'The 5 blocks of a good prompt', ur: 'Acha prompt: 5 blocks' },
    minutes: 6,
    level: 'beginner',
    summary: {
      en: 'Role, task, context, examples and output format make almost any prompt clear.',
      ur: 'Role, task, context, examples aur output format se lagbhag har prompt saaf ho jata hai.',
    },
    body: {
      en: `## The 5 blocks

1. **Role**: who the model should act as.
2. **Task**: what exactly to do.
3. **Context**: facts it needs (who it is for, why, limits).
4. **Examples**: a sample of what good looks like.
5. **Output format**: the shape of the answer.

You do not need all five every time. The task is a must; add the others when the answer is not good enough.

## Before and after

${F}
BEFORE:
Write a post about my shop.
${F}

${F}
AFTER:
Role: You are a friendly social media writer.
Task: Write one Facebook post to announce my shop's Eid sale.
Context: Shop sells men's kurtas in Lahore. Sale is 20% off from
         10 to 15 March. Customers are men aged 20 to 40.
Examples: Tone like this: "Fresh kurtas, fair prices. Come say salam!"
Format: 60 words, 2 emojis, end with a call to action.
${F}

The second prompt takes 30 seconds longer to write and saves many retries.

## How to remember

> Who are you? What to do? For whom and why? Like what? In what shape?

## Tips

- Put blocks on separate lines. Labels help you and the model.
- If the answer is wrong, find which block was missing and add it.
- Save a good prompt as a template and reuse it with new details.

${F}
Role: {{role}}
Task: {{task}}
Context: {{context}}
Examples: {{examples}}
Format: {{format}}
${F}`,
      ur: `## 5 blocks

1. **Role**: model kis ki tarah kaam kare.
2. **Task**: theek theek kya karna hai.
3. **Context**: us ko kin baaton ki zaroorat hai (kis ke liye, kyun, hadood).
4. **Examples**: acha jawab kaisa dikhta hai, us ka namoona.
5. **Output format**: jawab ki shakal.

Har dafa paanchon zaroori nahi. Task lazmi hai; jawab acha na aaye to baaqi add karein.

## Pehle aur baad

${F}
PEHLE:
Meri dukaan ke baare mein post likho.
${F}

${F}
BAAD:
Role: Tum aik dostana social media writer ho.
Task: Meri dukaan ki Eid sale ke liye aik Facebook post likho.
Context: Dukaan Lahore mein mardana kurtay bechti hai. 10 se 15 March
         tak 20% off. Customers mard, umar 20 se 40.
Examples: Andaz aisa ho: "Fresh kurtas, fair prices. Aaiye salam karein!"
Format: 60 words, 2 emojis, aakhir mein call to action.
${F}

Doosra prompt likhne mein 30 second zyada lagte hain lekin kai dafa dobara poochne se bacha leta hai.

## Yaad rakhne ka tareeqa

> Tum kaun? Kya karna hai? Kis ke liye aur kyun? Kis jaisa? Kis shakal mein?

## Tips

- Blocks alag lines par likhein. Labels aap ko aur model ko madad dete hain.
- Jawab ghalat aaye to dekhein kaun sa block missing tha, wo add karein.
- Acha prompt template ki tarah save karein aur nayi details ke saath dobara istemal karein.

${F}
Role: {{role}}
Task: {{task}}
Context: {{context}}
Examples: {{examples}}
Format: {{format}}
${F}`,
    },
    tryIt: 'Role: You are a friendly social media writer.\nTask: Write one short post announcing {{event or offer}}.\nContext: My business is {{business}} in {{city}}. My customers are {{customers}}.\nExamples: Tone like this: "{{one sample line}}".\nFormat: {{number}} words, {{number}} emojis, end with a call to action.',
    quiz: [
      {
        q: { en: 'Which block is a must?', ur: 'Kaun sa block lazmi hai?' },
        options: [
          { en: 'Task', ur: 'Task' },
          { en: 'Examples', ur: 'Examples' },
          { en: 'Role', ur: 'Role' },
        ],
        answer: 0,
        why: { en: 'Without a task there is nothing to do; the others are optional helpers.', ur: 'Task ke baghair kaam hi nahi; baaqi madadgaar hain.' },
      },
      {
        q: { en: 'The answer is too long. Which block do you fix?', ur: 'Jawab bohat lamba hai. Kaun sa block theek karein?' },
        options: [
          { en: 'Output format', ur: 'Output format' },
          { en: 'Role', ur: 'Role' },
        ],
        answer: 0,
        why: { en: 'Length and shape belong to the format block.', ur: 'Lambai aur shakal format block mein aati hai.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-be-specific',
    track: 'prompt',
    title: { en: 'Be specific: vague vs clear', ur: 'Saaf likhein: mubham aur wazeh' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'Say exactly what you want, for whom, and how much; guessing is where bad answers come from.',
      ur: 'Theek theek likhein kya chahiye, kis ke liye aur kitna; ghalat jawab guess se aate hain.',
    },
    body: {
      en: `## Why vague prompts fail

If you say "help me with my CV", the model must guess your job, country, length and style. It will guess the average, and the average is boring.

Think of a new colleague who knows nothing about your work. What would they need to hear to do it right?

## Before and after

${F}
VAGUE:
Give me a diet plan.
${F}

${F}
CLEAR:
Make a 7-day vegetarian diet plan for a 30-year-old man in Karachi,
70 kg, who wants to lose 3 kg in 2 months. Budget: under Rs 600 a day.
Use foods from local shops. Give breakfast, lunch, dinner and one snack.
Show the plan as a table. Add a note that I should ask a doctor first.
${F}

${F}
VAGUE:
Explain machine learning.
${F}

${F}
CLEAR:
Explain machine learning to a 15-year-old in 120 words.
Use one example from daily life (like YouTube suggestions).
No maths, no jargon.
${F}

## Ways to be specific

- **Audience**: for a child, a boss, a customer.
- **Size**: 100 words, 5 bullets, 3 options.
- **Style**: formal, friendly, funny, simple.
- **Limits**: budget, time, tools you have.
- **Do / don't**: "Do not use the word 'revolutionary'."

> Say what to do, not only what to avoid. "Write in short plain sentences" works better than "don't be complicated".

!> More words is not always better. Add words that remove guessing, not filler.`,
      ur: `## Mubham prompt kyun fail hota hai

Aap likhein "meri CV mein madad karo" to model ko aap ka kaam, mulk, lambai aur style guess karna parta hai. Wo average guess karta hai, aur average boring hota hai.

Socho aik naya colleague hai jo aap ke kaam ke baare mein kuch nahi jaanta. Use kya batana parega taake wo theek kare?

## Pehle aur baad

${F}
MUBHAM:
Mujhe diet plan do.
${F}

${F}
WAZEH:
Karachi mein rehne wale 30 saal ke mard ke liye 7 din ka vegetarian
diet plan banao, wazan 70 kg, 2 mahine mein 3 kg kam karna hai.
Budget roz ka Rs 600 se kam. Local dukaan ki cheezein use karo.
Nashta, lunch, dinner aur aik snack do. Plan table mein dikhao.
Note likho ke pehle doctor se poochna chahiye.
${F}

${F}
MUBHAM:
Machine learning samjhao.
${F}

${F}
WAZEH:
Machine learning 15 saal ke bachay ko 120 words mein samjhao.
Roz marra ki aik misaal do (jaise YouTube suggestions).
Maths nahi, mushkil lafz nahi.
${F}

## Saaf likhne ke tareeqay

- **Audience**: bachay, boss, customer ke liye.
- **Size**: 100 words, 5 bullets, 3 options.
- **Style**: formal, dostana, mazahiya, aasan.
- **Hadood**: budget, waqt, aap ke paas tools.
- **Kya karna / na karna**: "'revolutionary' lafz use mat karo."

> Sirf ye na kahein ke kya nahi karna; ye bhi kahein ke kya karna hai. "Chhote aasan jumlay likho" behtar hai "mushkil mat likho" se.

!> Zyada lafz hamesha behtar nahi. Wo lafz likhein jo guess khatam karein, bharti ke nahi.`,
    },
    tryIt: 'Help me with {{topic}}. Before you answer, ask me up to 5 questions about my audience, goal, length and style, so you do not have to guess. Then wait for my reply.',
    quiz: [
      {
        q: { en: 'Which prompt is more specific?', ur: 'Kaun sa prompt zyada wazeh hai?' },
        options: [
          { en: 'Write something about tea.', ur: 'Chai ke baare mein kuch likho.' },
          { en: 'Write 80 words for tea-shop customers about our new cardamom chai, friendly tone.', ur: 'Chai shop ke customers ke liye hamari nayi elaichi chai par 80 words likho, dostana andaz.' },
        ],
        answer: 1,
        why: { en: 'It names audience, size, topic and tone.', ur: 'Is mein audience, size, topic aur andaz sab hain.' },
      },
      {
        q: { en: 'What should extra words in a prompt do?', ur: 'Prompt ke ziyada lafz kya karein?' },
        options: [
          { en: 'Remove guessing', ur: 'Guess khatam karein' },
          { en: 'Just fill space', ur: 'Sirf jagah bharein' },
        ],
        answer: 0,
        why: { en: 'Useful detail helps; filler does not.', ur: 'Kaam ki detail madad deti hai, bharti nahi.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-give-context',
    track: 'prompt',
    title: { en: 'Give context: the model knows only what you tell it', ur: 'Context dein: model sirf wohi jaanta hai jo aap batayein' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'Tell the model who the answer is for, why you need it, and what is already decided.',
      ur: 'Model ko batayein jawab kis ke liye hai, kyun chahiye aur kya pehle se tay hai.',
    },
    body: {
      en: `## The model starts from zero

At the start of a chat the model knows nothing about you, your business, your boss or your goal. If you skip context, you get a general answer that fits everyone and helps no one.

## What good context contains

- **Who**: you, your reader, your customer.
- **Why**: the goal behind the task.
- **What exists**: past work, rules, numbers, deadlines.
- **What is decided**: choices that must not change.
- **What went wrong before**: so it avoids the same mistake.

## Before and after

${F}
BEFORE:
Write a reply to this customer.
${F}

${F}
AFTER:
I run a small online shoe shop in Rawalpindi. A customer got the wrong
size and is angry. Our rule: we replace once for free within 7 days,
the customer pays return shipping only if the size was their mistake.
This time it was OUR mistake. Write a short, polite reply in simple
English that says sorry, offers a free exchange with free pickup,
and asks for a photo of the box.

Customer message: "{{paste message}}"
${F}

Now the answer fits your real shop, your rule and your tone.

## A quick trick

Ask the model what it needs:

${F}
Before you answer, list the 5 most important things you still need to
know from me. Wait for my answers.
${F}

> Explain the **why**. "Keep it short because people read this on phones" lets the model make better choices than a bare "keep it short".

!> Do not paste secrets as context. Use placeholders (see the safety lesson).`,
      ur: `## Model zero se shuru karta hai

Chat ki shuruaat mein model aap ke baare mein, business, boss ya maqsad ke baare mein kuch nahi jaanta. Context chhor dein to aisa aam jawab milta hai jo sab par fit hota hai aur kisi ka kaam nahi karta.

## Acha context kya hota hai

- **Kaun**: aap, aap ka reader, customer.
- **Kyun**: kaam ke peeche maqsad.
- **Pehle se kya hai**: purana kaam, rules, numbers, deadlines.
- **Kya tay hai**: faislay jo badalne nahi.
- **Pehle kya ghalat hua**: taake wohi ghalti na ho.

## Pehle aur baad

${F}
PEHLE:
Is customer ko reply likho.
${F}

${F}
BAAD:
Main Rawalpindi mein chhoti online jooton ki dukaan chalata hoon.
Customer ko ghalat size gaya hai aur wo naraz hai. Hamara rule: 7 din
mein aik dafa free replace; return shipping customer ki tab jab size
ki ghalti uski ho. Is dafa ghalti HAMARI hai. Aasan English mein chhota
polite reply likho jis mein sorry ho, free exchange free pickup ke
saath ho, aur dabbe ki photo maangi jaye.

Customer ka message: "{{paste message}}"
${F}

Ab jawab aap ki asli dukaan, rule aur andaz ke mutabiq hoga.

## Aik jaldi trick

Model se poochein use kya chahiye:

${F}
Jawab dene se pehle woh 5 sab se zaroori baatein likho jo tumhein mujh
se abhi jaanni hain. Mere jawab ka intezar karo.
${F}

> **Kyun** bhi batayein. "Chhota rakho kyunke log phone par parhte hain" model ko sirf "chhota rakho" se behtar faisla karne deta hai.

!> Context mein raaz paste na karein. Placeholders use karein (safety lesson dekhein).`,
    },
    tryIt: 'I need help with {{task}}. Before you answer, ask me the 5 most important questions about my situation, my reader and my goal. Wait for my answers, then write the final version.',
    quiz: [
      {
        q: { en: 'What does the model know at the start of a new chat?', ur: 'Nayi chat ki shuruaat mein model kya jaanta hai?' },
        options: [
          { en: 'Everything about me', ur: 'Mere baare mein sab kuch' },
          { en: 'Only what I write in the chat', ur: 'Sirf wo jo main chat mein likhoon' },
        ],
        answer: 1,
        why: { en: 'Unless memory or a project is set, it starts from zero.', ur: 'Memory ya project na ho to wo zero se shuru karta hai.' },
      },
      {
        q: { en: 'Why add the reason ("why") to an instruction?', ur: 'Hidayat mein wajah ("kyun") kyun likhein?' },
        options: [
          { en: 'It helps the model make better choices', ur: 'Model behtar faisle karta hai' },
          { en: 'It makes the answer longer', ur: 'Jawab lamba ho jata hai' },
        ],
        answer: 0,
        why: { en: 'A reason lets the model apply the idea to new cases.', ur: 'Wajah se model baat ko naye halaat mein lagata hai.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-few-shot',
    track: 'prompt',
    title: { en: 'Few-shot: teach by examples', ur: 'Few-shot: misaalon se sikhayein' },
    minutes: 5,
    level: 'intermediate',
    summary: {
      en: 'Show 2-4 examples of the input and the output you want, and the model copies the pattern.',
      ur: '2-4 misalein dikhayein (input aur chahiye wala output), model wohi pattern copy kar leta hai.',
    },
    body: {
      en: `## What few-shot means

"Shot" means example. **Few-shot** means you give a few examples inside the prompt. It is often the fastest way to fix tone, style or format, because showing is easier than explaining.

## Before and after

${F}
BEFORE (zero examples):
Write a product title for these shoes.
Result: "High-Quality Comfortable Running Shoes for Men Sports Gym"
${F}

${F}
AFTER (3 examples):
Write product titles in our style. Examples:

Product: leather wallet, black, 6 card slots
Title: Slim Black Leather Wallet - 6 Cards

Product: cotton bedsheet, double, blue
Title: Soft Cotton Double Bedsheet - Blue

Product: steel water bottle, 1 litre
Title: 1L Steel Water Bottle - Keeps Cold 12h

Now do this one:
Product: running shoes, men, white, size 42
Title:
${F}

The model sees the length, the order, the dash, and no filler words, and copies them.

## Rules for good examples

1. Use **2 to 5** examples. More is rarely needed.
2. Make them **different** from each other, so the model learns the idea and not one case.
3. Make them **correct**. Wrong examples teach wrong habits.
4. Keep the same layout in all of them.
5. Mark them clearly, for example with the word "Example" or tags (see the XML lesson).

## Classification example

${F}
Label each review as Positive, Negative or Mixed.
"Fast delivery, but the box was broken." -> Mixed
"Loved it, will buy again." -> Positive
"Stopped working in two days." -> Negative
"{{new review}}" ->
${F}

> If the model copies your example words too much, add: "Use the examples for style only; do not repeat their words."`,
      ur: `## Few-shot ka matlab

"Shot" yani misaal. **Few-shot** matlab aap prompt ke andar chand misalein dete hain. Ye aksar tone, style ya format theek karne ka sab se tez tareeqa hai, kyunke dikhana samjhane se aasan hai.

## Pehle aur baad

${F}
PEHLE (koi misaal nahi):
In jooton ka product title likho.
Natija: "High-Quality Comfortable Running Shoes for Men Sports Gym"
${F}

${F}
BAAD (3 misalein):
Hamare style mein product titles likho. Misalein:

Product: leather wallet, black, 6 card slots
Title: Slim Black Leather Wallet - 6 Cards

Product: cotton bedsheet, double, blue
Title: Soft Cotton Double Bedsheet - Blue

Product: steel water bottle, 1 litre
Title: 1L Steel Water Bottle - Keeps Cold 12h

Ab ye karo:
Product: running shoes, men, white, size 42
Title:
${F}

Model lambai, tarteeb, dash aur bina bharti ke lafz dekhta hai aur wohi copy karta hai.

## Acchi misalon ke usool

1. **2 se 5** misalein dein. Zyada aksar zaroori nahi.
2. Misalein aapas mein **mukhtalif** hon, taake model aik case nahi balki idea seekhe.
3. Misalein **durust** hon. Ghalat misal ghalat aadat sikhati hai.
4. Sab mein aik jaisa layout rakhein.
5. Unhein saaf nishan lagayein, jaise "Example" lafz ya tags (XML lesson dekhein).

## Classification ki misaal

${F}
Har review ko Positive, Negative ya Mixed label karo.
"Delivery tez thi, lekin dabba toota hua tha." -> Mixed
"Bohat pasand aaya, dobara loonga." -> Positive
"Do din mein kaam karna band." -> Negative
"{{naya review}}" ->
${F}

> Model aap ke misaal ke lafz bohat copy kare to likhein: "Misalein sirf style ke liye hain; un ke lafz mat dohrao."`,
    },
    tryIt: 'Write {{what you need}} in my style. Here are examples:\n\nInput: {{example input 1}}\nOutput: {{example output 1}}\n\nInput: {{example input 2}}\nOutput: {{example output 2}}\n\nInput: {{example input 3}}\nOutput: {{example output 3}}\n\nNow do this one:\nInput: {{new input}}\nOutput:',
    quiz: [
      {
        q: { en: 'How many examples are usually enough?', ur: 'Aam tor par kitni misalein kaafi hain?' },
        options: [
          { en: '2 to 5', ur: '2 se 5' },
          { en: '100', ur: '100' },
          { en: 'None, ever', ur: 'Kabhi nahi' },
        ],
        answer: 0,
        why: { en: 'A few varied examples are enough for the pattern.', ur: 'Pattern ke liye chand mukhtalif misalein kaafi hain.' },
      },
      {
        q: { en: 'What happens if one of your examples is wrong?', ur: 'Aap ki aik misaal ghalat ho to kya hoga?' },
        options: [
          { en: 'The model may copy the mistake', ur: 'Model ghalti copy kar sakta hai' },
          { en: 'Nothing', ur: 'Kuch nahi' },
        ],
        answer: 0,
        why: { en: 'Models copy patterns, good or bad.', ur: 'Models pattern copy karte hain, acha ho ya bura.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-output-format',
    track: 'prompt',
    title: { en: 'Output format: lists, tables, JSON, length', ur: 'Output format: list, table, JSON, lambai' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'Tell the model the exact shape and size of the answer so you can use it right away.',
      ur: 'Model ko jawab ki theek shakal aur size batayein taake foran istemal ho sakay.',
    },
    body: {
      en: `## Why format matters

A good answer in the wrong shape still costs you time to fix. Decide how you will use the answer, then ask for that shape.

## Common formats

- **Bullet list**: quick ideas. "Give 7 bullets, max 10 words each."
- **Numbered steps**: how-to guides.
- **Table**: comparisons. "Make a table with columns: Name, Price, Pros, Cons."
- **JSON**: for apps and code. "Return only valid JSON."
- **Length limit**: "Max 100 words", "3 sentences", "under 280 characters".
- **Plain text**: "No markdown, no emojis" (good for pasting into SMS).

## Before and after

${F}
BEFORE:
Compare Notion and Obsidian.
(You get 600 words of text.)
${F}

${F}
AFTER:
Compare Notion and Obsidian for a student.
Format: a table with columns Feature, Notion, Obsidian (6 rows).
Then one line: "Pick X if ... Pick Y if ...".
Total under 150 words.
${F}

## JSON example

${F}
Extract the data from this text and return ONLY valid JSON, no
explanation, using this shape:
{"name": "", "phone": "", "city": "", "order": []}

Text: "Hi, Sana here from Multan, 0300-0000000, I need 2 kg dates
and 1 kg almonds."
${F}

> Show the shape you want with an example. Models follow shapes very well.

## Tips

- Say what to do with missing data: "Use null if unknown."
- Ask for "the answer first, then a short reason" if you are in a hurry.
- If you will paste into an app, ask for plain text without extra chat like "Sure! Here is...".`,
      ur: `## Format kyun zaroori hai

Acha jawab ghalat shakal mein ho to theek karne mein waqt lagta hai. Pehle socho jawab kaise istemal hoga, phir wohi shakal maango.

## Aam formats

- **Bullet list**: jaldi ideas. "7 bullets do, har aik max 10 words."
- **Numbered steps**: how-to guide.
- **Table**: muwazna. "Table banao columns: Name, Price, Pros, Cons."
- **JSON**: apps aur code ke liye. "Sirf valid JSON do."
- **Lambai ki hadd**: "Max 100 words", "3 jumlay", "280 characters se kam".
- **Plain text**: "Markdown nahi, emojis nahi" (SMS mein paste karne ke liye acha).

## Pehle aur baad

${F}
PEHLE:
Notion aur Obsidian ka muwazna karo.
(600 words ka text milta hai.)
${F}

${F}
BAAD:
Student ke liye Notion aur Obsidian ka muwazna karo.
Format: table, columns Feature, Notion, Obsidian (6 rows).
Phir aik line: "X lo agar ... Y lo agar ...".
Kul 150 words se kam.
${F}

## JSON ki misaal

${F}
Is text se data nikalo aur SIRF valid JSON do, wazahat nahi, is shakal
mein:
{"name": "", "phone": "", "city": "", "order": []}

Text: "Salam, main Sana Multan se, 0300-0000000, mujhe 2 kg khajoor
aur 1 kg badam chahiye."
${F}

> Jo shakal chahiye uski misaal dikhayein. Models shakal bohat acha follow karte hain.

## Tips

- Missing data ke liye likhein: "Maloom na ho to null likho."
- Jaldi ho to likhein: "Pehle jawab, phir chhoti wajah."
- App mein paste karna ho to plain text maango, "Sure! Here is..." jaisi extra baat ke baghair.`,
    },
    tryIt: 'Compare {{option A}} and {{option B}} for {{who you are}}. Format: a table with columns Feature, {{option A}}, {{option B}} (6 rows). Then one line: "Pick A if ... Pick B if ...". Total under 150 words.',
    quiz: [
      {
        q: { en: 'You want to paste the answer into an app. What do you ask for?', ur: 'Jawab app mein paste karna hai. Kya maangenge?' },
        options: [
          { en: 'Only valid JSON, no extra talk', ur: 'Sirf valid JSON, extra baat nahi' },
          { en: 'A long essay', ur: 'Lamba essay' },
        ],
        answer: 0,
        why: { en: 'Apps need a clean, predictable shape.', ur: 'Apps ko saaf aur tay shuda shakal chahiye.' },
      },
      {
        q: { en: 'Best way to show a format?', ur: 'Format dikhane ka behtareen tareeqa?' },
        options: [
          { en: 'Give a small example of the shape', ur: 'Shakal ki chhoti misaal dein' },
          { en: 'Hope the model guesses', ur: 'Umeed rakhein model guess kar le' },
        ],
        answer: 0,
        why: { en: 'Models copy shapes very well.', ur: 'Models shakal bohat acha copy karte hain.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-xml-vs-markdown',
    track: 'prompt',
    title: { en: 'XML tags for Claude, markdown sections for ChatGPT and Gemini', ur: 'Claude ke liye XML tags, ChatGPT aur Gemini ke liye markdown sections' },
    minutes: 5,
    level: 'intermediate',
    summary: {
      en: 'Clear separators stop the model from mixing instructions with your data.',
      ur: 'Saaf separators model ko hidayat aur data mein ghalat-malat karne se rokte hain.',
    },
    body: {
      en: `## The problem

When your prompt has instructions, a long text and examples all mixed together, the model can confuse what is a command and what is just material. Separators fix this.

## Claude: XML-style tags

Anthropic's guide recommends tags like \`<document>\`, \`<instructions>\`, \`<example>\`. The tag names are up to you. Use clear names and use the same names every time.

${F}
<instructions>
Summarise the article in 3 bullets for a busy manager.
</instructions>

<article>
{{paste long article here}}
</article>

<format>
Bullets only, max 15 words each.
</format>
${F}

## ChatGPT and Gemini: markdown sections

OpenAI's and Google's guides show structure with headings, lists and delimiters such as triple quotes or dashes. Tags also work, but markdown is the common style.

${F}
# Task
Summarise the article in 3 bullets for a busy manager.

# Article
"""
{{paste long article here}}
"""

# Format
Bullets only, max 15 words each.
${F}

> Tags and markdown both work in all three apps. Use whichever makes your prompt clearest. The key is that the data is clearly marked.

## Before and after

${F}
BEFORE:
Fix the grammar of this text and make it formal Hi bro i wanted to ask
about the invoice please send it fast thanks
(Is "make it formal" part of the text or a command?)
${F}

${F}
AFTER:
<task>Fix grammar and make it formal.</task>
<text>Hi bro i wanted to ask about the invoice please send it fast thanks</text>
${F}

## Tips

- Put long text inside tags, and refer to it by name: "Using the text in <article>...".
- You can ask for tagged output too: "Put your answer inside <answer> tags."
- Never type a closing tag that is missing. Always close what you open.`,
      ur: `## Masla

Prompt mein hidayat, lamba text aur misalein sab mil jayen to model confuse ho sakta hai ke kya hukm hai aur kya sirf material. Separators ye masla hal karte hain.

## Claude: XML tarah ke tags

Anthropic ki guide \`<document>\`, \`<instructions>\`, \`<example>\` jaisay tags ka mashwara deti hai. Tag ke naam aap ki marzi, bas saaf naam rakhein aur har dafa wohi naam istemal karein.

${F}
<instructions>
Is article ka masroof manager ke liye 3 bullets mein khulasa likho.
</instructions>

<article>
{{yahan lamba article paste karein}}
</article>

<format>
Sirf bullets, har aik max 15 words.
</format>
${F}

## ChatGPT aur Gemini: markdown sections

OpenAI aur Google ki guides headings, lists aur triple quotes ya dashes jaisay delimiters se structure dikhati hain. Tags bhi chalte hain, lekin markdown aam style hai.

${F}
# Task
Is article ka masroof manager ke liye 3 bullets mein khulasa likho.

# Article
"""
{{yahan lamba article paste karein}}
"""

# Format
Sirf bullets, har aik max 15 words.
${F}

> Teeno apps mein tags aur markdown dono chalte hain. Jo aap ke prompt ko saaf banaye wohi use karein. Asal baat ye hai ke data saaf marked ho.

## Pehle aur baad

${F}
PEHLE:
Is text ki grammar theek karo aur formal banao Hi bro i wanted to ask
about the invoice please send it fast thanks
("formal banao" text ka hissa hai ya hukm?)
${F}

${F}
BAAD:
<task>Grammar theek karo aur formal banao.</task>
<text>Hi bro i wanted to ask about the invoice please send it fast thanks</text>
${F}

## Tips

- Lamba text tags ke andar rakhein aur naam se bulayein: "<article> ke text se ...".
- Output bhi tags mein maang sakte hain: "Jawab <answer> tags ke andar likho."
- Jo tag kholein, band bhi karein.`,
    },
    tryIt: '<instructions>\nSummarise the text below in 3 bullets, max 15 words each. Then give one question I should ask next.\n</instructions>\n\n<text>\n{{paste text here}}\n</text>',
    quiz: [
      {
        q: { en: 'Why use tags or sections?', ur: 'Tags ya sections kyun istemal karein?' },
        options: [
          { en: 'To separate instructions from data', ur: 'Hidayat ko data se alag karne ke liye' },
          { en: 'To make the prompt look fancy', ur: 'Prompt ko khoobsurat dikhane ke liye' },
        ],
        answer: 0,
        why: { en: 'Clear separation avoids confusion.', ur: 'Saaf alag-alag rakhne se confusion nahi hota.' },
      },
      {
        q: { en: 'Do XML tags work only in Claude?', ur: 'Kya XML tags sirf Claude mein chalte hain?' },
        options: [
          { en: 'Yes, nowhere else', ur: 'Haan, aur kahin nahi' },
          { en: 'No, they work in other apps too, but Claude\'s guide recommends them', ur: 'Nahi, doosri apps mein bhi chalte hain, lekin Claude ki guide unhein recommend karti hai' },
        ],
        answer: 1,
        why: { en: 'Any clear separator helps; tags are popular with Claude.', ur: 'Koi bhi saaf separator madad karta hai; tags Claude mein mashhoor hain.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-step-by-step',
    track: 'prompt',
    title: { en: 'Step-by-step thinking and "plan first"', ur: 'Qadam ba qadam sochna aur "pehle plan"' },
    minutes: 5,
    level: 'intermediate',
    summary: {
      en: 'For hard tasks, ask the model to plan or reason before it gives the final answer.',
      ur: 'Mushkil kaam mein model se kahein ke final jawab se pehle plan ya soch likhe.',
    },
    body: {
      en: `## Why it helps

Models write one piece at a time. If they jump straight to the final answer on a hard problem (maths, logic, planning, code), they can make mistakes. If they first write their steps, the result is usually better.

## Simple ways to ask

- "Think step by step."
- "First make a plan in 5 steps. Wait for my OK."
- "List the facts you will use. Then answer."
- "Check your answer once before you reply."

${F}
BEFORE:
A shop gives 15% off, then 10% off the new price on a Rs 2,000 item.
What is the final price?
(Quick guess: 1,500, which is wrong.)
${F}

${F}
AFTER:
A shop gives 15% off, then 10% off the new price on a Rs 2,000 item.
Work step by step, show each calculation, then give the final price
on its own line.
(1) 2,000 - 15% = 1,700  (2) 1,700 - 10% = 1,530  Final: Rs 1,530
${F}

## Plan first for big jobs

For long tasks, do not ask for everything at once.

${F}
I want to write a 10-page guide on starting a home bakery.
Do NOT write it yet. First give me:
1. A 6-section outline
2. 3 questions you need answered
Then wait.
${F}

## Newer "thinking" models

Many current apps have a **thinking** or **reasoning** mode that does this for you inside. It can be slower and use more limit. For easy tasks, keep it off; for hard ones, turn it on. A prompt like "think step by step" is often not needed in that mode, but "show the key steps" is still useful.

> Use step-by-step for maths, logic, plans and code. Skip it for simple rewriting.

!> The shown reasoning can still contain mistakes. Check the final answer, especially numbers.`,
      ur: `## Kyun madad deta hai

Model aik waqt mein aik hissa likhta hai. Mushkil masle (maths, logic, planning, code) mein seedha final jawab de to ghalti ho sakti hai. Pehle apne steps likhe to natija aksar behtar hota hai.

## Aasan tareeqay

- "Step by step socho."
- "Pehle 5 steps ka plan banao. Mere OK ka intezar karo."
- "Jo facts use karoge un ki list likho. Phir jawab do."
- "Jawab se pehle aik dafa check kar lo."

${F}
PEHLE:
Rs 2,000 ki cheez par dukaan 15% off deti hai, phir nayi qeemat par 10% off.
Aakhri qeemat kya hai?
(Jaldi guess: 1,500, jo ghalat hai.)
${F}

${F}
BAAD:
Rs 2,000 ki cheez par dukaan 15% off deti hai, phir nayi qeemat par 10% off.
Step by step karo, har hisaab dikhao, phir aakhri qeemat alag line par likho.
(1) 2,000 - 15% = 1,700  (2) 1,700 - 10% = 1,530  Final: Rs 1,530
${F}

## Bare kaam ke liye pehle plan

Lambe kaam mein sab kuch aik saath na maango.

${F}
Mujhe ghar par bakery shuru karne par 10 page ki guide likhni hai.
Abhi LIKHO MAT. Pehle do:
1. 6 sections ki outline
2. 3 sawal jin ke jawab tumhein chahiye
Phir intezar karo.
${F}

## Naye "thinking" models

Aaj ki bohat si apps mein **thinking** ya **reasoning** mode hota hai jo ye andar hi andar karta hai. Ye dheema ho sakta hai aur limit zyada kharch karta hai. Aasan kaam mein band rakhein; mushkil mein on karein. Is mode mein "step by step socho" aksar zaroori nahi, lekin "ahem steps dikhao" phir bhi kaam ka hai.

> Maths, logic, plans aur code ke liye step-by-step istemal karein. Simple rewriting mein nahi.

!> Dikhai gayi soch mein bhi ghalti ho sakti hai. Final jawab, khaas tor par numbers, check karein.`,
    },
    tryIt: 'I want to {{big goal}}. Do not do it yet. First give me: 1) a plan in 5 steps, 2) the 3 biggest risks, 3) 3 questions you need me to answer. Then wait for my reply.',
    quiz: [
      {
        q: { en: 'When is step-by-step most useful?', ur: 'Step-by-step kab sab se kaam ka hai?' },
        options: [
          { en: 'Maths, logic, plans and code', ur: 'Maths, logic, plans aur code' },
          { en: 'Saying hello', ur: 'Salam dua' },
        ],
        answer: 0,
        why: { en: 'Hard multi-part problems gain from visible steps.', ur: 'Mushkil, kai hisson wale masle mein steps se faida hota hai.' },
      },
      {
        q: { en: 'For a big writing job you should first ask for…', ur: 'Bare likhne ke kaam mein pehle kya maangein…' },
        options: [
          { en: 'An outline and questions', ur: 'Outline aur sawal' },
          { en: 'The full 10 pages at once', ur: 'Poore 10 page aik saath' },
        ],
        answer: 0,
        why: { en: 'A plan lets you fix direction before spending time and tokens.', ur: 'Plan se samt pehle theek hoti hai, waqt aur tokens bach jate hain.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-iterate',
    track: 'prompt',
    title: { en: 'Iterate: improve the answer with follow-ups', ur: 'Dobara behtar karein: follow-up se jawab sudharein' },
    minutes: 4,
    level: 'beginner',
    summary: {
      en: 'The first answer is a draft; short, specific follow-ups make it good.',
      ur: 'Pehla jawab draft hota hai; chhotay, saaf follow-ups use acha bana dete hain.',
    },
    body: {
      en: `## Do not restart, refine

Many beginners get an average answer, say "AI is useless", and leave. Experts do the opposite: they treat the first answer as a draft and give small, clear feedback.

## Good follow-up patterns

- **Shorter / longer**: "Cut it to 80 words."
- **Tone**: "More friendly, less formal."
- **Focus**: "Keep point 2 and 4, remove the rest."
- **Fix a problem**: "The second paragraph is too general. Add a real example from a small shop."
- **Compare**: "Give 3 other versions with different openings."
- **Critique**: "What are the 3 weakest parts? Then fix them."

${F}
Turn 1: Write a LinkedIn post about my first freelance project.
Turn 2: Good start. Make the first line a hook, remove the hashtags,
        and cut it by a third.
Turn 3: Keep this version. Now give 3 alternative first lines.
${F}

## Be specific in feedback

${F}
WEAK:   "Not good, do again."
STRONG: "Too formal for Instagram. Rewrite with simple words, one
         emoji, and end with a question."
${F}

## Let the model critique itself

${F}
Read your answer as a strict editor. List 3 problems, then give an
improved version.
${F}

## When to start a new chat

If the chat becomes long and messy, ask: "Summarise the final version and our decisions in 5 bullets." Open a new chat and paste that summary. This also saves tokens.

> Change one thing at a time. Then you know which change helped.

!> Do not keep arguing if the answer is stuck. Rewrite your original prompt with what you learned instead.`,
      ur: `## Dobara shuru mat karein, behtar karein

Bohat se beginners aam jawab milne par kehte hain "AI bekaar hai" aur chor dete hain. Maahir ulta karte hain: pehle jawab ko draft samajhte hain aur chhoti saaf feedback dete hain.

## Acche follow-up ke namoonay

- **Chhota / lamba**: "80 words tak chhota karo."
- **Tone**: "Zyada dostana, kam formal."
- **Focus**: "Point 2 aur 4 rakho, baaqi hatao."
- **Masla theek karo**: "Doosra paragraph bohat aam hai. Chhoti dukaan ki asli misaal daalo."
- **Muwazna**: "Alag shuruaat ke saath 3 aur versions do."
- **Critique**: "3 sab se kamzor hissay batao. Phir theek karo."

${F}
Turn 1: Mere pehle freelance project par LinkedIn post likho.
Turn 2: Acha start hai. Pehli line hook banao, hashtags hatao,
        aur aik tihai chhota karo.
Turn 3: Ye version rakho. Ab pehli line ke 3 aur options do.
${F}

## Feedback saaf dein

${F}
KAMZOR:  "Acha nahi, dobara karo."
MAZBOOT: "Instagram ke liye bohat formal hai. Aasan lafz mein likho,
          aik emoji, aur aakhir mein sawal."
${F}

## Model se khud critique karwayein

${F}
Apna jawab sakht editor ki tarah parho. 3 masle likho, phir behtar
version do.
${F}

## Nayi chat kab kholein

Chat lambi aur uljhi ho jaye to kahein: "Final version aur hamare faislay 5 bullets mein likho." Nayi chat kholein aur wo khulasa paste karein. Is se tokens bhi bachte hain.

> Aik waqt mein aik cheez badlein. Phir pata chalta hai kis change ne kaam kiya.

!> Jawab atak jaye to behes mat karein. Jo seekha uske saath apna asli prompt dobara likhein.`,
    },
    tryIt: 'Here is a draft: {{paste draft}}\n\nAct as a strict editor. List the 3 weakest parts, then give an improved version. Then give 3 alternative first lines.',
    quiz: [
      {
        q: { en: 'The first answer is average. What is best?', ur: 'Pehla jawab aam hai. Behtareen kya hai?' },
        options: [
          { en: 'Give a clear follow-up to improve it', ur: 'Behtar karne ke liye saaf follow-up dein' },
          { en: 'Give up', ur: 'Chor dein' },
        ],
        answer: 0,
        why: { en: 'First answers are drafts.', ur: 'Pehle jawab draft hote hain.' },
      },
      {
        q: { en: 'Which feedback is better?', ur: 'Kaun si feedback behtar hai?' },
        options: [
          { en: 'Bad, redo.', ur: 'Bura hai, dobara karo.' },
          { en: 'Too formal; use simple words and end with a question.', ur: 'Bohat formal hai; aasan lafz aur aakhir mein sawal.' },
        ],
        answer: 1,
        why: { en: 'Specific feedback shows what to change.', ur: 'Saaf feedback batati hai kya badalna hai.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-short-prompts',
    track: 'prompt',
    title: { en: 'Short prompts that work', ur: 'Chhotay prompts jo kaam karte hain' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'Short prompts save tokens and time when the task is simple; use a tiny formula to keep them clear.',
      ur: 'Aasan kaam mein chhotay prompts tokens aur waqt bachate hain; chhota formula unhein saaf rakhta hai.',
    },
    body: {
      en: `## When short is better

Long prompts cost more tokens and are slower to write. For simple, common tasks (translate, fix grammar, summarise, rename), a short prompt is enough and often gives a cleaner answer.

Use a longer prompt when the task is new, risky, creative in a special style, or must follow strict rules.

## The short-prompt formula

${F}
VERB + WHAT + FOR WHOM + SIZE/FORMAT
${F}

${F}
Summarise this email for my boss in 3 bullets.
Translate to simple English, keep names unchanged.
Fix grammar only. Do not change the meaning.
Rewrite for WhatsApp: friendly, under 40 words.
${F}

## Before and after

${F}
TOO LONG:
Hello! I hope you are doing well. I would be very grateful if you
could kindly help me by looking at the following paragraph and, if
possible, improving the grammar a little bit, thank you so much...
${F}

${F}
SHORT:
Fix grammar only, keep my words:
{{text}}
${F}

## Ready short prompts

- "Explain {{topic}} like I am 12, in 5 lines."
- "Give 10 title ideas for {{topic}}, max 8 words each."
- "Make this shorter by half, keep the key facts: {{text}}"
- "Turn these notes into a to-do list with priorities: {{notes}}"
- "What are 3 mistakes beginners make in {{topic}}?"
- "Reply to this message politely, in 2 sentences: {{message}}"
- "Pros and cons of {{option}} in a 2-column table."

> Skip greetings and "please kindly" chains. Polite is fine, but every extra word is a token.

!> If a short prompt gives a poor answer, do not just repeat it. Add the missing block: context, example or format.`,
      ur: `## Chhota kab behtar hai

Lambe prompts mein zyada tokens lagte hain aur likhne mein der lagti hai. Aasan, aam kaam (translate, grammar theek, khulasa, naam badalna) mein chhota prompt kaafi hota hai aur aksar saaf jawab deta hai.

Lamba prompt tab use karein jab kaam naya ho, risky ho, khaas style ka creative ho, ya sakht rules ho.

## Chhotay prompt ka formula

${F}
VERB + KYA + KIS KE LIYE + SIZE/FORMAT
${F}

${F}
Is email ka mere boss ke liye 3 bullets mein khulasa likho.
Aasan English mein translate karo, naam na badlo.
Sirf grammar theek karo. Matlab na badlo.
WhatsApp ke liye dobara likho: dostana, 40 words se kam.
${F}

## Pehle aur baad

${F}
BOHAT LAMBA:
Assalam o alaikum! Umeed hai aap khairiyat se hon ge. Main bohat
shukar guzar hoon ga agar aap meherbani kar ke neeche wala paragraph
dekh kar agar mumkin ho to thori si grammar behtar kar dein...
${F}

${F}
CHHOTA:
Sirf grammar theek karo, mere lafz rakho:
{{text}}
${F}

## Tayyar chhotay prompts

- "{{topic}} 12 saal ke bachay ko 5 lines mein samjhao."
- "{{topic}} ke 10 title ideas do, har aik max 8 words."
- "Ye aadha karo, ahem facts rakho: {{text}}"
- "In notes ko priority ke saath to-do list banao: {{notes}}"
- "{{topic}} mein beginners ki 3 ghaltiyan batao."
- "Is message ka 2 jumlon mein polite reply likho: {{message}}"
- "{{option}} ke pros aur cons 2 column table mein."

> Salam dua aur "please kindly" ki lambi zanjeer chor dein. Adab theek hai, lekin har extra lafz aik token hai.

!> Chhota prompt kamzor jawab de to wohi dobara mat likhein. Missing block add karein: context, misaal ya format.`,
    },
    tryIt: 'Make this shorter by half, keep the key facts, and keep my tone: {{text}}',
    quiz: [
      {
        q: { en: 'When is a short prompt a good choice?', ur: 'Chhota prompt kab acha hai?' },
        options: [
          { en: 'For simple, common tasks', ur: 'Aasan, aam kaam ke liye' },
          { en: 'For every task, always', ur: 'Har kaam ke liye, hamesha' },
        ],
        answer: 0,
        why: { en: 'Complex or risky tasks need more detail.', ur: 'Mushkil ya risky kaam mein zyada detail chahiye.' },
      },
      {
        q: { en: 'A short prompt gave a poor answer. What now?', ur: 'Chhote prompt ne kamzor jawab diya. Ab kya?' },
        options: [
          { en: 'Add context, an example, or a format', ur: 'Context, misaal ya format add karein' },
          { en: 'Send the same prompt 10 times', ur: 'Wohi prompt 10 dafa bhejein' },
        ],
        answer: 0,
        why: { en: 'Find the missing block.', ur: 'Missing block dhoondein.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-system-instructions',
    track: 'prompt',
    title: { en: 'System prompts, custom instructions, Projects and Gems', ur: 'System prompts, custom instructions, Projects aur Gems' },
    minutes: 6,
    level: 'intermediate',
    summary: {
      en: 'Save your rules once so every chat starts with them, instead of retyping.',
      ur: 'Apne rules aik dafa save karein taake har chat unke saath shuru ho, bar bar likhna na paray.',
    },
    body: {
      en: `## The idea

Some instructions are the same every time: your tone, your job, your language, your rules. Instead of pasting them in every chat, save them in a place the app reads first.

## The names in each product

- **Claude**: *Projects* (a workspace with instructions and files) and profile preferences.
- **ChatGPT**: *Custom instructions* (global) and *Projects*; also custom GPTs.
- **Gemini**: *Gems* (your own saved helpers with instructions).
- **API**: the *system prompt*, a field that sets the model's role and rules.

Menu names can change, so open Settings or the sidebar and look for these words.

## What to put in

${F}
You are my writing assistant for a small online business in Pakistan.
Audience: customers who read on phones.
Style: simple English, short sentences, friendly.
Rules:
- Never invent prices or facts. Ask me if unsure.
- Keep replies under 120 words unless I ask for more.
- If my message is in Roman Urdu, reply in Roman Urdu.
${F}

## Before and after

${F}
BEFORE (every chat):
"Please write simple English, short, friendly, under 120 words, I
run a small shop, do not invent prices..."  (typed again and again)
${F}

${F}
AFTER:
Saved once in a Project / Gem. In the chat you only write:
"Reply to this customer: {{message}}"
${F}

## Tips

1. Keep it short. 100 to 300 words is plenty.
2. Write rules as clear sentences, with a reason when it helps.
3. Add facts that never change: business name, products, policies.
4. Make one Project or Gem per job (customer replies, study, coding).
5. Review it every month and remove old rules.

!> Do not put passwords, client data or secrets in saved instructions or project files. Someone with access to your account could see them.

> Saved instructions use tokens in every chat. Keep them tight.`,
      ur: `## Khayal

Kuch hidayat har dafa aik jaisi hoti hain: aap ka tone, kaam, zuban, rules. Har chat mein paste karne ki bajaye unhein aisi jagah save karein jo app pehle parhti hai.

## Har product mein naam

- **Claude**: *Projects* (hidayat aur files wala workspace) aur profile preferences.
- **ChatGPT**: *Custom instructions* (global) aur *Projects*; custom GPTs bhi.
- **Gemini**: *Gems* (hidayat ke saath aap ke apne saved madadgaar).
- **API**: *system prompt*, wo field jo model ka role aur rules tay karti hai.

Menu ke naam badal sakte hain, is liye Settings ya sidebar kholein aur ye lafz dhoondein.

## Kya likhein

${F}
Tum Pakistan ke aik chhote online business ke liye mere writing
assistant ho.
Audience: customers jo phone par parhte hain.
Style: aasan English, chhote jumlay, dostana.
Rules:
- Qeematein ya facts kabhi mat banao. Yaqeen na ho to mujh se poochho.
- Jawab 120 words se kam, jab tak main zyada na maangoon.
- Mera message Roman Urdu mein ho to Roman Urdu mein jawab do.
${F}

## Pehle aur baad

${F}
PEHLE (har chat mein):
"Aasan English, chhota, dostana, 120 words se kam, main chhoti dukaan
chalata hoon, qeematein mat banana..."  (bar bar likha)
${F}

${F}
BAAD:
Project / Gem mein aik dafa save. Chat mein sirf:
"Is customer ko reply likho: {{message}}"
${F}

## Tips

1. Chhota rakhein. 100 se 300 words kaafi hain.
2. Rules saaf jumlon mein likhein, zaroorat ho to wajah ke saath.
3. Wo facts daalein jo kabhi nahi badalte: business ka naam, products, policies.
4. Har kaam ke liye alag Project ya Gem (customer replies, parhai, coding).
5. Har mahine dekhein aur purane rules hatayein.

!> Saved instructions ya project files mein password, client data ya raaz mat rakhein. Aap ke account tak pahunchne wala dekh sakta hai.

> Saved instructions har chat mein tokens kharch karti hain. Mukhtasir rakhein.`,
    },
    tryIt: 'Help me write custom instructions (about 150 words) that I can save in a Project or Gem. My job: {{job}}. My audience: {{audience}}. My language and tone: {{language and tone}}. My rules: {{rules}}. Write them as short, clear sentences.',
    quiz: [
      {
        q: { en: 'What is the main benefit of Projects, Gems and custom instructions?', ur: 'Projects, Gems aur custom instructions ka bara faida?' },
        options: [
          { en: 'You do not retype the same rules in every chat', ur: 'Har chat mein wohi rules dobara nahi likhne parte' },
          { en: 'The model becomes 10x smarter', ur: 'Model 10 guna hoshiyar ho jata hai' },
        ],
        answer: 0,
        why: { en: 'They save your repeated setup.', ur: 'Ye aap ka baar baar ka setup save karte hain.' },
      },
      {
        q: { en: 'What should you NOT put in saved instructions?', ur: 'Saved instructions mein kya NAHI rakhna chahiye?' },
        options: [
          { en: 'Your preferred tone', ur: 'Pasandida tone' },
          { en: 'Passwords and client data', ur: 'Password aur client data' },
        ],
        answer: 1,
        why: { en: 'Secrets do not belong in saved text.', ur: 'Raaz saved text mein nahi rakhne chahiye.' },
      },
    ],
    updated: '2026-12',
    sources: [
      'https://support.claude.com/en/articles/9517075-what-are-projects',
      'https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt',
      'https://support.google.com/gemini/answer/15146780',
    ],
  },
  {
    id: 'prompt-files-long-docs',
    track: 'prompt',
    title: { en: 'Prompts with files and long documents', ur: 'Files aur lambe documents ke saath prompts' },
    minutes: 5,
    level: 'intermediate',
    summary: {
      en: 'Put the document first, ask the question last, and ask for quotes so you can verify.',
      ur: 'Document pehle rakhein, sawal aakhir mein, aur quotes maangein taake verify kar sakein.',
    },
    body: {
      en: `## Basics

You can upload PDFs, Word files, spreadsheets and images in most apps. The model reads them like text you pasted. Long files use many tokens, so be clear about what you want from them.

## Good pattern for long documents

1. Put the **document first**.
2. Put your **question or task last**.
3. Tell the model to **quote** the exact lines it uses.
4. Tell it what to do if the answer is **not in the document**.

${F}
<document>
{{paste text or attach the file}}
</document>

Task: Find the payment terms and the cancellation rules.
First quote the exact sentences you use. Then explain each in one
simple line. If something is not in the document, write "Not found".
${F}

## Before and after

${F}
BEFORE:
Summarise this contract.
(You get a smooth summary. Is every claim really in the contract?)
${F}

${F}
AFTER:
Read the contract. Give me: 1) the 5 most important obligations for
me, each with a quote and the page or clause number; 2) anything
unusual or risky; 3) questions I should ask a lawyer.
Use only the document. Write "Not found" if missing.
${F}

## Tips

- Many files? Name them: "In File A and File B, compare the refund rules."
- Very long file? Ask for it in parts: "Summarise pages 1-20 first."
- Scanned PDFs or photos: ask the model to read the text first, then fix mistakes you see.
- Ask "Which parts are you least sure about?"

!> Check important facts in the original file yourself. Never rely on a summary alone for legal, medical or money decisions.

!> Do not upload files with private client data unless you are allowed to and have checked the privacy settings.`,
      ur: `## Buniyad

Aksar apps mein aap PDF, Word files, spreadsheets aur images upload kar sakte hain. Model unhein paste kiye gaye text ki tarah parhta hai. Lambi files mein bohat tokens lagte hain, is liye saaf likhein ke un se kya chahiye.

## Lambe documents ka acha tareeqa

1. **Document pehle** rakhein.
2. **Sawal ya kaam aakhir** mein.
3. Model se kahein jo lines use kare un ka **quote** de.
4. Batayein ke jawab document mein **na ho** to kya kare.

${F}
<document>
{{text paste karein ya file attach karein}}
</document>

Task: Payment terms aur cancellation rules dhoondo.
Pehle jo jumlay use kiye un ka exact quote do. Phir har aik ko aik
aasan line mein samjhao. Document mein na ho to "Not found" likho.
${F}

## Pehle aur baad

${F}
PEHLE:
Is contract ka khulasa likho.
(Khulasa saaf milta hai. Kya har baat waqai contract mein hai?)
${F}

${F}
BAAD:
Contract parho. Do: 1) mere liye 5 sab se ahem zimmedariyan, har aik ke
saath quote aur page ya clause number; 2) kuch ghair mamooli ya risky;
3) wakeel se poochne ke sawal.
Sirf document use karo. Na mile to "Not found" likho.
${F}

## Tips

- Kai files? Naam dein: "File A aur File B mein refund rules ka muwazna karo."
- Bohat lambi file? Hisson mein maango: "Pehle page 1-20 ka khulasa."
- Scan PDF ya photo: pehle text parhne ko kahein, phir jo ghalti dikhe theek karwayein.
- Poochein: "Kin hissay par tumhein sab se kam yaqeen hai?"

!> Ahem facts original file mein khud check karein. Qanooni, sehat ya paison ke faislay sirf khulase par mat karein.

!> Private client data wali files tab upload karein jab ijazat ho aur privacy settings dekh li hon.`,
    },
    tryIt: '<document>\n{{paste the document text here}}\n</document>\n\nTask: List the 5 most important points for me. For each point, first quote the exact sentence from the document, then explain it in one simple line. If something is not in the document, write "Not found".',
    quiz: [
      {
        q: { en: 'Where should a long document go in the prompt?', ur: 'Lamba document prompt mein kahan rakhein?' },
        options: [
          { en: 'First, with the question last', ur: 'Pehle, sawal aakhir mein' },
          { en: 'After 10 other lines', ur: '10 aur lines ke baad' },
        ],
        answer: 0,
        why: { en: 'Document first, question last works well for long inputs.', ur: 'Lambe input mein document pehle, sawal aakhir mein acha chalta hai.' },
      },
      {
        q: { en: 'Why ask for quotes?', ur: 'Quotes kyun maangein?' },
        options: [
          { en: 'So you can check the answer in the source', ur: 'Taake jawab source mein check kar sakein' },
          { en: 'To make it longer', ur: 'Lamba karne ke liye' },
        ],
        answer: 0,
        why: { en: 'Quotes make mistakes easy to spot.', ur: 'Quotes se ghalti pakarna aasan hota hai.' },
      },
    ],
    updated: '2026-12',
    sources: [
      'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/long-context-tips',
      S_OPENAI,
      S_GOOGLE,
    ],
  },
  {
    id: 'prompt-chaining',
    track: 'prompt',
    title: { en: 'Prompt chaining: big jobs in small steps', ur: 'Prompt chaining: bara kaam chhotay qadmon mein' },
    minutes: 5,
    level: 'advanced',
    summary: {
      en: 'Split a big job into several prompts where each answer feeds the next.',
      ur: 'Bare kaam ko kai prompts mein torein jahan har jawab agle ka input bane.',
    },
    body: {
      en: `## The idea

One huge prompt that says "research, plan, write, edit and format everything" often gives a shallow result. Instead, make a **chain**: small steps, one job each. You can check and fix every step.

## Example chain: a blog post

${F}
Step 1 - Ideas
"Give 10 blog topics for {{audience}} about {{theme}}."

Step 2 - Choose and outline
"Topic {{chosen}}. Make an outline with 5 headings and 2 bullets each."

Step 3 - Draft
"Using this outline, write section 1 only, 150 words. {{outline}}"

Step 4 - Edit
"Edit this draft: shorter sentences, remove repeats, keep my tone."

Step 5 - Package
"Write 3 title options and a 20-word summary for sharing."
${F}

## Before and after

${F}
BEFORE:
Write a complete 2000-word guide on exporting handmade goods, with
sources, examples and a checklist.
(Often generic, with made-up sources.)
${F}

${F}
AFTER (chain):
1. List the steps to export handmade goods from Pakistan (short list).
2. For each step, ask me what I know. (You answer.)
3. Write the guide one step at a time, 200 words each.
4. Make a checklist from the full guide.
5. List claims I must verify on official sites.
${F}

## Why chains work

- Each step has a clear goal and format.
- You can stop and correct early.
- Results are easier to check.
- Total cost is often lower because you avoid redoing one giant answer.

## Tips

1. Copy only the **needed** output into the next step, not the whole chat.
2. Use the same labels or tags for the handover, such as <outline>.
3. Add a checking step: "Find errors or missing facts in this draft."
4. Keep a short list of your steps; it becomes your template.

> In apps you chain by hand. In the API or tools like automation apps, code can run the chain for you.`,
      ur: `## Khayal

Aik bohat bara prompt jo kahe "research, plan, likho, edit karo aur format karo" aksar halka natija deta hai. Is ke bajaye **chain** banayein: chhote qadam, har aik ka aik kaam. Har qadam check aur theek kar sakte hain.

## Chain ki misaal: blog post

${F}
Step 1 - Ideas
"{{audience}} ke liye {{theme}} par 10 blog topics do."

Step 2 - Chunein aur outline
"Topic {{chosen}}. 5 headings aur har aik ke 2 bullets ki outline banao."

Step 3 - Draft
"Is outline se sirf section 1 likho, 150 words. {{outline}}"

Step 4 - Edit
"Ye draft edit karo: chhotay jumlay, dohrao hatao, mera tone rakho."

Step 5 - Package
"Share karne ke liye 3 title options aur 20 words ka khulasa likho."
${F}

## Pehle aur baad

${F}
PEHLE:
Handmade cheezein export karne par 2000 words ki poori guide likho, sources,
misalon aur checklist ke saath.
(Aksar aam, banawati sources ke saath.)
${F}

${F}
BAAD (chain):
1. Pakistan se handmade cheezein export karne ke steps ki chhoti list do.
2. Har step ke liye mujh se poochho main kya jaanta hoon. (Aap jawab dein.)
3. Guide aik aik step karke likho, 200 words har aik.
4. Poori guide se checklist banao.
5. Wo claims likho jo mujhe official sites par verify karne hain.
${F}

## Chain kyun kaam karti hai

- Har step ka saaf maqsad aur format hota hai.
- Pehle hi rok kar theek kar sakte hain.
- Natije check karna aasan hota hai.
- Aik bara jawab dobara karne se bach kar kul kharch aksar kam hota hai.

## Tips

1. Agle step mein sirf **zaroori** output copy karein, poori chat nahi.
2. Handover mein aik jaisay labels ya tags, jaise <outline>.
3. Check ka step daalein: "Is draft mein ghaltiyan ya missing facts dhoondo."
4. Apne steps ki chhoti list rakhein; wohi aap ka template ban jati hai.

> Apps mein chain haath se chalti hai. API ya automation tools mein code ye chain khud chala sakta hai.`,
    },
    tryIt: 'I want to {{big goal}}. Do not start yet. Break this into 5 to 7 small steps. For each step write: the goal, what you need from me, and the exact prompt I should send. Then wait for my OK to begin step 1.',
    quiz: [
      {
        q: { en: 'What is prompt chaining?', ur: 'Prompt chaining kya hai?' },
        options: [
          { en: 'Using the output of one prompt as input for the next', ur: 'Aik prompt ka output agle prompt ka input banana' },
          { en: 'Writing one giant prompt', ur: 'Aik bohat bara prompt likhna' },
        ],
        answer: 0,
        why: { en: 'Small connected steps.', ur: 'Chhotay judey hue qadam.' },
      },
      {
        q: { en: 'Which is a benefit?', ur: 'Faida kaun sa hai?' },
        options: [
          { en: 'You can check and fix each step', ur: 'Har qadam check aur theek kar sakte hain' },
          { en: 'You never need to read the output', ur: 'Output parhne ki zaroorat nahi' },
        ],
        answer: 0,
        why: { en: 'Small steps are easier to verify.', ur: 'Chhotay qadam verify karna aasan hai.' },
      },
    ],
    updated: '2026-12',
    sources: [
      'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/chain-prompts',
      S_OPENAI,
      S_GOOGLE,
    ],
  },
  {
    id: 'prompt-common-mistakes',
    track: 'prompt',
    title: { en: 'Common prompt mistakes: a checklist', ur: 'Prompt ki aam ghaltiyan: checklist' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'Run this quick checklist when an answer disappoints you.',
      ur: 'Jawab pasand na aaye to ye jaldi checklist chalayein.',
    },
    body: {
      en: `## The checklist

Go through these questions when the answer is poor.

1. **Is the task clear?** One main job per prompt.
2. **Did I give context?** Who is it for, why, what exists?
3. **Did I say the format?** Length, list, table, tone.
4. **Did I mix instructions with data?** Use tags or sections.
5. **Is it too vague?** Replace "good" and "nice" with measurable words.
6. **Is it too much at once?** Split into steps.
7. **Did I give a wrong or confusing example?**
8. **Am I asking for facts it cannot know?** Recent news, private data, exact quotes without a source.
9. **Is the chat too long and messy?** Start a new one with a summary.
10. **Did I check the answer?** Names, numbers, links, code.

## Before and after

${F}
BEFORE:
Make my business plan good and professional and also design a logo and
write a website and tell me the market size in Pakistan for 2027.
${F}

${F}
AFTER:
Step 1 only: Here is my business idea: {{idea}}.
Write a one-page business plan with these headings: Problem, Customers,
Offer, Price, Costs, First 30 days. Use simple English.
For any market numbers, say "I do not have a reliable source" instead
of guessing.
${F}

## Other traps

- Asking for **guaranteed** results ("make me rich"). The model cannot promise that.
- Treating the model as always right. Ask: "What could be wrong here?"
- Long polite stories that hide the real task.
- Using the same weak prompt again and again hoping for luck.
- Pasting private data. See the safety lesson.

> Keep a notes file of prompts that worked. Reusing is faster than reinventing.

!> If a task is risky (health, law, money), the model is a helper, never the final judge.`,
      ur: `## Checklist

Jawab kamzor ho to ye sawal poochein.

1. **Kaam saaf hai?** Aik prompt, aik bara kaam.
2. **Context diya?** Kis ke liye, kyun, kya pehle se hai?
3. **Format bataya?** Lambai, list, table, tone.
4. **Hidayat aur data mix kar diye?** Tags ya sections use karein.
5. **Bohat mubham hai?** "Acha" aur "khoobsurat" ki jagah naapne wale lafz likhein.
6. **Aik saath bohat kuch?** Steps mein torein.
7. **Kya misaal ghalat ya uljhi hui thi?**
8. **Aisi cheez maang raha hoon jo wo jaanta hi nahi?** Taaza khabar, private data, source ke baghair exact quotes.
9. **Chat bohat lambi aur uljhi hai?** Khulase ke saath nayi chat kholein.
10. **Jawab check kiya?** Naam, numbers, links, code.

## Pehle aur baad

${F}
PEHLE:
Mera business plan acha aur professional banao aur logo bhi design karo
aur website likho aur 2027 mein Pakistan ki market size bhi batao.
${F}

${F}
BAAD:
Sirf Step 1: Mera business idea ye hai: {{idea}}.
Aik page ka business plan in headings ke saath likho: Problem, Customers,
Offer, Price, Costs, First 30 days. Aasan English mein.
Market numbers ke liye guess ki bajaye likho "Mere paas bharosay ka
source nahi."
${F}

## Aur jaal

- **Guarantee** wale natije maangna ("mujhe ameer bana do"). Model ye wada nahi kar sakta.
- Model ko hamesha sahi samajhna. Poochein: "Yahan kya ghalat ho sakta hai?"
- Lambi tameeezi kahani jo asli kaam chhupa de.
- Wohi kamzor prompt bar bar bhejna ke kismat chale.
- Private data paste karna. Safety lesson dekhein.

> Jo prompts kaam kar gaye unki notes file rakhein. Dobara istemal naya banane se tez hai.

!> Kaam risky ho (sehat, qanoon, paisa) to model madadgaar hai, aakhri faisla karne wala nahi.`,
    },
    tryIt: 'Here is my prompt and the answer I got. Tell me what is wrong with my prompt using this checklist: clear task, context, format, tags, vague words, too much at once, bad examples, facts it cannot know. Then rewrite my prompt.\n\nMy prompt: {{your prompt}}\nThe answer: {{the answer}}',
    quiz: [
      {
        q: { en: 'A prompt asks for 6 different jobs at once. What is the fix?', ur: 'Prompt aik saath 6 kaam maangta hai. Hal kya hai?' },
        options: [
          { en: 'Split into steps', ur: 'Steps mein torein' },
          { en: 'Make it even longer', ur: 'Aur lamba karein' },
        ],
        answer: 0,
        why: { en: 'One main job per prompt, or a chain.', ur: 'Aik prompt, aik bara kaam; ya chain.' },
      },
      {
        q: { en: 'What should you do when the model may not know a fact?', ur: 'Model ko fact na pata ho to kya karein?' },
        options: [
          { en: 'Tell it to say "I do not know" instead of guessing', ur: 'Use kahein guess ki bajaye "mujhe nahi pata" likhe' },
          { en: 'Force it to answer anyway', ur: 'Zabardasti jawab dilwayein' },
        ],
        answer: 0,
        why: { en: 'Permission to say "not sure" reduces made-up facts.', ur: '"Yaqeen nahi" kehne ki ijazat se banawati facts kam hote hain.' },
      },
      {
        q: { en: 'Which request should NOT be trusted blindly?', ur: 'Kis par aankh band kar ke bharosa nahi karna?' },
        options: [
          { en: 'Tone rewrite of my own email', ur: 'Apni email ka tone badalna' },
          { en: 'Medical or legal advice', ur: 'Tibbi ya qanooni mashwara' },
        ],
        answer: 1,
        why: { en: 'Risky topics need a real professional.', ur: 'Risky topics mein asli professional chahiye.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
  {
    id: 'prompt-urdu-roman-urdu',
    track: 'prompt',
    title: { en: 'Prompts in Urdu and Roman Urdu', ur: 'Urdu aur Roman Urdu mein prompts' },
    minutes: 5,
    level: 'beginner',
    summary: {
      en: 'You can write in Roman Urdu or mix languages; say clearly which language you want back.',
      ur: 'Aap Roman Urdu mein ya mix zuban mein likh sakte hain; saaf batayein jawab kis zuban mein chahiye.',
    },
    body: {
      en: `## Does it understand Roman Urdu?

Yes. Claude, ChatGPT and Gemini understand Roman Urdu (Urdu typed in English letters) and mixed Urdu-English very well, and also Urdu script. You do not have to write perfect English.

But Roman Urdu has no fixed spelling ("kya", "kia", "kiya"). If the answer misses your meaning, use clearer words or write the key part in English.

## Always say the reply language

${F}
BEFORE:
mujhe business idea do
(The reply may come in English or in Urdu script.)
${F}

${F}
AFTER:
Mujhe ghar se shuru hone wale 5 business ideas do. Jawab Roman Urdu mein
do (Urdu script nahi), aasan lafz, tech words English mein rakho.
Har idea ke saath shuru karne ka kharcha likho.
${F}

## Useful lines to add

- "Reply in Roman Urdu, as people type on WhatsApp."
- "Reply in Urdu script (Nastaliq style words)."
- "Reply in English, but explain hard words in Roman Urdu in brackets."
- "Keep technical words like prompt, token, API key in English."
- "Use simple words. Avoid heavy, bookish Urdu."

## Mixing languages

${F}
Is email ko professional English mein badlo, lekin neeche aik chhota
Roman Urdu khulasa bhi likho:
{{email}}
${F}

This is handy for translation, customer replies and learning English.

## Tips

1. Write instructions in the language you think best in. The model follows well.
2. For serious output (contracts, formal letters), ask for English first, then a translation, and have a fluent person check it.
3. Ask for a tone: "ghar ki baat cheet jaisa", or "official letter jaisa".
4. If the Urdu sounds odd, give a short example sentence of the style you like.
5. Quality is usually strongest in English. For hard tasks, you can ask in Roman Urdu but request the reasoning in English, then ask for a translation.

!> Check names, numbers and religious or cultural terms yourself. Translation tools can miss respect words or local meaning.`,
      ur: `## Kya ye Roman Urdu samajhta hai?

Ji haan. Claude, ChatGPT aur Gemini Roman Urdu (English letters mein Urdu) aur mix Urdu-English bohat acha samajhte hain, Urdu script bhi. Aap ko perfect English likhne ki zaroorat nahi.

Lekin Roman Urdu ki spelling tay nahi ("kya", "kia", "kiya"). Jawab matlab se hat jaye to saaf lafz likhein ya khaas hissa English mein likhein.

## Jawab ki zuban hamesha batayein

${F}
PEHLE:
mujhe business idea do
(Jawab English mein ya Urdu script mein aa sakta hai.)
${F}

${F}
BAAD:
Mujhe ghar se shuru hone wale 5 business ideas do. Jawab Roman Urdu mein
do (Urdu script nahi), aasan lafz, tech words English mein rakho.
Har idea ke saath shuru karne ka kharcha likho.
${F}

## Kaam ki lines

- "Roman Urdu mein jawab do, jaise log WhatsApp par likhte hain."
- "Urdu script mein jawab do."
- "English mein jawab do, lekin mushkil lafz ka matlab bracket mein Roman Urdu mein likho."
- "Technical words jaise prompt, token, API key English mein rakho."
- "Aasan lafz use karo. Bhari bharkam kitabi Urdu nahi."

## Zubanein mix karna

${F}
Is email ko professional English mein badlo, lekin neeche aik chhota
Roman Urdu khulasa bhi likho:
{{email}}
${F}

Translation, customer replies aur English seekhne ke liye acha hai.

## Tips

1. Hidayat us zuban mein likhein jis mein aap behtar sochte hain. Model acha follow karta hai.
2. Serious kaam (contract, formal khat) mein pehle English maangein, phir translation, aur kisi achi zuban jaanne wale se check karwayein.
3. Tone batayein: "ghar ki baat cheet jaisa", ya "official khat jaisa".
4. Urdu ajeeb lage to pasandida style ka chhota namoona jumla dein.
5. Quality aam tor par English mein sab se mazboot hoti hai. Mushkil kaam mein Roman Urdu mein poochein magar soch English mein maangein, phir translation.

!> Naam, numbers aur mazhabi ya saqafati lafz khud check karein. Translation tools adab ke lafz ya maqami matlab chhor sakte hain.`,
    },
    tryIt: 'Mujhe {{topic}} ke baare mein 5 aasan tips do. Jawab Roman Urdu mein do (Urdu script nahi), jaise log WhatsApp par likhte hain. Technical words English mein rakho. Har tip max 2 lines.',
    quiz: [
      {
        q: { en: 'Do you need perfect English to use AI?', ur: 'AI ke liye perfect English zaroori hai?' },
        options: [
          { en: 'No, Roman Urdu and mixed languages work well', ur: 'Nahi, Roman Urdu aur mix zuban acha chalti hai' },
          { en: 'Yes, always', ur: 'Haan, hamesha' },
        ],
        answer: 0,
        why: { en: 'The big models understand Roman Urdu.', ur: 'Bare models Roman Urdu samajhte hain.' },
      },
      {
        q: { en: 'What should you always add?', ur: 'Hamesha kya likhna chahiye?' },
        options: [
          { en: 'Which language and script you want in the reply', ur: 'Jawab kis zuban aur script mein chahiye' },
          { en: 'Nothing', ur: 'Kuch nahi' },
        ],
        answer: 0,
        why: { en: 'Otherwise the model may pick a different one.', ur: 'Warna model koi aur zuban chun sakta hai.' },
      },
      {
        q: { en: 'For a formal contract in two languages, what is wise?', ur: 'Do zubanon mein formal contract ke liye samajhdari kya hai?' },
        options: [
          { en: 'Have a fluent person check the translation', ur: 'Translation kisi achi zuban jaanne wale se check karwayein' },
          { en: 'Send it without reading', ur: 'Parhe baghair bhej dein' },
        ],
        answer: 0,
        why: { en: 'Important text needs human review.', ur: 'Ahem text ko insaan ka review chahiye.' },
      },
    ],
    updated: '2026-12',
    sources: [S_CLAUDE, S_OPENAI, S_GOOGLE],
  },
];
