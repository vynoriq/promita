# Prompt ki aam ghaltiyan: checklist

*Prompt engineering · beginner · 5 min · checked 2026-12*

**Jawab pasand na aaye to ye jaldi checklist chalayein.**

## Checklist

Jawab kamzor ho to ye sawal poochein.

1. **Kaam saaf hai?** Aik prompt, aik bara kaam.
2. **Context diya?** Kis ke liye, kyun, kya pehle se hai?
3. **Format bataya?** Lambai, list, table, tone.
4. **Hidayat aur data mix kar diye?** Tags ya sections use karein.
5. **Bohat mubham hai?** "Acha" aur "khoobsurat" ki jagah naapne wale lafz likhein.
6. **Aik saath bohat kuch?** Steps mein torein.
7. **Kya misaal ghalat ya uljhi hui thi?**
8. **Aisi cheez maang raha hoon jo wo jaanta hi nahi?** Taaza khabar, private data, source ke baghair exact quotes.
9. **Chat bohat lambi aur uljhi hai?** Khulase ke saath nayi chat kholein.
10. **Jawab check kiya?** Naam, numbers, links, code.

## Pehle aur baad

```
PEHLE:
Mera business plan acha aur professional banao aur logo bhi design karo
aur website likho aur 2027 mein Pakistan ki market size bhi batao.
```

```
BAAD:
Sirf Step 1: Mera business idea ye hai: {{idea}}.
Aik page ka business plan in headings ke saath likho: Problem, Customers,
Offer, Price, Costs, First 30 days. Aasan English mein.
Market numbers ke liye guess ki bajaye likho "Mere paas bharosay ka
source nahi."
```

## Aur jaal

- **Guarantee** wale natije maangna ("mujhe ameer bana do"). Model ye wada nahi kar sakta.
- Model ko hamesha sahi samajhna. Poochein: "Yahan kya ghalat ho sakta hai?"
- Lambi tameeezi kahani jo asli kaam chhupa de.
- Wohi kamzor prompt bar bar bhejna ke kismat chale.
- Private data paste karna. Safety lesson dekhein.

> **Tip:** Jo prompts kaam kar gaye unki notes file rakhein. Dobara istemal naya banane se tez hai.

> **Warning:** Kaam risky ho (sehat, qanoon, paisa) to model madadgaar hai, aakhri faisla karne wala nahi.

## Try karein

```
Here is my prompt and the answer I got. Tell me what is wrong with my prompt using this checklist: clear task, context, format, tags, vague words, too much at once, bad examples, facts it cannot know. Then rewrite my prompt.

My prompt: {{your prompt}}
The answer: {{the answer}}
```

## Quiz

1. Prompt aik saath 6 kaam maangta hai. Hal kya hai?
   - **Steps mein torein** ✓
   - Aur lamba karein
   - Aik prompt, aik bara kaam; ya chain.
2. Model ko fact na pata ho to kya karein?
   - **Use kahein guess ki bajaye "mujhe nahi pata" likhe** ✓
   - Zabardasti jawab dilwayein
   - "Yaqeen nahi" kehne ki ijazat se banawati facts kam hote hain.
3. Kis par aankh band kar ke bharosa nahi karna?
   - Apni email ka tone badalna
   - **Tibbi ya qanooni mashwara** ✓
   - Risky topics mein asli professional chahiye.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
