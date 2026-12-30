// Turns content/src into content/*.json and checks it. Run: node tools/build.mjs
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
import library from '../content/src/library.mjs'; import challenges from '../content/src/challenges.mjs'; import mirror from '../content/src/mirror.mjs';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'), src=path.join(root,'content/src'); const errs=[];
const LABEL=new Set(['well','mixed','failed','philosophical']), paths=[], lessons=[];
for(const n of [1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]){
  const f=path.join(src,`p${n}.txt`); let L=null,Q=null,p=null;
  for(const [i,raw] of fs.readFileSync(f,'utf8').split('\n').entries()){
    const l=raw.trimEnd(), at=`p${n}:${i+1}`; if(!l) continue;
    if(/[—–]/.test(l)) errs.push(at+' has a dash');
    if(l.startsWith('# ')){const [num,title,about,img]=l.slice(2).split(' | ');p={n:+num,title,about,img,lessons:[]};paths.push(p);continue}
    if(l.startsWith('## ')){const [id,title,label]=l.slice(3).split(' | ');if(!LABEL.has(label))errs.push(at+' label '+label);L={id,path:p.n,title,label,idea:[],q:[],src:[],see:[]};Q=null;lessons.push(L);p.lessons.push(id);continue}
    const k=l[0], v=l.slice(l[1]===':'?2:1).trim();
    if('+-'.includes(k)&&l[1]===' '){ if(!Q||!Q.o){errs.push(at+' stray option');continue} if(k==='+')Q.a=Q.o.length; Q.o.push(v); continue }
    if(l[1]!==':'){errs.push(at+' unparsed: '+l.slice(0,40));continue}
    if(k==='G')L.goal=v; else if(k==='I')L.idea.push(v); else if(k==='O')L.objection=v; else if(k==='E')L.example=v; else if(k==='L')L.note=v; else if(k==='T')L.apply=v; else if(k==='K')L.open=v; else if(k==='M')L.model=v; else if(k==='W')L.widget=v;
    else if(k==='C')L.see=v.split(' '); else if(k==='S'){const [t,u]=v.split(' | ');L.src.push(u?{t,u}:{t})}
    else if(k==='Q'){Q={q:v,o:[]};L.q.push(Q)} else if(k==='N'){const [q,a,tol,unit]=v.split(' | ').map(s=>s.trim());Q={q:q.replace(/\s*\|\s*$/,''),n:+a,tol:+tol.replace('|',''),unit:(unit||'').replace('|','').trim()};L.q.push(Q)} else if(k==='Y')Q.why=v; else errs.push(at+' key '+k);
  }
}
const ids=new Set(lessons.map(l=>l.id)), lib=new Set(library.map(x=>x.id)); if(ids.size!==lessons.length)errs.push('duplicate lesson ids');
for(const l of lessons){ for(const f of ['goal','objection','example','open','model','apply'])if(!l[f])errs.push(`${l.id} missing ${f}`); if(l.q.length<2)errs.push(l.id+' has too few questions'); if(!l.src.length)errs.push(l.id+' no source');
  for(const q of l.q){ if(!q.why)errs.push(l.id+' no why: '+q.q); if(q.o&&(q.a==null||q.o.length<3||new Set(q.o).size!==q.o.length))errs.push(l.id+' options: '+q.q); if(q.n!==undefined&&(!isFinite(q.n)||!isFinite(q.tol)))errs.push(l.id+' number: '+q.q)}
  // A right option that is much longer or shorter than the others gives itself away.
  for(const q of l.q)if(q.o&&q.a!=null){const n=q.o.map(o=>o.length), r=n[q.a], w=n.filter((_,i)=>i!==q.a); if(r>Math.max(...w)*1.3+4||r<Math.min(...w)*.7-4)errs.push(`${l.id} the right option stands out by length (${n}): ${q.q}`)}
  for(const s of l.see)if(!lib.has(s))errs.push(`${l.id} see ${s}`)}
for(const x of library){ if(x.kind==='read'){const f=path.join(root,'content/readings',x.id+'.json'); if(!fs.existsSync(f))errs.push('no reading '+x.id); else {const r=JSON.parse(fs.readFileSync(f));x.words=r.words;x.link=r.source;x.min=Math.max(1,Math.round(r.words/220))}} if(x.kind==='look'&&!fs.existsSync(path.join(root,'img',x.id+'.jpg')))errs.push('no image '+x.id); }
for(const h of mirror.habits)for(const g of h.go)if(!ids.has(g))errs.push('mirror '+g); for(const v of mirror.views)if(!ids.has(v[2]))errs.push('view '+v[2]); for(const g of mirror.gap)if(!ids.has(g))errs.push('gap '+g);
if(/[—–]/.test(JSON.stringify([library,challenges,mirror])))errs.push('dash in library/challenges/mirror');
// Reading guides. Every quoted passage must stand in the text, so a guide can not misquote.
const guides={}, KEYS={B:'before',W:'works',P:'passages',D:'debate',A:'after',R:'again',S:'src'}, plain=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
for(const f of fs.readdirSync(src).filter(f=>/^guides\d+\.txt$/.test(f)).sort()){ let g=null;
  for(const [i,raw] of fs.readFileSync(path.join(src,f),'utf8').split('\n').entries()){
    const l=raw.trimEnd(), at=`${f}:${i+1}`; if(!l)continue;
    if(l.startsWith('@ ')){const id=l.slice(2); if(guides[id])errs.push(at+' second guide for '+id); g=guides[id]={before:[],works:[],passages:[],debate:[],after:[],again:[],src:[]}; continue}
    const key=KEYS[l[0]], v=l.slice(2).trim(); if(!g||!key||l[1]!==':'){errs.push(at+' unparsed: '+l.slice(0,40));continue}
    if(key==='passages'){const [q,c]=v.split(' || '); if(!c)errs.push(at+' passage without a comment'); g.passages.push({q:q.replaceAll(' / ','\n'),c}); if(/[—–]/.test(c))errs.push(at+' has a dash')}
    else { if(/[—–]/.test(v))errs.push(at+' has a dash'); if(key==='src'){const [t,u]=v.split(' | '); if(!u)errs.push(at+' source without a link'); g.src.push({t,u})} else g[key].push(v) }
  }}
for(const x of library)if(x.kind==='read'||x.kind==='out'){const g=guides[x.id]; if(!g){errs.push('no guide for '+x.id);continue}
  for(const k of Object.values(KEYS))if(!g[k].length&&!(k==='passages'&&x.kind==='out'))errs.push(`guide ${x.id} has no ${k}`);
  if(x.kind==='read'){const t=plain(JSON.parse(fs.readFileSync(path.join(root,'content/readings',x.id+'.json'))).paras.join(' ')); for(const p of g.passages)if(!t.includes(plain(p.q)))errs.push(`guide ${x.id} misquotes: ${p.q}`)}}
for(const id in guides)if(!lib.has(id))errs.push('guide for unknown item '+id);
const w=(f,d)=>fs.writeFileSync(path.join(root,'content',f),JSON.stringify(d));
paths.sort((a,b)=>a.n-b.n); w('course.json',{paths,lessons}); w('library.json',library); w('challenges.json',challenges); w('mirror.json',mirror); w('guides.json',guides);
// The connector is public, so it gets the course and never the Mirror page.
const readings=Object.fromEntries(library.filter(x=>x.kind==='read').map(x=>[x.id,JSON.parse(fs.readFileSync(path.join(root,'content/readings',x.id+'.json')))]));
fs.mkdirSync(path.join(root,'mcp/generated'),{recursive:true}); fs.writeFileSync(path.join(root,'mcp/generated/content.json'),JSON.stringify({paths,lessons,library,challenges,readings,guides}));
console.log(`${paths.length} paths, ${lessons.length} lessons, ${lessons.reduce((n,l)=>n+l.q.length,0)} questions, ${library.length} library items, ${challenges.length} challenges, ${Object.keys(guides).length} reading guides`); if(errs.length){console.log(errs.join('\n'));process.exit(1)}
