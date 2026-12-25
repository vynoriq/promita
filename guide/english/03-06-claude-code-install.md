# Claude Code: what it is and how to install

*Claude: set up and use · intermediate · 6 min · checked 2026-12*

**Install Claude Code on Windows or Mac, log in and run it for the first time.**

## What is Claude Code?

Claude Code is a coding helper that runs in your terminal. It can read your project files, explain them, and change them when you approve.

You need a Claude paid plan (Pro, Max, Ultra, Team or Enterprise), a Claude Console account (API credits), or a supported cloud provider. A free claude.ai account is not in the list.

## Install on Windows (PowerShell)

1. Open **PowerShell**. The prompt starts with PS C:\.
2. Paste this and press Enter:

```
irm https://claude.ai/install.ps1 | iex
```

3. Wait. There is no progress bar.
4. Close the window, open a new one, and run `claude --version`. A version number means it worked.

Using CMD instead? The docs give a separate curl command for CMD. Winget also works: `winget install Anthropic.ClaudeCode`.

## Install on Mac

```
curl -fsSL https://claude.ai/install.sh | bash
```

Then open a new terminal and run `claude --version`.

> **Tip:** Git for Windows is recommended on Windows. Without it Claude Code uses PowerShell.

## First run and login

1. In the terminal, go to your project folder: `cd path\to\folder`.
2. Type `claude` and press Enter.
3. Follow the login prompts. Your browser opens to sign in.
4. Ask: "what does this project do?"

Type `/help` to see commands. Use `/login` to switch accounts.

> **Warning:** If `claude` is not recognised, the install folder is not in your PATH. Open a new terminal first, then check the official troubleshooting page.

## Try it

```
I just installed Claude Code. Give me a 5-step first-day plan to learn it safely on a small test folder, with one command to try at each step.
```

## Quiz

1. How do you check the install worked?
   - **Run claude --version** ✓
   - Restart the phone
   - Open Word
   - A working install prints a version number.
2. Which shell runs the Windows PowerShell install line?
   - **PowerShell** ✓
   - Excel
   - Browser address bar
   - The irm ... | iex line is for PowerShell.

## Sources

- https://code.claude.com/docs/en/quickstart
