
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
      </div>

      <footer>
        HealthPost Studio · Automated Facebook Page publishing
      </footer>
    </main>
  );
}
