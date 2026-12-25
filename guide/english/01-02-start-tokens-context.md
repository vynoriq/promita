# Tokens and context windows, simply

*AI basics · beginner · 5 min · checked 2026-12*

**Tokens are small pieces of text the model counts; the context window is how many it can hold at once.**

## What is a token?

A model does not read letters or whole words. It reads **tokens**: small pieces of text. In English, one token is about 4 letters, or about three quarters of a word.

```
"Hello" -> 1 token
"Unbelievable" -> 3 tokens (Un + believ + able)
100 English words -> about 130 tokens
A 1-page email (300 words) -> about 400 tokens
```

Roman Urdu and other languages often need **more** tokens for the same meaning, so they cost a bit more and fill the window faster.

## What is a context window?

The context window is the model's **working memory** for one chat. It includes your messages, the model's replies, uploaded files and instructions. If a model has a 200,000-token window, that is roughly 150,000 words, about a few books.

When the chat gets too long, old parts are dropped or the model forgets details. Quality can also fall in very long chats.

## Why it matters for money

On paid plans and the API you pay per token, for both input and output. Output tokens usually cost more than input tokens. On app plans you get message limits instead, and long chats use up your limit faster because the whole chat is re-read each time.

> **Tip:** Tip: Start a **new chat** for a new topic. Paste a short summary instead of the whole old chat.

> **Warning:** Token counts above are rough. Different models count a little differently, and newer tokenizers can give more tokens for the same text.

## Try it

```
I will paste a long text below. First tell me roughly how many words it has. Then summarise it in 5 bullet points so I can start a fresh chat with only the summary.

{{long_text}}
```

## Quiz

1. About how many English words is 100 tokens?
   - **About 75 words** ✓
   - About 400 words
   - Exactly 100 words
   - One token is about three quarters of a word.
2. What is a context window?
   - The size of your screen
   - **How much text the model can hold in one chat** ✓
   - The price of the plan
   - It is the working memory of one chat.
3. How can you save tokens in a long chat?
   - **Start a new chat with a short summary** ✓
   - Keep adding to the same chat forever
   - A fresh chat does not re-read the old history.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/context-windows
- https://platform.openai.com/tokenizer
- https://ai.google.dev/gemini-api/docs/tokens
