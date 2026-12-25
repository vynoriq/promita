# Claude ke liye XML tags, ChatGPT aur Gemini ke liye markdown sections

*Prompt engineering · intermediate · 5 min · checked 2026-12*

**Saaf separators model ko hidayat aur data mein ghalat-malat karne se rokte hain.**

## Masla

Prompt mein hidayat, lamba text aur misalein sab mil jayen to model confuse ho sakta hai ke kya hukm hai aur kya sirf material. Separators ye masla hal karte hain.

## Claude: XML tarah ke tags

Anthropic ki guide `<document>`, `<instructions>`, `<example>` jaisay tags ka mashwara deti hai. Tag ke naam aap ki marzi, bas saaf naam rakhein aur har dafa wohi naam istemal karein.

```
<instructions>
Is article ka masroof manager ke liye 3 bullets mein khulasa likho.
</instructions>

<article>
{{yahan lamba article paste karein}}
</article>

<format>
Sirf bullets, har aik max 15 words.
</format>
```

## ChatGPT aur Gemini: markdown sections

OpenAI aur Google ki guides headings, lists aur triple quotes ya dashes jaisay delimiters se structure dikhati hain. Tags bhi chalte hain, lekin markdown aam style hai.

```
# Task
Is article ka masroof manager ke liye 3 bullets mein khulasa likho.

# Article
"""
{{yahan lamba article paste karein}}
"""

# Format
Sirf bullets, har aik max 15 words.
```

> **Tip:** Teeno apps mein tags aur markdown dono chalte hain. Jo aap ke prompt ko saaf banaye wohi use karein. Asal baat ye hai ke data saaf marked ho.

## Pehle aur baad

```
PEHLE:
Is text ki grammar theek karo aur formal banao Hi bro i wanted to ask
about the invoice please send it fast thanks
("formal banao" text ka hissa hai ya hukm?)
```

```
BAAD:
<task>Grammar theek karo aur formal banao.</task>
<text>Hi bro i wanted to ask about the invoice please send it fast thanks</text>
```

## Tips

- Lamba text tags ke andar rakhein aur naam se bulayein: "<article> ke text se ...".
- Output bhi tags mein maang sakte hain: "Jawab <answer> tags ke andar likho."
- Jo tag kholein, band bhi karein.

## Try karein

```
<instructions>
Summarise the text below in 3 bullets, max 15 words each. Then give one question I should ask next.
</instructions>

<text>
{{paste text here}}
</text>
```

## Quiz

1. Tags ya sections kyun istemal karein?
   - **Hidayat ko data se alag karne ke liye** ✓
   - Prompt ko khoobsurat dikhane ke liye
   - Saaf alag-alag rakhne se confusion nahi hota.
2. Kya XML tags sirf Claude mein chalte hain?
   - Haan, aur kahin nahi
   - **Nahi, doosri apps mein bhi chalte hain, lekin Claude ki guide unhein recommend karti hai** ✓
   - Koi bhi saaf separator madad karta hai; tags Claude mein mashhoor hain.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
