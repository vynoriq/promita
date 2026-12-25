# Iterate: improve the answer with follow-ups

*Prompt engineering · beginner · 4 min · checked 2026-12*

**The first answer is a draft; short, specific follow-ups make it good.**

## Do not restart, refine

Many beginners get an average answer, say "AI is useless", and leave. Experts do the opposite: they treat the first answer as a draft and give small, clear feedback.

## Good follow-up patterns

- **Shorter / longer**: "Cut it to 80 words."
- **Tone**: "More friendly, less formal."
- **Focus**: "Keep point 2 and 4, remove the rest."
- **Fix a problem**: "The second paragraph is too general. Add a real example from a small shop."
- **Compare**: "Give 3 other versions with different openings."
- **Critique**: "What are the 3 weakest parts? Then fix them."

```
Turn 1: Write a LinkedIn post about my first freelance project.
Turn 2: Good start. Make the first line a hook, remove the hashtags,
        and cut it by a third.
Turn 3: Keep this version. Now give 3 alternative first lines.
```

## Be specific in feedback

```
WEAK:   "Not good, do again."
STRONG: "Too formal for Instagram. Rewrite with simple words, one
         emoji, and end with a question."
```

## Let the model critique itself

```
Read your answer as a strict editor. List 3 problems, then give an
improved version.
```

## When to start a new chat

If the chat becomes long and messy, ask: "Summarise the final version and our decisions in 5 bullets." Open a new chat and paste that summary. This also saves tokens.

> **Tip:** Change one thing at a time. Then you know which change helped.

> **Warning:** Do not keep arguing if the answer is stuck. Rewrite your original prompt with what you learned instead.

## Try it

```
Here is a draft: {{paste draft}}

Act as a strict editor. List the 3 weakest parts, then give an improved version. Then give 3 alternative first lines.
```

## Quiz

1. The first answer is average. What is best?
   - **Give a clear follow-up to improve it** ✓
   - Give up
   - First answers are drafts.
2. Which feedback is better?
   - Bad, redo.
   - **Too formal; use simple words and end with a question.** ✓
   - Specific feedback shows what to change.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
