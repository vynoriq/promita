# Claude Code daily use and good habits

*Claude: set up and use · intermediate · 6 min · checked 2026-12*

**CLAUDE.md, plan mode, /clear, /compact, permissions and safe habits.**

## A simple daily routine

1. Open your project folder in a terminal and run `claude`.
2. Ask for a small clear task with exact file names.
3. Read what Claude plans to change before you approve it.
4. Check the result (run the app or tests).
5. Use `/clear` when you start a new task.

## CLAUDE.md

`CLAUDE.md` is a short file in your project. Claude reads it at the start of every session. Put project rules there: how to run tests, coding style, things never to touch. Keep it short, because it is read every session. Typing `/init` can help you create a starting file.

## Plan mode and permissions

Press **Shift+Tab** to cycle permission modes. One of them is plan mode, where Claude thinks and shows a plan without editing. Use it for big changes. The permission mode decides what Claude may do without asking you.

## Keeping context clean

- `/clear` starts a fresh conversation. You can come back with `/resume`.
- `/compact` shortens the old conversation to a summary.
- Claude also compacts automatically before the context fills.

## Good habits

- One task per session.
- Give exact paths: "fix the bug in src/login.ts".
- Make a copy or use Git before big changes.

> **Warning:** Do not approve commands you do not understand. Never let it read your secret files or keys.

> **Tip:** Ask "what could go wrong?" before a big change.

## Try it

```
Write a short CLAUDE.md for a small {{type of}} project. Include: how to run it, how to test it, 3 coding rules, and 2 things never to change. Max 15 lines.
```

## Quiz

1. What does /clear do?
   - Deletes your project
   - **Starts a fresh conversation** ✓
   - Logs you out
   - /clear starts a new conversation; /resume can bring back the old one.
2. Why keep CLAUDE.md short?
   - **It is read every session** ✓
   - Files cannot be long
   - It is secret
   - Every extra line costs tokens in every session.

## Sources

- https://code.claude.com/docs/en/quickstart
- https://code.claude.com/docs/en/best-practices
