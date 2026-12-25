# Google AI Studio and your Gemini API key

*Gemini and Google AI · intermediate · 5 min · checked 2026-12*

**Get a Gemini API key from AI Studio and keep it safe.**

## What is Google AI Studio?

AI Studio is Google's place to try Gemini models and get an API key for your own apps. Google also has a free tier for the Gemini API, though limits and model access change, so check the official pages.

## Get an API key

1. Go to **aistudio.google.com/apikey** and sign in with your Google account.
2. Accept the Terms of Service. New users get a default Google Cloud project and key automatically.
3. If you already have Google Cloud projects, import them in the Projects view first, then open API Keys.
4. Click **Create API key**.
5. Copy the key and save it as the environment variable `GEMINI_API_KEY`.
6. If a brand-new key gives a 401 error, wait about a minute and try again.

> **Tip:** Imported projects may need verification before using the free tier, or you can set up billing for the paid tier.

## Keep it safe

> **Warning:** Treat the key like a password. A leaked key can use up your quota and cause unexpected charges.

> **Warning:** Never commit keys to Git. Do not put keys inside a website or phone app, because users can extract them.

- Set billing alerts if you use a paid tier.
- If a key leaks, create a new one, update your app, test it, then disable the old key.

## Try in AI Studio

Open a new prompt in AI Studio, type a question, and run it. Change the model or settings to see the difference.

## Try it

```
Explain the difference between using Gemini in the chat app and using the Gemini API through Google AI Studio. Give 3 examples of when each is better.
```

## Quiz

1. Where do you create a Gemini API key?
   - **aistudio.google.com/apikey** ✓
   - A random website
   - WhatsApp
   - Use Google AI Studio.
2. Can you put an API key inside a phone app?
   - Yes, it is safe
   - **No, users can extract it** ✓
   - Only on Sundays
   - Keys in client code can be extracted.

## Sources

- https://aistudio.google.com/docs/api-key
- https://ai.google.dev
