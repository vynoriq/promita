# Claude Code rozana use aur achhi aadatein

*Claude: setup aur istemal · intermediate · 6 min · checked 2026-12*

**CLAUDE.md, plan mode, /clear, /compact, permissions aur mehfooz aadatein.**

## Rozana ka aasaan routine

1. Terminal mein project folder kholein aur `claude` chalayein.
2. Chhota saaf kaam maangein aur file ke exact naam dein.
3. Manzoori se pehle parhein ke Claude kya badalne wala hai.
4. Nateeja check karein (app ya tests chalayein).
5. Naya kaam shuru karte waqt `/clear` use karein.

## CLAUDE.md

`CLAUDE.md` aapke project ki chhoti file hai. Claude har session ke shuru mein isay parhta hai. Project ke rules yahan likhein: tests kaise chalte hain, coding style, kin cheezon ko haath nahi lagana. Chhoti rakhein kyun ke har session mein parhi jati hai. `/init` likhne se shuruati file banane mein madad mil sakti hai.

## Plan mode aur permissions

**Shift+Tab** dabane se permission modes badalte hain. Inme se ek plan mode hai, jahan Claude edit kiye baghair plan dikhata hai. Bari tabdeeliyon ke liye use karein. Permission mode tay karta hai ke Claude baghair poochay kya kar sakta hai.

## Context saaf rakhna

- `/clear` nayi conversation shuru karta hai. Wapas jane ke liye `/resume`.
- `/compact` purani conversation ko summary bana deta hai.
- Context bharne se pehle Claude khud bhi compact karta hai.

## Achhi aadatein

- Ek session mein ek kaam.
- Exact path dein: "src/login.ts ka bug theek karo".
- Bari tabdeeli se pehle copy ya Git use karein.

> **Warning:** Aisi command manzoor na karein jo samajh na aaye. Apni secret files ya keys kabhi na parhne dein.

> **Tip:** Bari tabdeeli se pehle poochein: "kya galat ho sakta hai?"

## Try karein

```
Write a short CLAUDE.md for a small {{type of}} project. Include: how to run it, how to test it, 3 coding rules, and 2 things never to change. Max 15 lines.
```

## Quiz

1. /clear kya karta hai?
   - Project delete karta hai
   - **Nayi conversation shuru karta hai** ✓
   - Logout karta hai
   - /clear nayi conversation shuru karta hai; /resume purani wapas la sakta hai.
2. CLAUDE.md chhoti kyun rakhein?
   - **Har session mein parhi jati hai** ✓
   - Files lambi nahi ho sakteen
   - Yeh secret hai
   - Har extra line har session mein tokens leti hai.

## Sources

- https://code.claude.com/docs/en/quickstart
- https://code.claude.com/docs/en/best-practices
