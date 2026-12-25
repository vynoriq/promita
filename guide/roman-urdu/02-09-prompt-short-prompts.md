# Chhotay prompts jo kaam karte hain

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Aasan kaam mein chhotay prompts tokens aur waqt bachate hain; chhota formula unhein saaf rakhta hai.**

## Chhota kab behtar hai

Lambe prompts mein zyada tokens lagte hain aur likhne mein der lagti hai. Aasan, aam kaam (translate, grammar theek, khulasa, naam badalna) mein chhota prompt kaafi hota hai aur aksar saaf jawab deta hai.

Lamba prompt tab use karein jab kaam naya ho, risky ho, khaas style ka creative ho, ya sakht rules ho.

## Chhotay prompt ka formula

```
VERB + KYA + KIS KE LIYE + SIZE/FORMAT
```

```
Is email ka mere boss ke liye 3 bullets mein khulasa likho.
Aasan English mein translate karo, naam na badlo.
Sirf grammar theek karo. Matlab na badlo.
WhatsApp ke liye dobara likho: dostana, 40 words se kam.
```

## Pehle aur baad

```
BOHAT LAMBA:
Assalam o alaikum! Umeed hai aap khairiyat se hon ge. Main bohat
shukar guzar hoon ga agar aap meherbani kar ke neeche wala paragraph
dekh kar agar mumkin ho to thori si grammar behtar kar dein...
```

```
CHHOTA:
Sirf grammar theek karo, mere lafz rakho:
{{text}}
```

## Tayyar chhotay prompts

- "{{topic}} 12 saal ke bachay ko 5 lines mein samjhao."
- "{{topic}} ke 10 title ideas do, har aik max 8 words."
- "Ye aadha karo, ahem facts rakho: {{text}}"
- "In notes ko priority ke saath to-do list banao: {{notes}}"
- "{{topic}} mein beginners ki 3 ghaltiyan batao."
- "Is message ka 2 jumlon mein polite reply likho: {{message}}"
- "{{option}} ke pros aur cons 2 column table mein."

> **Tip:** Salam dua aur "please kindly" ki lambi zanjeer chor dein. Adab theek hai, lekin har extra lafz aik token hai.

> **Warning:** Chhota prompt kamzor jawab de to wohi dobara mat likhein. Missing block add karein: context, misaal ya format.

## Try karein

```
Make this shorter by half, keep the key facts, and keep my tone: {{text}}
```

## Quiz

1. Chhota prompt kab acha hai?
   - **Aasan, aam kaam ke liye** ✓
   - Har kaam ke liye, hamesha
   - Mushkil ya risky kaam mein zyada detail chahiye.
2. Chhote prompt ne kamzor jawab diya. Ab kya?
   - **Context, misaal ya format add karein** ✓
   - Wohi prompt 10 dafa bhejein
   - Missing block dhoondein.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
