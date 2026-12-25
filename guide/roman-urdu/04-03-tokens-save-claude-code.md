# Claude Code mein tokens bachayein

*Tokens aur paise bachayein · intermediate · 4 min · checked 2026-12*

**Saaf context, chhoti CLAUDE.md, exact paths aur sahi model.**

## Claude Code zyada kyun kharch karta hai

Claude Code files parhta hai, commands chalata hai aur poori session context mein rakhta hai. Har step text barhata hai aur agla step sab dobara parhta hai.

## Tokens bachane ki aadatein

1. **Kaamon ke beech /clear.** Naya kaam saaf conversation se shuru karein.
2. **Lambi session mein /compact.** Yeh purani history ki chhoti summary bana deta hai. Context bharne se pehle Claude khud bhi compact karta hai.
3. **CLAUDE.md chhoti rakhein.** Har session mein parhi jati hai. Sirf zaroori rules.
4. **Aasaan kaam ke liye chhota model.** Typo, rename aur chhoti edits ko sab se bara model nahi chahiye. Claude Code ke andar model command se badlein.
5. **Exact file path dein.** "src/utils/date.ts ka date bug theek karo" "kahin date bug dhundo" se sasta hai.
6. **Bare logs se bachein.** 5,000 lines ke errors paste na karein. Pehla error aur uske aas paas ki lines dein, ya kahein ke log ka sirf aakhri hissa parhe.
7. **Ek kaam, ek session.** Mili jali baatein context bhar deti hain.
8. **Bare kaam se pehle plan.** Chhota plan lambi ghalat koshish se bachata hai.

> **Tip:** Kahein: "Sirf batao kya badla, lambi wazahat nahi."

> **Tip:** Agar plan usage dikhata hai to baar baar check karein, taake hairat na ho.

> **Warning:** Claude Code ke saath API key use karein to har token ka paisa lagta hai. Console ka usage page dekhte rahein.

## Chhota test

Agli session mein har naye kaam se pehle `/clear` chalayein aur dekhein limit kitni der chalti hai.

## Try karein

```
Here is a long error log: {{paste}}. Show me which 10 lines matter most and explain what to send to Claude Code instead of the whole log.
```

## Quiz

1. /compact kya karta hai?
   - **Purani history ki summary banata hai** ✓
   - Files delete karta hai
   - Windows update karta hai
   - Yeh history ko summary mein chhota karta hai.
2. Kaun si request sasti hai?
   - Kahin ka bug theek karo
   - **src/utils/date.ts ka date bug theek karo** ✓
   - Poora computer check karo
   - Exact path dhundne ka kharch bachata hai.

## Sources

- https://code.claude.com/docs/en/best-practices
- https://code.claude.com/docs/en/quickstart
