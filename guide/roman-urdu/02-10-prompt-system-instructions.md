# System prompts, custom instructions, Projects aur Gems

*Prompt engineering · intermediate · 6 min · checked 2026-12*

**Apne rules aik dafa save karein taake har chat unke saath shuru ho, bar bar likhna na paray.**

## Khayal

Kuch hidayat har dafa aik jaisi hoti hain: aap ka tone, kaam, zuban, rules. Har chat mein paste karne ki bajaye unhein aisi jagah save karein jo app pehle parhti hai.

## Har product mein naam

- **Claude**: *Projects* (hidayat aur files wala workspace) aur profile preferences.
- **ChatGPT**: *Custom instructions* (global) aur *Projects*; custom GPTs bhi.
- **Gemini**: *Gems* (hidayat ke saath aap ke apne saved madadgaar).
- **API**: *system prompt*, wo field jo model ka role aur rules tay karti hai.

Menu ke naam badal sakte hain, is liye Settings ya sidebar kholein aur ye lafz dhoondein.

## Kya likhein

```
Tum Pakistan ke aik chhote online business ke liye mere writing
assistant ho.
Audience: customers jo phone par parhte hain.
Style: aasan English, chhote jumlay, dostana.
Rules:
- Qeematein ya facts kabhi mat banao. Yaqeen na ho to mujh se poochho.
- Jawab 120 words se kam, jab tak main zyada na maangoon.
- Mera message Roman Urdu mein ho to Roman Urdu mein jawab do.
```

## Pehle aur baad

```
PEHLE (har chat mein):
"Aasan English, chhota, dostana, 120 words se kam, main chhoti dukaan
chalata hoon, qeematein mat banana..."  (bar bar likha)
```

```
BAAD:
Project / Gem mein aik dafa save. Chat mein sirf:
"Is customer ko reply likho: {{message}}"
```

## Tips

1. Chhota rakhein. 100 se 300 words kaafi hain.
2. Rules saaf jumlon mein likhein, zaroorat ho to wajah ke saath.
3. Wo facts daalein jo kabhi nahi badalte: business ka naam, products, policies.
4. Har kaam ke liye alag Project ya Gem (customer replies, parhai, coding).
5. Har mahine dekhein aur purane rules hatayein.

> **Warning:** Saved instructions ya project files mein password, client data ya raaz mat rakhein. Aap ke account tak pahunchne wala dekh sakta hai.

> **Tip:** Saved instructions har chat mein tokens kharch karti hain. Mukhtasir rakhein.

## Try karein

```
Help me write custom instructions (about 150 words) that I can save in a Project or Gem. My job: {{job}}. My audience: {{audience}}. My language and tone: {{language and tone}}. My rules: {{rules}}. Write them as short, clear sentences.
```

## Quiz

1. Projects, Gems aur custom instructions ka bara faida?
   - **Har chat mein wohi rules dobara nahi likhne parte** ✓
   - Model 10 guna hoshiyar ho jata hai
   - Ye aap ka baar baar ka setup save karte hain.
2. Saved instructions mein kya NAHI rakhna chahiye?
   - Pasandida tone
   - **Password aur client data** ✓
   - Raaz saved text mein nahi rakhne chahiye.

## Sources

- https://support.claude.com/en/articles/9517075-what-are-projects
- https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt
- https://support.google.com/gemini/answer/15146780
