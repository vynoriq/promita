# System prompts, custom instructions, Projects and Gems

*Prompt engineering · intermediate · 6 min · checked 2026-12*

**Save your rules once so every chat starts with them, instead of retyping.**

## The idea

Some instructions are the same every time: your tone, your job, your language, your rules. Instead of pasting them in every chat, save them in a place the app reads first.

## The names in each product

- **Claude**: *Projects* (a workspace with instructions and files) and profile preferences.
- **ChatGPT**: *Custom instructions* (global) and *Projects*; also custom GPTs.
- **Gemini**: *Gems* (your own saved helpers with instructions).
- **API**: the *system prompt*, a field that sets the model's role and rules.

Menu names can change, so open Settings or the sidebar and look for these words.

## What to put in

```
You are my writing assistant for a small online business in Pakistan.
Audience: customers who read on phones.
Style: simple English, short sentences, friendly.
Rules:
- Never invent prices or facts. Ask me if unsure.
- Keep replies under 120 words unless I ask for more.
- If my message is in Roman Urdu, reply in Roman Urdu.
```

## Before and after

```
BEFORE (every chat):
"Please write simple English, short, friendly, under 120 words, I
run a small shop, do not invent prices..."  (typed again and again)
```

```
AFTER:
Saved once in a Project / Gem. In the chat you only write:
"Reply to this customer: {{message}}"
```

## Tips

1. Keep it short. 100 to 300 words is plenty.
2. Write rules as clear sentences, with a reason when it helps.
3. Add facts that never change: business name, products, policies.
4. Make one Project or Gem per job (customer replies, study, coding).
5. Review it every month and remove old rules.

> **Warning:** Do not put passwords, client data or secrets in saved instructions or project files. Someone with access to your account could see them.

> **Tip:** Saved instructions use tokens in every chat. Keep them tight.

## Try it

```
Help me write custom instructions (about 150 words) that I can save in a Project or Gem. My job: {{job}}. My audience: {{audience}}. My language and tone: {{language and tone}}. My rules: {{rules}}. Write them as short, clear sentences.
```

## Quiz

1. What is the main benefit of Projects, Gems and custom instructions?
   - **You do not retype the same rules in every chat** ✓
   - The model becomes 10x smarter
   - They save your repeated setup.
2. What should you NOT put in saved instructions?
   - Your preferred tone
   - **Passwords and client data** ✓
   - Secrets do not belong in saved text.

## Sources

- https://support.claude.com/en/articles/9517075-what-are-projects
- https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt
- https://support.google.com/gemini/answer/15146780
