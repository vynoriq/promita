# Output format: list, table, JSON, lambai

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Model ko jawab ki theek shakal aur size batayein taake foran istemal ho sakay.**

## Format kyun zaroori hai

Acha jawab ghalat shakal mein ho to theek karne mein waqt lagta hai. Pehle socho jawab kaise istemal hoga, phir wohi shakal maango.

## Aam formats

- **Bullet list**: jaldi ideas. "7 bullets do, har aik max 10 words."
- **Numbered steps**: how-to guide.
- **Table**: muwazna. "Table banao columns: Name, Price, Pros, Cons."
- **JSON**: apps aur code ke liye. "Sirf valid JSON do."
- **Lambai ki hadd**: "Max 100 words", "3 jumlay", "280 characters se kam".
- **Plain text**: "Markdown nahi, emojis nahi" (SMS mein paste karne ke liye acha).

## Pehle aur baad

```
PEHLE:
Notion aur Obsidian ka muwazna karo.
(600 words ka text milta hai.)
```

```
BAAD:
Student ke liye Notion aur Obsidian ka muwazna karo.
Format: table, columns Feature, Notion, Obsidian (6 rows).
Phir aik line: "X lo agar ... Y lo agar ...".
Kul 150 words se kam.
```

## JSON ki misaal

```
Is text se data nikalo aur SIRF valid JSON do, wazahat nahi, is shakal
mein:
{"name": "", "phone": "", "city": "", "order": []}

Text: "Salam, main Sana Multan se, 0300-0000000, mujhe 2 kg khajoor
aur 1 kg badam chahiye."
```

> **Tip:** Jo shakal chahiye uski misaal dikhayein. Models shakal bohat acha follow karte hain.

## Tips

- Missing data ke liye likhein: "Maloom na ho to null likho."
- Jaldi ho to likhein: "Pehle jawab, phir chhoti wajah."
- App mein paste karna ho to plain text maango, "Sure! Here is..." jaisi extra baat ke baghair.

## Try karein

```
Compare {{option A}} and {{option B}} for {{who you are}}. Format: a table with columns Feature, {{option A}}, {{option B}} (6 rows). Then one line: "Pick A if ... Pick B if ...". Total under 150 words.
```

## Quiz

1. Jawab app mein paste karna hai. Kya maangenge?
   - **Sirf valid JSON, extra baat nahi** ✓
   - Lamba essay
   - Apps ko saaf aur tay shuda shakal chahiye.
2. Format dikhane ka behtareen tareeqa?
   - **Shakal ki chhoti misaal dein** ✓
   - Umeed rakhein model guess kar le
   - Models shakal bohat acha copy karte hain.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
