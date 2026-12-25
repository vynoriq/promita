# Common prompt mistakes: a checklist

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Run this quick checklist when an answer disappoints you.**

## The checklist

Go through these questions when the answer is poor.

1. **Is the task clear?** One main job per prompt.
2. **Did I give context?** Who is it for, why, what exists?
3. **Did I say the format?** Length, list, table, tone.
4. **Did I mix instructions with data?** Use tags or sections.
5. **Is it too vague?** Replace "good" and "nice" with measurable words.
6. **Is it too much at once?** Split into steps.
7. **Did I give a wrong or confusing example?**
8. **Am I asking for facts it cannot know?** Recent news, private data, exact quotes without a source.
9. **Is the chat too long and messy?** Start a new one with a summary.
10. **Did I check the answer?** Names, numbers, links, code.

## Before and after

```
BEFORE:
Make my business plan good and professional and also design a logo and
write a website and tell me the market size in Pakistan for 2027.
```

```
AFTER:
Step 1 only: Here is my business idea: {{idea}}.
Write a one-page business plan with these headings: Problem, Customers,
Offer, Price, Costs, First 30 days. Use simple English.
For any market numbers, say "I do not have a reliable source" instead
of guessing.
```

## Other traps

- Asking for **guaranteed** results ("make me rich"). The model cannot promise that.
- Treating the model as always right. Ask: "What could be wrong here?"
- Long polite stories that hide the real task.
- Using the same weak prompt again and again hoping for luck.
- Pasting private data. See the safety lesson.

> **Tip:** Keep a notes file of prompts that worked. Reusing is faster than reinventing.

> **Warning:** If a task is risky (health, law, money), the model is a helper, never the final judge.

## Try it

```
Here is my prompt and the answer I got. Tell me what is wrong with my prompt using this checklist: clear task, context, format, tags, vague words, too much at once, bad examples, facts it cannot know. Then rewrite my prompt.

My prompt: {{your prompt}}
The answer: {{the answer}}
```

## Quiz

1. A prompt asks for 6 different jobs at once. What is the fix?
   - **Split into steps** ✓
   - Make it even longer
   - One main job per prompt, or a chain.
2. What should you do when the model may not know a fact?
   - **Tell it to say "I do not know" instead of guessing** ✓
   - Force it to answer anyway
   - Permission to say "not sure" reduces made-up facts.
3. Which request should NOT be trusted blindly?
   - Tone rewrite of my own email
   - **Medical or legal advice** ✓
   - Risky topics need a real professional.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
