# Prompts with files and long documents

*Prompt engineering · intermediate · 5 min · checked 2026-12*

**Put the document first, ask the question last, and ask for quotes so you can verify.**

## Basics

You can upload PDFs, Word files, spreadsheets and images in most apps. The model reads them like text you pasted. Long files use many tokens, so be clear about what you want from them.

## Good pattern for long documents

1. Put the **document first**.
2. Put your **question or task last**.
3. Tell the model to **quote** the exact lines it uses.
4. Tell it what to do if the answer is **not in the document**.

```
<document>
{{paste text or attach the file}}
</document>

Task: Find the payment terms and the cancellation rules.
First quote the exact sentences you use. Then explain each in one
simple line. If something is not in the document, write "Not found".
```

## Before and after

```
BEFORE:
Summarise this contract.
(You get a smooth summary. Is every claim really in the contract?)
```

```
AFTER:
Read the contract. Give me: 1) the 5 most important obligations for
me, each with a quote and the page or clause number; 2) anything
unusual or risky; 3) questions I should ask a lawyer.
Use only the document. Write "Not found" if missing.
```

## Tips

- Many files? Name them: "In File A and File B, compare the refund rules."
- Very long file? Ask for it in parts: "Summarise pages 1-20 first."
- Scanned PDFs or photos: ask the model to read the text first, then fix mistakes you see.
- Ask "Which parts are you least sure about?"

> **Warning:** Check important facts in the original file yourself. Never rely on a summary alone for legal, medical or money decisions.

> **Warning:** Do not upload files with private client data unless you are allowed to and have checked the privacy settings.

## Try it

```
<document>
{{paste the document text here}}
</document>

Task: List the 5 most important points for me. For each point, first quote the exact sentence from the document, then explain it in one simple line. If something is not in the document, write "Not found".
```

## Quiz

1. Where should a long document go in the prompt?
   - **First, with the question last** ✓
   - After 10 other lines
   - Document first, question last works well for long inputs.
2. Why ask for quotes?
   - **So you can check the answer in the source** ✓
   - To make it longer
   - Quotes make mistakes easy to spot.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/long-context-tips
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
