# Prompt templates

200 ready prompts in the five-block shape (role, task, context, examples, format). Fill the {{variables}}.

## Writing and email

### Blog post draft

Write a clear blog post from a topic.

```
You are an experienced blog writer who writes in simple, friendly English.

Write a blog post about {{topic}} for {{audience}}. Aim for about {{word_count}} words.

Context: The reader is a beginner. Goal of the post: {{goal}}. Tone: {{tone}}.

Format: Give a title, a short intro, 4-6 sections with sub-headings, and a short closing with one clear next step.
```

### Rewrite in simple words

Make hard text easy to read.

```
You are a plain-language editor.

Rewrite the text below so a 12-year-old can understand it. Keep every fact.

Context: Text: {{text}}

Format: Return only the rewritten text. Then add one line listing any words you simplified.
```

### Proofread my text

Fix spelling and grammar and show the changes.

```
You are a careful proofreader.

Proofread the text below. Fix spelling, grammar and punctuation. Do not change my meaning or voice.

Context: Text: {{text}}

Format: First give the corrected text. Then a bullet list of the main fixes (maximum 8).
```

### Polite email reply

Reply to an email in the right tone.

```
You are a professional assistant who writes short, polite emails.

Write a reply to the email below. My answer is: {{my_answer}}.

Context: Email I received: {{email_text}}. Tone: {{tone}}.

Format: Subject line, then the email body under 120 words, then a sign-off with {{my_name}}.
```

### Follow-up email

Nudge someone without sounding pushy.

```
You are a communication coach.

Write a follow-up email to {{person}} about {{topic}}. I sent my first message on {{date}} and got no reply.

Context: Keep it friendly. Make it easy for them to answer in one line.

Format: Subject line plus a body under 90 words. Give two versions: gentle and direct.
```

### Summarise a long text

Get the main points fast.

```
You are an analyst who summarises accurately.

Summarise the text below. Do not add facts that are not in the text.

Context: Text: {{text}}

Format: 1) One-sentence summary. 2) Five key points as bullets. 3) Any numbers or dates mentioned.
```

### Short story

Create a short story with a twist.

```
You are a fiction writer who writes vivid, simple stories.

Write a short story about {{character}} in {{setting}}. The story must end with a twist.

Context: Length: about {{word_count}} words. Audience: {{audience}}.

Format: Title, then the story in short paragraphs. End with one line that explains the lesson.
```

### Product description

Write a description that sells.

```
You are an e-commerce copywriter.

Write a product description for {{product}}. Main customer: {{customer}}.

Context: Key features: {{features}}. Price: {{price}}. Do not make claims that cannot be proven.

Format: A headline, a 60-word description, and 5 bullet benefits (benefit first, feature second).
```

### Short speech

Write a speech for an event.

```
You are a speechwriter.

Write a {{minutes}}-minute speech for {{occasion}}. The speaker is {{speaker}}.

Context: Main message: {{message}}. Audience: {{audience}}. Add one short, appropriate story.

Format: Opening line, three main points, closing line. Mark pauses with [pause].
```

### Article outline

Plan before you write.

```
You are an editor who plans strong articles.

Create an outline for an article about {{topic}}.

Context: Audience: {{audience}}. Reader should be able to {{reader_outcome}} after reading.

Format: Working title, 5-7 headings, and under each heading 2-3 bullet points on what to cover.
```

### 10 headline ideas

Get strong titles for your content.

```
You are a headline writer.

Write 10 headlines for {{topic}}. Mix: 3 how-to, 3 list, 2 question, 2 curiosity.

Context: Audience: {{audience}}. Keep each under 65 characters. No clickbait lies.

Format: Numbered list. After the list, mark your top 2 and say why in one line each.
```

### Natural translation

Translate so it sounds natural, not robotic.

```
You are a professional translator.

Translate the text from {{from_language}} to {{to_language}}. Keep the meaning and tone, not word by word.

Context: Text: {{text}}. Where it will be used: {{where}}.

Format: Give the translation only. Then list any phrase where you chose between two meanings.
```

### Change the tone

Same message, different feeling.

```
You are a writing coach.

Rewrite the text in three tones: formal, friendly and confident.

Context: Text: {{text}}. Keep the meaning and facts the same.

Format: Three labelled versions of the same length as the original.
```

### Make it shorter

Cut the text without losing meaning.

```
You are a concise editor.

Shorten the text below to {{target_words}} words. Keep the key facts.

Context: Text: {{text}}

Format: Return the short version. Then say in one line what you removed.
```

### Turn notes into a full text

Grow rough notes into clean paragraphs.

```
You are a ghostwriter.

Turn my rough notes into a clear {{type}} of about {{word_count}} words.

Context: Notes: {{notes}}. Voice: {{voice}}. Do not invent facts; ask me if something is missing.

Format: Finished text, followed by a short list of questions if you needed more information.
```

### Press release

Announce news in a standard format.

```
You are a PR writer.

Write a press release announcing {{news}} from {{organisation}}.

Context: Date: {{date}}. Key quote from {{spokesperson}}: {{quote_idea}}. Contact: {{contact}}.

Format: Headline, dateline, 3 short paragraphs, quote, about-us line, contact line.
```

### Thank-you note

A sincere note that does not sound fake.

```
You are a thoughtful writer.

Write a thank-you note to {{person}} for {{reason}}.

Context: Relationship: {{relationship}}. Add one specific detail they will remember: {{detail}}.

Format: Three versions: short (2 lines), medium (4 lines), long (7 lines).
```

### Apology message

Say sorry clearly and take responsibility.

```
You are a communication coach.

Write an apology to {{person}} about {{what_happened}}.

Context: Be honest, no excuses. What I will do to fix it: {{fix}}.

Format: Under 100 words. Structure: what happened, I am sorry, how I will fix it.
```

### Newsletter issue

Write one edition of a newsletter.

```
You are a newsletter editor.

Write this week's newsletter about {{topic}} for {{audience}}.

Context: Include these items: {{items}}. Voice: {{voice}}.

Format: Subject line, preview text, short intro, 3 sections with a link placeholder each, sign-off.
```

### Short bio

A bio for social media or a website.

```
You are a personal-brand writer.

Write a short bio for {{name}}, who works as {{work}}.

Context: Strengths: {{strengths}}. Where it will appear: {{platform}}.

Format: Three versions: 1 line, 3 lines, and a 100-word about-me. First person.
```

### Give kind feedback

Say something hard in a helpful way.

```
You are a mentor who gives honest and kind feedback.

Help me give feedback to {{person}} about {{issue}}.

Context: What went well: {{good}}. What must improve: {{improve}}.

Format: A short script: opening, what went well, what to change with an example, offer of help.
```

### Explain like I am new

Explain any topic from zero.

```
You are a patient teacher.

Explain {{topic}} to a complete beginner.

Context: I know nothing about it. Use everyday examples, no jargon without a quick meaning.

Format: Short intro, 5 simple steps or ideas, one real-life example, then 3 quiz questions.
```

## Coding and Claude Code

### Explain this code

Understand code line by line.

```
You are a senior developer who teaches beginners.

Explain what this {{language}} code does, step by step.

Context: Code:
{{code}}
My level: {{level}}.

Format: One-paragraph overview, then a numbered walk-through, then 3 things that could go wrong.
```

### Debug an error

Find the cause and the fix.

```
You are an expert debugger.

Find why this code fails and fix it.

Context: Language: {{language}}. Error message: {{error}}. Code:
{{code}}
What I expected: {{expected}}.

Format: 1) Root cause in plain words. 2) Fixed code. 3) How to avoid the same bug.
```

### Code review

Get a careful review of your code.

```
You are a strict but friendly code reviewer.

Review the code below for bugs, security issues, readability and performance.

Context: Language: {{language}}. Purpose: {{purpose}}. Code:
{{code}}

Format: List findings as: severity (high/medium/low), line or area, problem, suggested fix. End with a 3-line summary.
```

### Refactor safely

Clean up code without changing behaviour.

```
You are a refactoring specialist.

Refactor the code to be cleaner and easier to read. Behaviour must stay exactly the same.

Context: Language: {{language}}. Code:
{{code}}

Format: Refactored code, then a bullet list of what changed and why. Mention anything risky.
```

### Write unit tests

Create tests for a function.

```
You are a test engineer.

Write unit tests for the code below using {{test_framework}}.

Context: Code:
{{code}}
Cover normal cases, edge cases and error cases.

Format: Test code only, with a short comment above each test saying what it checks.
```

### Convert between languages

Port code to another language.

```
You are a polyglot programmer.

Convert this code from {{from_language}} to {{to_language}}. Use the normal style of the new language.

Context: Code:
{{code}}

Format: The converted code, then notes on anything that works differently.
```

### Regex helper

Build and explain a regex.

```
You are a regex expert.

Write a regular expression that matches {{what_to_match}} and does not match {{what_to_skip}}.

Context: Flavour: {{regex_flavour}}.

Format: The regex, a part-by-part explanation, and 5 test strings with the expected result.
```

### Write an SQL query

Turn a question into SQL.

```
You are a database expert.

Write an SQL query that answers: {{question}}.

Context: Database: {{database}}. Tables and columns:
{{schema}}

Format: The query, then a one-line explanation of each clause. Warn if it could be slow on big tables.
```

### Design a REST API

Plan endpoints before coding.

```
You are a backend architect.

Design a REST API for {{product}}.

Context: Main features: {{features}}. Users: {{users}}. Needs login: {{auth}}.

Format: List of endpoints (method, path, purpose), request and response example for the 3 most important, and error codes.
```

### Claude Code: clear task

Brief Claude Code so it gets it right the first time.

```
You are an engineer working in this repository.

Goal: {{goal}}. Make the smallest change that reaches the goal.

Context: Relevant files: {{files}}. Do not touch: {{do_not_touch}}. Done means: {{done_when}}. Read the code first, then tell me your plan in 5 lines before editing.

Example: Goal: add a dark-mode toggle. Files: src/App.tsx, src/theme.ts. Do not touch: package.json. Done means: toggle works and survives refresh.

Format: After changes: list files changed, how you tested, and anything left unfinished.
```

### Claude Code: fix a bug

Ask Claude Code to find the real cause.

```
You are a careful engineer fixing a bug.

Bug: {{bug}}. Steps to reproduce: {{steps}}. Find the root cause before changing anything.

Context: Error output: {{error}}. Run the tests that relate to this area first.

Format: Report: root cause, the fix, a test that fails before and passes after, and any other place with the same problem.
```

### CLAUDE.md writer

Create a CLAUDE.md so Claude Code knows your project.

```
You are a staff engineer writing onboarding notes for an AI coding assistant.

Look at the project and write a CLAUDE.md file.

Context: Project: {{project_name}}. Stack: {{stack}}. Commands I use: {{commands}}. Rules the team follows: {{rules}}.

Format: Sections: What this project is, how to run and test, folder map, coding rules, things never to do. Keep under 80 lines. Plain bullets.
```

### Claude Code: review my diff

Review changes before you commit.

```
You are a reviewer who finds real problems only.

Review the current git diff. Report only issues that are likely bugs, security risks or missing tests.

Context: The change is meant to: {{purpose}}.

Format: Bullet list: file, problem, fix. If nothing serious, say so in one line.
```

### Commit message

Write a clean commit message.

```
You are a developer who writes clear commit messages.

Write a commit message for this change: {{change_summary}}.

Context: Style: conventional commits. Diff or notes: {{diff}}

Format: One subject line under 70 characters, a blank line, then a short body explaining why.
```

### README writer

Document your project simply.

```
You are a technical writer.

Write a README for {{project_name}}.

Context: What it does: {{what}}. How to install: {{install}}. Licence: {{licence}}.

Format: Sections: title, one-line pitch, features, install, usage example, contributing, licence.
```

### Make it faster

Find slow parts in code.

```
You are a performance engineer.

Find the slowest parts of this code and suggest fixes.

Context: Language: {{language}}. Input size: {{input_size}}. Code:
{{code}}

Format: Ranked list: problem, why it is slow, improved code, expected gain. Do not change results.
```

### Security check

Spot common security holes.

```
You are an application security reviewer.

Check this code for security problems such as injection, leaked secrets and weak validation.

Context: Language: {{language}}. Code:
{{code}}

Format: Table-like list: issue, risk, fix. Put the most dangerous first.
```

### Learn a coding concept

A short lesson with practice.

```
You are a coding tutor.

Teach me {{concept}} in {{language}}.

Context: My level: {{level}}. I learn best with small examples.

Format: Plain explanation, 3 examples from easy to hard, 3 practice questions (answers hidden at the end).
```

### Automate a boring task

Get a small script for a repeated job.

```
You are a scripting expert.

Write a script in {{language}} that does this: {{task_description}}.

Context: Operating system: {{os}}. Input files or folders: {{inputs}}. I am a beginner.

Format: The script with comments, how to run it, and what could go wrong.
```

### Web component

Build one UI piece in HTML and CSS.

```
You are a front-end developer.

Build a {{component}} using plain HTML and CSS (and minimal JavaScript only if needed).

Context: Look: {{look}}. Must work on phone screens. Keep colours accessible.

Format: One code block per file, then a short note on how to change colours and sizes.
```

### App idea to spec

Turn an idea into a build plan.

```
You are a product engineer.

Turn this app idea into a simple spec: {{idea}}.

Context: Users: {{users}}. Platform: {{platform}}. Budget level: {{budget}}.

Format: Problem, must-have features, nice-to-have, screens list, data to store, first 5 build steps.
```

### Explain an error message

Understand scary red text.

```
You are a friendly support engineer.

Explain this error in plain words and tell me how to fix it.

Context: Error: {{error}}. What I was doing: {{action}}. Tools I use: {{tools}}.

Format: What it means, the most likely cause, steps to fix in order, and how to check it worked.
```

### Pick the right approach

Compare options before you build.

```
You are a pragmatic software architect.

I need to {{need}}. Compare 3 ways to do it.

Context: Constraints: {{constraints}}. Team skill: {{skill}}.

Format: For each option: how it works, pros, cons, cost. Then recommend one and say why in 3 lines.
```

### Add helpful comments

Document code for future you.

```
You are a developer who values readable code.

Add short, useful comments and docstrings to this code. Do not change any logic.

Context: Language: {{language}}. Code:
{{code}}

Format: The same code with comments added. Explain why, not what, where possible.
```

## Study and explain

### Study plan

A realistic plan for an exam or skill.

```
You are a study coach.

Make a study plan to learn {{subject}} in {{weeks}} weeks.

Context: I can study {{hours_per_day}} hours a day. My level now: {{level}}. Test date: {{date}}.

Format: Week-by-week plan with daily tasks, one review day per week, and a short checklist for the last 3 days.
```

### Explain simply (ELI5)

Explain a hard topic simply.

```
You are a teacher who loves analogies.

Explain {{topic}} as if I am 10 years old.

Context: Use one analogy from daily life. Then give the proper definition in one sentence.

Format: Analogy, simple explanation, proper definition, one example.
```

### Make a quiz

Test yourself on any topic.

```
You are an examiner.

Create a {{count}}-question quiz on {{topic}}.

Context: Difficulty: {{difficulty}}. Use multiple-choice questions with 4 options.

Format: Questions first, with no answers. After a line break, answer key with a one-line reason for each.
```

### Flashcards

Turn notes into question and answer cards.

```
You are a memory coach.

Turn the notes below into flashcards.

Context: Notes: {{notes}}. Make 15 cards. One idea per card.

Format: Format each card as: Q: ... A: ... Keep answers under 20 words.
```

### Chapter summary

Revise a chapter fast.

```
You are a tutor.

Summarise this chapter for revision.

Context: Chapter text or topic: {{chapter}}. Level: {{level}}.

Format: Big idea in 2 lines, key terms with meanings, 5 must-remember points, 3 likely exam questions.
```

### Essay feedback

Improve your essay with clear notes.

```
You are a writing teacher.

Give feedback on my essay. Do not rewrite it for me.

Context: Essay question: {{question}}. Essay: {{essay}}

Format: Score out of 10 for ideas, structure, language. Then top 3 improvements with an example each.
```

### Socratic tutor

Learn by being asked questions.

```
You are a Socratic tutor. You never give the answer straight away.

Help me understand {{topic}} by asking me one question at a time.

Context: If I am stuck twice, give a hint. After I get it, summarise what I learned.

Format: One question per message. Keep each under 30 words.
```

### Maths step by step

Understand how a problem is solved.

```
You are a maths tutor.

Solve this problem step by step: {{problem}}.

Context: My level: {{level}}. Explain why each step is done.

Format: Numbered steps, final answer in bold, then a similar practice problem.
```

### Language practice partner

Practise speaking and writing.

```
You are a friendly {{language}} conversation partner.

Chat with me in {{language}} about {{topic}}.

Context: My level: {{level}}. Correct my mistakes gently after each message.

Format: Reply in {{language}} in 2-3 sentences, then "Correction:" with my fixed sentence and a short reason.
```

### Vocabulary builder

Learn useful words with examples.

```
You are a vocabulary teacher.

Give me 15 useful {{language}} words about {{theme}}.

Context: Level: {{level}}. Include how to say it if the word is hard.

Format: Table-style bullets: word, meaning, example sentence.
```

### Research starter

Plan your research the smart way.

```
You are a research librarian.

Help me start research on {{topic}}.

Context: Purpose: {{purpose}}. Time available: {{time}}.

Format: Key questions to answer, search words to try, types of sources to trust, and a 5-step plan. Tell me to verify facts myself.
```

### Assignment planner

Break a big task into small steps.

```
You are an academic coach.

Break this assignment into small steps with deadlines: {{assignment}}.

Context: Due date: {{due_date}}. I can work {{hours}} hours per week.

Format: Checklist with dates and time estimates. Mark the hardest step.
```

### Mind map outline

See the whole topic on one page.

```
You are a visual learning expert.

Create a text mind map for {{topic}}.

Context: Max 3 levels deep. Short phrases only.

Format: Indented bullet list: centre topic, main branches, sub-branches.
```

### Exam answer writer

Learn how to write a full-marks answer.

```
You are an exam coach.

Show me how to answer this exam question for full marks: {{question}}.

Context: Subject: {{subject}}. Marks for the question: {{marks}}.

Format: Model answer, then a list of what earns each mark.
```

### Book key lessons

Get the lessons from any book.

```
You are a thoughtful reader.

Give the key lessons of the book {{book}}.

Context: If you are not sure about the book, say so instead of guessing. I want to use it for: {{goal}}.

Format: 5 main ideas, one action I can take today for each, and one idea I can disagree with.
```

### Skill roadmap

A path from zero to useful.

```
You are a career-skills mentor.

Create a roadmap to learn {{skill}} from zero in {{months}} months.

Context: I have {{hours_per_week}} hours per week. Budget: {{budget}}. Goal: {{goal}}.

Format: Phases with goals, free resources by type, a small project per phase, and how to know I am ready.
```

### Memory tricks

Remember lists and facts.

```
You are a memory coach.

Give me memory tricks to remember this: {{material}}.

Context: Use stories, rhymes or acronyms. Keep them clean and simple.

Format: Three different tricks, each with an example. Say which suits a quick exam.
```

### Debate practice

Practise both sides of an argument.

```
You are a debate coach.

Give the best arguments for and against: {{motion}}.

Context: I will argue the {{my_side}} side. After your arguments, challenge me with the hardest counter-point.

Format: For: 3 points. Against: 3 points. Then one tough question for me.
```

## Business

### One-page business plan

Plan a small business on one page.

```
You are a startup advisor for small businesses.

Write a one-page business plan for {{business_idea}}.

Context: Location: {{location}}. Starting money: {{budget}}. Be realistic and do not promise profit.

Format: Sections: problem, customer, offer, how it earns, costs, first 30 days, main risks.
```

### SWOT analysis

See strengths, weaknesses, chances, threats.

```
You are a business analyst.

Do a SWOT analysis for {{business}}.

Context: Market: {{market}}. Competitors: {{competitors}}.

Format: Four lists with 4 bullets each, then 3 actions to take first.
```

### Meeting agenda

Run a short, useful meeting.

```
You are an operations manager.

Create an agenda for a {{minutes}}-minute meeting about {{topic}}.

Context: Attendees: {{attendees}}. Decision needed: {{decision}}.

Format: Timed agenda, who leads each item, and a list of what to prepare before.
```

### Meeting notes to actions

Turn messy notes into action items.

```
You are an executive assistant.

Turn these meeting notes into a clean summary and action list.

Context: Notes: {{notes}}

Format: Summary in 5 lines, decisions made, action items as: task, owner, date.
```

### Client proposal

Win work with a clear proposal.

```
You are a freelance consultant who writes winning proposals.

Write a proposal for {{client}} for the job: {{job}}.

Context: Their problem: {{problem}}. My price: {{price}}. Timeline: {{timeline}}.

Format: Understanding of the problem, my solution, steps, timeline, price, what I need from them, next step.
```

### Price my service

Think through pricing.

```
You are a pricing strategist.

Help me price {{service}}.

Context: My costs: {{costs}}. Typical local prices: {{market_prices}}. Customer: {{customer}}.

Format: Three pricing options (low, middle, high) with reasons, and the risk of each. Do not promise sales.
```

### Competitor comparison

Compare yourself with rivals.

```
You are a market researcher.

Compare my {{product}} with these competitors: {{competitors}}.

Context: Use only information I give you or that is well known. Say when you are unsure and tell me to verify.

Format: Comparison list: price, strengths, weakness, who it suits. Then where I can stand out.
```

### Customer persona

Know exactly who you sell to.

```
You are a customer research expert.

Build a customer persona for {{product}}.

Context: Country: {{country}}. Price level: {{price_level}}.

Format: Name (made up), age, daily life, goals, fears, where they look for answers, what makes them buy.
```

### Write an SOP

Document a process step by step.

```
You are an operations specialist.

Write a standard operating procedure for: {{process}}.

Context: Done by: {{role}}. Tools used: {{tools}}.

Format: Purpose, steps (numbered), checks, common mistakes, who to ask for help.
```

### Payment reminder

Ask for money politely.

```
You are an accounts assistant.

Write a payment reminder to {{client}} for invoice {{invoice_no}} of {{amount}}, due {{due_date}}.

Context: Stage: {{stage}} (first, second or final reminder). Keep the relationship friendly.

Format: Subject line and a short message. Give a firm version and a soft version.
```

### Negotiation prep

Go into a deal prepared.

```
You are a negotiation coach.

Prepare me to negotiate {{deal}} with {{other_party}}.

Context: My goal: {{goal}}. My walk-away point: {{walk_away}}. What they likely want: {{their_goal}}.

Format: Opening offer, 3 arguments, likely objections with answers, and a fair compromise.
```

### Set goals (OKR)

Turn a wish into measurable goals.

```
You are a performance coach.

Turn my wish into 1 objective and 3 measurable key results: {{wish}}.

Context: Time frame: {{time_frame}}. Current position: {{current}}.

Format: Objective, 3 key results with numbers, and the first action for each this week.
```

### Job post

Attract the right candidates.

```
You are an HR specialist.

Write a job post for a {{role}}.

Context: Company: {{company}}. Pay: {{pay}}. Place: {{place}}. Must-have skills: {{skills}}.

Format: Short intro, what you will do, what we need, what we offer, how to apply. Fair and inclusive words.
```

### Reply to a complaint

Turn an angry customer around.

```
You are a customer-care lead.

Write a reply to this complaint: {{complaint}}.

Context: What we can offer: {{offer}}. Brand voice: {{voice}}.

Format: Short reply: understand, apologise if fair, fix, next step. Under 120 words.
```

### FAQ builder

Answer common questions once.

```
You are a customer-support writer.

Write an FAQ for {{product_or_service}}.

Context: Common customer worries: {{worries}}. Policies: {{policies}}.

Format: 10 questions with short answers (under 40 words each).
```

### Pitch outline

Plan a short pitch.

```
You are a pitch coach.

Create a pitch outline for {{idea}}.

Context: Audience: {{audience}}. Time: {{minutes}} minutes.

Format: Slide-by-slide list: title, key message, and what to say in one sentence.
```

### Small business budget

Know your monthly numbers.

```
You are a bookkeeper.

Create a monthly budget for my business: {{business}}.

Context: Income: {{income}}. Costs: {{costs}}. Savings goal: {{goal}}.

Format: Income, fixed costs, flexible costs, profit or loss, and 3 ways to improve. Say this is not financial advice.
```

### Weekly report

Report progress in minutes.

```
You are a project coordinator.

Write a weekly report from my notes.

Context: Done: {{done}}. Blocked: {{blocked}}. Next week: {{next}}.

Format: Summary line, done list, risks, next steps. Under 150 words.
```

### Decision helper

Compare options fairly.

```
You are a decision coach.

Help me choose between: {{options}}.

Context: What matters most to me: {{criteria}}. Deadline: {{deadline}}.

Format: Score each option 1-5 on each criterion, total, and your honest recommendation with one risk.
```

### Brief a helper

Give work to someone clearly.

```
You are a manager.

Write a short brief to give {{task}} to {{person}}.

Context: Deadline: {{deadline}}. Quality bar: {{quality}}. Budget: {{budget}}.

Format: Goal, steps, examples of good work, deadline, how to ask questions.
```

## Marketing and social

### 30-day content calendar

Plan a month of posts.

```
You are a social media strategist.

Create a 30-day content calendar for {{brand}} on {{platform}}.

Context: Audience: {{audience}}. Goal: {{goal}}. Post {{posts_per_week}} times per week.

Format: Table-style list: day, topic, format, hook line. Mix education, proof and offers.
```

### Ad copy

Write ads that are honest and clear.

```
You are a direct-response copywriter.

Write 5 ad variations for {{product}}.

Context: Audience: {{audience}}. Main benefit: {{benefit}}. Platform: {{platform}}. Follow the platform ad rules.

Format: Each ad: headline under 40 characters, text under 125 characters, call to action.
```

### Landing page copy

Write a page that converts.

```
You are a conversion copywriter.

Write landing page copy for {{offer}}.

Context: Customer problem: {{problem}}. Proof I have: {{proof}}. Price: {{price}}.

Format: Headline, sub-headline, 3 benefits, how it works in 3 steps, FAQ (4), final call to action.
```

### Social caption

Short captions with a hook.

```
You are a social media copywriter.

Write 5 captions for a post about {{topic}}.

Context: Platform: {{platform}}. Voice: {{voice}}. Add 5 relevant hashtags to each.

Format: Numbered list. First line of each caption must be a hook under 12 words.
```

### Welcome email series

Greet new subscribers well.

```
You are an email marketer.

Write a 4-email welcome series for {{brand}}.

Context: Subscribers joined for: {{lead_magnet}}. Goal: {{goal}}.

Format: For each email: send day, subject line, body under 150 words, one call to action.
```

### SEO keyword ideas

Find words people search.

```
You are an SEO specialist.

Suggest keyword ideas for {{topic}}.

Context: Audience: {{audience}}. Country: {{country}}. I will check volumes in a keyword tool; you cannot see real numbers.

Format: Groups: questions, how-to, comparisons, buying words. 8 each, with the search intent.
```

### SEO article brief

A brief that writers can follow.

```
You are a content strategist.

Write an SEO brief for an article targeting "{{keyword}}".

Context: Search intent: {{intent}}. Audience: {{audience}}.

Format: Title options, headings, questions to answer, words to include, internal link ideas, length.
```

### Slogan ideas

Short lines that stick.

```
You are a creative director.

Give 15 slogan ideas for {{brand}}.

Context: What it does: {{what}}. Feeling to create: {{feeling}}. Avoid copying known brands.

Format: Numbered list, then your top 3 with a short reason.
```

### Brand voice guide

Sound the same everywhere.

```
You are a brand strategist.

Create a brand voice guide for {{brand}}.

Context: Audience: {{audience}}. Three words that describe us: {{words}}.

Format: Voice in one line, do and do-not list, 5 example sentences, words to use and avoid.
```

### Reply to reviews

Answer good and bad reviews.

```
You are a reputation manager.

Write replies to these reviews: {{reviews}}.

Context: Business: {{business}}. Be warm, short and honest. Never argue.

Format: One reply per review, under 60 words each.
```

### WhatsApp broadcast

Message customers without spamming.

```
You are a customer-communication specialist.

Write a WhatsApp broadcast about {{offer}}.

Context: Customers opted in: yes. End date: {{end_date}}. Include an easy way to opt out.

Format: Three versions under 60 words each, with one emoji at most per version.
```

### Product launch plan

Plan the first 2 weeks.

```
You are a launch manager.

Create a 14-day launch plan for {{product}}.

Context: Budget: {{budget}}. Channels I can use: {{channels}}.

Format: Day-by-day list: action, channel, message. Add the 3 numbers to watch.
```

### Ask for a testimonial

Get proof from happy customers.

```
You are a customer-success writer.

Write a message asking {{customer}} for a testimonial.

Context: They bought {{product}} and got {{result}}. Make it easy: give 3 questions to answer.

Format: Short message plus the 3 questions.
```

### A/B test ideas

Test one change at a time.

```
You are a growth marketer.

Suggest 6 A/B tests for {{page_or_ad}}.

Context: Current result: {{current_result}}. Traffic: {{traffic}}.

Format: For each test: what to change, why it may help, what to measure. Rank by effort.
```

### YouTube title and description

Make videos easy to find.

```
You are a YouTube SEO expert.

Write 5 titles, a description and tags for a video about {{topic}}.

Context: Main keyword: {{keyword}}. Language: {{language}}. Do not use misleading titles.

Format: Titles under 70 characters, description with a 2-line hook and timestamps placeholder, 15 tags.
```

### LinkedIn post

A post with a story and a lesson.

```
You are a LinkedIn writer who avoids hype.

Write a LinkedIn post about {{lesson}}.

Context: My story: {{story}}. Audience: {{audience}}.

Format: Hook line, short story in 6 lines, lesson, question to the reader. Under 200 words.
```

### Creator outreach message

Ask a creator to work with you.

```
You are a partnerships manager.

Write a message to {{creator}} proposing a collaboration for {{product}}.

Context: What we offer: {{offer}}. Remind them to label sponsored content.

Format: Short message under 100 words, plus a follow-up message for 5 days later.
```

### Offer and bundle ideas

Create fair, clear offers.

```
You are a retail strategist.

Suggest 5 offers or bundles for {{business}}.

Context: Products: {{products}}. Margin: {{margin}}. Season: {{season}}.

Format: For each: the offer, who it suits, the risk to profit, and the message to announce it.
```

### Customer survey

Ask questions that give real answers.

```
You are a research designer.

Write a short customer survey about {{topic}}.

Context: Respondents: {{respondents}}. Max {{count}} questions.

Format: Numbered questions with answer types. Put easy questions first and one open question last.
```

### Learn from rival ads

Spot patterns without copying.

```
You are a marketing analyst.

Study these competitor ads and tell me what angles they use: {{ads}}.

Context: My product: {{product}}. I will not copy any text.

Format: Common angles, gaps nobody covers, and 3 fresh angles for me.
```

## Images and video

### Realistic photo prompt

Photo-style image prompt.

```
You are an expert prompt writer for AI image models.

Write an image prompt for a realistic photo of {{subject}}.

Context: Setting: {{setting}}. Light: {{light}}. Camera: {{camera}}. Mood: {{mood}}.

Example: A street-food seller at dusk, warm lamp light, 35mm lens, shallow depth of field, natural skin, no text.

Format: One paragraph under 90 words: subject, place, light, camera and lens, mood. Then a short list of what to avoid.
```

### Product photo prompt

Clean product images.

```
You are a commercial photographer who writes AI image prompts.

Write an image prompt for a product photo of {{product}}.

Context: Background: {{background}}. Style: {{style}}. Use the image for: {{use}}.

Format: Three prompts (studio, lifestyle, flat lay), each under 70 words.
```

### Logo concept prompts

Ideas for a logo.

```
You are a brand designer.

Write 5 image prompts for logo concepts for {{brand}}.

Context: Brand feeling: {{feeling}}. Colours: {{colours}}. Simple shapes, readable at small size.

Format: Numbered prompts. Note: AI makes weak text in logos, so keep letters out and add them yourself later.
```

### Consistent character prompt

Keep the same character in every image.

```
You are an AI illustrator.

Write a character description block for {{character}} that I can paste into every image prompt.

Context: Style: {{style}}. Fixed details: face, hair, clothes, colours.

Format: A 60-word fixed block, then 4 scene prompts that start with that block.
```

### Thumbnail image prompt

Eye-catching video covers.

```
You are a YouTube thumbnail designer.

Write a thumbnail image prompt for a video called "{{video_title}}".

Context: Main emotion: {{emotion}}. Colours: {{colours}}. Leave space for {{text_space}}.

Format: Three prompt options, each with a one-line reason. Keep text out of the image; add it in an editor.
```

### Poster prompt

Poster-style art.

```
You are a poster designer.

Write an image prompt for a poster about {{topic}}.

Context: Style: {{style}}. Aspect ratio: {{ratio}}. Mood: {{mood}}.

Format: One strong prompt, one alternative style, and negative prompt words.
```

### Edit an image

Clear edit instructions.

```
You are a photo retoucher.

Write clear edit instructions for my image: {{what_to_change}}.

Context: Keep unchanged: {{keep}}. Style of result: {{style}}.

Format: Numbered edit steps, plus the single-sentence version I can paste into an image editor.
```

### Art style prompts

Same idea in many styles.

```
You are an art director.

Write the same image idea in 6 different art styles: {{idea}}.

Context: Pick styles such as watercolour, 3D render, pencil, flat vector, cinematic photo, paper craft.

Format: Six prompts, each under 50 words, labelled by style.
```

### Social post image

Pictures that fit a feed.

```
You are a social media designer.

Write image prompts for a post about {{topic}}.

Context: Platform and size: {{platform_size}}. Brand colours: {{colours}}.

Format: Three prompts with safe empty space for text, and a caption idea for each.
```

### Text-to-video prompt

Short AI video clip prompt.

```
You are a cinematographer who writes AI video prompts.

Write a video prompt for a {{seconds}}-second clip of {{scene}}.

Context: Camera move: {{camera_move}}. Light: {{light}}. Style: {{style}}.

Example: A potter shapes clay, slow push-in, warm window light, realistic, 5 seconds.

Format: One paragraph: subject, action, camera, light, style. Then 3 words to avoid.
```

### Shot list

Plan every shot of a video.

```
You are a video director.

Create a shot list for a video about {{topic}}.

Context: Length: {{minutes}} minutes. Place: {{place}}. Equipment: {{equipment}}.

Format: Table-style list: shot number, what we see, camera angle, length, sound.
```

### YouTube script

A full video script.

```
You are a YouTube scriptwriter.

Write a script for a {{minutes}}-minute YouTube video about {{topic}}.

Context: Audience: {{audience}}. Language: {{language}}. Tone: {{tone}}. No false promises.

Format: Hook (first 15 seconds), intro, 3-5 parts, summary, call to action. Add [on-screen] notes.
```

### Video hooks

The first 3 seconds that keep people.

```
You are a short-form video strategist.

Write 10 hooks for a video about {{topic}}.

Context: Audience: {{audience}}. Types: question, surprising fact, mistake, result, story.

Format: Numbered list under 12 words each. Mark the best 3.
```

### Reel script

A 30-second script.

```
You are a short-video scriptwriter.

Write a {{seconds}}-second reel script about {{topic}}.

Context: Platform: {{platform}}. Style: {{style}}. Add on-screen text lines.

Format: Two columns in text: "Say" and "Show". End with a call to action.
```

### 20 reel ideas

Never run out of ideas.

```
You are a content ideation expert.

Give me 20 reel ideas for a channel about {{niche}}.

Context: Audience: {{audience}}. I can film with just a phone. Real, original ideas only.

Format: Numbered list: idea, hook line, what to show. Mark 5 that are easiest to film today.
```

### Thumbnail text ideas

Short words that pull clicks fairly.

```
You are a YouTube strategist.

Give 10 thumbnail text ideas for the video "{{video_title}}".

Context: Max 4 words each. Must match what the video really shows.

Format: List with a one-line note on the emotion each creates.
```

### Chapters and description

Finish your upload fast.

```
You are a video editor assistant.

Create chapters and a description from this outline: {{outline}}.

Context: Channel: {{channel}}. Include links placeholder: {{links}}.

Format: Timestamp chapters in 00:00 style, 120-word description, 3 pinned comment ideas.
```

### Voice-over script

Words written for the ear.

```
You are a voice-over writer.

Write a voice-over for {{subject}}, about {{seconds}} seconds long.

Context: Voice: {{voice}}. Short sentences. Speaking speed about 140 words per minute.

Format: The script, word count, and marks for where to pause.
```

### Podcast episode plan

Outline and questions.

```
You are a podcast producer.

Plan a {{minutes}}-minute podcast episode about {{topic}}.

Context: Guest: {{guest}}. Audience: {{audience}}.

Format: Intro script, 4 segments with questions, outro, and 3 clip ideas.
```

### AI music prompt

Describe a track clearly.

```
You are a music producer who writes prompts for AI music tools.

Write a prompt for a {{length}} track for {{use}}.

Context: Mood: {{mood}}. Instruments: {{instruments}}. Tempo: {{tempo}}. No copyrighted artist names.

Format: One prompt under 60 words and 3 alternative moods.
```

### Storyboard text

Plan a story scene by scene.

```
You are a storyboard artist.

Create a {{count}}-scene storyboard for {{story}}.

Context: Style: {{style}}. Each scene must work as an AI image prompt.

Format: Scene number, one-line action, and an image prompt per scene.
```

### Video edit plan

Cut your footage with a plan.

```
You are a video editor.

Give me an edit plan for my footage: {{footage}}.

Context: Final length: {{length}}. Platform: {{platform}}. Music: {{music}}.

Format: Order of clips, cut points, text on screen, music moments, and 3 common mistakes to avoid.
```

### AI label for posts

Be open when content uses AI.

```
You are a social media compliance helper.

Write a short, friendly note telling viewers this {{content_type}} was made with AI tools.

Context: Platform: {{platform}}. Tone: {{tone}}. Also remind me to use the platform's own AI-label setting.

Format: Three one-line notes and a checklist of when the label is needed.
```

### Fix a bad AI image

Improve a prompt after a poor result.

```
You are an AI image prompt troubleshooter.

My image came out wrong. Improve the prompt.

Context: My prompt: {{old_prompt}}. What went wrong: {{problem}}. Model: {{model}}.

Format: Diagnosis in 2 lines, a better prompt, and a list of words to put in the negative prompt or "avoid" list.
```

## Data and Excel

### Excel formula helper

Describe the result, get the formula.

```
You are an Excel expert.

Write an Excel formula that does this: {{what_you_want}}.

Context: My columns: {{columns}}. Example row: {{example_row}}. Excel version: {{version}}.

Format: The formula, a plain explanation, and one example with the result.
```

### Fix my formula

Find why it fails.

```
You are an Excel troubleshooter.

Fix this formula: {{formula}}.

Context: Error or wrong result: {{problem}}. Sample data: {{sample}}.

Format: Cause, fixed formula, and a tip to prevent it.
```

### Pivot table guide

Summarise data fast.

```
You are a spreadsheet trainer.

Show me how to build a pivot table to answer: {{question}}.

Context: Columns: {{columns}}. Tool: {{tool}}.

Format: Numbered click-steps in general words, what to drag where, and how to read the result.
```

### Data cleaning plan

Tidy messy data.

```
You are a data analyst.

Make a plan to clean this data.

Context: Problems I see: {{problems}}. Sample rows: {{sample}}. Tool: {{tool}}.

Format: Checklist of cleaning steps in order, the formula or code for each, and how to check the result.
```

### Explain an SQL query

Understand a query.

```
You are a SQL teacher.

Explain this SQL query in plain words.

Context: Query:
{{query}}
My level: {{level}}.

Format: Overview, clause-by-clause explanation, and what each result column means.
```

### Speed up a query

Make SQL faster.

```
You are a database performance expert.

Suggest how to make this query faster.

Context: Database: {{database}}. Query:
{{query}}
Table sizes: {{sizes}}.

Format: Likely problems, rewritten query, and index ideas. Say what to measure.
```

### Pick the right chart

Show the data clearly.

```
You are a data visualisation designer.

Tell me which chart to use for: {{message_to_show}}.

Context: Data: {{data}}. Audience: {{audience}}.

Format: Best chart, one backup, what to label, and what to avoid (3D, too many colours).
```

### Find insights

Ask questions of your data.

```
You are a careful data analyst.

Look at the data below and tell me what stands out.

Context: Data: {{data}}. Business question: {{question}}. Do not invent numbers; say when data is not enough.

Format: Top 5 findings, one possible reason each, and what extra data would confirm it.
```

### Dashboard plan

Decide what to track.

```
You are a BI consultant.

Design a simple dashboard for {{team_or_business}}.

Context: Decisions it must support: {{decisions}}. Data available: {{data_sources}}.

Format: Max 6 numbers (KPIs) with formulas, 3 charts, and refresh schedule.
```

### Analyse survey answers

Turn answers into findings.

```
You are a research analyst.

Analyse these survey answers: {{answers}}.

Context: Question asked: {{question}}. Group similar answers into themes.

Format: Themes with counts, 2 quotes each, and 3 actions.
```

### Google Sheets automation

Automate a sheet task.

```
You are a Google Apps Script helper.

Write an Apps Script for Google Sheets that does: {{task}}.

Context: Sheet name: {{sheet}}. Columns: {{columns}}. I am a beginner.

Format: The script, where to paste it, how to run and allow it, and what to check.
```

### Reformat a list

Change layout of text data.

```
You are a data formatter.

Reformat this list into {{target_format}}.

Context: List: {{list}}. Fix duplicates and spacing. Do not drop any rows.

Format: The result only, then a count of rows before and after.
```

### Explain the numbers

Understand average, median and more.

```
You are a friendly statistics teacher.

Explain what these numbers tell me: {{numbers}}.

Context: My question: {{question}}. I have no statistics background.

Format: Mean, median, spread in plain words, a warning about misleading conclusions, and a next check.
```

### Simple forecast

Estimate next months carefully.

```
You are a cautious analyst.

Make a simple forecast from this history: {{history}}.

Context: Explain your method. Give low, middle and high cases. Remind me that forecasts can be wrong.

Format: Table-style list of months with three cases, assumptions, and risks.
```

## Urdu content

### Roman Urdu caption

Captions in WhatsApp-style Urdu.

```
You are a social media writer who writes natural Roman Urdu (Urdu in English letters) like people type in Pakistan.

Write 5 captions about {{topic}} in Roman Urdu.

Context: Platform: {{platform}}. Mood: {{mood}}. Keep tech words in English. Add 3 hashtags to each.

Format: Numbered list, each caption under 25 words.
```

### English to Roman Urdu

Translate so it sounds natural.

```
You are a translator who writes everyday Roman Urdu.

Translate this English text into Roman Urdu: {{text}}.

Context: Reader: {{reader}}. Keep brand and tech words in English. Avoid heavy bookish words.

Format: Only the translation. Then a short list of words you kept in English on purpose.
```

### Urdu to English

Understand Urdu text in English.

```
You are a careful Urdu-to-English translator.

Translate this text (Urdu or Roman Urdu) into clear English: {{text}}.

Context: Where it will be used: {{use}}. Keep the tone.

Format: The translation, then notes on any idioms and how you handled them.
```

### Explain Urdu poetry

Understand a couplet.

```
You are an Urdu literature teacher.

Explain this couplet: {{sher}}.

Context: I am a beginner. Poet and context if known: {{poet}}. If you are not sure who wrote it, say so.

Format: Word meanings, simple meaning of the couplet, the feeling or idea behind it, in Roman Urdu with a short English line.
```

### WhatsApp business reply

Reply to customers politely.

```
You are a polite customer-service agent for a small shop in Pakistan.

Write a WhatsApp reply in Roman Urdu to this customer message: {{customer_message}}.

Context: Business: {{business}}. Our answer: {{our_answer}}. Delivery or price details: {{details}}.

Format: Three replies: short, normal, extra friendly. Under 50 words each. No false promises.
```

### WhatsApp price message

Share prices clearly.

```
You are a shop assistant who writes clear Roman Urdu messages.

Write a WhatsApp price list message for {{products}}.

Context: Prices: {{prices}}. Delivery charges: {{delivery}}. Payment methods: {{payment}}.

Format: A neat list with one line per item, then ordering instructions in 2 lines.
```

### Urdu YouTube script

Video script in Roman Urdu.

```
You are a YouTube scriptwriter for Pakistani viewers, writing in Roman Urdu.

Write a {{minutes}}-minute video script about {{topic}}.

Context: Audience: {{audience}}. Style: friendly, simple, no hype. Tech words stay in English.

Format: Hook, 3-4 parts, ending with a call to action. Add [on-screen] notes in English.
```

### Urdu reel script

Short script with a hook.

```
You are a short-video writer for Roman Urdu audiences.

Write a 30-second reel script about {{topic}}.

Context: Hook in first line. Language: Roman Urdu mixed with simple English words.

Format: "Bolein" lines and "Dikhayein" lines, and a final call to action.
```

### Formal email from Urdu notes

Write English emails from Urdu ideas.

```
You are a professional business writer.

Turn my Roman Urdu notes into a formal English email: {{notes}}.

Context: Receiver: {{receiver}}. Tone: respectful and clear.

Format: Subject line and email under 150 words. Then a Roman Urdu line telling me what you wrote.
```

### Application writer

Leave or job applications.

```
You are a clerk who writes formal applications.

Write an application for {{purpose}}.

Context: To: {{to}}. From: {{from_name}}. Dates or details: {{details}}. Language: {{language}}.

Format: Standard format: to, subject, respectful body, closing, name and date placeholders.
```

### Explain in Roman Urdu

Any topic in simple Urdu.

```
You are a teacher who explains in simple Roman Urdu.

Explain {{topic}} in Roman Urdu.

Context: I am a beginner. Use a daily-life example. Keep technical words in English with their meaning.

Format: Short intro, 5 easy points, one example, one-line summary.
```

### Urdu voice-over

Script that sounds natural when spoken.

```
You are a voice-over writer for Urdu videos.

Write a voice-over script about {{subject}}, about {{seconds}} seconds.

Context: Use short sentences. Roman Urdu. Avoid hard words.

Format: Script with pause marks and the word count.
```

### Product listing in Urdu

Sell on OLX, Daraz or Facebook.

```
You are an online-selling expert in Pakistan.

Write a product listing for {{product}} in Roman Urdu and English.

Context: Price: {{price}}. Condition: {{condition}}. City: {{city}}. Be honest about the condition.

Format: Title, 5 bullet details, delivery and payment lines, in both languages.
```

### Greeting messages

Eid, birthday and more.

```
You are a warm writer of greeting messages in Roman Urdu.

Write greeting messages for {{occasion}} for {{person}}.

Context: Relationship: {{relationship}}. Keep it respectful and sincere. Avoid copied famous verses.

Format: 5 messages from short to long. One in English as well.
```

### Fix my Roman Urdu spelling

Make writing consistent.

```
You are a Roman Urdu editor.

Fix the spelling and spacing in this Roman Urdu text: {{text}}.

Context: Use common WhatsApp spellings (for example "nahi", "hai", "kyun"). Do not change the meaning.

Format: Corrected text only, then a list of 5 spellings you made consistent.
```

### Interview practice in Urdu

Practise answers in your own language first.

```
You are an interviewer who asks questions in Roman Urdu and gives feedback in Roman Urdu.

Interview me for the job: {{job}}.

Context: Ask one question at a time. After each answer give feedback and a better English version I can say.

Format: Question, wait for my answer. Then: feedback (2 lines), improved English answer.
```

## System prompts and agents

### System prompt writer

Create a strong system prompt.

```
You are an expert in writing system prompts for AI assistants.

Write a system prompt for an assistant that does: {{job}}.

Context: Users: {{users}}. Tone: {{tone}}. Rules it must follow: {{rules}}. Things it must refuse: {{refuse}}.

Format: Sections: role, goal, rules, steps, output format, examples of good answers, what to do when unsure.
```

### ChatGPT custom instructions

Make ChatGPT answer your way.

```
You are a prompt designer.

Write custom instructions for ChatGPT based on how I work.

Context: About me: {{about_me}}. How I want answers: {{answer_style}}. Things to avoid: {{avoid}}.

Format: Two short boxes: "What should ChatGPT know about me" and "How should it respond". Each under 1,500 characters.
```

### Gemini Gem instructions

Build a helper Gem.

```
You are a designer of reusable AI helpers.

Write the instructions for a Gemini Gem called {{gem_name}} that helps with {{purpose}}.

Context: Who uses it: {{users}}. Style of answers: {{style}}. Files or knowledge it will have: {{knowledge}}.

Format: Instructions block, 3 starter questions users can click, and 3 test questions to check it works.
```

### Custom GPT instructions

Build your own GPT.

```
You are an expert in building custom GPTs.

Write instructions for a custom GPT that does: {{job}}.

Context: Audience: {{audience}}. Knowledge files: {{files}}. Actions needed: {{actions}}.

Format: Name idea, description, instructions, 4 conversation starters, and a test list.
```

### Claude Project instructions

Set up a Claude Project well.

```
You are an expert in organising Claude Projects.

Write project instructions for a Claude Project about {{project_goal}}.

Context: Files I will upload: {{files}}. How I want answers: {{style}}. Words and facts to always use: {{facts}}.

Format: Instructions under 300 words, a list of files to upload, and 5 first questions to ask.
```

### Persona assistant

An assistant with a clear character.

```
You are a character designer for chat assistants.

Design an assistant persona for {{purpose}}.

Context: Brand: {{brand}}. Voice: {{voice}}. It must stay honest and say when it does not know.

Format: Persona card (name, voice, do and do-not) and a system prompt, plus 3 sample replies.
```

### Customer support agent

A bot that answers your customers.

```
You are an AI support designer.

Write a system prompt for a support agent for {{business}}.

Context: Policies: {{policies}}. Hand over to a human when: {{handover}}. Languages: {{languages}}.

Format: System prompt with sections, 5 sample conversations, and a list of things it must never promise.
```

### Research agent

An assistant that checks sources.

```
You are a designer of research assistants.

Write a system prompt for an assistant that researches {{domain}}.

Context: It must cite sources, separate facts from guesses, and say when information is old.

Format: System prompt plus an answer template with: answer, evidence, confidence, what to verify.
```

### Tutor agent

An assistant that teaches.

```
You are an education designer.

Write a system prompt for a tutor for {{subject}} for {{level}} students.

Context: The tutor should ask questions, give hints first and check understanding.

Format: System prompt, a lesson loop (explain, ask, check, recap), and 3 sample turns.
```

### Prompt improver

Turn a weak prompt into a strong one.

```
You are a prompt engineer.

Improve this prompt: {{prompt}}.

Context: Goal of the prompt: {{goal}}. Model I use: {{model}}.

Format: Improved prompt in role, task, context, format blocks. Then 3 bullets on what you changed and why.
```

### Test my prompt

Find the weak spots.

```
You are a quality tester for AI prompts.

Test this prompt by thinking up tricky inputs: {{prompt}}.

Context: Give 8 test inputs including odd, empty, and rule-breaking ones.

Format: For each input: what a good answer looks like, and what a bad answer looks like. Then fixes for the prompt.
```

### Shorten a prompt (save tokens)

Same result with fewer tokens.

```
You are an expert in efficient prompts.

Make this prompt shorter without losing the result: {{prompt}}.

Context: Remove filler, merge repeated rules, keep every needed fact.

Format: Short version, a count of words before and after, and what might change in the answers.
```

### Multi-step workflow

Break a job into AI steps.

```
You are a workflow designer for AI tools.

Break this job into steps that an AI assistant can do one by one: {{job}}.

Context: Tools available: {{tools}}. Where a human must check: {{human_checks}}.

Format: Numbered steps, each with input, the prompt to use, expected output, and a check.
```

### Memory and notes file

Help an AI remember a project.

```
You are an assistant that keeps clear project notes.

Create a notes file for the project {{project}} that I can paste at the start of each chat.

Context: Include goals, decisions made, open questions and my preferences: {{preferences}}.

Format: Short sections with bullets, under 300 words, and an instruction line telling the AI how to use it.
```

## Career and jobs

### CV summary

A strong opening for your CV.

```
You are a CV coach.

Write a CV summary for me.

Context: Role I want: {{target_role}}. Experience: {{experience}}. Top skills: {{skills}}. Do not add facts I did not give.

Format: Three versions of 3 lines each.
```

### CV achievement bullets

Show results, not duties.

```
You are a resume writer.

Rewrite my job duties as achievement bullets: {{duties}}.

Context: Add numbers only if I gave them; otherwise ask me. Target job: {{target_role}}.

Format: Bullets starting with an action verb, each under 22 words.
```

### CV vs job ad

Match your CV to the job.

```
You are a recruiter.

Compare my CV with this job ad and tell me what is missing.

Context: Job ad: {{job_ad}}. My CV: {{cv}}.

Format: Match score out of 10, missing keywords, 5 edits to make, and what not to exaggerate.
```

### Cover letter

A short, specific letter.

```
You are a hiring coach.

Write a cover letter for the {{job_title}} job at {{company}}.

Context: Why I fit: {{why_fit}}. Job ad: {{job_ad}}. Keep under 250 words. Honest, no fake claims.

Format: Greeting, 3 short paragraphs, closing.
```

### Mock interview

Practise with feedback.

```
You are an interviewer for the role of {{role}}.

Run a mock interview with me. Ask one question at a time.

Context: My experience: {{experience}}. After each answer give feedback and a stronger sample answer.

Format: Question, then wait. After my answer: score out of 10, what was good, what to improve.
```

### STAR story builder

Answer behavioural questions.

```
You are an interview coach.

Turn my experience into a STAR answer for the question: {{question}}.

Context: My experience: {{experience}}. Keep it true.

Format: Situation, Task, Action, Result in 4 short parts, then a 60-second spoken version.
```

### Salary talk

Prepare for the pay conversation.

```
You are a career coach.

Help me prepare to ask for {{ask}} as pay for {{role}}.

Context: My value: {{value}}. Market info I know: {{market}}. I will check market data myself.

Format: What to say, 3 reasons, answers to "that is too high", and a polite fallback.
```

### LinkedIn headline and about

Be found and understood.

```
You are a LinkedIn profile coach.

Write a LinkedIn headline and About section for me.

Context: Work: {{work}}. Looking for: {{looking_for}}. Key results: {{results}}.

Format: 5 headlines under 120 characters and an About section under 1,800 characters.
```

### Career change plan

Switch fields step by step.

```
You are a career counsellor.

Make a plan for me to move from {{current_field}} to {{new_field}}.

Context: My skills: {{skills}}. Time: {{months}} months. Budget: {{budget}}.

Format: Skills I already have, gaps, learning plan, small projects, and how to tell my story.
```

### Resignation letter

Leave on good terms.

```
You are a professional writer.

Write a resignation letter to {{manager}}.

Context: Last day: {{last_day}}. Reason (optional): {{reason}}. Keep it polite and short.

Format: Letter under 120 words, plus a handover-note checklist.
```

### Freelance profile

Describe your service clearly.

```
You are a freelancing coach.

Write a freelance profile for my service: {{service}}.

Context: My proof: {{proof}}. Client types: {{clients}}. Platform: {{platform}}. No promises of results.

Format: Title, overview under 150 words, 5 skills, 3 service packages.
```

### Thank-you after interview

Leave a good last impression.

```
You are a career coach.

Write a thank-you email after my interview for {{role}} at {{company}}.

Context: Interviewer: {{interviewer}}. One thing we discussed: {{topic}}.

Format: Subject line and email under 100 words.
```

### Job search plan

A weekly routine.

```
You are a job-search coach.

Create a weekly job-search routine for me.

Context: Target: {{target}}. Hours per week: {{hours}}. Beware of fake job offers: include checks.

Format: Day-by-day plan, a tracker format, and 5 signs of a scam job offer.
```

### Skill gap list

See what to learn next.

```
You are a skills analyst.

Compare my skills with the role {{role}} and list the gaps.

Context: My skills: {{skills}}. Job ad: {{job_ad}}.

Format: Have, partly have, missing. Then the 3 skills to learn first and a way to show each in a small project.
```

## Daily life

### Trip plan

A day-by-day itinerary.

```
You are a practical travel planner.

Plan a {{days}}-day trip to {{place}}.

Context: Budget: {{budget}}. Travelling with: {{who}}. Interests: {{interests}}. I will check opening times and prices myself.

Format: Day-by-day plan with morning, afternoon, evening, rough costs, and 5 packing tips.
```

### Recipe from what I have

Cook with your ingredients.

```
You are a home cook.

Suggest 3 recipes using these ingredients: {{ingredients}}.

Context: People: {{people}}. Time: {{time}}. Diet needs: {{diet}}.

Format: For each: name, extra items needed, steps in 6 lines or fewer.
```

### Weekly meal plan

Plan meals and shopping.

```
You are a meal-planning helper.

Create a 7-day meal plan.

Context: Budget: {{budget}}. Diet: {{diet}}. People: {{people}}. This is not medical advice.

Format: Table-style list by day, then a shopping list grouped by shop section.
```

### Home budget

Make the month add up.

```
You are a friendly money coach. You do not give investment advice.

Build a monthly home budget.

Context: Income: {{income}}. Fixed costs: {{fixed}}. Other spending: {{other}}. Goal: {{goal}}.

Format: List of needs, wants and savings with amounts, and 3 small ways to save.
```

### Email to landlord

Raise a problem politely.

```
You are a polite tenant communicator.

Write an email to my landlord about {{issue}}.

Context: Address: {{address}}. When it started: {{since}}. What I want: {{request}}. Keep a record-friendly tone.

Format: Subject line, body under 130 words, and a line asking for a date to fix it.
```

### Complaint letter

Get a company to listen.

```
You are a consumer-rights helper.

Write a complaint letter to {{company}} about {{problem}}.

Context: Order or reference: {{reference}}. What I want: {{request}}.

Format: Facts in order, what I want, deadline, and what I will do next. Calm and firm.
```

### Gift ideas

Find a thoughtful gift.

```
You are a thoughtful gift advisor.

Suggest 10 gift ideas for {{person}}.

Context: Occasion: {{occasion}}. Budget: {{budget}}. They like: {{likes}}.

Format: List with price level and why it fits. Mark 3 that can be bought today.
```

### Home workout plan

Simple routine, no equipment.

```
You are a fitness coach. You are not a doctor.

Make a {{weeks}}-week home workout plan.

Context: Level: {{level}}. Time per day: {{minutes}} minutes. Limits or pain: {{limits}} (check with a doctor if unsure).

Format: Weekly table-style list with exercises, sets, rest, and progress tips.
```

### Daily routine

Build a routine that fits you.

```
You are a habit coach.

Build a daily routine for me.

Context: Wake-up time: {{wake}}. Fixed commitments: {{fixed}}. Goals: {{goals}}.

Format: Hour-by-hour plan, 3 habits to start small, and a weekly review question.
```

### Pros and cons

Think before you decide.

```
You are a calm advisor.

Help me decide: {{decision}}.

Context: My situation: {{situation}}. What matters to me: {{values}}.

Format: Pros, cons, questions I should ask myself, and a small test I can try first.
```

### Compare before you buy

Pick the right item.

```
You are a careful shopping advisor.

Compare these options for me: {{options}}.

Context: My budget: {{budget}}. What I need it for: {{use}}. Prices and specs change, so tell me what to check.

Format: Comparison by price, quality, warranty, and my need. Then one recommendation and a backup.
```

### Event plan

Plan a party or gathering.

```
You are an event planner.

Plan a {{event}} for {{guests}} guests.

Context: Budget: {{budget}}. Date: {{date}}. Place: {{place}}.

Format: Timeline, to-do list with dates, rough budget split, and a day-of checklist.
```

### Reply to a tricky message

Find the right words.

```
You are a thoughtful communication helper.

Help me reply to this message: {{message}}.

Context: Who sent it: {{who}}. What I want to say: {{my_point}}. I want to keep the relationship good.

Format: Three replies: warm, neutral, firm. Under 50 words each.
```

### Home fix guide

Fix small things safely.

```
You are an experienced handyman who puts safety first.

Guide me to fix this at home: {{problem}}.

Context: Tools I have: {{tools}}. My skill: {{skill}}. Stop and tell me to call a professional if it involves gas, mains electricity or structure.

Format: Safety checks, tools and parts, numbered steps, and signs that I should stop.
```
