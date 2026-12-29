// Serverless enquiry handler for Vercel. Requires verified email domain and env vars.
const MAX_BYTES=3*1024*1024;
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export default async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
 let p=req.body||{};if(typeof p==='string'){try{p=JSON.parse(p)}catch{return res.status(400).json({error:'Invalid JSON'})}}
 const len=Number(req.headers['content-length']||0);if(len>4_100_000)return res.status(413).json({error:'Request too large'});
 if(p.website)return res.status(200).json({ok:true});
 const required=['company','person','email','message'];
 if(required.some(k=>!String(p[k]||'').trim())||!p.consent||!/^\S+@\S+\.\S+$/.test(String(p.email)))return res.status(400).json({error:'Missing required data'});
 if(required.some(k=>String(p[k]).length>3000))return res.status(400).json({error:'Field too long'});
 const files=Array.isArray(p.attachments)?p.attachments:[];
 if(files.length>4)return res.status(413).json({error:'Too many files'});
 let size=0;const safe=[];
 for(const f of files){const filename=String(f.filename||'').slice(0,120);const ext=filename.split('.').pop().toLowerCase();if(!['jpg','jpeg','png','webp','pdf','csv','xlsx'].includes(ext)||typeof f.content!=='string'||!/^[a-z0-9+/=]+$/i.test(f.content))return res.status(400).json({error:'Invalid attachment'});size+=Math.floor(f.content.length*3/4);safe.push({filename,content:f.content});}
 if(size>MAX_BYTES)return res.status(413).json({error:'Attachments too large'});
 const key=process.env.RESEND_API_KEY,from=process.env.FROM_EMAIL,to=process.env.INQUIRY_TO_EMAIL||'info@morventic.de';
 if(!key||!from)return res.status(503).json({error:'Email service not configured'});
 const lines=['company','person','email','phone','type','category','quantity','condition','message','language'].map(k=>`${k.toUpperCase()}: ${String(p[k]||'').slice(0,3000)}`).join('\n');
 try{
  const resp=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],reply_to:String(p.email),subject:`Morventic enquiry: ${String(p.company).slice(0,75)}`,text:lines,html:`<h2>Morventic B2B Inquiry</h2><pre style="white-space:pre-wrap">${esc(lines)}</pre>`,attachments:safe})});
  if(!resp.ok){console.error('Email provider returned',resp.status);return res.status(502).json({error:'Email delivery unavailable'});}
  return res.status(200).json({ok:true});
 }catch(ex){console.error('Email provider unavailable');return res.status(502).json({error:'Email delivery unavailable'});}
}
