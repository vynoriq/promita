# Prompt chaining: big jobs in small steps

*Prompt engineering · advanced · 5 min · checked 2026-12*

**Split a big job into several prompts where each answer feeds the next.**

## The idea

One huge prompt that says "research, plan, write, edit and format everything" often gives a shallow result. Instead, make a **chain**: small steps, one job each. You can check and fix every step.

## Example chain: a blog post

```
Step 1 - Ideas
"Give 10 blog topics for {{audience}} about {{theme}}."

Step 2 - Choose and outline
"Topic {{chosen}}. Make an outline with 5 headings and 2 bullets each."

Step 3 - Draft
"Using this outline, write section 1 only, 150 words. {{outline}}"

Step 4 - Edit
"Edit this draft: shorter sentences, remove repeats, keep my tone."

Step 5 - Package
"Write 3 title options and a 20-word summary for sharing."
```

## Before and after

```
BEFORE:
Write a complete 2000-word guide on exporting handmade goods, with
sources, examples and a checklist.
(Often generic, with made-up sources.)
```

```
AFTER (chain):
1. List the steps to export handmade goods from Pakistan (short list).
2. For each step, ask me what I know. (You answer.)
3. Write the guide one step at a time, 200 words each.
4. Make a checklist from the full guide.
5. List claims I must verify on official sites.
```

## Why chains work

- Each step has a clear goal and format.
- You can stop and correct early.
- Results are easier to check.
- Total cost is often lower because you avoid redoing one giant answer.

## Tips

1. Copy only the **needed** output into the next step, not the whole chat.
2. Use the same labels or tags for the handover, such as <outline>.
3. Add a checking step: "Find errors or missing facts in this draft."
4. Keep a short list of your steps; it becomes your template.

> **Tip:** In apps you chain by hand. In the API or tools like automation apps, code can run the chain for you.

## Try it

```
I want to {{big goal}}. Do not start yet. Break this into 5 to 7 small steps. For each step write: the goal, what you need from me, and the exact prompt I should send. Then wait for my OK to begin step 1.
```

## Quiz

1. What is prompt chaining?
   - **Using the output of one prompt as input for the next** ✓
   - Writing one giant prompt
   - Small connected steps.
2. Which is a benefit?
   - **You can check and fix each step** ✓
   - You never need to read the output
   - Small steps are easier to verify.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/chain-prompts
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
