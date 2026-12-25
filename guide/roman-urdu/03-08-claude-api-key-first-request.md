# Claude API key: sign-up, billing aur pehli request

*Claude: setup aur istemal · intermediate · 6 min · checked 2026-12*

**Console account banayein, secret key banayein aur curl se ek request bhejein.**

## API kya hai?

API aapki apni app ya script ko Claude se baat karne deti hai. Aap jitna use karein (tokens) utna pay karte hain. Yeh claude.ai chat plan se alag hai.

## Steps

1. **platform.claude.com** kholein aur Claude Console account banayein.
2. Console mein billing ya credits add karein. Screen ke naam badal sakte hain, Billing dhundein.
3. API keys wala hissa kholein aur create key par click karein. Naam dein.
4. Key sirf ek dafa copy karke mehfooz jagah rakhein. Yeh `sk-ant-` se shuru hoti hai.
5. Isay environment variable bana dein. Mac ya Linux par: `export ANTHROPIC_API_KEY="your key"`.

## curl se pehli request

```
curl https://api.anthropic.com/v1/messages \
  -H "content-type: application/json" \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2026-10-21" \
  -d '{"model": "claude-sonnet-5-6", "max_tokens": 300, "messages": [{"role": "user", "content": "Say hello in one line"}]}'
```

Jawab JSON mein aata hai. Reply ka text content ke andar hota hai aur `usage` istemal hue tokens dikhata hai. Windows PowerShell mein curl line mein chhoti tabdeeli ho sakti hai, ya WSL use karein.

> **Tip:** Chhota `max_tokens` rakhein taake ghalti sasti paray.

## Key ko secret rakhein

> **Warning:** Key ko password ki tarah samjhein. Chat, video, screenshot, GitHub ya phone app mein kabhi na daalein.

> **Warning:** Key leak ho jaye to Console mein delete karke nayi bana lein.

- Har project ki alag key rakhein.
- Agar Console spending limit de to laga dein.

## Try karein

```
Explain what each part of this API request does in simple words: URL, headers, model, max_tokens, messages. Then tell me what the usage field shows.
```

## Quiz

1. API key kahan rakhni chahiye?
   - Public post mein
   - **Mehfooz jagah ya environment variable mein** ✓
   - Screenshot mein
   - Keys password ki tarah secret hoti hain.
2. max_tokens kya limit karta hai?
   - **Jawab ki lambai** ✓
   - Internet speed
   - Aapki umar
   - Yeh output tokens cap karta hai, is se cost bhi cap hoti hai.

## Sources

- https://platform.claude.com/docs/en/get-started
- https://platform.claude.com/docs/en/get-api-key
