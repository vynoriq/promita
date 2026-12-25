# Few-shot: misaalon se sikhayein

*Prompt engineering · intermediate · 5 min · checked 2026-12*

**2-4 misalein dikhayein (input aur chahiye wala output), model wohi pattern copy kar leta hai.**

## Few-shot ka matlab

"Shot" yani misaal. **Few-shot** matlab aap prompt ke andar chand misalein dete hain. Ye aksar tone, style ya format theek karne ka sab se tez tareeqa hai, kyunke dikhana samjhane se aasan hai.

## Pehle aur baad

```
PEHLE (koi misaal nahi):
In jooton ka product title likho.
Natija: "High-Quality Comfortable Running Shoes for Men Sports Gym"
```

```
BAAD (3 misalein):
Hamare style mein product titles likho. Misalein:

Product: leather wallet, black, 6 card slots
Title: Slim Black Leather Wallet - 6 Cards

Product: cotton bedsheet, double, blue
Title: Soft Cotton Double Bedsheet - Blue

Product: steel water bottle, 1 litre
Title: 1L Steel Water Bottle - Keeps Cold 12h

Ab ye karo:
Product: running shoes, men, white, size 42
Title:
```

Model lambai, tarteeb, dash aur bina bharti ke lafz dekhta hai aur wohi copy karta hai.

## Acchi misalon ke usool

1. **2 se 5** misalein dein. Zyada aksar zaroori nahi.
2. Misalein aapas mein **mukhtalif** hon, taake model aik case nahi balki idea seekhe.
3. Misalein **durust** hon. Ghalat misal ghalat aadat sikhati hai.
4. Sab mein aik jaisa layout rakhein.
5. Unhein saaf nishan lagayein, jaise "Example" lafz ya tags (XML lesson dekhein).

## Classification ki misaal

```
Har review ko Positive, Negative ya Mixed label karo.
"Delivery tez thi, lekin dabba toota hua tha." -> Mixed
"Bohat pasand aaya, dobara loonga." -> Positive
"Do din mein kaam karna band." -> Negative
"{{naya review}}" ->
```

> **Tip:** Model aap ke misaal ke lafz bohat copy kare to likhein: "Misalein sirf style ke liye hain; un ke lafz mat dohrao."

## Try karein

```
Write {{what you need}} in my style. Here are examples:

Input: {{example input 1}}
Output: {{example output 1}}

Input: {{example input 2}}
Output: {{example output 2}}

Input: {{example input 3}}
Output: {{example output 3}}

Now do this one:
Input: {{new input}}
Output:
```

## Quiz

1. Aam tor par kitni misalein kaafi hain?
   - **2 se 5** ✓
   - 100
   - Kabhi nahi
   - Pattern ke liye chand mukhtalif misalein kaafi hain.
2. Aap ki aik misaal ghalat ho to kya hoga?
   - **Model ghalti copy kar sakta hai** ✓
   - Kuch nahi
   - Models pattern copy karte hain, acha ho ya bura.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
