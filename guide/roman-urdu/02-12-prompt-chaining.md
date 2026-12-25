# Prompt chaining: bara kaam chhotay qadmon mein

*Prompt engineering · advanced · 5 min · checked 2026-12*

**Bare kaam ko kai prompts mein torein jahan har jawab agle ka input bane.**

## Khayal

Aik bohat bara prompt jo kahe "research, plan, likho, edit karo aur format karo" aksar halka natija deta hai. Is ke bajaye **chain** banayein: chhote qadam, har aik ka aik kaam. Har qadam check aur theek kar sakte hain.

## Chain ki misaal: blog post

```
Step 1 - Ideas
"{{audience}} ke liye {{theme}} par 10 blog topics do."

Step 2 - Chunein aur outline
"Topic {{chosen}}. 5 headings aur har aik ke 2 bullets ki outline banao."

Step 3 - Draft
"Is outline se sirf section 1 likho, 150 words. {{outline}}"

Step 4 - Edit
"Ye draft edit karo: chhotay jumlay, dohrao hatao, mera tone rakho."

Step 5 - Package
"Share karne ke liye 3 title options aur 20 words ka khulasa likho."
```

## Pehle aur baad

```
PEHLE:
Handmade cheezein export karne par 2000 words ki poori guide likho, sources,
misalon aur checklist ke saath.
(Aksar aam, banawati sources ke saath.)
```

```
BAAD (chain):
1. Pakistan se handmade cheezein export karne ke steps ki chhoti list do.
2. Har step ke liye mujh se poochho main kya jaanta hoon. (Aap jawab dein.)
3. Guide aik aik step karke likho, 200 words har aik.
4. Poori guide se checklist banao.
5. Wo claims likho jo mujhe official sites par verify karne hain.
```

## Chain kyun kaam karti hai

- Har step ka saaf maqsad aur format hota hai.
- Pehle hi rok kar theek kar sakte hain.
- Natije check karna aasan hota hai.
- Aik bara jawab dobara karne se bach kar kul kharch aksar kam hota hai.

## Tips

1. Agle step mein sirf **zaroori** output copy karein, poori chat nahi.
2. Handover mein aik jaisay labels ya tags, jaise <outline>.
3. Check ka step daalein: "Is draft mein ghaltiyan ya missing facts dhoondo."
4. Apne steps ki chhoti list rakhein; wohi aap ka template ban jati hai.

> **Tip:** Apps mein chain haath se chalti hai. API ya automation tools mein code ye chain khud chala sakta hai.

## Try karein

```
I want to {{big goal}}. Do not start yet. Break this into 5 to 7 small steps. For each step write: the goal, what you need from me, and the exact prompt I should send. Then wait for my OK to begin step 1.
```

## Quiz

1. Prompt chaining kya hai?
   - **Aik prompt ka output agle prompt ka input banana** ✓
   - Aik bohat bara prompt likhna
   - Chhotay judey hue qadam.
2. Faida kaun sa hai?
   - **Har qadam check aur theek kar sakte hain** ✓
   - Output parhne ki zaroorat nahi
   - Chhotay qadam verify karna aasan hai.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/chain-prompts
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
