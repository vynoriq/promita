# API par paisa bachayein, cost ki misal ke saath

*Tokens aur paise bachayein · intermediate · 7 min · checked 2026-12*

**Model ka intikhab, prompt caching, Batch, max_tokens aur pehle ginti.**

## Cost kam karne ke paanch tareeqe

1. **Sahi model chunein.** Haiku 5.5 $0.10 in / $0.50 out per million tokens hai; Sonnet 5.6 $2 / $10. Aasaan kaamon ke liye 20 guna sasta.
2. **Prompt caching.** Agar bohat si requests ek hi lambay text (rules, document) se shuru hoti hain to cached parhna bohat sasta hai: input price ka taqreeban 0.1x, aur Opus aur Sonnet 5.5 ya naye par taqreeban 0.05x. Cache mein likhna pehli dafa thora mehnga hota hai.
3. **Batch API.** Jo kaam intezar kar sakte hain un par Batch 50% off hai.
4. **max_tokens set karein.** Yeh jawab ki lambai cap karta hai, is liye be-qaboo reply zyada kharch nahi karta.
5. **Pehle tokens ginein.** Bara kaam bhejne se pehle docs ka token counting feature use karein.

## Misal ke saath hisaab

Kaam: 1,000 requests. Har ek mein 10,000 input tokens aur 1,000 output tokens.

**Sonnet 5.6** ($2 in / $10 out):
- Har request ka input: 10,000 / 1,000,000 x $2 = $0.02
- Har request ka output: 1,000 / 1,000,000 x $10 = $0.01
- Ek request $0.03, yani 1,000 requests = **$30**.

**Wahi kaam Batch mein (50% off):** **$15**.

**Wahi kaam Haiku 5.5 par** ($0.10 / $0.50): $0.001 + $0.0005 = $0.0015, yani 1,000 requests = **$1.50**.

**Sonnet caching ke saath:** agar 10,000 input tokens mein se 8,000 har dafa wahi hon aur cache se 0.05x par parhe jayein: cached hissa = 8,000 / 1,000,000 x $2 x 0.05 = $0.0008; naye 2,000 tokens = $0.004; output $0.01. Taqreeban $0.0148 per request, yani taqreeban **$14.80** (aur pehli dafa cache likhne ka chhota extra kharch).

> **Tip:** Poora kaam sasts model par dalne se pehle 10 misalon par quality test karein.

> **Warning:** Naya Claude tokenizer wohi text par taqreeban 30% zyada tokens bana sakta hai. Jo model asal mein use karna hai usi se ginein.

## Try karein

```
My job: {{describe job}}, about {{number}} requests a day, each with about {{input tokens}} input tokens and {{output tokens}} output tokens. Calculate the cost on Haiku ($0.10/$0.50 per MTok) and Sonnet ($2/$10 per MTok), per day and per month. Show the math.
```

## Quiz

1. Batch API par kitna off milta hai?
   - 10%
   - **50%** ✓
   - 90%
   - Jo kaam intezar kar sakein un par Batch 50% off hai.
2. Misal mein Sonnet ek request par kitna leta hai (caching ke baghair)?
   - **$0.03** ✓
   - $3
   - $0.0015
   - $0.02 input aur $0.01 output.
3. max_tokens kis mein madad karta hai?
   - **Jawab ki lambai aur cost cap karta hai** ✓
   - Model ko zyada samajhdar banata hai
   - Key chhupata hai
   - Yeh be-qaboo output rokta hai.

## Sources

- https://platform.claude.com/docs/en/about-claude/pricing
- https://platform.claude.com/docs/en/models/overview
