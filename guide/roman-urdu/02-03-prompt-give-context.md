# Context dein: model sirf wohi jaanta hai jo aap batayein

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Model ko batayein jawab kis ke liye hai, kyun chahiye aur kya pehle se tay hai.**

## Model zero se shuru karta hai

Chat ki shuruaat mein model aap ke baare mein, business, boss ya maqsad ke baare mein kuch nahi jaanta. Context chhor dein to aisa aam jawab milta hai jo sab par fit hota hai aur kisi ka kaam nahi karta.

## Acha context kya hota hai

- **Kaun**: aap, aap ka reader, customer.
- **Kyun**: kaam ke peeche maqsad.
- **Pehle se kya hai**: purana kaam, rules, numbers, deadlines.
- **Kya tay hai**: faislay jo badalne nahi.
- **Pehle kya ghalat hua**: taake wohi ghalti na ho.

## Pehle aur baad

```
PEHLE:
Is customer ko reply likho.
```

```
BAAD:
Main Rawalpindi mein chhoti online jooton ki dukaan chalata hoon.
Customer ko ghalat size gaya hai aur wo naraz hai. Hamara rule: 7 din
mein aik dafa free replace; return shipping customer ki tab jab size
ki ghalti uski ho. Is dafa ghalti HAMARI hai. Aasan English mein chhota
polite reply likho jis mein sorry ho, free exchange free pickup ke
saath ho, aur dabbe ki photo maangi jaye.

Customer ka message: "{{paste message}}"
```

Ab jawab aap ki asli dukaan, rule aur andaz ke mutabiq hoga.

## Aik jaldi trick

Model se poochein use kya chahiye:

```
Jawab dene se pehle woh 5 sab se zaroori baatein likho jo tumhein mujh
se abhi jaanni hain. Mere jawab ka intezar karo.
```

> **Tip:** **Kyun** bhi batayein. "Chhota rakho kyunke log phone par parhte hain" model ko sirf "chhota rakho" se behtar faisla karne deta hai.

> **Warning:** Context mein raaz paste na karein. Placeholders use karein (safety lesson dekhein).

## Try karein

```
I need help with {{task}}. Before you answer, ask me the 5 most important questions about my situation, my reader and my goal. Wait for my answers, then write the final version.
```

## Quiz

1. Nayi chat ki shuruaat mein model kya jaanta hai?
   - Mere baare mein sab kuch
   - **Sirf wo jo main chat mein likhoon** ✓
   - Memory ya project na ho to wo zero se shuru karta hai.
2. Hidayat mein wajah ("kyun") kyun likhein?
   - **Model behtar faisle karta hai** ✓
   - Jawab lamba ho jata hai
   - Wajah se model baat ko naye halaat mein lagata hai.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
