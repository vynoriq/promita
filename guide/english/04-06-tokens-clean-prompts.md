# Clean prompts: remove filler and repeats

*Save tokens and money · beginner · 4 min · checked 2026-12*

**Shorter prompts cost less and often work better. See a before and after.**

## What to remove

- **Filler words:** "please kindly if possible", "I was wondering if you could", "as you know".
- **Repeats:** the same rule written three times.
- **Odd spaces and blank lines:** many empty lines, spaces at line ends.
- **Pasted junk:** email signatures, menus, page numbers, ads.

## Before and after

**Before** (about 60 tokens):

```
Hello!!! I was wondering if you could please kindly help me, if it is possible, to write a short   email.    The email should be short. It is for my boss. The email is about leave tomorrow. Please make it polite and also short.
```

**After** (about 25 tokens):

```
Write a short, polite email to my boss asking for leave tomorrow.
```

Same result. Less than half the tokens. The counts are rough, because each model counts differently. A common rule of thumb is that 1 token is about 4 letters of English text.

## Steps to clean a prompt

1. Write what you want in one line.
2. Add only what is needed: who it is for, format, length.
3. Delete repeated sentences.
4. Remove extra spaces and blank lines.
5. Keep the important rules. Do not cut meaning to save a few tokens.

> **Tip:** Use the Vynoriq Studio editor to see your prompt in five blocks and trim each block.

> **Warning:** Shorter is not always better. A missing detail can cost a whole new request.

## Try it

```
Clean this prompt. Remove filler, repeats and extra spaces, but keep every real requirement. Show the cleaned version and list what you removed: {{paste your prompt}}
```

## Quiz

1. Which should you remove?
   - The main task
   - **Filler words and repeats** ✓
   - The format you need
   - Filler and repeats add tokens without meaning.
2. Roughly how long is 1 English token?
   - **About 4 letters** ✓
   - A whole page
   - One sentence
   - A common rule of thumb is about 4 characters.

## Sources

- https://support.claude.com/en/articles/9797557-usage-limit-best-practices
- https://platform.claude.com/docs/en/about-claude/pricing
