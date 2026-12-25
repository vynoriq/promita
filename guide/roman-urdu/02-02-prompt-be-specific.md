# Saaf likhein: mubham aur wazeh

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Theek theek likhein kya chahiye, kis ke liye aur kitna; ghalat jawab guess se aate hain.**

## Mubham prompt kyun fail hota hai

Aap likhein "meri CV mein madad karo" to model ko aap ka kaam, mulk, lambai aur style guess karna parta hai. Wo average guess karta hai, aur average boring hota hai.

Socho aik naya colleague hai jo aap ke kaam ke baare mein kuch nahi jaanta. Use kya batana parega taake wo theek kare?

## Pehle aur baad

```
MUBHAM:
Mujhe diet plan do.
```

```
WAZEH:
Karachi mein rehne wale 30 saal ke mard ke liye 7 din ka vegetarian
diet plan banao, wazan 70 kg, 2 mahine mein 3 kg kam karna hai.
Budget roz ka Rs 600 se kam. Local dukaan ki cheezein use karo.
Nashta, lunch, dinner aur aik snack do. Plan table mein dikhao.
Note likho ke pehle doctor se poochna chahiye.
```

```
MUBHAM:
Machine learning samjhao.
```

```
WAZEH:
Machine learning 15 saal ke bachay ko 120 words mein samjhao.
Roz marra ki aik misaal do (jaise YouTube suggestions).
Maths nahi, mushkil lafz nahi.
```

## Saaf likhne ke tareeqay

- **Audience**: bachay, boss, customer ke liye.
- **Size**: 100 words, 5 bullets, 3 options.
- **Style**: formal, dostana, mazahiya, aasan.
- **Hadood**: budget, waqt, aap ke paas tools.
- **Kya karna / na karna**: "'revolutionary' lafz use mat karo."

> **Tip:** Sirf ye na kahein ke kya nahi karna; ye bhi kahein ke kya karna hai. "Chhote aasan jumlay likho" behtar hai "mushkil mat likho" se.

> **Warning:** Zyada lafz hamesha behtar nahi. Wo lafz likhein jo guess khatam karein, bharti ke nahi.

## Try karein

```
Help me with {{topic}}. Before you answer, ask me up to 5 questions about my audience, goal, length and style, so you do not have to guess. Then wait for my reply.
```

## Quiz

1. Kaun sa prompt zyada wazeh hai?
   - Chai ke baare mein kuch likho.
   - **Chai shop ke customers ke liye hamari nayi elaichi chai par 80 words likho, dostana andaz.** ✓
   - Is mein audience, size, topic aur andaz sab hain.
2. Prompt ke ziyada lafz kya karein?
   - **Guess khatam karein** ✓
   - Sirf jagah bharein
   - Kaam ki detail madad deti hai, bharti nahi.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
