import { useEffect, useMemo, useState } from 'react';
import { CalendarClock, Clock3, ImagePlus, LoaderCircle, Send, Trash2, Upload } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8080';
const localDateTime = (date) => { const d = new Date(date.getTime() - date.getTimezoneOffset()*60000); return d.toISOString().slice(0,16); };
const imageUrl = (path) => `${API}/uploads/${encodeURIComponent((path || '').split(/[\\/]/).pop() || '')}`;

export default function App(){
  const [caption,setCaption]=useState(''); const [file,setFile]=useState(null); const [preview,setPreview]=useState('');
  const [scheduledAt,setScheduledAt]=useState(()=>localDateTime(new Date(Date.now()+10*60000)));
  const [posts,setPosts]=useState([]); const [busy,setBusy]=useState(false); const [message,setMessage]=useState('');
  const [refreshing,setRefreshing]=useState(false);
  const load=async()=>{setRefreshing(true);try{const r=await fetch(`${API}/api/posts`);if(!r.ok)throw new Error('Could not load posts');setPosts(await r.json());}catch(e){setMessage(e.message);}finally{setRefreshing(false);}};
  useEffect(()=>{load();const timer=setInterval(load,15000);return()=>clearInterval(timer);},[]);
  useEffect(()=>{if(!file){setPreview('');return;}const url=URL.createObjectURL(file);setPreview(url);return()=>URL.revokeObjectURL(url);},[file]);
  const scheduledCount=useMemo(()=>posts.filter(p=>p.status==='SCHEDULED').length,[posts]);
  const chooseFile=(e)=>{const selected=e.target.files?.[0];if(!selected)return;if(!['image/jpeg','image/png'].includes(selected.type)){setMessage('Choose a JPG or PNG image.');return;}setFile(selected);setMessage('');};
  const submit=async(e)=>{e.preventDefault();setMessage('');if(!file){setMessage('Please choose an image.');return;}if(!caption.trim()){setMessage('Please enter a caption.');return;}const when=new Date(scheduledAt);if(Number.isNaN(when.getTime())||when<=new Date()){setMessage('Choose a future date and time.');return;}
    setBusy(true);try{const data=new FormData();data.append('image',file);data.append('caption',caption.trim());data.append('scheduledAt',when.toISOString());const r=await fetch(`${API}/api/posts`,{method:'POST',body:data});const result=await r.json();if(!r.ok)throw new Error(result.message||'Could not schedule post.');setMessage('Post scheduled. HealthPost Studio will publish it at the selected time.');setCaption('');setFile(null);setScheduledAt(localDateTime(new Date(Date.now()+10*60000)));await load();}catch(err){setMessage(err.message);}finally{setBusy(false);}}
  const publishNow=async(id)=>{if(!confirm('Publish this post to your Facebook Page now?'))return;try{const r=await fetch(`${API}/api/posts/${id}/publish-now`,{method:'POST'});const p=await r.json();if(!r.ok)throw new Error(p.message||'Publish failed');setMessage(p.status==='PUBLISHED'?'Post published.':p.errorMessage||'Publishing failed.');await load();}catch(e){setMessage(e.message);}};
  const remove=async(id)=>{if(!confirm('Delete this scheduled post?'))return;await fetch(`${API}/api/posts/${id}`,{method:'DELETE'});await load();};
  return <main className="shell">
    <header className="top"><div className="brand"><div className="brandIcon">HP</div><div><div className="eyebrow">FACEBOOK CONTENT MANAGER</div><h1>HealthPost Studio</h1></div></div><div className="live"><span/> Scheduler active</div></header>
    <section className="intro"><div><p className="eyebrow">PLAN · SCHEDULE · PUBLISH</p><h2>Your posts, published on time.</h2><p className="muted">Upload an image, write a caption, and choose when it should go live on your Facebook Page.</p></div><div className="stats"><div><strong>{scheduledCount}</strong><span>Scheduled</span></div><div><strong>{posts.filter(p=>p.status==='PUBLISHED').length}</strong><span>Published</span></div></div></section>
    {message&&<div className="notice">{message}</div>}
    <div className="layout">
      <section className="panel compose"><div className="panelTitle"><div><span className="step">01</span><h3>Create a post</h3></div><span className="subtle">Image + caption</span></div>
        <form onSubmit={submit}>
          <label className="fieldLabel">Post image</label>
          <label className="upload" htmlFor="imageInput">{preview?<img src={preview} alt="Selected upload preview"/>:<div className="uploadEmpty"><ImagePlus size={28}/><b>Choose an image</b><span>JPG or PNG · up to 10 MB</span></div>}<span className="changeImage"><Upload size={15}/> {file?'Change image':'Browse files'}</span></label>
          <input id="imageInput" type="file" accept="image/jpeg,image/png,image/webp" onChange={chooseFile} hidden/>
          <label className="fieldLabel" htmlFor="caption">Caption</label><textarea id="caption" value={caption} onChange={e=>setCaption(e.target.value)} placeholder="Write the caption for your Facebook post..." maxLength={5000}/><div className="counter">{caption.length}/5000</div>
          <label className="fieldLabel" htmlFor="schedule">Publish date and time</label><div className="dateField"><CalendarClock size={18}/><input id="schedule" type="datetime-local" value={scheduledAt} onChange={e=>setScheduledAt(e.target.value)} required/></div><p className="hint">Uses your computer's local time. Scheduler timezone should be set to Asia/Manila on deployment.</p>
          <button className="primary" disabled={busy}>{busy?<LoaderCircle className="spin" size={18}/>:<Clock3 size={18}/>} Schedule post</button>
        </form>
      </section>
      <section className="panel history"><div className="panelTitle"><div><span className="step">02</span><h3>Post history</h3></div><button className="textButton" onClick={load} disabled={refreshing}>{refreshing?'Refreshing…':'Refresh'}</button></div>
        {posts.length===0?<div className="empty"><CalendarClock size={30}/><b>No posts yet</b><span>Your scheduled and published posts will appear here.</span></div>:<div className="postList">{posts.map(p=><article className="post" key={p.id}><img src={imageUrl(p.imagePath)} alt="Post"/><div className="postBody"><div className="postMeta"><span className={`status ${p.status.toLowerCase()}`}>{p.status}</span><span>{p.scheduledAt?new Date(p.scheduledAt).toLocaleString():''}</span></div><p>{p.caption}</p>{p.errorMessage&&<small className="error">{p.errorMessage}</small>}<div className="postActions">{(p.status==='SCHEDULED'||p.status==='FAILED')&&<button onClick={()=>publishNow(p.id)} className="smallAction"><Send size={13}/> Publish now</button>}{p.status==='SCHEDULED'&&<button onClick={()=>remove(p.id)} className="smallAction delete"><Trash2 size={13}/> Delete</button>}</div></div></article>)}</div>}
      </section>
    </div>
    <footer>HealthPost Studio · Automated Facebook Page publishing</footer>
  </main>;
}
