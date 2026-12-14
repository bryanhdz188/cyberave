const clean = (s, max) => typeof s === 'string' && s.trim().length <= max ? s.trim() : '';
const labels = ['CYBERAVE','ED:EN','OVERDRIVE','SÉLECTEUR','L.A.B','N.E.O'];
export async function onRequest({request,env}) {
  const error = status => new Response(null,{status});
  if (request.method !== 'POST') return error(405);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return error(403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return error(415);
  if (Number(request.headers.get('content-length') ?? Infinity)>30000) return error(413);
  const data = await request.json().catch(()=>null);
  if (!data || data.website || !labels.includes(data.label)) return error(400);
  const artist = clean(data.artist,100);
  const email = clean(data.email,254).toLowerCase();
  const message = clean(data.message,800);
  if (!artist || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (data.message && !message)) return error(400);
  if (!Array.isArray(data.tracks) || !data.tracks.length || data.tracks.length>5) return error(400);
  const tracks = [];
  for (const item of data.tracks) {
    const title = clean(item?.title,120), link = clean(item?.link,2048);
    if (!title || !/^https:\/\//i.test(link) || !URL.canParse(link)) return error(400);
    const url = new URL(link);
    if(url.username || url.password) return error(400);
    tracks.push({title,link});
  }
  const id = crypto.randomUUID();
  const result = await env.DEMOS.prepare(`INSERT INTO demos(id,artist,email,label,tracks,message)
    SELECT ?,?,?,?,?,? WHERE (SELECT count(*) FROM demos WHERE email=? AND received_at>datetime('now','-1 hour')) < 5`)
    .bind(id,artist,email,data.label,JSON.stringify(tracks),message,email).run();
  if (!result.meta.changes) return error(429);
  return Response.json({id},{status:201});
}
