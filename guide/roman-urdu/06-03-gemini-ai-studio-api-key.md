# Google AI Studio aur Gemini API key

*Gemini aur Google AI · intermediate · 5 min · checked 2026-12*

**AI Studio se Gemini API key lein aur mehfooz rakhein.**

## Google AI Studio kya hai?

AI Studio Google ki jagah hai jahan Gemini models try karte hain aur apni apps ke liye API key lete hain. Gemini API ka free tier bhi hai, lekin limits aur model access badalte hain, is liye official pages dekhein.

## API key lein

1. **aistudio.google.com/apikey** par jayein aur Google account se sign in karein.
2. Terms of Service accept karein. Naye users ko default Google Cloud project aur key khud mil jati hai.
3. Pehle se Google Cloud projects hain to Projects view mein pehle import karein, phir API Keys kholein.
4. **Create API key** par click karein.
5. Key copy karke environment variable `GEMINI_API_KEY` mein rakhein.
6. Nayi key 401 error de to taqreeban ek minute ruk kar dobara try karein.

> **Tip:** Import kiye hue projects ko free tier se pehle verification chahiye ho sakti hai, ya paid tier ke liye billing set kar sakte hain.

## Mehfooz rakhein

> **Warning:** Key ko password ki tarah samjhein. Leak hui key aapka quota khatam kar sakti hai aur ghair mutawaqe charges la sakti hai.

> **Warning:** Keys Git mein commit na karein. Website ya phone app ke andar na rakhein, kyun ke users nikaal sakte hain.

- Paid tier par billing alerts lagayein.
- Key leak ho to nayi banayein, app update karein, test karein, phir purani disable karein.

## AI Studio mein aazmayein

AI Studio mein naya prompt kholein, sawal likhein aur run karein. Model ya settings badal kar farq dekhein.

## Try karein

```
Explain the difference between using Gemini in the chat app and using the Gemini API through Google AI Studio. Give 3 examples of when each is better.
```

## Quiz

1. Gemini API key kahan banate hain?
   - **aistudio.google.com/apikey** ✓
   - Koi random website
   - WhatsApp
   - Google AI Studio use karein.
2. Kya API key phone app ke andar rakh sakte hain?
   - Haan, mehfooz hai
   - **Nahi, users nikaal sakte hain** ✓
   - Sirf Itwaar ko
   - Client code mein rakhi key nikali ja sakti hai.

## Sources

- https://aistudio.google.com/docs/api-key
- https://ai.google.dev
