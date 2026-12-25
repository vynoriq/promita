# Qadam ba qadam sochna aur "pehle plan"

*Prompt engineering · intermediate · 5 min · checked 2026-12*

**Mushkil kaam mein model se kahein ke final jawab se pehle plan ya soch likhe.**

## Kyun madad deta hai

Model aik waqt mein aik hissa likhta hai. Mushkil masle (maths, logic, planning, code) mein seedha final jawab de to ghalti ho sakti hai. Pehle apne steps likhe to natija aksar behtar hota hai.

## Aasan tareeqay

- "Step by step socho."
- "Pehle 5 steps ka plan banao. Mere OK ka intezar karo."
- "Jo facts use karoge un ki list likho. Phir jawab do."
- "Jawab se pehle aik dafa check kar lo."

```
PEHLE:
Rs 2,000 ki cheez par dukaan 15% off deti hai, phir nayi qeemat par 10% off.
Aakhri qeemat kya hai?
(Jaldi guess: 1,500, jo ghalat hai.)
```

```
BAAD:
Rs 2,000 ki cheez par dukaan 15% off deti hai, phir nayi qeemat par 10% off.
Step by step karo, har hisaab dikhao, phir aakhri qeemat alag line par likho.
(1) 2,000 - 15% = 1,700  (2) 1,700 - 10% = 1,530  Final: Rs 1,530
```

## Bare kaam ke liye pehle plan

Lambe kaam mein sab kuch aik saath na maango.

```
Mujhe ghar par bakery shuru karne par 10 page ki guide likhni hai.
Abhi LIKHO MAT. Pehle do:
1. 6 sections ki outline
2. 3 sawal jin ke jawab tumhein chahiye
Phir intezar karo.
```

## Naye "thinking" models

Aaj ki bohat si apps mein **thinking** ya **reasoning** mode hota hai jo ye andar hi andar karta hai. Ye dheema ho sakta hai aur limit zyada kharch karta hai. Aasan kaam mein band rakhein; mushkil mein on karein. Is mode mein "step by step socho" aksar zaroori nahi, lekin "ahem steps dikhao" phir bhi kaam ka hai.

> **Tip:** Maths, logic, plans aur code ke liye step-by-step istemal karein. Simple rewriting mein nahi.

> **Warning:** Dikhai gayi soch mein bhi ghalti ho sakti hai. Final jawab, khaas tor par numbers, check karein.

## Try karein

```
I want to {{big goal}}. Do not do it yet. First give me: 1) a plan in 5 steps, 2) the 3 biggest risks, 3) 3 questions you need me to answer. Then wait for my reply.
```

## Quiz

1. Step-by-step kab sab se kaam ka hai?
   - **Maths, logic, plans aur code** ✓
   - Salam dua
   - Mushkil, kai hisson wale masle mein steps se faida hota hai.
2. Bare likhne ke kaam mein pehle kya maangein…
   - **Outline aur sawal** ✓
   - Poore 10 page aik saath
   - Plan se samt pehle theek hoti hai, waqt aur tokens bach jate hain.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
