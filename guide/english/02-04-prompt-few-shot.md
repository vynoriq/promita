# Few-shot: teach by examples

*Prompt engineering · intermediate · 5 min · checked 2026-12*

**Show 2-4 examples of the input and the output you want, and the model copies the pattern.**

## What few-shot means

"Shot" means example. **Few-shot** means you give a few examples inside the prompt. It is often the fastest way to fix tone, style or format, because showing is easier than explaining.

## Before and after

```
BEFORE (zero examples):
Write a product title for these shoes.
Result: "High-Quality Comfortable Running Shoes for Men Sports Gym"
```

```
AFTER (3 examples):
Write product titles in our style. Examples:

Product: leather wallet, black, 6 card slots
Title: Slim Black Leather Wallet - 6 Cards

Product: cotton bedsheet, double, blue
Title: Soft Cotton Double Bedsheet - Blue

Product: steel water bottle, 1 litre
Title: 1L Steel Water Bottle - Keeps Cold 12h

Now do this one:
Product: running shoes, men, white, size 42
Title:
```

The model sees the length, the order, the dash, and no filler words, and copies them.

## Rules for good examples

1. Use **2 to 5** examples. More is rarely needed.
2. Make them **different** from each other, so the model learns the idea and not one case.
3. Make them **correct**. Wrong examples teach wrong habits.
4. Keep the same layout in all of them.
5. Mark them clearly, for example with the word "Example" or tags (see the XML lesson).

## Classification example

```
Label each review as Positive, Negative or Mixed.
"Fast delivery, but the box was broken." -> Mixed
"Loved it, will buy again." -> Positive
"Stopped working in two days." -> Negative
"{{new review}}" ->
```

> **Tip:** If the model copies your example words too much, add: "Use the examples for style only; do not repeat their words."

## Try it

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

1. How many examples are usually enough?
   - **2 to 5** ✓
   - 100
   - None, ever
   - A few varied examples are enough for the pattern.
2. What happens if one of your examples is wrong?
   - **The model may copy the mistake** ✓
   - Nothing
   - Models copy patterns, good or bad.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
