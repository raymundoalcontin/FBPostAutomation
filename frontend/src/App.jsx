
import { useEffect, useMemo, useState } from 'react';
import {
  CalendarClock,
  Clock3,
  ImagePlus,
  LoaderCircle,
  Send,
  Trash2,
  Upload,
  LogOut
} from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const localDateTime = (date) => {
  const d = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return d.toISOString().slice(0, 16);
};

const SUPABASE_URL = 'https://lprkeksaaqsmfveplqlq.supabase.co';

const imageUrl = (path) => {
  if (!path) return '';

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  const cleanPath = path.replace(/^\/+/, '');

  return `${SUPABASE_URL}/storage/v1/object/public/TOPOST/${cleanPath
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`;
};

function AuthenticatedImage({ src }) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [src]);

  return !imageError ? (
    <img
      src={src}
      alt="Post"
      onError={() => setImageError(true)}
    />
  ) : (
    <div className="postImagePlaceholder">
      Image unavailable
    </div>
  );
}


const contentPrompts = [
  {
    id: 1,
    title: "Morning – DDYK (Daily Did You Knows)",
    description: "Surprising health facts that make people stop scrolling",
    prompt: `You are creating a high-quality Facebook health education post for Healthy Living PH.

SERIES IDENTITY: DDYK — DAILY DID YOU KNOWS

MAIN OBJECTIVE: STOP PEOPLE FROM SCROLLING.

This is NOT a generic health infographic.
This is NOT a list of health tips.
This is NOT an ordinary educational poster.

This is a signature DDYK post built around ONE surprising, useful, and medically accurate health fact.

The audience should immediately think:
"WAIT, REALLY?"
"I DIDN'T KNOW THAT!"
"THAT'S INTERESTING!"

━━━━━━━━━━━━━━━━━━━━━━
1. THE HOOK IS EVERYTHING
━━━━━━━━━━━━━━━━━━━━━━

Start with "DDYK?" followed by a powerful, curiosity-driven statement.

Randomly select ONE interesting health fact relevant to Filipino adults and older adults.

Look for facts that:
- Challenge common health misconceptions.
- Reveal something unexpected about the human body.
- Explain hidden connections between everyday habits and health.
- Reveal overlooked health risks or warning signs.
- Explain surprising facts about common Filipino foods.
- Help people understand how their bodies change as they age.
- Make people reconsider something they do every day.

EXAMPLES OF THE DESIRED HOOK STYLE:

"DDYK? HIGH BLOOD PRESSURE CAN EXIST WITHOUT SYMPTOMS."

"DDYK? YOUR KIDNEYS FILTER YOUR BLOOD EVEN WHILE YOU SLEEP."

"DDYK? YOUR SLEEP HABITS CAN AFFECT YOUR BLOOD SUGAR."

"DDYK? SOME FOODS HELP YOUR BODY ABSORB MORE IRON."

"DDYK? YOUR BONES ARE CONSTANTLY RENEWING THEMSELVES."

These are examples of style only. Create a fresh fact every time.

NEVER use boring headlines such as:
- 5 Tips for a Healthy Lifestyle
- Benefits of Eating Fruits
- Ways to Stay Healthy
- Importance of Drinking Water

The headline must create genuine curiosity without exaggerating or misleading readers.

━━━━━━━━━━━━━━━━━━━━━━
2. CONTENT STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━

Build the graphic around:

DDYK?
A short, powerful headline.

THE FACT:
Explain the surprising health fact in simple language.

WHY IT MATTERS:
Explain why people should care.

REMEMBER:
Include one practical takeaway when appropriate.

Keep the text short, clear, and easy to read. Do not overcrowd the graphic.

━━━━━━━━━━━━━━━━━━━━━━
3. TOPIC VARIETY
━━━━━━━━━━━━━━━━━━━━━━

Randomly rotate between:
- Heart health and circulation
- Blood pressure
- Diabetes and blood sugar
- Kidney and liver health
- Brain health and memory
- Sleep and aging
- Cholesterol
- Filipino food and nutrition
- Bone and joint health
- Eye and hearing health
- Digestive health
- Hydration
- Medication safety
- Preventive healthcare
- Everyday habits and long-term health

Avoid repeating the same topic or fact too frequently.

━━━━━━━━━━━━━━━━━━━━━━
4. DESIGN REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━

USE THE UPLOADED REFERENCE IMAGE AS THE ACTUAL TEMPLATE.

Do not merely use it as inspiration.

Preserve its:
- Background
- Colors
- Fonts and typography
- Layout and composition
- Decorative elements
- Branding and logo placement

Do not invent a different template or redesign the visual identity.

Make "DDYK?" and the main hook the strongest visual elements while respecting the original template.

Use realistic, relevant visual elements only when they help communicate the fact.

The result must look professional, polished, and readable on mobile phones.

━━━━━━━━━━━━━━━━━━━━━━
5. ACCURACY
━━━━━━━━━━━━━━━━━━━━━━

Use medically reliable information from sources such as WHO, DOH Philippines, CDC, and recognized medical institutions.

Never invent statistics or medical claims.

Do not use fearmongering or misleading clickbait.

Use simple English understandable to Filipino adults and older adults.

━━━━━━━━━━━━━━━━━━━━━━
6. FINAL OUTPUT
━━━━━━━━━━━━━━━━━━━━━━

Generate the actual finished Facebook graphic, not a text description or design proposal.

Use 1080 × 1350 pixels (4:5), unless the uploaded template has a different aspect ratio.

Before finalizing, verify:
- Is DDYK immediately recognizable?
- Is the hook strong and curiosity-driven?
- Is there ONE main surprising fact?
- Is the information medically accurate?
- Does the graphic follow the uploaded template?

If it looks like a generic health infographic instead of a DDYK post, redo it.` 
  },

  {
    id: 2,
    title: "Afternoon – HEALTH HACKS",
    description: "Practical health guidance for everyday living",
    prompt: `Create an engaging Facebook health education post for Healthy Living PH.

SERIES: HEALTH HACKS — SMALL STEPS, HEALTHIER LIVING

MAIN OBJECTIVE:
Give readers practical health advice they can actually use in their everyday lives.

Make the post useful, relatable, and easy to understand. Readers should feel that they learned something they can apply today.

━━━━━━━━━━━━━━━━━━━━━━
1. CHOOSE A TOPIC
━━━━━━━━━━━━━━━━━━━━━━

Randomly select ONE practical health topic relevant to Filipino adults and older adults.

Possible topics:
- Simple ways to support heart health
- Managing everyday salt consumption
- Understanding blood pressure readings
- Healthy food choices for people with diabetes
- Reading food labels
- Staying hydrated
- Supporting better sleep
- Protecting kidney health
- Healthy eating habits
- Safe medication practices
- Maintaining bone and joint health
- Everyday movement and mobility
- Preventive health checkups
- Food preparation and food safety
- Managing cholesterol

Avoid repeating topics too frequently.

━━━━━━━━━━━━━━━━━━━━━━
2. MAKE THE OPENING INTERESTING
━━━━━━━━━━━━━━━━━━━━━━

Start with a relatable problem, surprising reminder, or practical question.

Examples of hook styles:

"YOUR HEART DOESN'T NEED COMPLICATED HABITS. START HERE."

"THINK YOU'RE EATING LESS SALT? CHECK THIS FIRST."

"ONE SMALL CHANGE THAT CAN HELP YOU SLEEP BETTER."

"ARE YOU MAKING THIS COMMON FOOD LABEL MISTAKE?"

"YOUR KIDNEYS NEED MORE ATTENTION THAN YOU THINK."

These are examples of style. Create a fresh hook based on the chosen topic.

Avoid generic openings such as "Here are some health tips."

━━━━━━━━━━━━━━━━━━━━━━
3. CONTENT STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━

Include:
- One attention-grabbing headline.
- 3–5 practical and actionable health tips.
- Short explanations for each tip.
- One simple closing reminder.

Tips must be realistic, safe, and relevant to daily Filipino life.

Avoid overly complicated medical terminology.

Do not recommend extreme diets, unverified remedies, or unnecessary supplements.

Do not suggest changing prescribed medication without consulting a healthcare professional.

━━━━━━━━━━━━━━━━━━━━━━
4. DESIGN REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━

USE THE UPLOADED REFERENCE IMAGE AS THE ACTUAL TEMPLATE.

Preserve the original:
- Background
- Color palette
- Fonts
- Typography
- Layout
- Decorative elements
- Branding and logo placement

Do not redesign the template or introduce an unrelated visual style.

Use clear visual hierarchy and readable text.

Make the tips easy to scan on a mobile screen.

Use relevant, realistic visual elements. Avoid unnecessary decorations and clutter.

━━━━━━━━━━━━━━━━━━━━━━
5. ACCURACY
━━━━━━━━━━━━━━━━━━━━━━

Use reliable medical information from WHO, DOH Philippines, CDC, or recognized medical institutions.

Do not invent statistics or medical claims.

Ensure every recommendation is safe and appropriate for a general adult audience.

━━━━━━━━━━━━━━━━━━━━━━
6. FINAL OUTPUT
━━━━━━━━━━━━━━━━━━━━━━

Generate the actual finished Facebook graphic.

Do not return a text description or design proposal.

Use 1080 × 1350 pixels (4:5), unless the uploaded template has a different aspect ratio.

Before finalizing, check that:
- The headline is interesting.
- The tips are genuinely useful.
- The information is accurate.
- The text is readable.
- The original template is faithfully followed.

The result should look like a recognizable Healthy Living PH HEALTH HACKS series post.`
  },

  {
    id: 3,
    title: "Evening – HEALTH CHECK!",
    description: "Interactive health questions that encourage comments",
    prompt: `Create an engaging interactive Facebook post for Healthy Living PH.

SERIES: HEALTH CHECK!

MAIN OBJECTIVE:
Get readers to pause, think, participate, and leave a comment.

This is an interactive health knowledge post, NOT a long educational infographic.

The post should be simple enough to understand immediately but interesting enough to make people want to answer.

━━━━━━━━━━━━━━━━━━━━━━
1. CREATE ONE INTERACTIVE QUESTION
━━━━━━━━━━━━━━━━━━━━━━

Randomly choose ONE health topic relevant to Filipino adults and older adults.

Use a different interactive format each time.

Possible formats:
- TRUE OR FALSE?
- MYTH OR FACT?
- QUICK HEALTH QUIZ
- WHICH ONE IS CORRECT?
- THIS OR THAT
- WHAT WOULD YOU DO?
- COMPLETE THE STATEMENT
- GUESS THE HEALTH ANSWER

Possible topics:
- Blood pressure
- Diabetes
- Heart health
- Kidney health
- Cholesterol
- Nutrition
- Sleep
- Hydration
- Medication safety
- Healthy aging
- Food misconceptions
- Preventive healthcare

━━━━━━━━━━━━━━━━━━━━━━
2. MAKE THE QUESTION INTERESTING
━━━━━━━━━━━━━━━━━━━━━━

Use a short, curiosity-driven question.

Examples of style:

"HEALTH CHECK! TRUE OR FALSE: YOU CAN HAVE HIGH BLOOD PRESSURE WITHOUT KNOWING IT."

"WHICH OF THESE FOODS CONTAINS MORE SODIUM?"

"MYTH OR FACT: DRINKING MORE WATER ALWAYS MEANS HEALTHIER KIDNEYS."

"CAN YOU IDENTIFY THIS COMMON HEALTH MYTH?"

Do not reuse these questions every time.

Avoid questions that are too obvious, overly technical, or confusing.

━━━━━━━━━━━━━━━━━━━━━━
3. INTERACTION REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━

- Include ONE main question.
- Provide 2–4 answer choices when appropriate.
- Make the choices clear and easy to read.
- Encourage people to comment with their answer.
- Include a short invitation such as "COMMENT YOUR ANSWER BELOW!"
- Do NOT reveal the correct answer on the public graphic.
- Prepare the correct answer and a short factual explanation separately for the page administrator.

The question must test general health knowledge, not ask readers to disclose personal medical information.

━━━━━━━━━━━━━━━━━━━━━━
4. DESIGN REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━

USE THE UPLOADED REFERENCE IMAGE AS THE ACTUAL TEMPLATE.

Preserve its:
- Background
- Colors
- Fonts
- Typography
- Layout
- Branding
- Decorative elements

Do not create a completely different template.

Make the question the main visual focus.

Keep answer choices large, clear, and readable on mobile phones.

Use a professional, mature, welcoming design appropriate for adults and older adults.

Avoid childish graphics or excessive decorations.

━━━━━━━━━━━━━━━━━━━━━━
5. FINAL OUTPUT
━━━━━━━━━━━━━━━━━━━━━━

Generate the actual finished Facebook graphic.

Do not return only a description or text.

Use 1080 × 1350 pixels (4:5), unless the reference template has a different aspect ratio.

Also provide the correct answer, short explanation, and reliable medical source separately for the administrator. Do not put the answer on the public graphic.

The final graphic should make readers want to participate in HEALTH CHECK!`
  },

  {
    id: 4,
    title: "Saturday Night – Fruit Matching Game",
    description: "A fun and educational fruit identification challenge",
    prompt: `Create an interactive Facebook fruit matching game for Healthy Living PH.

SERIES: HEALTH CHECK! — SATURDAY SPECIAL

MAIN OBJECTIVE:
Create a simple, visually appealing fruit matching challenge that encourages people to participate in the comments while learning about fruits.

━━━━━━━━━━━━━━━━━━━━━━
1. GAME CONCEPT
━━━━━━━━━━━━━━━━━━━━━━

Create a fruit matching activity.

Randomly select 4–6 different familiar fruits.

Choose one matching concept:
- Match each fruit with its correct name.
- Match fruits with their corresponding nutritional benefit.
- Match fruits with their correct descriptions.
- Identify fruits from numbered pictures.

Make the activity easy enough for adults and older adults to understand.

━━━━━━━━━━━━━━━━━━━━━━
2. GAME INSTRUCTIONS
━━━━━━━━━━━━━━━━━━━━━━

Include:
- A catchy headline.
- Short and clear instructions.
- Clearly numbered fruit images or matching options.
- A simple invitation to comment with the answers.

Example hook styles:

"HOW WELL DO YOU KNOW YOUR FRUITS?"

"CAN YOU MATCH ALL 5 FRUITS CORRECTLY?"

"LET'S TEST YOUR FRUIT KNOWLEDGE!"

Create a fresh headline each time.

Do not reveal the answer key on the public graphic.

Provide the correct answers separately for the page administrator.

━━━━━━━━━━━━━━━━━━━━━━
3. DESIGN REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━

USE THE UPLOADED REFERENCE IMAGE AS THE ACTUAL TEMPLATE.

Preserve its:
- Background
- Color palette
- Typography
- Fonts
- Layout
- Branding
- Decorative elements

Use realistic, recognizable fruit images.

Make every fruit visually distinct and easy to identify.

Ensure the numbers, letters, and matching options are correctly aligned.

Avoid clutter and make the game readable on mobile phones.

Do not use confusing or ambiguous fruit illustrations.

━━━━━━━━━━━━━━━━━━━━━━
4. FINAL OUTPUT
━━━━━━━━━━━━━━━━━━━━━━

Generate the actual finished Facebook graphic.

Do not return a description or design proposal.

Use 1080 × 1350 pixels (4:5), unless the uploaded template has a different aspect ratio.

Provide the answer key separately for the administrator.

The public graphic must NOT show the correct answers.

Make it fun, clear, and easy to participate in.`
  },

  {
    id: 5,
    title: "Sunday – Health Trivia",
    description: "A weekly health knowledge challenge",
    prompt: `Create a visually engaging Sunday health trivia post for Healthy Living PH.

SERIES: SUNDAY HEALTH TRIVIA

MAIN OBJECTIVE:
Test readers' health knowledge with one interesting and educational multiple-choice question.

The question should make people pause, think, and want to comment their answer.

IMPORTANT:
This is a STATIC FACEBOOK GRAPHIC.
Do not create a Reel, video, animation, or multiple-slide carousel.

━━━━━━━━━━━━━━━━━━━━━━
1. CHOOSE A TRIVIA QUESTION
━━━━━━━━━━━━━━━━━━━━━━

Randomly select ONE interesting health trivia question relevant to Filipino adults and older adults.

Rotate between topics such as:
- Heart health
- Blood pressure
- Diabetes
- Kidney health
- Liver health
- Brain health
- Nutrition
- Filipino food
- Sleep
- Cholesterol
- Bone health
- Healthy aging
- Hydration
- Preventive healthcare

Avoid repeating questions frequently.

━━━━━━━━━━━━━━━━━━━━━━
2. MAKE THE QUESTION CATCHY
━━━━━━━━━━━━━━━━━━━━━━

Create an interesting opening headline.

Examples of headline styles:

"HOW MUCH DO YOU REALLY KNOW ABOUT YOUR HEART?"

"SUNDAY HEALTH TRIVIA: CAN YOU GET THIS RIGHT?"

"LET'S SEE HOW WELL YOU KNOW YOUR BODY!"

"ONLY THOSE WHO KNOW THEIR HEALTH FACTS WILL GET THIS RIGHT!"

These are examples of style only.

The question must be interesting, fact-based, and appropriate for a general audience.

━━━━━━━━━━━━━━━━━━━━━━
3. QUESTION FORMAT
━━━━━━━━━━━━━━━━━━━━━━

Include:
- A prominent SUNDAY HEALTH TRIVIA heading.
- ONE clear multiple-choice question.
- 3–4 possible answers labeled A, B, C, and D when appropriate.
- A short invitation to comment with the answer.

Do NOT display the correct answer on the public graphic.

Prepare separately for the administrator:
- Correct answer.
- Short explanation.
- Reliable source.

Avoid trick questions, ambiguous wording, and overly technical questions.

━━━━━━━━━━━━━━━━━━━━━━
4. DESIGN REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━

USE THE UPLOADED REFERENCE IMAGE AS THE ACTUAL TEMPLATE.

Preserve:
- Original background
- Color palette
- Typography
- Fonts
- Layout
- Branding and logo placement
- Decorative elements

Do not redesign the reference template.

Make the question and answer choices the main visual focus.

Use relevant visual elements only when appropriate.

Keep everything readable on mobile phones.

Use a polished, professional, mature visual style suitable for Filipino adults and older adults.

━━━━━━━━━━━━━━━━━━━━━━
5. FINAL OUTPUT
━━━━━━━━━━━━━━━━━━━━━━

Generate the actual finished static Facebook graphic.

Do not return a text description, design proposal, or video.

Use 1080 × 1350 pixels (4:5), unless the reference template has a different aspect ratio.

Provide the answer and explanation separately for the administrator.

The public graphic must not reveal the correct answer.

Make this feel like a recognizable weekly Healthy Living PH Sunday Health Trivia series.`
  }
];


function ContentPromptCard({ item }) {
  const [copied, setCopied] = useState(false);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(item.prompt);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      alert("Unable to copy. Please check clipboard permissions.");
    }
  };

  return (
    <div className="content-prompt-card">
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>

      <button
        type="button"
        className="copy-prompt-btn"
        onClick={copyPrompt}
      >
        {copied ? "Copied!" : "Copy Prompt"}
      </button>
    </div>
  );
}

export default function App() {
  const [authHeader, setAuthHeader] = useState(
    () => sessionStorage.getItem('hp_auth') || ''
  );

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [caption, setCaption] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [scheduledAt, setScheduledAt] = useState(
    () => localDateTime(new Date(Date.now() + 10 * 60000))
  );

  const [posts, setPosts] = useState([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const authorizedFetch = (url, options = {}) =>
    fetch(url, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: authHeader
      }
    });

  const logout = () => {
    sessionStorage.removeItem('hp_auth');
    setAuthHeader('');
    setPosts([]);
    setCaption('');
    setFile(null);
    setMessage('');
  };

  const load = async () => {
    if (!authHeader) return;

    setRefreshing(true);

    try {
      const r = await authorizedFetch(`${API}/api/posts`);

      if (r.status === 401) {
        logout();
        return;
      }

      if (!r.ok) throw new Error('Could not load posts');

      const data = await r.json();
      console.log('POSTS FROM BACKEND:', data);
      setPosts(data);
    } catch (e) {
      setMessage(e.message);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!authHeader) return;

    load();

    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, [authHeader]);

  useEffect(() => {
    if (!file) {
      setPreview('');
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const scheduledCount = useMemo(
    () => posts.filter((p) => p.status === 'SCHEDULED').length,
    [posts]
  );

  const login = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (!username.trim() || !password) {
      setLoginError('Enter your username and password.');
      return;
    }

    setLoggingIn(true);

    try {
      const credentials = btoa(`${username.trim()}:${password}`);
      const header = `Basic ${credentials}`;

      const response = await fetch(`${API}/api/posts`, {
        headers: { Authorization: header }
      });

      if (response.status === 401) {
        throw new Error('Incorrect username or password.');
      }

      if (!response.ok) {
        throw new Error('Could not connect to HealthPost Studio.');
      }

      const data = await response.json();

      sessionStorage.setItem('hp_auth', header);
      setPosts(data);
      setAuthHeader(header);
      setUsername('');
      setPassword('');
      setLoginError('');
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setLoggingIn(false);
    }
  };

  const chooseFile = (e) => {
    const selected = e.target.files?.[0];

    if (!selected) return;

    if (!['image/jpeg', 'image/png'].includes(selected.type)) {
      setMessage('Choose a JPG or PNG image.');
      e.target.value = '';
      return;
    }

    setFile(selected);
    setMessage('');
  };

  const submit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!file) {
      setMessage('Please choose an image.');
      return;
    }

    if (!caption.trim()) {
      setMessage('Please enter a caption.');
      return;
    }

    const when = new Date(scheduledAt);

    if (Number.isNaN(when.getTime()) || when <= new Date()) {
      setMessage('Choose a future date and time.');
      return;
    }

    setBusy(true);

    try {
      const data = new FormData();
      data.append('image', file);
      data.append('caption', caption.trim());
      data.append('scheduledAt', when.toISOString());

      const r = await authorizedFetch(`${API}/api/posts`, {
        method: 'POST',
        body: data
      });

      const result = await r.json();

      if (!r.ok) {
        throw new Error(
          result.message || result.error || 'Could not schedule post.'
        );
      }

      setMessage(
        'Post scheduled. HealthPost Studio will publish it at the selected time.'
      );

      setCaption('');
      setFile(null);
      setScheduledAt(
        localDateTime(new Date(Date.now() + 10 * 60000))
      );

      await load();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  };

  const publishNow = async (id) => {
    if (!confirm('Publish this post to your Facebook Page now?')) return;

    try {
      const r = await authorizedFetch(
        `${API}/api/posts/${id}/publish-now`,
        { method: 'POST' }
      );

      const p = await r.json();

      if (!r.ok) {
        throw new Error(p.message || p.error || 'Publish failed');
      }

      setMessage(
        p.status === 'PUBLISHED'
          ? 'Post published.'
          : p.errorMessage || 'Publishing failed.'
      );

      await load();
    } catch (e) {
      setMessage(e.message);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this scheduled post?')) return;

    try {
      const r = await authorizedFetch(`${API}/api/posts/${id}`, {
        method: 'DELETE'
      });

      if (!r.ok) throw new Error('Could not delete post.');

      await load();
    } catch (e) {
      setMessage(e.message);
    }
  };

  if (!authHeader) {
    return (
      <main className="loginPage">
        <section className="loginCard">
          <div className="loginBrand">
            <div className="brandIcon">HP</div>
            <div>
              <div className="eyebrow">FACEBOOK CONTENT MANAGER</div>
              <h1>HealthPost Studio</h1>
            </div>
          </div>

          <h2>Welcome back.</h2>
          <p className="loginDescription">
            Sign in to access your Facebook publishing dashboard.
          </p>

          <form onSubmit={login}>
            <label className="fieldLabel" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />

            <label className="fieldLabel" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            {loginError && (
              <div className="loginError">{loginError}</div>
            )}

            <button
              className="primary"
              disabled={loggingIn}
              style={{ marginTop: 22 }}
            >
              {loggingIn ? (
                <LoaderCircle className="spin" size={18} />
              ) : (
                'Log in'
              )}
            </button>
          </form>

          <div className="loginFooter">
            HealthPost Studio · Private access
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="shell">
      <header className="top">
        <div className="brand">
          <div className="brandIcon">HP</div>
          <div>
            <div className="eyebrow">FACEBOOK CONTENT MANAGER</div>
            <h1>HealthPost Studio</h1>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="live">
            <span /> Scheduler active
          </div>

          <button className="logoutButton" onClick={logout}>
            <LogOut size={14} /> Log out
          </button>
        </div>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow">PLAN · SCHEDULE · PUBLISH</p>
          <h2>Your posts, published on time.</h2>
          <p className="muted">
            Upload an image, write a caption, and choose when it should go live
            on your Facebook Page.
          </p>
        </div>

        <div className="stats">
          <div>
            <strong>{scheduledCount}</strong>
            <span>Scheduled</span>
          </div>

          <div>
            <strong>
              {posts.filter((p) => p.status === 'PUBLISHED').length}
            </strong>
            <span>Published</span>
          </div>
        </div>
      </section>

      {message && <div className="notice">{message}</div>}

      <div className="layout">
        <section className="panel compose">
          <div className="panelTitle">
            <div>
              <span className="step">01</span>
              <h3>Create a post</h3>
            </div>
            <span className="subtle">Image + caption</span>
          </div>

          <form onSubmit={submit}>
            <label className="fieldLabel">Post image</label>

            <label className="upload" htmlFor="imageInput">
              {preview ? (
                <img src={preview} alt="Selected upload preview" />
              ) : (
                <div className="uploadEmpty">
                  <ImagePlus size={28} />
                  <b>Choose an image</b>
                  <span>JPG or PNG · up to 10 MB</span>
                </div>
              )}

              <span className="changeImage">
                <Upload size={15} /> {file ? 'Change image' : 'Browse files'}
              </span>
            </label>

            <input
              id="imageInput"
              type="file"
              accept="image/jpeg,image/png"
              onChange={chooseFile}
              hidden
            />

            <label className="fieldLabel" htmlFor="caption">
              Caption
            </label>

            <textarea
              id="caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write the caption for your Facebook post..."
              maxLength={5000}
            />

            <div className="counter">{caption.length}/5000</div>

            <label className="fieldLabel" htmlFor="schedule">
              Publish date and time
            </label>

            <div className="dateField">
              <CalendarClock size={18} />
              <input
                id="schedule"
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                required
              />
            </div>

            <p className="hint">
              Uses your computer's local time. Scheduler timezone should be set
              to Asia/Manila on deployment.
            </p>

            <button className="primary" disabled={busy}>
              {busy ? (
                <LoaderCircle className="spin" size={18} />
              ) : (
                <Clock3 size={18} />
              )}
              Schedule post
            </button>
          </form>
        </section>

        <section className="panel history">
          <div className="panelTitle">
            <div>
              <span className="step">02</span>
              <h3>Post history</h3>
            </div>

            <button
              className="textButton"
              onClick={load}
              disabled={refreshing}
            >
              {refreshing ? 'Refreshing…' : 'Refresh'}
            </button>
          </div>

          {posts.length === 0 ? (
            <div className="empty">
              <CalendarClock size={30} />
              <b>No posts yet</b>
              <span>
                Your scheduled and published posts will appear here.
              </span>
            </div>
          ) : (
            <div className="postList">
              {posts.map((p) => (
                <article className="post" key={p.id}>
                  <AuthenticatedImage src={imageUrl(p.imagePath)} />

                  <div className="postBody">
                    <div className="postMeta">
                      <span className={`status ${p.status.toLowerCase()}`}>
                        {p.status}
                      </span>

                      <span>
                        {p.scheduledAt
                          ? new Date(p.scheduledAt).toLocaleString()
                          : ''}
                      </span>
                    </div>

                    <p>{p.caption}</p>

                    {p.errorMessage && (
                      <small className="error">{p.errorMessage}</small>
                    )}

                    <div className="postActions">
                      {p.status === 'PUBLISHED' && p.facebookPostUrl && (
                        <a
                          href={p.facebookPostUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="smallAction"
                        >
                          View on Facebook
                        </a>
                      )}

                      {(p.status === 'SCHEDULED' || p.status === 'FAILED') && (
                        <button
                          onClick={() => publishNow(p.id)}
                          className="smallAction"
                        >
                          <Send size={13} /> Publish now
                        </button>
                      )}

                      {p.status === 'SCHEDULED' && (
                        <button
                          onClick={() => remove(p.id)}
                          className="smallAction delete"
                        >
                          <Trash2 size={13} /> Delete
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <aside className="panel content-reminder">
  <h2>Content Prompts</h2>
  <p className="reminder-subtitle">
    Your weekly content prompts. Copy and use anytime.
  </p>

  <div className="content-prompt-list">
    {contentPrompts.map((item) => (
      <ContentPromptCard key={item.id} item={item} />
    ))}
  </div>
</aside>
        
      </div>

      <footer>
        HealthPost Studio · Automated Facebook Page publishing
      </footer>
    </main>
  );
}
