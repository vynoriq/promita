# XML tags for Claude, markdown sections for ChatGPT and Gemini

*Prompt engineering · intermediate · 5 min · checked 2026-12*

**Clear separators stop the model from mixing instructions with your data.**

## The problem

When your prompt has instructions, a long text and examples all mixed together, the model can confuse what is a command and what is just material. Separators fix this.

## Claude: XML-style tags

Anthropic's guide recommends tags like `<document>`, `<instructions>`, `<example>`. The tag names are up to you. Use clear names and use the same names every time.

```
<instructions>
Summarise the article in 3 bullets for a busy manager.
</instructions>

<article>
{{paste long article here}}
</article>

<format>
Bullets only, max 15 words each.
</format>
```

## ChatGPT and Gemini: markdown sections

OpenAI's and Google's guides show structure with headings, lists and delimiters such as triple quotes or dashes. Tags also work, but markdown is the common style.

```
# Task
Summarise the article in 3 bullets for a busy manager.

# Article
"""
{{paste long article here}}
"""

# Format
Bullets only, max 15 words each.
```

> **Tip:** Tags and markdown both work in all three apps. Use whichever makes your prompt clearest. The key is that the data is clearly marked.

## Before and after

```
BEFORE:
Fix the grammar of this text and make it formal Hi bro i wanted to ask
about the invoice please send it fast thanks
(Is "make it formal" part of the text or a command?)
```

```
AFTER:
<task>Fix grammar and make it formal.</task>
<text>Hi bro i wanted to ask about the invoice please send it fast thanks</text>
```

## Tips

- Put long text inside tags, and refer to it by name: "Using the text in <article>...".
- You can ask for tagged output too: "Put your answer inside <answer> tags."
- Never type a closing tag that is missing. Always close what you open.

## Try it

```
<instructions>
Summarise the text below in 3 bullets, max 15 words each. Then give one question I should ask next.
</instructions>

<text>
{{paste text here}}
</text>
```

## Quiz

1. Why use tags or sections?
   - **To separate instructions from data** ✓
   - To make the prompt look fancy
   - Clear separation avoids confusion.
2. Do XML tags work only in Claude?
   - Yes, nowhere else
   - **No, they work in other apps too, but Claude's guide recommends them** ✓
   - Any clear separator helps; tags are popular with Claude.

## Sources

- https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview
- https://platform.openai.com/docs/guides/prompt-engineering
- https://ai.google.dev/gemini-api/docs/prompting-strategies
