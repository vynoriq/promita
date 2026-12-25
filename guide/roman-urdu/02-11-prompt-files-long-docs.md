# Files aur lambe documents ke saath prompts

*Prompt engineering · intermediate · 5 min · checked 2026-12*

**Document pehle rakhein, sawal aakhir mein, aur quotes maangein taake verify kar sakein.**

## Buniyad

Aksar apps mein aap PDF, Word files, spreadsheets aur images upload kar sakte hain. Model unhein paste kiye gaye text ki tarah parhta hai. Lambi files mein bohat tokens lagte hain, is liye saaf likhein ke un se kya chahiye.

## Lambe documents ka acha tareeqa

1. **Document pehle** rakhein.
2. **Sawal ya kaam aakhir** mein.
3. Model se kahein jo lines use kare un ka **quote** de.
4. Batayein ke jawab document mein **na ho** to kya kare.

```
<document>
{{text paste karein ya file attach karein}}
</document>

Task: Payment terms aur cancellation rules dhoondo.
Pehle jo jumlay use kiye un ka exact quote do. Phir har aik ko aik
aasan line mein samjhao. Document mein na ho to "Not found" likho.
```

## Pehle aur baad

```
PEHLE:
Is contract ka khulasa likho.
(Khulasa saaf milta hai. Kya har baat waqai contract mein hai?)
```

```
BAAD:
Contract parho. Do: 1) mere liye 5 sab se ahem zimmedariyan, har aik ke
saath quote aur page ya clause number; 2) kuch ghair mamooli ya risky;
3) wakeel se poochne ke sawal.
Sirf document use karo. Na mile to "Not found" likho.
```

## Tips

- Kai files? Naam dein: "File A aur File B mein refund rules ka muwazna karo."
- Bohat lambi file? Hisson mein maango: "Pehle page 1-20 ka khulasa."
- Scan PDF ya photo: pehle text parhne ko kahein, phir jo ghalti dikhe theek karwayein.
- Poochein: "Kin hissay par tumhein sab se kam yaqeen hai?"

> **Warning:** Ahem facts original file mein khud check karein. Qanooni, sehat ya paison ke faislay sirf khulase par mat karein.

> **Warning:** Private client data wali files tab upload karein jab ijazat ho aur privacy settings dekh li hon.

## Try karein

```
<document>
{{paste the document text here}}
</document>

Task: List the 5 most important points for me. For each point, first quote the exact sentence from the document, then explain it in one simple line. If something is not in the document, write "Not found".
```

## Quiz

1. Lamba document prompt mein kahan rakhein?
   - **Pehle, sawal aakhir mein** ✓
   - 10 aur lines ke baad
   - Lambe input mein document pehle, sawal aakhir mein acha chalta hai.
2. Quotes kyun maangein?
   - **Taake jawab source mein check kar sakein** ✓
   - Lamba karne ke liye
   - Quotes se ghalti pakarna aasan hota hai.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/long-context-tips
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
