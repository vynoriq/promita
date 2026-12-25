# Save tokens in Claude Code

*Save tokens and money · intermediate · 4 min · checked 2026-12*

**Clean context, short CLAUDE.md, exact paths and the right model.**

## Why Claude Code can use a lot

Claude Code reads files, runs commands and keeps the whole session in context. Every step adds text, and the next step reads it all again.

## Habits that save tokens

1. **/clear between tasks.** A new task should start with a clean conversation.
2. **/compact for long sessions.** It turns old history into a short summary. Claude also compacts automatically before the context fills.
3. **Keep CLAUDE.md short.** It is read every session. Only the rules that matter.
4. **Use a smaller model for simple work.** Typos, renames and small edits do not need the biggest model. Use the model command inside Claude Code to switch.
5. **Give exact file paths.** "Fix the date bug in src/utils/date.ts" is cheaper than "find the date bug somewhere".
6. **Avoid huge logs.** Do not paste 5,000 lines of errors. Paste the first error and the few lines around it, or ask Claude to read only the end of the log.
7. **One task, one session.** Mixed tasks fill the context.
8. **Plan first for big jobs.** A short plan avoids a long wrong attempt.

> **Tip:** Ask: "Reply with only what changed, no long explanation."

> **Tip:** Check usage regularly if your plan shows it, so no surprise.

> **Warning:** If you use an API key with Claude Code, you pay per token. Keep an eye on the Console usage page.

## Quick test

Next session, run `/clear` before every new task and compare how long your limit lasts.

## Try it

```
Here is a long error log: {{paste}}. Show me which 10 lines matter most and explain what to send to Claude Code instead of the whole log.
```

## Quiz

1. What does /compact do?
   - **Summarises old history** ✓
   - Deletes files
   - Updates Windows
   - It shortens history to a summary.
2. Which request is cheaper?
   - Fix the bug somewhere
   - **Fix the date bug in src/utils/date.ts** ✓
   - Check the whole computer
   - Exact paths save searching.

## Sources

- https://code.claude.com/docs/en/best-practices
- https://code.claude.com/docs/en/quickstart
