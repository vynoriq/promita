# Claude API key: sign-up, billing and first request

*Claude: set up and use · intermediate · 6 min · checked 2026-12*

**Make a Console account, create a secret key and send one request with curl.**

## What is the API?

The API lets your own app or script talk to Claude. You pay for what you use (tokens). It is separate from the claude.ai chat plan.

## Steps

1. Open **platform.claude.com** and sign up for a Claude Console account.
2. Add billing or credits in the Console. The screen names can change, so look for Billing.
3. Open the API keys area and click create key. Give it a name.
4. Copy the key once and save it in a safe place. It starts with `sk-ant-`.
5. Set it as an environment variable. On Mac or Linux: `export ANTHROPIC_API_KEY="your key"`.

## First request with curl

```
curl https://api.anthropic.com/v1/messages \
  -H "content-type: application/json" \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2026-10-21" \
  -d '{"model": "claude-sonnet-5-6", "max_tokens": 300, "messages": [{"role": "user", "content": "Say hello in one line"}]}'
```

The answer is JSON. The reply text is inside content, and `usage` shows the tokens used. On Windows, curl lines may need small changes in PowerShell, or use WSL.

> **Tip:** Start with a small `max_tokens` so a mistake costs little.

## Keep the key secret

> **Warning:** Treat the key like a password. Never post it in chats, videos, screenshots, GitHub or inside a phone app.

> **Warning:** If a key leaks, delete it in the Console and make a new one.

- Use a separate key for each project.
- Set a spending limit if the Console offers one.

## Try it

```
Explain what each part of this API request does in simple words: URL, headers, model, max_tokens, messages. Then tell me what the usage field shows.
```

## Quiz

1. Where should an API key live?
   - In a public post
   - **In a safe place or environment variable** ✓
   - In a screenshot
   - Keys are secrets, like passwords.
2. What does max_tokens limit?
   - **Length of the answer** ✓
   - Your internet speed
   - Your age
   - It caps output tokens, which also caps cost.

## Sources

- https://platform.claude.com/docs/en/get-started
- https://platform.claude.com/docs/en/get-api-key
