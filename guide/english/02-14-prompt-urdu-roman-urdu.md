# Prompts in Urdu and Roman Urdu

*Prompt engineering · beginner · 5 min · checked 2026-12*

**You can write in Roman Urdu or mix languages; say clearly which language you want back.**

## Does it understand Roman Urdu?

Yes. Claude, ChatGPT and Gemini understand Roman Urdu (Urdu typed in English letters) and mixed Urdu-English very well, and also Urdu script. You do not have to write perfect English.

But Roman Urdu has no fixed spelling ("kya", "kia", "kiya"). If the answer misses your meaning, use clearer words or write the key part in English.

## Always say the reply language

```
BEFORE:
mujhe business idea do
(The reply may come in English or in Urdu script.)
```

```
AFTER:
Mujhe ghar se shuru hone wale 5 business ideas do. Jawab Roman Urdu mein
do (Urdu script nahi), aasan lafz, tech words English mein rakho.
Har idea ke saath shuru karne ka kharcha likho.
```

## Useful lines to add

- "Reply in Roman Urdu, as people type on WhatsApp."
- "Reply in Urdu script (Nastaliq style words)."
- "Reply in English, but explain hard words in Roman Urdu in brackets."
- "Keep technical words like prompt, token, API key in English."
- "Use simple words. Avoid heavy, bookish Urdu."

## Mixing languages

```
Is email ko professional English mein badlo, lekin neeche aik chhota
Roman Urdu khulasa bhi likho:
{{email}}
```

This is handy for translation, customer replies and learning English.

## Tips

1. Write instructions in the language you think best in. The model follows well.
2. For serious output (contracts, formal letters), ask for English first, then a translation, and have a fluent person check it.
3. Ask for a tone: "ghar ki baat cheet jaisa", or "official letter jaisa".
4. If the Urdu sounds odd, give a short example sentence of the style you like.
5. Quality is usually strongest in English. For hard tasks, you can ask in Roman Urdu but request the reasoning in English, then ask for a translation.

> **Warning:** Check names, numbers and religious or cultural terms yourself. Translation tools can miss respect words or local meaning.

## Try it

```
Mujhe {{topic}} ke baare mein 5 aasan tips do. Jawab Roman Urdu mein do (Urdu script nahi), jaise log WhatsApp par likhte hain. Technical words English mein rakho. Har tip max 2 lines.
```

## Quiz

1. Do you need perfect English to use AI?
   - **No, Roman Urdu and mixed languages work well** ✓
   - Yes, always
   - The big models understand Roman Urdu.
2. What should you always add?
   - **Which language and script you want in the reply** ✓
   - Nothing
   - Otherwise the model may pick a different one.
3. For a formal contract in two languages, what is wise?
   - **Have a fluent person check the translation** ✓
   - Send it without reading
   - Important text needs human review.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
