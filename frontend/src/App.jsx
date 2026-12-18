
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
    title: "Morning – Health Education",
    description: "Educational health content",
    prompt: `Create an engaging Facebook health education post for Healthy Living PH.

TOPIC:
Randomly select a relevant health topic useful to Filipino audiences. Choose a different topic each time this prompt is used. Avoid repeating topics recently covered in the same conversation.

REQUIREMENTS:
- Start with a powerful, attention-grabbing hook.
- Explain the health topic accurately using simple, understandable language.
- Prioritize evidence-based information from credible health organizations such as WHO, DOH, and CDC.
- Explain why the topic matters and how it affects everyday life.
- Include practical, useful information readers can remember.
- Avoid exaggerated claims, fearmongering, and unsupported statistics.
- Never invent research findings, medical facts, or statistics.
- Make the content interesting enough to encourage readers to stop scrolling.
- End with a question or relevant call to action.
- Include appropriate Facebook hashtags.

AUDIENCE: General Filipino audience.

TONE: Informative, approachable, trustworthy, and engaging.

STRICT DESIGN TEMPLATE REQUIREMENT:
I will upload a reference image/template. You MUST use that exact image as the design reference.

Preserve its visual identity:
- BACKGROUND: Retain the original background, images, textures, patterns, and treatments.
- COLORS: Follow the original color palette, including background, primary, secondary, and accent colors.
- FONTS: Match the original font styles, typography, weights, and overall appearance as closely as possible.
- LAYOUT: Preserve the original composition, alignment, spacing, margins, and visual hierarchy.
- DESIGN ELEMENTS: Retain existing shapes, borders, icons, decorative elements, and graphic treatments.
- BRANDING: Preserve existing logos, page names, and brand elements.
- OVERALL STYLE: The final graphic must look like part of the same branded content series.

IMPORTANT:
1. Do not invent a new design.
2. Do not replace or alter the original background.
3. Do not introduce a different color palette.
4. Do not use unrelated fonts.
5. Do not unnecessarily rearrange existing elements.
6. Do not stretch, distort, or unnecessarily crop the reference image.
7. Only modify the content areas necessary for the new topic.
8. Fit the headline, text, and relevant illustrations naturally into the existing template.
9. Replace placeholder text only where appropriate.
10. The uploaded template takes priority over your default design preferences.

IMAGE GENERATION — REQUIRED:
- GENERATE AN ACTUAL IMAGE using your image-generation capability.
- Do not return only an image prompt, description, or layout suggestion.
- Create and render the finished Facebook graphic.
- Image dimensions: 1080 × 1350 pixels (4:5 portrait), unless my uploaded template uses another aspect ratio.
- Make the headline attention-grabbing and readable on mobile.
- Use relevant and accurate visual elements.
- Keep the design clean and avoid overcrowding.
- Double-check all text for spelling and factual accuracy.

OUTPUT:
1. Ready-to-publish Facebook caption.
2. Actual generated Facebook image using my uploaded template.

If I have not uploaded a template, ask me to upload it before generating the image. Do not invent a replacement template.` 
  },

  {
    id: 2,
    title: "Afternoon – Practical Health Tips",
    description: "Actionable everyday health advice",
    prompt: `Create a practical health tips Facebook post for Healthy Living PH.

TOPIC:
Randomly choose a useful everyday health topic relevant to Filipino households and lifestyles. Choose a different topic each time this prompt is used. Avoid repeating topics recently covered in the same conversation.

REQUIREMENTS:
- Begin with a relatable hook or common everyday situation.
- Provide 3–5 practical and realistic health tips.
- Make every tip specific, understandable, and actionable.
- Prioritize medically accurate, evidence-based recommendations.
- Consider Filipino food, routines, weather, and daily lifestyles when relevant.
- Avoid unrealistic advice, unsupported remedies, and exaggerated promises.
- Explain important safety precautions when necessary.
- End with an engaging question or call to action.
- Include relevant hashtags.

AUDIENCE: General Filipino audience.

TONE: Friendly, practical, credible, and easy to understand.

STRICT DESIGN TEMPLATE REQUIREMENT:
I will upload a reference image/template. You MUST use that exact image as the design reference.

Preserve its visual identity:
- BACKGROUND: Retain the original background, images, textures, patterns, and treatments.
- COLORS: Follow the original color palette, including background, primary, secondary, and accent colors.
- FONTS: Match the original font styles, typography, weights, and overall appearance as closely as possible.
- LAYOUT: Preserve the original composition, alignment, spacing, margins, and visual hierarchy.
- DESIGN ELEMENTS: Retain existing shapes, borders, icons, decorative elements, and graphic treatments.
- BRANDING: Preserve existing logos, page names, and brand elements.
- OVERALL STYLE: The final graphic must look like part of the same branded content series.

IMPORTANT:
1. Do not invent a new design.
2. Do not replace or alter the original background.
3. Do not introduce a different color palette.
4. Do not use unrelated fonts.
5. Do not unnecessarily rearrange existing elements.
6. Do not stretch, distort, or unnecessarily crop the reference image.
7. Only modify the content areas necessary for the new topic.
8. Fit the headline, tips, and illustrations naturally into the existing template.
9. Replace placeholder text only where appropriate.
10. The uploaded template takes priority over your default design preferences.

IMAGE GENERATION — REQUIRED:
- GENERATE AN ACTUAL IMAGE using your image-generation capability.
- Do not return only an image prompt, description, or layout suggestion.
- Create and render the finished Facebook graphic.
- Image dimensions: 1080 × 1350 pixels (4:5 portrait), unless my uploaded template uses another aspect ratio.
- Include a compelling headline.
- Present 3–5 tips in clearly organized sections.
- Use relevant illustrations or visual elements.
- Keep all text readable on mobile screens.
- Ensure every health recommendation displayed is accurate.
- Avoid excessive text and clutter.

OUTPUT:
1. Ready-to-publish Facebook caption.
2. Actual generated Facebook image using my uploaded template.

If I have not uploaded a template, ask me to upload it before generating the image. Do not invent a replacement template.`
  },

  {
    id: 3,
    title: "Evening – Engagement Post",
    description: "Encourage comments and interaction",
    prompt: `Create an engaging Facebook interaction post for Healthy Living PH.

CONCEPT:
Randomly select an interesting health-related question, myth-versus-fact discussion, simple poll, or relatable wellness scenario. Vary the format each time this prompt is used. Avoid repeating recent concepts.

REQUIREMENTS:
- Make the opening immediately capture attention.
- Encourage readers to participate in the comments.
- Keep the question easy to understand and answer.
- Make the topic relevant to Filipino everyday experiences.
- Avoid questions that require readers to reveal private medical information.
- If presenting a health claim, ensure it is medically accurate.
- Do not present misleading health myths as established facts.
- Include a natural call to action.
- Add relevant hashtags.

TONE: Conversational, fun, inclusive, and informative.

STRICT DESIGN TEMPLATE REQUIREMENT:
I will upload a reference image/template. You MUST use that exact image as the design reference.

Preserve its visual identity:
- BACKGROUND: Retain the original background, images, textures, patterns, and treatments.
- COLORS: Follow the original color palette, including background, primary, secondary, and accent colors.
- FONTS: Match the original font styles, typography, weights, and overall appearance as closely as possible.
- LAYOUT: Preserve the original composition, alignment, spacing, margins, and visual hierarchy.
- DESIGN ELEMENTS: Retain existing shapes, borders, icons, decorative elements, and graphic treatments.
- BRANDING: Preserve existing logos, page names, and brand elements.
- OVERALL STYLE: The final graphic must look like part of the same branded content series.

IMPORTANT:
1. Do not invent a new design.
2. Do not replace or alter the original background.
3. Do not introduce a different color palette.
4. Do not use unrelated fonts.
5. Do not unnecessarily rearrange existing elements.
6. Do not stretch, distort, or unnecessarily crop the reference image.
7. Only modify the content areas necessary for the new interaction.
8. Make the question or poll the main visual focus.
9. Replace placeholder text only where appropriate.
10. The uploaded template takes priority over your default design preferences.

IMAGE GENERATION — REQUIRED:
- GENERATE AN ACTUAL IMAGE using your image-generation capability.
- Do not return only an image prompt, description, or layout suggestion.
- Create and render the finished Facebook graphic.
- Image dimensions: 1080 × 1350 pixels (4:5 portrait), unless my uploaded template uses another aspect ratio.
- Make the question immediately noticeable.
- Use relevant illustrations, icons, or visual elements.
- Keep the design clean and readable on mobile.
- Avoid overcrowding the graphic.

OUTPUT:
1. Ready-to-publish Facebook caption.
2. Actual generated Facebook image using my uploaded template.

If I have not uploaded a template, ask me to upload it before generating the image. Do not invent a replacement template.`
  },

  {
    id: 4,
    title: "Saturday Night – Fruit Matching Game",
    description: "Interactive fruit puzzle",
    prompt: `Create a Saturday night fruit matching game for Healthy Living PH.

CONCEPT:
Randomly select a group of familiar fruits commonly found in the Philippines. Create a different matching challenge each time this prompt is used.

REQUIREMENTS:
- Create a simple and visually interesting fruit matching or identification challenge.
- Make the mechanics easy to understand.
- Include a catchy opening that encourages participation.
- Use familiar fruit names and accurate fruit information.
- Make the challenge enjoyable for different age groups.
- Do not reveal the answers immediately.
- Encourage participants to comment their answers.
- Include a short, engaging closing line.
- Keep the content suitable for a Facebook post.

STRICT DESIGN TEMPLATE REQUIREMENT:
I will upload a reference image/template. You MUST use that exact image as the design reference.

Preserve its visual identity:
- BACKGROUND: Retain the original background, images, textures, patterns, and treatments.
- COLORS: Follow the original color palette, including background, primary, secondary, and accent colors.
- FONTS: Match the original font styles, typography, weights, and overall appearance as closely as possible.
- LAYOUT: Preserve the original composition, alignment, spacing, margins, and visual hierarchy.
- DESIGN ELEMENTS: Retain existing shapes, borders, icons, decorative elements, and graphic treatments.
- BRANDING: Preserve existing logos, page names, and brand elements.
- OVERALL STYLE: The final graphic must look like part of the same branded content series.

IMPORTANT:
1. Do not invent a new design.
2. Do not replace or alter the original background.
3. Do not introduce a different color palette.
4. Do not use unrelated fonts.
5. Do not unnecessarily rearrange existing elements.
6. Do not stretch, distort, or unnecessarily crop the reference image.
7. Only modify the content areas necessary for the game.
8. Make the fruit puzzle the main visual focus.
9. Do not reveal the answer key on the public-facing graphic.
10. The uploaded template takes priority over your default design preferences.

IMAGE GENERATION — REQUIRED:
- GENERATE AN ACTUAL IMAGE using your image-generation capability.
- Do not return only an image prompt, description, or layout suggestion.
- Create and render the finished game graphic.
- Image dimensions: 1080 × 1350 pixels (4:5 portrait), unless my uploaded template uses another aspect ratio.
- Use colorful, recognizable, accurately represented fruit illustrations.
- Arrange the fruits clearly so participants can easily identify and match them.
- Include simple, readable game instructions.
- Make the puzzle visually appealing and easy to participate in.
- Double-check that the matching arrangement and answer key are consistent.

OUTPUT:
1. Game title.
2. Short instructions.
3. Fruit matching challenge.
4. Facebook caption.
5. Answer key separately for the page administrator.
6. Actual generated Facebook image using my uploaded template.

IMPORTANT:
- Never include the answer key in the public-facing image.
- Ensure the answer key is correct.
- If I have not uploaded a template, ask me to upload it before generating the image. Do not invent a replacement template.`
  },

  {
    id: 5,
    title: "Sunday – Health Trivia",
    description: "Educational static trivia post",
    prompt: `Create a Sunday health trivia post for Healthy Living PH.

TOPIC:
Randomly select an interesting, educational, and medically accurate health fact relevant to everyday life. Choose a different topic each time this prompt is used. Avoid repeating recently used trivia topics.

REQUIREMENTS:
- Present one compelling trivia question.
- Use a multiple-choice format with 3–4 options.
- Make the question interesting enough to encourage comments.
- Ensure the correct answer is supported by credible health sources.
- Avoid fabricated statistics and misleading medical claims.
- Provide a short explanation of the correct answer.
- Include a credible source reference for fact-checking.
- Keep the language simple and accessible to Filipino readers.
- Encourage readers to comment their answers.
- Include relevant hashtags.

STRICT DESIGN TEMPLATE REQUIREMENT:
I will upload a reference image/template. You MUST use that exact image as the design reference.

Preserve its visual identity:
- BACKGROUND: Retain the original background, images, textures, patterns, and treatments.
- COLORS: Follow the original color palette, including background, primary, secondary, and accent colors.
- FONTS: Match the original font styles, typography, weights, and overall appearance as closely as possible.
- LAYOUT: Preserve the original composition, alignment, spacing, margins, and visual hierarchy.
- DESIGN ELEMENTS: Retain existing shapes, borders, icons, decorative elements, and graphic treatments.
- BRANDING: Preserve existing logos, page names, and brand elements.
- OVERALL STYLE: The final graphic must look like part of the same branded content series.

IMPORTANT:
1. Do not invent a new design.
2. Do not replace or alter the original background.
3. Do not introduce a different color palette.
4. Do not use unrelated fonts.
5. Do not unnecessarily rearrange existing elements.
6. Do not stretch, distort, or unnecessarily crop the reference image.
7. Only modify the content areas necessary for the trivia.
8. Make the trivia question and options the main visual focus.
9. Do not reveal the correct answer on the public-facing graphic.
10. The uploaded template takes priority over your default design preferences.

IMAGE GENERATION — REQUIRED:
- GENERATE AN ACTUAL STATIC IMAGE using your image-generation capability.
- Do not return only an image prompt, description, or layout suggestion.
- Create and render the finished Facebook trivia graphic.
- Image dimensions: 1080 × 1350 pixels (4:5 portrait), unless my uploaded template uses another aspect ratio.
- Display all multiple-choice options clearly.
- Use relevant illustrations or visual elements.
- Ensure the text is readable on mobile screens.
- Do not reveal the correct answer on the public-facing graphic.
- Double-check spelling and factual accuracy.

OUTPUT:
1. Catchy trivia title.
2. Trivia question.
3. Multiple-choice options.
4. Correct answer.
5. Brief explanation.
6. Credible source reference.
7. Facebook caption.
8. Actual generated Facebook image using my uploaded template.

IMPORTANT:
- This is a STATIC image post only.
- Do not create a video, Reel, animation, or video script.
- Do not display the correct answer on the public-facing image.
- If I have not uploaded a template, ask me to upload it before generating the image. Do not invent a replacement template.`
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
