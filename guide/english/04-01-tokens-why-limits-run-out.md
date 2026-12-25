# Why your limit runs out

*Save tokens and money · beginner · 4 min · checked 2026-12*

**Long chats make Claude re-read everything, so each new message costs more.**

## What is a token?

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

> **Tip:** Short chat, small files, small model: the simple formula to last longer.

> **Warning:** Repeating "continue" or "try again" many times in one huge chat is the fastest way to burn your limit.

## Exercise

Count how many messages your longest chat has. Next time, start a new chat at about 10 messages.

## Try it

```
Explain with a simple example why a 30-message chat costs much more than ten 3-message chats. Use numbers and keep it under 120 words.
```

## Quiz

1. Why do long chats cost more?
   - **The whole chat is re-read each message** ✓
   - The internet is slower
   - Claude gets tired
   - History is sent again every turn.
2. What is a token?
   - A coin
   - **A small piece of text** ✓
   - A password
   - Tokens are pieces of words.

## Sources

- https://support.claude.com/en/articles/9797557-usage-limit-best-practices
