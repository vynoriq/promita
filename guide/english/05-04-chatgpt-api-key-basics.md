# OpenAI API key basics

*ChatGPT · intermediate · 4 min · checked 2026-12*

**Create a secret key on platform.openai.com and keep it safe.**

## What is it for?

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

> **Warning:** Do not share your API key with anyone. Never put it in a public post, a screenshot, GitHub or a mobile app.

> **Warning:** If you think it leaked, delete it (trash icon next to the key) and make a new one. Apps that used the old key will stop working until you update them.

> **Tip:** Use a separate key for each project so you can delete one without breaking others.

## Quick check

A key you can read in a public place is a key someone else can use on your bill.

## Try it

```
Explain in 6 simple points how to keep an API key safe, including what to do the minute I notice it leaked.
```

## Quiz

1. When is the full secret key shown?
   - **Only when created** ✓
   - Every day
   - Never
   - Copy it when you create it.
2. Key leaked. What now?
   - Ignore it
   - **Delete it and create a new one** ✓
   - Post it to friends
   - Delete the old key and update your apps.

## Sources

- https://help.openai.com/en/articles/4936850-where-do-i-find-my-openai-api-key
- https://platform.openai.com/api-keys
