# Kaun sa Claude model chunein?

*Claude: setup aur istemal · beginner · 5 min · checked 2026-12*

**Fable, Opus, Sonnet aur Haiku: taqat, qeemat aur kab kaun sa.**

## Asal baat

Bara model zyada samajhdar hai lekin mehnga hai aur limit jaldi khatam karta hai. Chhota model tez aur sasta hai. Jo sab se chhota kaam theek kare wohi use karein.

## Models aur API prices (Dec 2026, har million tokens par)

- **Claude Fable 5.2** (`claude-fable-5-2`): $8 input, $40 output.
- **Claude Opus 5.6** (`claude-opus-5-6`): $4 input, $20 output.
- **Claude Sonnet 5.6** (`claude-sonnet-5-6`): $2 input, $10 output.
- **Claude Haiku 5.5** (`claude-haiku-5-5`): $0.10 input, $0.50 output (100K tokens tak ke prompts ke liye).

## Aasaan rehnumai

- **Haiku:** tez saade kaam: sorting, chhote jawab, labels, chhoti text ka tarjuma.
- **Sonnet:** rozana ka intikhab: writing, coding, analysis.
- **Opus:** mushkil masle jinhein ghaur se sochna ho.
- **Fable:** sab se mushkil kaam. Tab try karein jab sasta model fail ho.

## Chunne ka tareeqa

1. Sonnet se shuru karein.
2. Jawab kamzor hon to ek darja upar jayein.
3. Jawab pehle hi achhe hon aur kaam aasaan ho to Haiku try karein.

> **Tip:** Prices badalti rehti hain. Budget banane se pehle official models page dekhein.

> **Tip:** claude.ai mein model chat box se chunte hain. Kaun se models milte hain, yeh aapke plan par hai.

> **Warning:** Naya tokenizer wohi text taqreeban 30% zyada tokens mein badal sakta hai. Apni text par test karein.

## Try karein

```
I have these jobs: {{list 4 jobs}}. For each one, tell me whether a small, medium or large AI model is enough, and why. Keep each answer to one line.
```

## Quiz

1. Sab se sasta model kaun sa hai?
   - Fable 5.2
   - Sonnet 5.6
   - **Haiku 5.5** ✓
   - Haiku $0.10 input / $0.50 output per million tokens hai.
2. Rozana kaam ke liye pehle kaun sa?
   - Hamesha sab se bara
   - **Sonnet, phir upar ya neeche** ✓
   - Random
   - Beech se shuru karke adjust karein.

## Sources

- https://platform.claude.com/docs/en/models/overview
- https://platform.claude.com/docs/en/about-claude/pricing
