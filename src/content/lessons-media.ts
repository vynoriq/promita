import type { Lesson, L } from './types';

// "@@@" in bodies stands for a code fence (so we do not need to escape backticks).
const f = (en: string, ur: string): L => ({ en: en.replace(/@@@/g, '```').trim(), ur: ur.replace(/@@@/g, '```').trim() });

export const LESSONS_MEDIA: Lesson[] = [
  // ───────────────────────── MEDIA ─────────────────────────
  {
    id: 'media-image-prompts',
    track: 'media',
    title: { en: 'How image prompts work', ur: 'Image prompts kaise kaam karte hain' },
    minutes: 6,
    level: 'beginner',
    summary: {
      en: 'A good image prompt names the subject, style, light, camera, composition, shape and what to avoid.',
      ur: 'Achhe image prompt mein subject, style, light, camera, composition, shape aur jo nahi chahiye woh likha hota hai.',
    },
    body: f(
      `## The 7 parts of an image prompt

An image model cannot read your mind. The more clearly you describe the picture, the fewer retries you need.

1. **Subject**: who or what is in the picture.
2. **Style**: photo, 3D render, watercolor, flat vector, anime.
3. **Light**: soft morning light, neon night, studio light.
4. **Camera**: close-up, wide shot, 35mm lens, from above.
5. **Composition**: where things sit. Centered, rule of thirds, empty space on the left for text.
6. **Aspect ratio**: 1:1 post, 9:16 Reels, 16:9 YouTube.
7. **Negative cues**: what you do not want, such as extra fingers, text, watermark.

## 5 strong examples

@@@
1. Product photo: a stainless steel water bottle on a wet rock, morning mist, soft side light, 50mm lens, shallow depth of field, clean background, 4:5.
2. Thumbnail: a surprised young man looking at a glowing laptop, bright blue and orange colors, high contrast, empty space on the right, 16:9.
3. Food: top-down photo of biryani in a steel plate, steam rising, warm light, dark wooden table, 1:1.
4. Illustration: flat vector of a small shop owner using a phone, friendly colors, simple shapes, white background, 1:1.
5. Cinematic: a rickshaw on a rainy street at night, neon reflections, wide shot, film look, 16:9. No text, no logos.
@@@

> Change one thing at a time. If the light is wrong, change only the light part.

> Ask the AI to write 4 versions of your prompt, then pick the best.

!> Do not ask for the style of a living artist or for brand logos. It can cause copyright problems.`,
      `## Image prompt ke 7 hisse

Image model aap ke dimagh ki baat nahi parh sakta. Jitna saaf likhein ge, utne kam retry lagein ge.

1. **Subject**: tasveer mein kaun ya kya hai.
2. **Style**: photo, 3D render, watercolor, flat vector, anime.
3. **Light**: naram subah ki roshni, neon raat, studio light.
4. **Camera**: close-up, wide shot, 35mm lens, upar se.
5. **Composition**: cheezein kahan hon. Beech mein, ya left side khali text ke liye.
6. **Aspect ratio**: 1:1 post, 9:16 Reels, 16:9 YouTube.
7. **Negative cues**: jo nahi chahiye, jaise extra fingers, text, watermark.

## 5 achhe examples

@@@
1. Product photo: a stainless steel water bottle on a wet rock, morning mist, soft side light, 50mm lens, shallow depth of field, clean background, 4:5.
2. Thumbnail: a surprised young man looking at a glowing laptop, bright blue and orange colors, high contrast, empty space on the right, 16:9.
3. Food: top-down photo of biryani in a steel plate, steam rising, warm light, dark wooden table, 1:1.
4. Illustration: flat vector of a small shop owner using a phone, friendly colors, simple shapes, white background, 1:1.
5. Cinematic: a rickshaw on a rainy street at night, neon reflections, wide shot, film look, 16:9. No text, no logos.
@@@

> Ek waqt mein sirf ek cheez badlein. Light galat hai to sirf light wala hissa badlein.

> AI se kahein ke aap ke prompt ke 4 versions likhe, phir behtareen chunein.

!> Zinda artist ke style ya brand logos ki farmaish na karein. Copyright ka masla ho sakta hai.`,
    ),
    tryIt:
      'Write an image prompt for {{subject}} that includes style, light, camera, composition, aspect ratio {{ratio}} and a short negative list. Then give me 3 variations.',
    quiz: [
      {
        q: { en: 'Which is a negative cue?', ur: 'Negative cue kaun sa hai?' },
        options: [
          { en: 'soft morning light', ur: 'soft morning light' },
          { en: 'no text, no watermark', ur: 'no text, no watermark' },
          { en: '16:9', ur: '16:9' },
        ],
        answer: 1,
        why: { en: 'A negative cue says what to leave out.', ur: 'Negative cue batata hai ke kya shamil nahi karna.' },
      },
      {
        q: { en: 'The light in your image is wrong. What do you do?', ur: 'Image ki light galat hai. Kya karein?' },
        options: [
          { en: 'Rewrite everything', ur: 'Sab kuch dobara likhein' },
          { en: 'Change only the light part', ur: 'Sirf light wala hissa badlein' },
        ],
        answer: 1,
        why: { en: 'One change at a time shows what works.', ur: 'Ek ek change se pata chalta hai kya kaam kar raha hai.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://support.google.com/gemini/answer/14286560'],
  },
  {
    id: 'media-images-chatgpt-gemini-meta',
    track: 'media',
    title: { en: 'Make images in ChatGPT, Gemini and Meta AI', ur: 'ChatGPT, Gemini aur Meta AI mein images banayein' },
    minutes: 6,
    level: 'beginner',
    summary: {
      en: 'Three easy tools for making images by chatting, and how to get better results from them.',
      ur: 'Chat ke zariye images banane ke teen aasaan tools, aur behtar nateeje kaise lein.',
    },
    body: f(
      `## The idea

All three let you type what you want and get a picture. You do not need design skills.

## Steps

1. Open the app or website: ChatGPT, Gemini or Meta AI (inside WhatsApp, Instagram or meta.ai).
2. Sign in. Free plans usually work, but have daily limits that can change.
3. Write your prompt, for example:

@@@
Create an image: a clean poster for a bakery sale, warm colors, a croissant in the middle, space at the top for text, vertical 4:5.
@@@

4. Look at the result. Reply in the same chat to change it:

@@@
Make the background darker and remove the small plate. Keep everything else.
@@@

5. Download the image that you like.

## Which one when

- **ChatGPT**: good for following long instructions and editing in conversation.
- **Gemini**: good if you already use Google. You can also upload a photo and change it.
- **Meta AI**: easy inside WhatsApp and Instagram, good for quick ideas.

> Generating text inside images (like a shop name) often has spelling mistakes. Add the real text later in Canva or your phone editor.

!> Plans, limits and features change often. Open Settings or the plan page of each app to see what you get today.

!> Images with real-looking people may need an AI label when you post. See the lesson on rules.`,
      `## Khayal

Teeno mein aap likhte hain kya chahiye aur tasveer mil jati hai. Design ki skill nahi chahiye.

## Steps

1. App ya website kholein: ChatGPT, Gemini ya Meta AI (WhatsApp, Instagram ke andar ya meta.ai).
2. Sign in karein. Free plan aksar chalta hai, lekin daily limits hoti hain jo badal sakti hain.
3. Prompt likhein, misaal:

@@@
Create an image: a clean poster for a bakery sale, warm colors, a croissant in the middle, space at the top for text, vertical 4:5.
@@@

4. Result dekhein. Usi chat mein reply kar ke badlein:

@@@
Make the background darker and remove the small plate. Keep everything else.
@@@

5. Jo pasand aaye woh download karein.

## Kab kaun sa

- **ChatGPT**: lambi instructions follow karne aur chat mein edit ke liye achha.
- **Gemini**: agar aap Google pehle se use karte hain. Photo upload kar ke badal bhi sakte hain.
- **Meta AI**: WhatsApp aur Instagram ke andar aasaan, jaldi ideas ke liye achha.

> Image ke andar text (jaise dukan ka naam) mein aksar spelling ghalti hoti hai. Asli text baad mein Canva ya phone editor mein daalein.

!> Plans, limits aur features aksar badalte hain. Aaj kya milta hai, yeh dekhne ke liye har app ki Settings ya plan page kholein.

!> Asli jaise logon ki images post karte waqt AI label lagana pad sakta hai. Rules wala lesson dekhein.`,
    ),
    tryIt: 'Create a prompt for an image of {{idea}} for {{platform}}. Include style, light, composition and aspect ratio. Then list 3 ways I can ask for edits.',
    quiz: [
      {
        q: { en: 'How do you change a picture you made?', ur: 'Banai hui tasveer kaise badlein?' },
        options: [
          { en: 'Reply in the same chat', ur: 'Usi chat mein reply karein' },
          { en: 'Delete your account', ur: 'Account delete karein' },
        ],
        answer: 0,
        why: { en: 'The chat remembers the image, so you can ask for small edits.', ur: 'Chat image yaad rakhti hai, is liye chhoti edits maang sakte hain.' },
      },
      {
        q: { en: 'Where should real shop text go?', ur: 'Dukan ka asli text kahan daalein?' },
        options: [
          { en: 'Add it later in Canva or an editor', ur: 'Baad mein Canva ya editor mein' },
          { en: 'Trust the AI spelling always', ur: 'AI ki spelling par hamesha bharosa' },
        ],
        answer: 0,
        why: { en: 'AI often misspells words inside images.', ur: 'AI image ke andar aksar spelling ghalat likhta hai.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://openai.com/chatgpt/', 'https://gemini.google.com', 'https://www.meta.ai'],
  },
  {
    id: 'media-midjourney-basics',
    track: 'media',
    title: { en: 'Midjourney basics', ur: 'Midjourney ki bunyadi baatein' },
    minutes: 6,
    level: 'intermediate',
    summary: {
      en: 'Midjourney makes very artistic images. Learn how to start and what parameters like --ar, --v and --stylize do.',
      ur: 'Midjourney bohat artistic images banata hai. Shuru kaise karein aur --ar, --v, --stylize jaise parameters kya karte hain.',
    },
    body: f(
      `## What it is

Midjourney is a paid image tool known for strong artistic looks. It has no long free plan, so check the plans page before paying.

## How to start

1. Go to midjourney.com and sign in.
2. Pick a plan on the account page. Check the current price and limits there.
3. Type your prompt in the create box.
4. Choose one result to vary or upscale.

## Parameters

You add parameters at the end of a prompt. They start with two dashes. The official docs list them all. The common ones:

- **--ar**: aspect ratio, for example --ar 9:16.
- **--v**: model version, for example --v 7. Check the docs for the newest version.
- **--stylize** (or --s): how strongly Midjourney adds its own artistic look. Low is closer to your words, high is more artistic.
- **--chaos**: how different the four results are.
- **--no**: things to leave out.
- **--seed**: repeat a similar result.

@@@
a calm village at sunrise, watercolor, soft fog --ar 16:9 --stylize 250 --no text
@@@

> Use short, clear words. Long lists of adjectives confuse the result.

> Version numbers and parameter ranges change. Read the Parameter List in the official docs before you copy old prompts.

!> Do not trust sites that sell "free unlimited Midjourney". Use only midjourney.com.`,
      `## Yeh kya hai

Midjourney ek paid image tool hai jo mazboot artistic look ke liye mash-hoor hai. Isme lamba free plan nahi hota, paise dene se pehle plans page dekh lein.

## Shuru kaise karein

1. midjourney.com par jayein aur sign in karein.
2. Account page par plan chunein. Current price aur limits wahin dekhein.
3. Create box mein prompt likhein.
4. Ek result chun kar vary ya upscale karein.

## Parameters

Parameters prompt ke aakhir mein lagte hain. Yeh do dashes se shuru hote hain. Poori list official docs mein hai. Aam parameters:

- **--ar**: aspect ratio, misaal --ar 9:16.
- **--v**: model version, misaal --v 7. Naya version docs mein dekhein.
- **--stylize** (ya --s): Midjourney apna artistic rang kitna daale. Kam matlab aap ke alfaaz ke qareeb, zyada matlab zyada artistic.
- **--chaos**: chaaron results kitne mukhtalif hon.
- **--no**: jo nahi chahiye.
- **--seed**: milta julta result dobara.

@@@
a calm village at sunrise, watercolor, soft fog --ar 16:9 --stylize 250 --no text
@@@

> Chhote, saaf alfaaz use karein. Bohat saari adjectives result ko ulajha deti hain.

> Version numbers aur parameter ranges badalte rehte hain. Purane prompts copy karne se pehle official docs ki Parameter List parh lein.

!> "Free unlimited Midjourney" bechne wali sites par bharosa na karein. Sirf midjourney.com use karein.`,
    ),
    tryIt: 'Write 3 Midjourney-style prompts for {{idea}}, each with --ar {{ratio}}, a different style, and --no for things to avoid. Tell me to check the docs for the current --v.',
    quiz: [
      {
        q: { en: 'What does --ar do?', ur: '--ar kya karta hai?' },
        options: [
          { en: 'Sets the aspect ratio', ur: 'Aspect ratio set karta hai' },
          { en: 'Adds a watermark', ur: 'Watermark lagata hai' },
        ],
        answer: 0,
        why: { en: '--ar 9:16 makes a tall picture.', ur: '--ar 9:16 lambi tasveer banata hai.' },
      },
      {
        q: { en: 'Where do you check the newest --v?', ur: 'Naya --v kahan dekhein?' },
        options: [
          { en: 'Official Midjourney docs', ur: 'Official Midjourney docs' },
          { en: 'A random video', ur: 'Koi random video' },
        ],
        answer: 0,
        why: { en: 'Versions change, so use the official source.', ur: 'Versions badalte hain, is liye official source dekhein.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://docs.midjourney.com/hc/en-us', 'https://www.midjourney.com'],
  },
  {
    id: 'media-video-prompts',
    track: 'media',
    title: { en: 'How video prompts work', ur: 'Video prompts kaise kaam karte hain' },
    minutes: 6,
    level: 'intermediate',
    summary: {
      en: 'A video prompt describes the shot, camera move, action, mood and length.',
      ur: 'Video prompt mein shot, camera move, action, mood aur length likhi jati hai.',
    },
    body: f(
      `## The 5 parts

1. **Shot**: close-up, medium, wide, drone view.
2. **Camera move**: static, slow push-in, pan left, follow the subject.
3. **Action**: what happens. Keep it to one simple action.
4. **Mood and look**: warm, tense, cinematic, bright cartoon.
5. **Duration and format**: most tools make short clips, often a few seconds to under a minute. Check your tool.

## Examples

@@@
Close-up of a chai cup on a wooden table, steam rising, slow push-in, warm morning light, calm mood, 6 seconds, vertical 9:16.
@@@

@@@
Wide drone shot over a green valley, clouds moving slowly, camera rises, cinematic, soft light, 8 seconds, 16:9.
@@@

@@@
Medium shot of a shopkeeper arranging fruit, he smiles and looks at the camera, handheld feel, bright market, 5 seconds.
@@@

## Tips

- One shot = one idea. Make many short clips and join them in an editor.
- Say what should not move: "background stays still".
- Start from a good image if the tool supports image-to-video. It keeps the look the same.

> Clips are short on purpose. A 30 second video is usually 5 to 8 clips joined together.

!> Hands, crowds and text still look strange sometimes. Generate extra versions and keep the best one.`,
      `## 5 hisse

1. **Shot**: close-up, medium, wide, drone view.
2. **Camera move**: static, slow push-in, pan left, subject ke peeche.
3. **Action**: kya hota hai. Ek saada action rakhein.
4. **Mood aur look**: warm, tense, cinematic, bright cartoon.
5. **Duration aur format**: zyada tar tools chhoti clips banate hain, kuch seconds se ek minute se kam. Apne tool mein check karein.

## Examples

@@@
Close-up of a chai cup on a wooden table, steam rising, slow push-in, warm morning light, calm mood, 6 seconds, vertical 9:16.
@@@

@@@
Wide drone shot over a green valley, clouds moving slowly, camera rises, cinematic, soft light, 8 seconds, 16:9.
@@@

@@@
Medium shot of a shopkeeper arranging fruit, he smiles and looks at the camera, handheld feel, bright market, 5 seconds.
@@@

## Tips

- Ek shot = ek idea. Bohat si chhoti clips banayein aur editor mein jodein.
- Batayein kya na hile: "background stays still".
- Agar tool image-to-video support karta hai to achhi image se shuru karein. Look ek jaisi rehti hai.

> Clips jaan boojh kar chhoti hoti hain. 30 second ki video aam taur par 5 se 8 clips jod kar banti hai.

!> Haath, bheed aur text kabhi kabhi ajeeb lagte hain. Extra versions banayein aur behtareen rakhein.`,
    ),
    tryIt: 'Write a shot list of {{count}} video prompts for a {{seconds}} second video about {{topic}}. Each prompt needs shot, camera move, action, mood and duration.',
    quiz: [
      {
        q: { en: 'How many actions should one clip have?', ur: 'Ek clip mein kitne actions hon?' },
        options: [
          { en: 'One simple action', ur: 'Ek saada action' },
          { en: 'As many as possible', ur: 'Jitne ho saken' },
        ],
        answer: 0,
        why: { en: 'Simple clips come out more stable.', ur: 'Saada clips zyada stable aate hain.' },
      },
      {
        q: { en: 'How do you make a longer video?', ur: 'Lambi video kaise banayein?' },
        options: [
          { en: 'Join several short clips', ur: 'Kai chhoti clips jodein' },
          { en: 'Type a very long prompt', ur: 'Bohat lamba prompt likhein' },
        ],
        answer: 0,
        why: { en: 'Tools make short clips; an editor joins them.', ur: 'Tools chhoti clips banate hain; editor unhein jorta hai.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://deepmind.google/models/veo/'],
  },
  {
    id: 'media-ai-video-tools',
    track: 'media',
    title: { en: 'Make AI videos: Veo, Sora and others', ur: 'AI videos banayein: Veo, Sora aur doosre' },
    minutes: 6,
    level: 'intermediate',
    summary: {
      en: 'A general look at the well-known AI video tools and how to choose one.',
      ur: 'Mash-hoor AI video tools par aam nazar aur apne liye tool kaise chunein.',
    },
    body: f(
      `## Known tools

- **Google Veo**: Google's video model. You can reach it through Gemini and through Flow, Google's tool for planning and joining clips. Access depends on your plan and country.
- **OpenAI Sora**: OpenAI's video model. Availability, plans and countries have changed over time, so check the official page.
- **Others**: Runway, Kling, Luma and more. Many have a small free trial and paid plans.

!> Features, prices, daily limits and countries change very fast. This lesson does not give prices on purpose. Always read the official page before you pay.

## How to choose

1. List what you need: vertical clips, sound, how long, how many per month.
2. Try the free trial or free credits first.
3. Make the same prompt in two tools and compare.
4. Pick the cheaper one that is good enough.

## First steps in any tool

1. Sign in on the official website only.
2. Choose text-to-video or image-to-video.
3. Paste your prompt and pick format 9:16 or 16:9.
4. Generate, watch, and download the best clip.

@@@
Slow push-in on a glowing city at dusk, light rain, warm windows, calm music mood, 8 seconds, 16:9. Keep buildings stable, no text.
@@@

> Credits are used even when the result is bad. Test with the shortest and cheapest setting first.

!> Be careful with apps that promise free unlimited video. Many are fake or steal your login.`,
      `## Mash-hoor tools

- **Google Veo**: Google ka video model. Gemini aur Flow (clips plan karne aur jodne ka Google tool) ke zariye milta hai. Access aap ke plan aur mulk par depend karta hai.
- **OpenAI Sora**: OpenAI ka video model. Availability, plans aur mulk waqt ke saath badle hain, official page dekhein.
- **Doosre**: Runway, Kling, Luma aur bhi. Bohat se mein chhota free trial aur paid plans hote hain.

!> Features, prices, daily limits aur mulk bohat jaldi badalte hain. Is lesson mein jaan boojh kar prices nahi hain. Paise dene se pehle official page zaroor parhein.

## Tool kaise chunein

1. Zaroorat likhein: vertical clips, sound, kitni lambi, mahine mein kitni.
2. Pehle free trial ya free credits try karein.
3. Ek hi prompt do tools mein chala kar compare karein.
4. Jo sasta aur kaafi achha ho woh chunein.

## Kisi bhi tool mein pehle qadam

1. Sirf official website par sign in karein.
2. Text-to-video ya image-to-video chunein.
3. Prompt paste karein aur format 9:16 ya 16:9 chunein.
4. Generate karein, dekhein aur behtareen clip download karein.

@@@
Slow push-in on a glowing city at dusk, light rain, warm windows, calm music mood, 8 seconds, 16:9. Keep buildings stable, no text.
@@@

> Result kharab ho tab bhi credits kharch hote hain. Pehle sab se chhoti aur sasti setting par test karein.

!> "Free unlimited video" ka wada karne wali apps se bachein. Bohat si fake hoti hain ya login churati hain.`,
    ),
    tryIt: 'I want to make {{kind}} videos. Make a comparison checklist of 6 questions I should check on the official pages of two AI video tools before paying.',
    quiz: [
      {
        q: { en: 'Where should you check prices and countries?', ur: 'Prices aur mulk kahan dekhein?' },
        options: [
          { en: 'The official tool page', ur: 'Tool ka official page' },
          { en: 'An old comment', ur: 'Purana comment' },
        ],
        answer: 0,
        why: { en: 'Plans change fast, so only official pages are reliable.', ur: 'Plans jaldi badalte hain, sirf official pages par bharosa hota hai.' },
      },
      {
        q: { en: 'What do you try first?', ur: 'Pehle kya try karein?' },
        options: [
          { en: 'Free trial or lowest setting', ur: 'Free trial ya sab se kam setting' },
          { en: 'The most expensive plan', ur: 'Sab se mehnga plan' },
        ],
        answer: 0,
        why: { en: 'Test cheaply before you spend.', ur: 'Kharch se pehle sasta test karein.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://deepmind.google/models/veo/', 'https://openai.com/sora/', 'https://support.google.com/gemini'],
  },
  {
    id: 'media-full-video-workflow',
    track: 'media',
    title: { en: 'A full short video workflow', ur: 'Chhoti video ka poora workflow' },
    minutes: 8,
    level: 'intermediate',
    summary: {
      en: 'Go from idea to finished video: script, voice, visuals and editing, with a prompt for each step.',
      ur: 'Idea se tayyar video tak: script, voice, visuals aur editing, har step ka prompt ke saath.',
    },
    body: f(
      `## The 5 steps

1. **Idea**: one clear topic for one clear viewer.
2. **Script**: write it with Claude or ChatGPT.
3. **Voice**: record yourself, or use a text-to-speech tool.
4. **Visuals**: AI clips, AI images, or free stock footage.
5. **Edit**: join everything in a free editor such as CapCut or DaVinci Resolve (free version).

## Step 1: Idea

@@@
Give me 10 video ideas for beginners about {{topic}}. Each idea in one line with a strong first sentence (hook).
@@@

## Step 2: Script

@@@
Write a 45 second script about {{idea}}. Short sentences. First line is a hook. Add a line saying what the viewer sees in each part. End with one call to action.
@@@

## Step 3: Voice

Read the script yourself on your phone, in a quiet room. Or use a text-to-speech tool and check its terms before you use the voice commercially.

## Step 4: Visuals

@@@
From this script, write one image or video prompt per sentence. Same style in all prompts: {{style}}. Vertical 9:16.
@@@

## Step 5: Edit

1. Import voice and clips into CapCut or DaVinci Resolve.
2. Cut each clip to match each sentence.
3. Add captions, most people watch without sound.
4. Add music that you are allowed to use.
5. Export at 1080x1920 for Shorts and Reels.

> Save your prompts in Promita. Next time you only change the topic.

!> Check the licence of every music, font and stock clip before you earn from the video.`,
      `## 5 steps

1. **Idea**: ek saaf topic, ek saaf viewer ke liye.
2. **Script**: Claude ya ChatGPT se likhwayein.
3. **Voice**: khud record karein ya text-to-speech tool use karein.
4. **Visuals**: AI clips, AI images ya free stock footage.
5. **Edit**: CapCut ya DaVinci Resolve (free version) jaise free editor mein sab jodein.

## Step 1: Idea

@@@
Give me 10 video ideas for beginners about {{topic}}. Each idea in one line with a strong first sentence (hook).
@@@

## Step 2: Script

@@@
Write a 45 second script about {{idea}}. Short sentences. First line is a hook. Add a line saying what the viewer sees in each part. End with one call to action.
@@@

## Step 3: Voice

Script apne phone par khamosh kamre mein khud parh kar record karein. Ya text-to-speech tool use karein, aur voice ko commercially use karne se pehle us ki terms dekh lein.

## Step 4: Visuals

@@@
From this script, write one image or video prompt per sentence. Same style in all prompts: {{style}}. Vertical 9:16.
@@@

## Step 5: Edit

1. Voice aur clips CapCut ya DaVinci Resolve mein import karein.
2. Har clip ko har jumle ke hisab se kaatein.
3. Captions lagayein, aksar log bagair awaaz ke dekhte hain.
4. Aisi music lagayein jis ki ijazat ho.
5. Shorts aur Reels ke liye 1080x1920 par export karein.

> Apne prompts Promita mein save karein. Agli baar sirf topic badlein.

!> Video se kamane se pehle har music, font aur stock clip ka licence check karein.`,
    ),
    tryIt: 'Plan a complete 45 second vertical video about {{topic}}: hook, script, voice notes, one visual prompt per sentence, caption text and a title.',
    quiz: [
      {
        q: { en: 'Why add captions?', ur: 'Captions kyun lagayein?' },
        options: [
          { en: 'Many people watch without sound', ur: 'Bohat log bagair awaaz ke dekhte hain' },
          { en: 'To make the file smaller', ur: 'File chhoti karne ke liye' },
        ],
        answer: 0,
        why: { en: 'Captions keep viewers who have sound off.', ur: 'Captions un viewers ko rokte hain jin ki awaaz band hoti hai.' },
      },
      {
        q: { en: 'What should you check before earning from a video?', ur: 'Video se kamane se pehle kya check karein?' },
        options: [
          { en: 'Licences of music, fonts and clips', ur: 'Music, fonts aur clips ke licences' },
          { en: 'The weather', ur: 'Mausam' },
        ],
        answer: 0,
        why: { en: 'Unlicensed material can get your video removed.', ur: 'Bagair licence ka material video hata sakta hai.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://www.capcut.com', 'https://www.blackmagicdesign.com/products/davinciresolve'],
  },
  {
    id: 'media-faceless-shorts',
    track: 'media',
    title: { en: 'Faceless Shorts and Reels workflow', ur: 'Faceless Shorts aur Reels ka workflow' },
    minutes: 7,
    level: 'intermediate',
    summary: {
      en: 'Make short videos without showing your face, with a repeatable weekly routine.',
      ur: 'Apna chehra dikhaye bagair chhoti videos banayein, aur ek dohrane wala haftawar routine.',
    },
    body: f(
      `## What "faceless" means

You do not show your face. The video uses voice, text, AI images, clips or screen recordings. It works for tips, facts, stories and tutorials.

## Pick a niche

Choose a topic you can make 30 videos about. Examples: simple health facts, study tips, AI tool tips, small business tips.

@@@
Suggest 5 faceless channel niches for {{audience}}. For each: 10 video titles, why viewers would watch, and the main risk (copyright, accuracy).
@@@

## Weekly routine

1. Monday: write 5 scripts in one chat.
2. Tuesday: make voice and visuals.
3. Wednesday: edit all 5.
4. Thursday and after: post one per day, same time.
5. Sunday: look at which video kept viewers longest, and make more like it.

## Script shape for 30 seconds

@@@
Hook (2 sec): a surprising question or claim.
Value (20 sec): 3 quick points.
End (5 sec): one short call to action, like "Follow for more".
@@@

## Rules that protect you

- Use your own words. Do not re-upload other people's videos.
- Check facts. AI can make mistakes, especially numbers and health or money advice.
- Label realistic AI content when the platform asks (see the rules lesson).
- Spammy, mass-produced and repeated content can be limited or demonetized by the platforms.

> Quality beats quantity. Five good videos a week are better than thirty copies.

!> Nobody can promise views or income from this. Treat it as a skill you build over months.`,
      `## "Faceless" ka matlab

Aap apna chehra nahi dikhate. Video mein voice, text, AI images, clips ya screen recording hoti hai. Yeh tips, facts, kahaniyon aur tutorials ke liye chalta hai.

## Niche chunein

Aisa topic chunein jis par aap 30 videos bana saken. Misaal: aasaan sehat facts, study tips, AI tool tips, chhote business tips.

@@@
Suggest 5 faceless channel niches for {{audience}}. For each: 10 video titles, why viewers would watch, and the main risk (copyright, accuracy).
@@@

## Haftawar routine

1. Peer: ek hi chat mein 5 scripts likhein.
2. Mangal: voice aur visuals banayein.
3. Budh: paanchon edit karein.
4. Jumeraat se aage: roz ek post karein, ek hi waqt par.
5. Itwar: dekhein kaun si video mein viewers sab se der tak rukay, aur us jaisi aur banayein.

## 30 second ke liye script ki shakal

@@@
Hook (2 sec): a surprising question or claim.
Value (20 sec): 3 quick points.
End (5 sec): one short call to action, like "Follow for more".
@@@

## Jo rules aap ko bachate hain

- Apne alfaaz use karein. Doosron ki videos dobara upload na karein.
- Facts check karein. AI se ghalti ho sakti hai, khaas kar numbers aur sehat ya paise ki salah mein.
- Asli jaisa AI content ho to jahan platform kahe label lagayein (rules wala lesson dekhein).
- Spam jaisa, bohat zyada bana hua aur dohraya hua content platforms limit ya demonetize kar sakte hain.

> Quality quantity se behtar hai. Hafte mein paanch achhi videos, tees copies se behtar hain.

!> Is se views ya income ka wada koi nahi kar sakta. Ise aisi skill samjhein jo mahino mein banti hai.`,
    ),
    tryIt: 'Create a 7 day posting plan for a faceless channel about {{niche}}: 7 titles, a 30 second script outline for each, and a visual idea for each.',
    quiz: [
      {
        q: { en: 'What does faceless mean?', ur: 'Faceless ka kya matlab hai?' },
        options: [
          { en: 'You do not show your face', ur: 'Aap chehra nahi dikhate' },
          { en: 'No sound at all', ur: 'Bilkul awaaz nahi' },
        ],
        answer: 0,
        why: { en: 'You use voice, text, images or clips instead.', ur: 'Is ki jagah voice, text, images ya clips use hoti hain.' },
      },
      {
        q: { en: 'What should you do with AI facts?', ur: 'AI ke facts ka kya karein?' },
        options: [
          { en: 'Check them', ur: 'Check karein' },
          { en: 'Always trust them', ur: 'Hamesha maan lein' },
        ],
        answer: 0,
        why: { en: 'AI can be wrong, especially with numbers.', ur: 'AI ghalat ho sakta hai, khaas kar numbers mein.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://support.google.com/youtube/answer/1311392', 'https://support.google.com/youtube/answer/14328491'],
  },
  {
    id: 'media-rules-labels',
    track: 'media',
    title: { en: 'Rules: copyright, AI labels, real people, no fake news', ur: 'Rules: copyright, AI labels, asli logon ki shakal, jhooti khabar nahi' },
    minutes: 7,
    level: 'beginner',
    summary: {
      en: 'The rules that keep your channel and your name safe when you post AI content.',
      ur: 'AI content post karte waqt woh rules jo aap ka channel aur naam mehfooz rakhte hain.',
    },
    body: f(
      `## 1. Copyright

- Do not use songs, movie clips, cartoon characters or brand logos that you do not have rights to.
- Do not ask AI to copy a living artist or a famous character exactly.
- Check the licence of stock clips, fonts and music. "Free" does not always mean free for commercial use.
- Each AI tool has its own terms about who owns the output and about commercial use. Read them.

## 2. AI labels

Platforms ask you to say when content is made with AI.

- **YouTube**: you must disclose realistic content that is AI-made or AI-altered. For example a real person saying or doing something they did not, or a realistic scene that never happened. Fantasy or clearly animated content, small edits, and AI help with scripts do not need it. You answer the "AI use" question when you upload in YouTube Studio.
- **Meta (Facebook and Instagram)**: they use AI labels and ask you to mark realistic AI content. Look for the AI label option when you post.
- **TikTok**: it has an AI-generated content label that you turn on when you post realistic AI content.

!> Rules change. Read each platform's help page. If unsure, add the label. Repeated missing labels can lead to removal or loss of monetization.

## 3. Real people

- Never make a realistic video or voice of a real person without their permission.
- No fake photos of politicians, celebrities or neighbours.
- Cloning your own voice is fine on most platforms.

## 4. No fake news

- Do not make fake news clips, fake disasters or fake quotes.
- Do not use AI to make people believe something false. It can harm people and can be illegal.

@@@
Check my script for risks. List any copyright issue, any claim that needs a source, any real person, and say whether a "made with AI" label is needed on {{platform}}: {{script}}
@@@

> When in doubt, label it and keep a note of your sources.`,
      `## 1. Copyright

- Aise gaane, film clips, cartoon characters ya brand logos use na karein jin ka haq aap ke paas nahi.
- AI se kisi zinda artist ya mash-hoor character ki hu-ba-hu nakal na banwayein.
- Stock clips, fonts aur music ka licence check karein. "Free" ka matlab hamesha commercial use ke liye free nahi hota.
- Har AI tool ki apni terms hoti hain ke output kis ka hai aur commercial use. Unhein parhein.

## 2. AI labels

Platforms kehte hain ke AI se bana content batayein.

- **YouTube**: asli jaisa AI se bana ya badla hua content disclose karna zaroori hai. Misaal: asli shakhs ko aisi baat karte dikhana jo us ne nahi ki, ya aisa asli jaisa manzar jo kabhi hua nahi. Fantasy ya saaf animated content, chhoti edits aur script mein AI ki madad ke liye zaroori nahi. YouTube Studio mein upload karte waqt "AI use" ka sawal bharein.
- **Meta (Facebook aur Instagram)**: AI labels istemal hote hain aur asli jaisa AI content mark karne ko kehte hain. Post karte waqt AI label ka option dekhein.
- **TikTok**: AI-generated content label hota hai jo asli jaisa AI content post karte waqt on karna hota hai.

!> Rules badalte hain. Har platform ka help page parhein. Shak ho to label laga dein. Baar baar label na lagane se removal ya monetization ka nuqsan ho sakta hai.

## 3. Asli log

- Kisi asli shakhs ki asli jaisi video ya awaaz us ki ijazat ke bagair kabhi na banayein.
- Siyasatdanon, mash-hoor logon ya padosiyon ki fake photos nahi.
- Apni awaaz clone karna zyada tar platforms par theek hai.

## 4. Jhooti khabar nahi

- Fake news clips, fake hadsay ya fake quotes na banayein.
- AI se logon ko jhoot par yaqeen na dilayein. Is se logon ko nuqsan ho sakta hai aur yeh qanooni jurm bhi ho sakta hai.

@@@
Check my script for risks. List any copyright issue, any claim that needs a source, any real person, and say whether a "made with AI" label is needed on {{platform}}: {{script}}
@@@

> Shak ho to label lagayein aur apne sources ka note rakhein.`,
    ),
    tryIt: 'Check my script for risks. List any copyright issue, any claim that needs a source, any real person, and say whether a "made with AI" label is needed on {{platform}}: {{script}}',
    quiz: [
      {
        q: { en: 'Which needs an AI label on YouTube?', ur: 'YouTube par kis par AI label zaroori hai?' },
        options: [
          { en: 'A realistic fake video of a real person speaking', ur: 'Asli shakhs ki bolti hui asli jaisi fake video' },
          { en: 'AI help writing your script', ur: 'Script likhne mein AI ki madad' },
        ],
        answer: 0,
        why: { en: 'Realistic altered content of real people must be disclosed. Script help does not.', ur: 'Asli logon ka asli jaisa badla hua content disclose karna hota hai. Script ki madad nahi.' },
      },
      {
        q: { en: 'You are not sure if a label is needed. What do you do?', ur: 'Pata nahi label chahiye ya nahi. Kya karein?' },
        options: [
          { en: 'Add the label', ur: 'Label laga dein' },
          { en: 'Skip it', ur: 'Chhor dein' },
        ],
        answer: 0,
        why: { en: 'A label is safe. Missing labels can cause penalties.', ur: 'Label lagana mehfooz hai. Na lagane par saza ho sakti hai.' },
      },
      {
        q: { en: 'Is "free" music always free for earning?', ur: 'Kya "free" music se kamana hamesha theek hai?' },
        options: [
          { en: 'No, read the licence', ur: 'Nahi, licence parhein' },
          { en: 'Yes, always', ur: 'Haan, hamesha' },
        ],
        answer: 0,
        why: { en: 'Some free music is only for personal use.', ur: 'Kuch free music sirf zaati istemal ke liye hota hai.' },
      },
    ],
    updated: '2026-12',
    sources: [
      'https://support.google.com/youtube/answer/14328491',
      'https://www.facebook.com/business/help',
      'https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content',
    ],
  },

  // ───────────────────────── EARN ─────────────────────────
  {
    id: 'earn-honest-start',
    track: 'earn',
    title: { en: 'Honest start: what skills sell', ur: 'Sacchi shuruaat: kaun si skills bikti hain' },
    minutes: 6,
    level: 'beginner',
    summary: {
      en: 'AI is a tool, not a money machine. Learn which skills sell and how to spot scams.',
      ur: 'AI ek tool hai, paise ki machine nahi. Kaun si skills bikti hain aur scams kaise pehchanein.',
    },
    body: f(
      `## The truth

No course, tool or prompt can promise income. People get paid when they solve a problem for someone. AI helps you do it faster and better, but you still need a skill and patience. Many beginners earn little or nothing in the first months.

## What people pay for

- Writing and editing (blogs, product descriptions, emails)
- Translation and language help, for example Urdu and English
- Design help (social posts, simple logos, Canva templates)
- Video editing and captions
- Data cleanup and spreadsheets
- Simple websites and small tools
- Customer reply drafts and social media management

AI makes you faster. Your value is checking quality, knowing the client, and delivering on time.

## Scam warning signs

!> If you see any of these, leave:

- "Guaranteed income" or "get rich in 7 days".
- You must pay money first to get a job, or to "unlock" earnings.
- Someone sends you a cheque or money and asks you to send some back.
- A job offer only through WhatsApp or Telegram, with no company name.
- Someone asks for your passwords, OTP codes or ID card photo before any real work.
- Crypto or "AI trading bots" that promise profit.

## A simple start plan

1. Pick one skill you already have.
2. Learn the AI tool that helps with it.
3. Make 3 sample works.
4. Offer them to 5 people or small businesses.
5. Improve with feedback.

@@@
I know {{skill}}. List 10 small paid tasks a beginner can offer using AI help, what a client expects, and how I can check quality before I deliver.
@@@

> Never pay to start. Real platforms take a fee from your earnings, not from your pocket up front.`,
      `## Sachchai

Koi course, tool ya prompt income ka wada nahi kar sakta. Log tab kamate hain jab woh kisi ka masla hal karte hain. AI aap ko tez aur behtar banata hai, lekin skill aur sabr phir bhi chahiye. Bohat se beginners ko pehle mahinon mein kam ya kuch nahi milta.

## Log kis cheez ke paise dete hain

- Writing aur editing (blogs, product descriptions, emails)
- Translation aur zabaan ki madad, jaise Urdu aur English
- Design ki madad (social posts, saade logos, Canva templates)
- Video editing aur captions
- Data cleanup aur spreadsheets
- Saadi websites aur chhote tools
- Customer reply drafts aur social media management

AI aap ko tez banata hai. Aap ki value hai quality check karna, client ko samajhna aur waqt par dena.

## Scam ki nishaniyan

!> In mein se kuch bhi dikhe to chhor dein:

- "Guaranteed income" ya "7 din mein ameer".
- Job ke liye ya earnings "unlock" karne ke liye pehle paise dene hon.
- Koi cheque ya paise bheje aur kahe ke kuch wapas bhejo.
- Job offer sirf WhatsApp ya Telegram par, company ka naam nahi.
- Asli kaam se pehle passwords, OTP codes ya ID card ki photo maangna.
- Crypto ya "AI trading bots" jo munafa ka wada karein.

## Aasaan shuruaati plan

1. Wo skill chunein jo aap ke paas pehle se hai.
2. Us ke liye madadgar AI tool seekhein.
3. 3 sample kaam banayein.
4. 5 logon ya chhote businesses ko offer karein.
5. Feedback se behtar karein.

@@@
I know {{skill}}. List 10 small paid tasks a beginner can offer using AI help, what a client expects, and how I can check quality before I deliver.
@@@

> Shuru karne ke liye kabhi paise na dein. Asli platforms aap ki kamai se fee kaatte hain, pehle jeb se nahi.`,
    ),
    tryIt: 'I know {{skill}}. List 10 small paid tasks a beginner can offer using AI help, what a client expects, and how I can check quality before I deliver.',
    quiz: [
      {
        q: { en: 'A "job" asks you to pay first to unlock work. What is it?', ur: 'Ek "job" kehti hai pehle paise dein tab kaam milega. Yeh kya hai?' },
        options: [
          { en: 'A scam sign', ur: 'Scam ki nishani' },
          { en: 'A normal job', ur: 'Aam job' },
        ],
        answer: 0,
        why: { en: 'Real clients do not charge you to start.', ur: 'Asli clients shuru karne ke paise nahi lete.' },
      },
      {
        q: { en: 'What is your value when you use AI?', ur: 'AI use karte hue aap ki value kya hai?' },
        options: [
          { en: 'Quality checking, knowing the client, on-time delivery', ur: 'Quality check, client ko samajhna, waqt par delivery' },
          { en: 'Pressing one button', ur: 'Ek button dabana' },
        ],
        answer: 0,
        why: { en: 'Anyone can press a button. Clients pay for good results.', ur: 'Button koi bhi dabata hai. Clients achhe result ke paise dete hain.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://consumer.ftc.gov/articles/job-scams', 'https://www.fiverr.com/terms_of_service', 'https://www.upwork.com/legal'],
  },
  {
    id: 'earn-freelancing-ai',
    track: 'earn',
    title: { en: 'Freelancing with AI on Fiverr and Upwork', ur: 'Fiverr aur Upwork par AI ke saath freelancing' },
    minutes: 7,
    level: 'beginner',
    summary: {
      en: 'How to use AI to deliver small gigs faster, and what to disclose and check.',
      ur: 'AI se chhote gigs tez kaise deliver karein, aur kya batana aur check karna hai.',
    },
    body: f(
      `## Gig ideas for beginners

- Writing: blog posts, product descriptions, email drafts.
- Urdu to English and English to Urdu translation.
- Social media posts and captions.
- Data cleanup: fix names, remove duplicates, format a sheet.
- Resume and cover letter polish.

## Steps

1. Create a profile on the platform with your real name and real skills. Read its rules.
2. Make one clear gig, like "I will translate 500 words Urdu to English, checked by a human".
3. Add 2 or 3 samples.
4. Reply to buyer requests fast with a short, personal message.
5. Deliver, ask for a review.

## Use AI as an assistant

@@@
Translate this Urdu text to natural English for a customer website. Keep the meaning, keep the tone friendly. Then list any words you were unsure about so I can check them.

{{text}}
@@@

@@@
Write 5 product descriptions of about 80 words each from this list. Do not invent facts. If a detail is missing, put [CHECK] there.

{{products}}
@@@

## Rules to follow

- Read the platform rules about AI. Some clients forbid AI, some allow it. If the client asks, be honest.
- Never put private client data into a tool unless the client agrees.
- Always read and edit the output. Do not send raw AI text.
- Do not claim work you did not do. Do not copy other people's text.

> Start with a low price to get your first reviews, but never work for free for long.

!> Do not take payment or chat outside the platform. That is a common scam and it breaks the platform rules.`,
      `## Beginners ke liye gig ideas

- Writing: blog posts, product descriptions, email drafts.
- Urdu se English aur English se Urdu translation.
- Social media posts aur captions.
- Data cleanup: naam theek karna, duplicates hatana, sheet format karna.
- Resume aur cover letter ki polish.

## Steps

1. Platform par apne asli naam aur asli skills ke saath profile banayein. Us ke rules parhein.
2. Ek saaf gig banayein, jaise "Main 500 words Urdu se English translate karunga, insaan ne check kiya hua".
3. 2 ya 3 samples lagayein.
4. Buyer requests ka jaldi, chhote aur zaati message mein jawab dein.
5. Deliver karein aur review maangein.

## AI ko assistant ki tarah use karein

@@@
Translate this Urdu text to natural English for a customer website. Keep the meaning, keep the tone friendly. Then list any words you were unsure about so I can check them.

{{text}}
@@@

@@@
Write 5 product descriptions of about 80 words each from this list. Do not invent facts. If a detail is missing, put [CHECK] there.

{{products}}
@@@

## Rules

- Platform ke AI ke baare mein rules parhein. Kuch clients AI mana karte hain, kuch allow. Client poochhe to sach batayein.
- Client ka private data kisi tool mein na daalein jab tak client razi na ho.
- Output hamesha parh kar edit karein. Kaccha AI text na bhejein.
- Jo kaam nahi kiya woh na jatayein. Doosron ka text copy na karein.

> Pehle reviews ke liye kam price rakh sakte hain, lekin der tak muft kaam na karein.

!> Platform se bahar payment ya chat na karein. Yeh aam scam hai aur platform ke rules ke khilaf hai.`,
    ),
    tryIt: 'Help me write a Fiverr gig description for {{service}}. Include title, 3 packages, what the buyer must send me, and a short honest note about how I use AI and check the work.',
    quiz: [
      {
        q: { en: 'What do you do with AI output before sending it?', ur: 'AI output bhejne se pehle kya karein?' },
        options: [
          { en: 'Read and edit it', ur: 'Parh kar edit karein' },
          { en: 'Send it raw', ur: 'Waise hi bhej dein' },
        ],
        answer: 0,
        why: { en: 'You are responsible for quality.', ur: 'Quality ke zimmedar aap hain.' },
      },
      {
        q: { en: 'A buyer asks to pay outside the platform. What now?', ur: 'Buyer platform se bahar payment maangta hai. Ab kya?' },
        options: [
          { en: 'Say no and stay on the platform', ur: 'Mana karein, platform par rahein' },
          { en: 'Agree quickly', ur: 'Jaldi maan lein' },
        ],
        answer: 0,
        why: { en: 'It is risky and against the rules.', ur: 'Yeh khatarnak hai aur rules ke khilaf.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://www.fiverr.com/terms_of_service', 'https://support.upwork.com'],
  },
  {
    id: 'earn-content-creation',
    track: 'earn',
    title: { en: 'Content creation income: YouTube and Facebook', ur: 'Content creation se income: YouTube aur Facebook' },
    minutes: 7,
    level: 'intermediate',
    summary: {
      en: 'The basic YouTube Partner Program rules, and how Facebook monetization works in general.',
      ur: 'YouTube Partner Program ke bunyadi rules, aur Facebook monetization aam taur par kaise kaam karti hai.',
    },
    body: f(
      `## YouTube Partner Program (YPP)

YouTube pays creators who join the YPP. According to YouTube's help page (checked Dec 2026), there are two main ways in:

- **Long videos**: 1,000 subscribers and 4,000 public watch hours in the last 12 months.
- **Shorts**: 1,000 subscribers and 10 million public Shorts views in the last 90 days.

Reaching the numbers is not enough. Your channel is also reviewed against the monetization policies and must have no active Community Guidelines strikes. Mass-produced or repetitive content can be rejected. YouTube also has an earlier level with lower numbers that gives access to some features, but not ad revenue. Read the page for the current details.

## Steps

1. Pick one topic and post regularly for months.
2. Make original videos with your own voice, ideas and edits.
3. Turn on 2-step verification on your channel account.
4. When you reach the numbers, apply in YouTube Studio.

## Facebook

Facebook has several creator programs. The main one, Content Monetization, is not open by a follower number. Meta says it is invite-only and you can show interest in the Professional Dashboard. Other tools, like Stars or subscriptions, have their own conditions. Many programs depend on country, age and original content. Open the Professional Dashboard to see what your page can use today.

> Only upload original content. Re-uploaded videos from others are the fastest way to be refused.

!> Do not buy followers, views or "monetized channels". It breaks the rules and ends accounts. Earnings also depend on country, viewers and ads, and can be small at first.

@@@
Plan 12 original video topics for a {{niche}} channel that could meet YouTube's monetization policy. Add one idea per topic that makes it clearly my own work, not copied.
@@@`,
      `## YouTube Partner Program (YPP)

YouTube YPP mein shamil creators ko paise deta hai. YouTube ke help page ke mutabiq (Dec 2026 mein check kiya), do bunyadi raaste hain:

- **Lambi videos**: 1,000 subscribers aur pichhle 12 mahinon mein 4,000 public watch hours.
- **Shorts**: 1,000 subscribers aur pichhle 90 dinon mein 10 million public Shorts views.

Sirf numbers kaafi nahi. Channel ka monetization policies ke mutabiq review bhi hota hai aur koi active Community Guidelines strike nahi honi chahiye. Bohat zyada bana hua ya dohraya hua content reject ho sakta hai. YouTube ka ek pehle wala level bhi hai jis mein kam numbers par kuch features milte hain, lekin ad revenue nahi. Current tafseel ke liye page parhein.

## Steps

1. Ek topic chunein aur mahino tak regular post karein.
2. Apni awaaz, apne idea aur apni edit ke saath original videos banayein.
3. Apne channel account par 2-step verification on karein.
4. Numbers poore hon to YouTube Studio mein apply karein.

## Facebook

Facebook ke kai creator programs hain. Mukhya program Content Monetization followers ke kisi number se nahi khulta. Meta ke mutabiq yeh invite-only hai aur aap Professional Dashboard mein dilchaspi bata sakte hain. Doosre tools jaise Stars ya subscriptions ki apni shartein hain. Bohat se programs mulk, umar aur original content par depend karte hain. Aaj aap ka page kya use kar sakta hai, yeh Professional Dashboard mein dekhein.

> Sirf original content upload karein. Doosron ki videos dobara upload karna reject hone ka sab se tez raasta hai.

!> Followers, views ya "monetized channels" na kharidein. Yeh rules todta hai aur account khatam hota hai. Kamai mulk, viewers aur ads par depend karti hai aur shuru mein kam ho sakti hai.

@@@
Plan 12 original video topics for a {{niche}} channel that could meet YouTube's monetization policy. Add one idea per topic that makes it clearly my own work, not copied.
@@@`,
    ),
    tryIt: 'Plan 12 original video topics for a {{niche}} channel that could meet YouTube\'s monetization policy. Add one idea per topic that makes it clearly my own work, not copied.',
    quiz: [
      {
        q: { en: 'Long-video YPP route needs how many subscribers and watch hours?', ur: 'Lambi videos wale YPP raaste ke liye kitne subscribers aur watch hours?' },
        options: [
          { en: '1,000 subscribers and 4,000 watch hours', ur: '1,000 subscribers aur 4,000 watch hours' },
          { en: '100 subscribers and 40 hours', ur: '100 subscribers aur 40 hours' },
        ],
        answer: 0,
        why: { en: 'This is on the YouTube help page, but always check it again.', ur: 'Yeh YouTube help page par hai, lekin dobara zaroor check karein.' },
      },
      {
        q: { en: 'Is meeting the numbers a guarantee?', ur: 'Kya numbers poore hona guarantee hai?' },
        options: [
          { en: 'No, a policy review also happens', ur: 'Nahi, policy review bhi hota hai' },
          { en: 'Yes', ur: 'Haan' },
        ],
        answer: 0,
        why: { en: 'Channels are reviewed for policy and strikes.', ur: 'Channel ka policy aur strikes ke liye review hota hai.' },
      },
    ],
    updated: '2026-12',
    sources: [
      'https://support.google.com/youtube/answer/72851',
      'https://creators.facebook.com/blog/new-tips-to-help-you-earn-on-facebook-content-monetization',
    ],
  },
  {
    id: 'earn-digital-products',
    track: 'earn',
    title: { en: 'Selling digital products', ur: 'Digital products bechna' },
    minutes: 6,
    level: 'intermediate',
    summary: {
      en: 'Prompt packs, templates, ebooks and Canva designs: what to make and where to sell.',
      ur: 'Prompt packs, templates, ebooks aur Canva designs: kya banayein aur kahan bechein.',
    },
    body: f(
      `## What you can sell

- **Prompt packs**: 30 to 100 tested prompts for one job, like "prompts for real estate agents".
- **Templates**: spreadsheets (budget, stock, attendance), Notion pages, resume files.
- **Ebooks and guides**: short and useful, on one clear problem.
- **Canva templates**: social posts, menus, price lists.

A digital product is made once and sold many times, but it needs marketing. Most products sell little at first.

## Where to sell

Common places: Etsy, Gumroad, Payhip, Lemon Squeezy, Canva's creator programs, or your own page. Each has its own fees, country rules and payout options. Read them before you choose.

## Steps

1. Pick one narrow group of buyers.
2. Build the product and test every item yourself.
3. Make a clear cover and 3 preview images.
4. Write an honest description: what is included, file format, what is not included.
5. Share it where your buyers are, and ask for feedback.

@@@
I want to make a prompt pack for {{audience}}. Suggest 30 prompts grouped in 5 categories. For each prompt: name, the prompt with {{variables}}, and an example result.
@@@

> Test every prompt in the AI tool you promise. A pack with broken prompts brings refunds and bad reviews.

!> You need the right to sell everything inside. Do not copy other packs, fonts or images, and check the AI tool's terms about commercial use. Do not promise results like "earn money". Check Etsy and other marketplace rules about AI-made items.`,
      `## Kya bech sakte hain

- **Prompt packs**: ek kaam ke 30 se 100 tested prompts, jaise "real estate agents ke liye prompts".
- **Templates**: spreadsheets (budget, stock, attendance), Notion pages, resume files.
- **Ebooks aur guides**: chhoti aur kaam ki, ek saaf masle par.
- **Canva templates**: social posts, menus, price lists.

Digital product ek baar banta hai aur kai baar bikta hai, lekin marketing chahiye. Shuru mein aksar kam bikta hai.

## Kahan bechein

Aam jagahein: Etsy, Gumroad, Payhip, Lemon Squeezy, Canva ke creator programs ya apna page. Har ek ki apni fees, mulk ke rules aur payout options hain. Chunne se pehle parhein.

## Steps

1. Khaaskaar chhote buyers ka group chunein.
2. Product banayein aur har cheez khud test karein.
3. Saaf cover aur 3 preview images banayein.
4. Sachchi description likhein: kya shamil hai, file format, kya shamil nahi.
5. Wahan share karein jahan aap ke buyers hain aur feedback maangein.

@@@
I want to make a prompt pack for {{audience}}. Suggest 30 prompts grouped in 5 categories. For each prompt: name, the prompt with {{variables}}, and an example result.
@@@

> Har prompt usi AI tool mein test karein jis ka wada karein. Kharab prompts wale pack se refunds aur bure reviews aate hain.

!> Andar ki har cheez bechne ka haq aap ke paas hona chahiye. Doosre packs, fonts ya images copy na karein aur AI tool ki commercial use ki terms dekhein. "Paise kamao" jaise wade na karein. Etsy aur doosri marketplaces ke AI-bani cheezon ke rules check karein.`,
    ),
    tryIt: 'I want to make a prompt pack for {{audience}}. Suggest 30 prompts grouped in 5 categories. For each prompt: name, the prompt with {{variables}}, and an example result.',
    quiz: [
      {
        q: { en: 'What must you do before selling a prompt pack?', ur: 'Prompt pack bechne se pehle kya karein?' },
        options: [
          { en: 'Test every prompt', ur: 'Har prompt test karein' },
          { en: 'Copy another pack', ur: 'Doosra pack copy karein' },
        ],
        answer: 0,
        why: { en: 'Broken prompts cause refunds and bad reviews.', ur: 'Kharab prompts se refunds aur bure reviews milte hain.' },
      },
      {
        q: { en: 'Where do you check fees and payouts?', ur: 'Fees aur payouts kahan dekhein?' },
        options: [
          { en: 'The marketplace rules page', ur: 'Marketplace ka rules page' },
          { en: 'A guess', ur: 'Andaza' },
        ],
        answer: 0,
        why: { en: 'Fees and country rules differ.', ur: 'Fees aur mulk ke rules alag alag hain.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://help.etsy.com/hc/en-us', 'https://gumroad.com/help', 'https://www.canva.com/help/'],
  },
  {
    id: 'earn-local-business-ai',
    track: 'earn',
    title: { en: 'AI services for local businesses', ur: 'Local businesses ke liye AI services' },
    minutes: 7,
    level: 'beginner',
    summary: {
      en: 'Help shops and restaurants near you with menus, posts, WhatsApp replies and Google Business profiles.',
      ur: 'Apne aas paas ki dukanon aur restaurants ki menus, posts, WhatsApp replies aur Google Business profile mein madad.',
    },
    body: f(
      `## Why local businesses

Many shop owners are busy and do not know how to write posts or replies. They pay for simple, reliable help. You can meet them in person, which builds trust.

## Services you can offer

- Menu or price list design and writing.
- Weekly social media posts with pictures.
- Ready answers for WhatsApp questions (price, timing, location).
- Google Business profile: description, photos, replies to reviews.
- Simple poster or banner for sales.

## Steps

1. Pick one type of business, like salons, restaurants or clinics.
2. Make a free sample for one real shop with their permission.
3. Show the result and ask what they think.
4. Offer a monthly package with clear tasks.

## Pitch message template

@@@
Assalam o Alaikum {{owner}},
Main {{your_name}} hoon. Maine aap ki dukan {{shop}} ka Instagram/Google page dekha. Main chhote businesses ke liye weekly posts aur WhatsApp ke ready jawab banata hoon.
Maine aap ke liye ek free sample bana diya hai: {{sample}}.
Agar pasand aaye to hum mahine ke liye baat kar sakte hain. Kya main 5 minute mein dikha doon?
@@@

## Prompts

@@@
Write 7 Instagram captions for a {{business}} in {{city}}. Friendly tone, short, one emoji each, with 3 hashtags. Do not invent offers or prices.
@@@

@@@
Write 10 short WhatsApp replies for a {{business}}: price question, opening hours, location, order status, complaint. Polite, simple, in Roman Urdu and English.
@@@

> Always show the owner the final text. They know their prices and rules.

!> Never write fake reviews. It breaks Google's rules and can hurt the business. Do not message strangers in bulk; send a few personal messages.`,
      `## Local businesses kyun

Bohat se dukandar masroof hote hain aur posts ya replies likhna nahi jaante. Woh saade, bharosemand kaam ke paise dete hain. Aap un se rubaru mil sakte hain, is se bharosa banta hai.

## Kaun si services dein

- Menu ya price list ki design aur writing.
- Tasveeron ke saath haftawar social media posts.
- WhatsApp ke sawalon ke tayyar jawab (price, timing, location).
- Google Business profile: description, photos, reviews ke jawab.
- Sale ke liye saada poster ya banner.

## Steps

1. Ek qisam ka business chunein, jaise salons, restaurants ya clinics.
2. Ek asli dukan ke liye un ki ijazat se free sample banayein.
3. Result dikhayein aur raay poochhein.
4. Saaf kaam ke saath mahana package offer karein.

## Pitch message template

@@@
Assalam o Alaikum {{owner}},
Main {{your_name}} hoon. Maine aap ki dukan {{shop}} ka Instagram/Google page dekha. Main chhote businesses ke liye weekly posts aur WhatsApp ke ready jawab banata hoon.
Maine aap ke liye ek free sample bana diya hai: {{sample}}.
Agar pasand aaye to hum mahine ke liye baat kar sakte hain. Kya main 5 minute mein dikha doon?
@@@

## Prompts

@@@
Write 7 Instagram captions for a {{business}} in {{city}}. Friendly tone, short, one emoji each, with 3 hashtags. Do not invent offers or prices.
@@@

@@@
Write 10 short WhatsApp replies for a {{business}}: price question, opening hours, location, order status, complaint. Polite, simple, in Roman Urdu and English.
@@@

> Final text hamesha malik ko dikhayein. Prices aur rules woh behtar jaante hain.

!> Fake reviews kabhi na likhein. Yeh Google ke rules todta hai aur business ko nuqsan ho sakta hai. Ajnabiyon ko bulk messages na bhejein; chand zaati messages bhejein.`,
    ),
    tryIt: 'Make a one-month starter package for a {{business}} in {{city}}: 12 social posts, 10 WhatsApp replies, and a Google Business description. Add a short checklist for the owner to approve before posting.',
    quiz: [
      {
        q: { en: 'Who should approve the final text?', ur: 'Final text kaun approve kare?' },
        options: [
          { en: 'The business owner', ur: 'Business ka malik' },
          { en: 'Nobody', ur: 'Koi nahi' },
        ],
        answer: 0,
        why: { en: 'They know their real prices and rules.', ur: 'Woh apni asli prices aur rules jaante hain.' },
      },
      {
        q: { en: 'Fake reviews are:', ur: 'Fake reviews:' },
        options: [
          { en: 'Against the rules and harmful', ur: 'Rules ke khilaf aur nuqsan-deh' },
          { en: 'A quick way to grow', ur: 'Barhne ka tez raasta' },
        ],
        answer: 0,
        why: { en: 'Google can remove them and punish the business.', ur: 'Google unhein hata sakta hai aur business ko saza de sakta hai.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://support.google.com/business', 'https://support.google.com/contributionpolicy/answer/7400114'],
  },
  {
    id: 'earn-claude-code-clients',
    track: 'earn',
    title: { en: 'Build small websites and tools with Claude Code', ur: 'Claude Code se chhoti websites aur tools banayein' },
    minutes: 7,
    level: 'advanced',
    summary: {
      en: 'Use Claude Code to build simple sites and small tools for clients, safely and honestly.',
      ur: 'Claude Code se clients ke liye saadi sites aur chhote tools banayein, mehfooz aur imandari se.',
    },
    body: f(
      `## What it is

Claude Code is Anthropic's coding assistant that works in your terminal and in other tools. You describe what you want, it writes and edits files, and you review the result. See the official docs for how to install and sign in. Plans and limits can change.

## Small jobs that clients ask for

- A one-page site for a shop, clinic or school.
- A price calculator or order form.
- A small tool that cleans a spreadsheet.
- A simple booking or contact page.

## Steps

1. Ask the client what they need, who the visitors are, and what the page must do.
2. Write a short plan and get the client to agree.
3. Open an empty folder and start Claude Code there.
4. Build in small steps and look at the result after each one.
5. Test on a phone and a laptop.
6. Hand over the files, explain how to host it, and offer a small support plan.

@@@
Build a one-page website for {{business}}. Sections: hero, services, prices, gallery placeholders, contact with WhatsApp button, map link. Plain HTML and CSS, fast, mobile first, easy to edit. Explain how I can change the text. Do not add anything I did not ask for.
@@@

## Be professional

- Read the code you deliver. Do not hand over what you do not understand.
- Never put passwords or API keys in files you give to a client.
- Use images and fonts you have a licence for.
- Tell the client honestly that you use AI tools. Keep their data private.

> Ask Claude to explain each file. You learn, and you can answer the client's questions.

!> Do not promise features you cannot test. Payments and logins are risky. Start with simple pages before you offer those.`,
      `## Yeh kya hai

Claude Code Anthropic ka coding assistant hai jo terminal aur doosre tools mein chalta hai. Aap batate hain kya chahiye, woh files likhta aur edit karta hai, aur aap result review karte hain. Install aur sign in ke liye official docs dekhein. Plans aur limits badal sakte hain.

## Clients ke chhote kaam

- Dukan, clinic ya school ke liye one-page site.
- Price calculator ya order form.
- Spreadsheet saaf karne ka chhota tool.
- Saadi booking ya contact page.

## Steps

1. Client se poochhein kya chahiye, visitors kaun hain, aur page ko kya karna hai.
2. Chhota plan likhein aur client se manzoori lein.
3. Khali folder kholein aur wahan Claude Code shuru karein.
4. Chhote qadmon mein banayein aur har qadam ke baad result dekhein.
5. Phone aur laptop par test karein.
6. Files hawale karein, hosting samjhayein aur chhota support plan offer karein.

@@@
Build a one-page website for {{business}}. Sections: hero, services, prices, gallery placeholders, contact with WhatsApp button, map link. Plain HTML and CSS, fast, mobile first, easy to edit. Explain how I can change the text. Do not add anything I did not ask for.
@@@

## Professional rahein

- Jo code deliver karein usay parhein. Jo samajh nahi aaya woh hawale na karein.
- Client ko di jane wali files mein passwords ya API keys kabhi na daalein.
- Wohi images aur fonts use karein jin ka licence ho.
- Client ko imandari se batayein ke aap AI tools use karte hain. Un ka data private rakhein.

> Claude se har file samjhane ko kahein. Aap seekhte hain aur client ke sawalon ka jawab de sakte hain.

!> Aise features ka wada na karein jo test nahi kar sakte. Payments aur logins risky hain. Un se pehle saadi pages se shuru karein.`,
    ),
    tryIt: 'I will build a simple website for a {{business}}. Write a client questionnaire (10 questions), a one-page project plan with steps and what is NOT included, and a short handover checklist.',
    quiz: [
      {
        q: { en: 'What goes in files you give to a client?', ur: 'Client ko di jane wali files mein kya na ho?' },
        options: [
          { en: 'No passwords or API keys', ur: 'Passwords ya API keys nahi' },
          { en: 'Your own API key for convenience', ur: 'Apni API key sahulat ke liye' },
        ],
        answer: 0,
        why: { en: 'Keys and passwords must stay private.', ur: 'Keys aur passwords private rehne chahiye.' },
      },
      {
        q: { en: 'Before you build, what do you write?', ur: 'Banane se pehle kya likhein?' },
        options: [
          { en: 'A short plan the client agrees to', ur: 'Chhota plan jis par client razi ho' },
          { en: 'Nothing', ur: 'Kuch nahi' },
        ],
        answer: 0,
        why: { en: 'A plan avoids misunderstandings.', ur: 'Plan se ghalat-fehmi nahi hoti.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://code.claude.com/docs', 'https://www.anthropic.com/claude-code'],
  },
  {
    id: 'earn-price-first-client',
    track: 'earn',
    title: { en: 'Price your work and get your first client', ur: 'Apne kaam ki price rakhein aur pehla client payein' },
    minutes: 6,
    level: 'beginner',
    summary: {
      en: 'Build a small portfolio, set a fair price and send simple messages to find your first client.',
      ur: 'Chhota portfolio banayein, munasib price rakhein aur pehla client dhoondne ke liye saade messages bhejein.',
    },
    body: f(
      `## Portfolio

You need 3 samples that look like the work you want to sell. They can be practice projects. Say clearly that they are samples. Put them in one place: a Google Drive folder, a simple page, or a profile.

## Set a price

1. Look at 5 similar sellers on the platform. Note what they charge.
2. Count your time. How many hours does the job take, including checking?
3. Pick a price per job, not per hour, when you can. Clients like to know the total.
4. Start a little lower for the first few clients, then raise the price as you get reviews.
5. Write what is included and how many revisions.

@@@
I will sell {{service}}. Based on typical market ranges that I should verify myself, help me build 3 packages (basic, standard, premium) with clear deliverables, number of revisions and delivery time. Do not invent prices; ask me my hours per job first.
@@@

## Find the first client

- Tell friends, family and past colleagues what you now offer.
- Message 5 local businesses per week with a real sample.
- Apply to small jobs on freelance platforms with a personal message.
- Join groups where your buyers are, and help before you sell.

## Follow-up message

@@@
Hi {{name}}, I sent you a sample of {{work}} on {{date}}. If it helps, I can adjust it to your style. Would you like a short call or a message on WhatsApp?
@@@

## Working agreement

Agree on scope, price, deadline and payment time in writing before you start. For larger jobs ask for part of the payment first through a safe method.

> One happy client who recommends you is worth more than 100 cold messages.

!> Never share your passwords, and do not start big work with a stranger who refuses to agree on terms.`,
      `## Portfolio

Aise 3 samples chahiye jo us kaam jaise hon jo aap bechna chahte hain. Practice projects bhi ho sakte hain. Saaf batayein ke yeh samples hain. Sab ek jagah rakhein: Google Drive folder, saada page ya profile.

## Price kaise rakhein

1. Platform par 5 milte julte sellers dekhein. Un ki price note karein.
2. Apna waqt ginein. Kaam mein kitne ghante lagte hain, checking samet?
3. Jahan mumkin ho per hour nahi, per job price rakhein. Clients ko total jaanna pasand hai.
4. Pehle kuch clients ke liye thori kam price rakhein, phir reviews milne par barhayein.
5. Likhein ke kya shamil hai aur kitni revisions.

@@@
I will sell {{service}}. Based on typical market ranges that I should verify myself, help me build 3 packages (basic, standard, premium) with clear deliverables, number of revisions and delivery time. Do not invent prices; ask me my hours per job first.
@@@

## Pehla client dhoondein

- Dost, ghar walon aur purane colleagues ko batayein ke ab aap kya offer karte hain.
- Hafte mein 5 local businesses ko asli sample ke saath message karein.
- Freelance platforms par chhote kaamon ke liye zaati message ke saath apply karein.
- Un groups mein shamil hon jahan aap ke buyers hain, aur bechne se pehle madad karein.

## Follow-up message

@@@
Hi {{name}}, I sent you a sample of {{work}} on {{date}}. If it helps, I can adjust it to your style. Would you like a short call or a message on WhatsApp?
@@@

## Kaam ka muaahida

Shuru karne se pehle scope, price, deadline aur payment ka waqt likh kar tay karein. Bade kaam mein kuch payment pehle mehfooz tareeqe se maangein.

> Ek khush client jo aap ko recommend kare, 100 cold messages se zyada qeemti hai.

!> Apne passwords kabhi share na karein, aur aise ajnabi ke saath bada kaam shuru na karein jo shartein tay karne se inkar kare.`,
    ),
    tryIt: 'Help me create a mini portfolio plan for {{service}}: 3 sample projects to make, how to describe each in 3 lines, and a first outreach message to 5 types of clients.',
    quiz: [
      {
        q: { en: 'How do you find a fair price?', ur: 'Munasib price kaise maloom karein?' },
        options: [
          { en: 'Compare similar sellers and count your hours', ur: 'Milte julte sellers dekhein aur apne ghante ginein' },
          { en: 'Pick a random number', ur: 'Koi bhi number chunein' },
        ],
        answer: 0,
        why: { en: 'Market and time give a real base.', ur: 'Market aur waqt se asli buniyad milti hai.' },
      },
      {
        q: { en: 'What do you agree before you start?', ur: 'Shuru karne se pehle kya tay karein?' },
        options: [
          { en: 'Scope, price, deadline, payment time', ur: 'Scope, price, deadline, payment ka waqt' },
          { en: 'Nothing, to stay flexible', ur: 'Kuch nahi, lachak ke liye' },
        ],
        answer: 0,
        why: { en: 'Written terms prevent fights later.', ur: 'Likhi hui shartein baad ke jhagron se bachati hain.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://www.fiverr.com/resources', 'https://support.upwork.com'],
  },
  {
    id: 'earn-payments-pakistan',
    track: 'earn',
    title: { en: 'Getting paid in Pakistan: the basics', ur: 'Pakistan mein payment lena: bunyadi baatein' },
    minutes: 6,
    level: 'intermediate',
    summary: {
      en: 'A general guide to Payoneer, bank transfers and tax registration. Always check current rules.',
      ur: 'Payoneer, bank transfer aur tax registration ki aam rehnumai. Current rules hamesha check karein.',
    },
    body: f(
      `!> This lesson is general information, not legal, tax or financial advice. Rules, fees and limits change. Check each official page and ask a qualified tax adviser or your bank.

## Common ways to receive money

- **Platform payouts**: Fiverr and Upwork pay out to supported methods. Which methods you see depends on your country and account. Look at the payout or withdrawal settings.
- **Payoneer**: a service many freelancers use to receive international payments. You sign up on its official site, verify your identity, and link it to your bank. Fees and exchange rates apply. Read the fee page first.
- **Direct bank transfer**: some clients pay to your bank account. Your bank may ask for purpose of payment and documents. Ask your bank what it needs.
- **Local methods**: for local clients, bank transfer and mobile wallets are common.

## Steps to be ready

1. Open a bank account in your own name.
2. Keep your ID, bank details and invoices in order.
3. Use the same real name on the platform and the payment account.
4. Keep a simple record: date, client, amount, fees.
5. Compare total fees and exchange rate, not just the headline fee.

## Tax and registration

Income from freelancing can be taxable. Pakistan has rules about registering and reporting. Some rules and incentives for freelancers and IT exporters exist and they change. Visit the official Federal Board of Revenue (FBR) website and ask a tax adviser what applies to you.

@@@
Make me a simple monthly income tracker table with columns: date, client, platform, amount, fees, net amount. Add a reminder list for things to check each month with my bank, payment provider and tax adviser.
@@@

> Use only the official website or app of each payment service.

!> Never share your password or OTP code. Do not accept money from a stranger and then send part of it on. That is a common fraud.`,
      `!> Yeh lesson aam maloomat hai, qanooni, tax ya maali mashwara nahi. Rules, fees aur limits badalte hain. Har official page dekhein aur qualified tax adviser ya apne bank se poochhein.

## Paise lene ke aam tareeqe

- **Platform payouts**: Fiverr aur Upwork supported tareeqon par payout karte hain. Aap ko kaun se tareeqe nazar aate hain woh mulk aur account par depend karta hai. Payout ya withdrawal settings dekhein.
- **Payoneer**: aisi service jo bohat se freelancers international payments lene ke liye use karte hain. Official site par sign up karein, pehchan verify karein aur bank se link karein. Fees aur exchange rate lagte hain. Pehle fee page parhein.
- **Seedha bank transfer**: kuch clients seedha aap ke bank account mein dete hain. Bank payment ka maqsad aur documents maang sakta hai. Bank se poochhein kya chahiye.
- **Local tareeqe**: local clients ke liye bank transfer aur mobile wallets aam hain.

## Tayyar hone ke steps

1. Apne naam par bank account kholein.
2. ID, bank details aur invoices tarteeb mein rakhein.
3. Platform aur payment account par ek hi asli naam rakhein.
4. Saada record rakhein: date, client, amount, fees.
5. Sirf headline fee nahi, kul fees aur exchange rate compare karein.

## Tax aur registration

Freelancing ki income par tax lag sakta hai. Pakistan mein registration aur reporting ke rules hain. Freelancers aur IT exporters ke liye kuch rules aur raayaatein hain aur woh badalti rehti hain. Official Federal Board of Revenue (FBR) website dekhein aur tax adviser se poochhein ke aap par kya lagoo hota hai.

@@@
Make me a simple monthly income tracker table with columns: date, client, platform, amount, fees, net amount. Add a reminder list for things to check each month with my bank, payment provider and tax adviser.
@@@

> Har payment service ki sirf official website ya app use karein.

!> Apna password ya OTP code kabhi share na karein. Ajnabi se paise le kar us ka hissa aage na bhejein. Yeh aam fraud hai.`,
    ),
    tryIt: 'Make a checklist of questions I should ask my bank, my payment provider and a tax adviser about receiving freelance income from abroad. Do not give tax advice; only questions.',
    quiz: [
      {
        q: { en: 'What should you compare for payment services?', ur: 'Payment services mein kya compare karein?' },
        options: [
          { en: 'Total fees and exchange rate', ur: 'Kul fees aur exchange rate' },
          { en: 'Only the logo', ur: 'Sirf logo' },
        ],
        answer: 0,
        why: { en: 'Exchange rate can cost more than the fee.', ur: 'Exchange rate fee se zyada kharch kar sakta hai.' },
      },
      {
        q: { en: 'Who should you ask about tax?', ur: 'Tax ke baare mein kis se poochhein?' },
        options: [
          { en: 'FBR official pages and a tax adviser', ur: 'FBR ke official pages aur tax adviser' },
          { en: 'A random group', ur: 'Koi random group' },
        ],
        answer: 0,
        why: { en: 'Rules change and depend on your case.', ur: 'Rules badalte hain aur aap ke case par depend karte hain.' },
      },
    ],
    updated: '2026-12',
    sources: ['https://www.fbr.gov.pk', 'https://www.payoneer.com', 'https://support.fiverr.com', 'https://support.upwork.com'],
  },
];
