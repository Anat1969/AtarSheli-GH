// Takes a snapshot of the planning and architecture apps from the app of apps (aoa_apps),
// so the site still shows tools if the live read fails. Run: node scripts/snapshot.mjs
import { writeFileSync } from 'node:fs';
const API = 'https://ktqmwpbzcnzkhjskqisy.supabase.co/rest/v1/aoa_apps?select=id,data,updated_at';
const KEY = 'sb_publishable_IkreG7naPa1h-d4kGp1gpA_sLU4tg5q';
const DOMAINS = ['architecture', 'urban', 'municipal'];
const KEEP = ['name','title','desc','problem','solution','websiteUrl','previewUrl','githubUrl','coverImage','action','domains','contexts','owner','updatedAt','createdAt','linkAddedAt'];
const rows = await (await fetch(API, { headers: { apikey: KEY } })).json();
const out = rows
  .filter(r => r.id !== 'app-atarsheli-gh' && (r.data.domains || []).some(d => DOMAINS.includes(d)))
  .map(r => ({ id: r.id, updated_at: r.updated_at, data: Object.fromEntries(KEEP.filter(k => r.data[k] != null).map(k => [k, r.data[k]])) }));
writeFileSync(new URL('../data/apps.json', import.meta.url), JSON.stringify(out));
console.log(`snapshot: ${out.length} apps`);
