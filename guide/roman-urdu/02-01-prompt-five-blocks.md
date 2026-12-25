# Acha prompt: 5 blocks

*Prompt engineering · beginner · 6 min · checked 2026-12*

**Role, task, context, examples aur output format se lagbhag har prompt saaf ho jata hai.**

## 5 blocks

1. **Role**: model kis ki tarah kaam kare.
2. **Task**: theek theek kya karna hai.
3. **Context**: us ko kin baaton ki zaroorat hai (kis ke liye, kyun, hadood).
4. **Examples**: acha jawab kaisa dikhta hai, us ka namoona.
5. **Output format**: jawab ki shakal.

Har dafa paanchon zaroori nahi. Task lazmi hai; jawab acha na aaye to baaqi add karein.

## Pehle aur baad

```
PEHLE:
Meri dukaan ke baare mein post likho.
```

```
BAAD:
Role: Tum aik dostana social media writer ho.
Task: Meri dukaan ki Eid sale ke liye aik Facebook post likho.
Context: Dukaan Lahore mein mardana kurtay bechti hai. 10 se 15 March
         tak 20% off. Customers mard, umar 20 se 40.
Examples: Andaz aisa ho: "Fresh kurtas, fair prices. Aaiye salam karein!"
Format: 60 words, 2 emojis, aakhir mein call to action.
```

Doosra prompt likhne mein 30 second zyada lagte hain lekin kai dafa dobara poochne se bacha leta hai.

## Yaad rakhne ka tareeqa

> **Tip:** Tum kaun? Kya karna hai? Kis ke liye aur kyun? Kis jaisa? Kis shakal mein?

## Tips

- Blocks alag lines par likhein. Labels aap ko aur model ko madad dete hain.
- Jawab ghalat aaye to dekhein kaun sa block missing tha, wo add karein.
- Acha prompt template ki tarah save karein aur nayi details ke saath dobara istemal karein.

```
Role: {{role}}
Task: {{task}}
Context: {{context}}
Examples: {{examples}}
Format: {{format}}
```

## Try karein

```
Role: You are a friendly social media writer.
Task: Write one short post announcing {{event or offer}}.
Context: My business is {{business}} in {{city}}. My customers are {{customers}}.
Examples: Tone like this: "{{one sample line}}".
Format: {{number}} words, {{number}} emojis, end with a call to action.
```

## Quiz

1. Kaun sa block lazmi hai?
   - **Task** ✓
   - Examples
   - Role
   - Task ke baghair kaam hi nahi; baaqi madadgaar hain.
2. Jawab bohat lamba hai. Kaun sa block theek karein?
   - **Output format** ✓
   - Role
   - Lambai aur shakal format block mein aati hai.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
