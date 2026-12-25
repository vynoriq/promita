# Claude Code: yeh kya hai aur install kaise karein

*Claude: setup aur istemal · intermediate · 6 min · checked 2026-12*

**Windows ya Mac par Claude Code install karein, login karein aur pehli dafa chalayein.**

## Claude Code kya hai?

Claude Code coding madadgar hai jo aapke terminal mein chalta hai. Yeh aapke project ki files parh sakta hai, samjha sakta hai, aur aapki manzoori par badal bhi sakta hai.

Aapko Claude paid plan (Pro, Max, Ultra, Team ya Enterprise), Claude Console account (API credits) ya supported cloud provider chahiye. Free claude.ai account list mein nahi hai.

## Windows par install (PowerShell)

1. **PowerShell** kholein. Prompt PS C:\ se shuru hota hai.
2. Yeh paste karke Enter dabayein:

```
irm https://claude.ai/install.ps1 | iex
```

3. Intezar karein. Progress bar nahi aata.
4. Window band karke nayi kholein aur `claude --version` chalayein. Version number aaye to kaam ho gaya.

CMD use kar rahe hain? Docs mein CMD ke liye alag curl command hai. Winget bhi chalta hai: `winget install Anthropic.ClaudeCode`.

## Mac par install

```
curl -fsSL https://claude.ai/install.sh | bash
```

Phir naya terminal kholein aur `claude --version` chalayein.

> **Tip:** Windows par Git for Windows ka mashwara diya gaya hai. Uske baghair Claude Code PowerShell use karta hai.

## Pehli dafa chalana aur login

1. Terminal mein apne project folder mein jayein: `cd path\to\folder`.
2. `claude` likhein aur Enter dabayein.
3. Login ke prompts follow karein. Browser sign in ke liye khulta hai.
4. Poochein: "what does this project do?"

`/help` se commands dekhein. Account badalne ke liye `/login`.

> **Warning:** Agar `claude` pehchana na jaye to install folder PATH mein nahi hai. Pehle naya terminal kholein, phir official troubleshooting page dekhein.

## Try karein

```
I just installed Claude Code. Give me a 5-step first-day plan to learn it safely on a small test folder, with one command to try at each step.
```

## Quiz

1. Install theek hua ya nahi kaise dekhein?
   - **claude --version chalayein** ✓
   - Phone restart karein
   - Word kholein
   - Theek install version number dikhata hai.
2. Windows wali install line kahan chalti hai?
   - **PowerShell** ✓
   - Excel
   - Browser address bar
   - irm ... | iex line PowerShell ke liye hai.

## Sources

- https://code.claude.com/docs/en/quickstart
