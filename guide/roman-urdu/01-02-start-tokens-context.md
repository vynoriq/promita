# Tokens aur context window, aasan lafzon mein

*AI ki bunyaad · beginner · 5 min · checked 2026-12*

**Token text ke chotay tukde hain jo model ginta hai; context window wo hadd hai jitna wo aik waqt mein yaad rakh sakta hai.**

## Token kya hai?

Model letters ya poore lafz nahi parhta. Wo **tokens** parhta hai: text ke chotay tukde. English mein aik token takreeban 4 letters, ya aik lafz ka teen chauthai hissa hota hai.

```
"Hello" -> 1 token
"Unbelievable" -> 3 tokens (Un + believ + able)
100 English words -> takreeban 130 tokens
1 page ki email (300 words) -> takreeban 400 tokens
```

Roman Urdu aur doosri zubanon mein wohi matlab ke liye aksar **zyada** tokens lagte hain, is liye thora mehnga hota hai aur window jaldi bharti hai.

## Context window kya hai?

Context window aik chat ke liye model ki **working memory** hai. Is mein aap ke messages, model ke jawab, upload ki hui files aur instructions sab aate hain. Agar window 200,000 tokens ki ho to ye takreeban 150,000 lafz, yani kuch kitabon jitni hai.

Chat bohat lambi ho jaye to purani baatein nikal jati hain ya model details bhool jata hai. Bohat lambi chat mein quality bhi kam ho sakti hai.

## Paison ke liye kyun zaroori hai

Paid plan aur API par aap input aur output dono tokens ke hisaab se dete hain. Output tokens aam tor par input se mehnge hote hain. App plans mein limit messages ki hoti hai, aur lambi chat limit jaldi khatam karti hai kyunke har dafa poori chat dobara parhi jati hai.

> **Tip:** Tip: Naye topic ke liye **nayi chat** kholein. Purani chat ki jagah chota khulasa paste karein.

> **Warning:** Upar ke token numbers andaza hain. Har model thora alag ginta hai, aur naye tokenizers same text par zyada tokens de sakte hain.

## Try karein

```
I will paste a long text below. First tell me roughly how many words it has. Then summarise it in 5 bullet points so I can start a fresh chat with only the summary.

{{long_text}}
```

## Quiz

1. 100 tokens takreeban kitne English words hote hain?
   - **Takreeban 75 words** ✓
   - Takreeban 400 words
   - Theek 100 words
   - Aik token takreeban aik lafz ka teen chauthai hota hai.
2. Context window kya hai?
   - Aap ki screen ka size
   - **Aik chat mein model kitna text sambhal sakta hai** ✓
   - Plan ki qeemat
   - Ye aik chat ki working memory hai.
3. Lambi chat mein tokens kaise bachayein?
   - **Chotay khulase ke saath nayi chat shuru karein** ✓
   - Usi chat mein hamesha likhte rahein
   - Nayi chat purani history dobara nahi parhti.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/context-windows
- https://platform.openai.com/tokenizer
- https://ai.google.dev/gemini-api/docs/tokens
