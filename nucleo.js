// Dados, contas e pecas de tela usadas por todas as paginas
export const DEMO=!!document.documentElement.dataset.demo;
export const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const nf=new Intl.NumberFormat('pt-BR');export const num=n=>nf.format(Math.round(n));
export const pct=(a,b,d=1)=>b?(100*a/b).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d})+'%':'–';
export const dt=s=>s?s.split('-').reverse().join('/'):'–';
export const sem=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const min=new Set(['de','da','do','das','dos','e']);
export const nome=s=>String(s).toLowerCase().replace(/[^\s\-/.(]+/g,(w,i)=>i&&min.has(w)?w:/^(i{1,3}|iv|emef|emeif|eeef|eeefm|eem|eeem|cmei|ufpb|ufcg|ifpb|sesi|senai|sesc|psf|ubs|ciep|cras)$/.test(w)?w.toUpperCase():w[0].toUpperCase()+w.slice(1));
const cache={};export const ler=p=>cache[p]??=fetch('dados/'+p).then(r=>{if(!r.ok)throw Error('Não achei '+p);return r.json()}).catch(e=>{delete cache[p];throw e});
export const B=await ler('base.json');
export const CARGO={pre:'Presidente',gov:'Governador',sen:'Senador',df:'Deputado federal',de:'Deputado estadual',pref:'Prefeito',ver:'Vereador'};
export const EL=Object.fromEntries(B.eleicoes.map(r=>[r.k,r]));
export const rot=r=>`${CARGO[r.cargo]} ${r.ano}${r.supl?' (suplementar)':r.turno==2?', 2º turno':['pre','gov','pref'].includes(r.cargo)?', 1º turno':''}`;
export const LOCALCG=r=>r.cargo=='pref'||r.cargo=='ver';
export const REG=[...new Set(B.mun.map(m=>m.r))].sort();
export const ZON=[...new Set(B.u.map(u=>u[1]))].sort((a,b)=>a-b);
export const ORD=B.mun.map((m,i)=>i).sort((a,b)=>B.mun[a].n.localeCompare(B.mun[b].n,'pt'));
export const zmun=z=>B.u.filter(u=>u[1]==z).map(u=>B.mun[u[0]].n);
export const unid=(a={})=>B.u.map((u,i)=>i).filter(i=>{const[m,z]=B.u[i];return(a.m==null||a.m==m)&&(a.z==null||a.z==z)&&(!a.r||B.mun[m].r==a.r)});
export const em=a=>(a.m!=null?'em ':'na ')+nomeArea(a).replace(/^Região/,'região');
export const nomeArea=a=>(a.m!=null?B.mun[a.m].n:a.r?'Região de '+a.r:'Paraíba')+(a.z!=null?`, zona ${a.z}`:'');
// p: 0 aptos 1 compareceu 2 absteve 3 validos 4 brancos 5 nulos 6 legenda 7 anulados
export function soma(e,us){const s=new Set(us),p=[0,0,0,0,0,0,0,0];for(const u of us){const x=e.p[u];if(x)x.forEach((v,i)=>p[i]+=v)}
 const c=[];e.c.forEach((x,i)=>{let v=0;for(let j=0;j<x.u.length;j+=2)if(s.has(x.u[j]))v+=x.u[j+1];if(v)c.push([i,v])});c.sort((a,b)=>b[1]-a[1]);return{p,c}}
export function porMun(e,k){const g=new Map();B.u.forEach((u,i)=>{const x=k=='z'?u[1]:k=='r'?B.mun[u[0]].r:u[0];if(!g.has(x))g.set(x,{p:[0,0,0,0,0,0,0,0],c:new Map(),us:[]});const o=g.get(x);o.us.push(i);e.p[i]?.forEach((v,j)=>o.p[j]+=v)});
 const de=B.u.map(u=>g.get(k=='z'?u[1]:k=='r'?B.mun[u[0]].r:u[0]));
 e.c.forEach((x,i)=>{for(let j=0;j<x.u.length;j+=2){const o=de[x.u[j]];o.c.set(i,(o.c.get(i)||0)+x.u[j+1])}});
 for(const o of g.values()){o.top=[...o.c].sort((a,b)=>b[1]-a[1])}return g}
export const valido=(e,l)=>l.filter(([i])=>!e.c[i].inv);
export const CINZA='#AEB9B7';
// azul so para o PL e vermelho so para o PT; os demais partidos usam cores sem essa associacao
export function cores(ps){const o={},t=ps.slice(0,3);if(t.includes('PL'))o.PL='#257de0';if(t.includes('PT'))o.PT='#ec4647';const l=t.includes('PT')?['#f2a600','#6a4ce2']:['#00b894','#f2a600','#6a4ce2'];for(const p of t)o[p]??=l.shift();return p=>o[p]||CINZA}
const R0=[222,238,234],R1=[8,82,76];export const rampa=t=>{t=Math.max(0,Math.min(1,t));return`rgb(${R0.map((a,i)=>Math.round(a+(R1[i]-a)*t))})`};
export function escala(vs){const o=vs.filter(v=>v!=null&&isFinite(v)).sort((a,b)=>a-b);if(!o.length)return{c:()=>'#E6EBEA',a:0,b:1};const a=o[Math.floor(o.length*.03)],b=o[Math.ceil(o.length*.97)-1]||a+1;return{a,b,c:v=>v==null||!isFinite(v)?'#E6EBEA':rampa(b>a?(v-a)/(b-a):.5)}}
export const legR=(e,f)=>`<div class="leg"><span>${f(e.a)} ou menos</span><span class="r" style="background:linear-gradient(90deg,${rampa(0)},${rampa(1)})"></span><span>${f(e.b)} ou mais</span></div>`;
export const xy=(la,lo)=>{const p=B.proj;return[(lo-p.x0)*p.k*p.s,(p.y0-la)*p.s]};
export function mapa({cor,dica,area={},pontos=[]}){let vb=[0,0,...B.vb];const ms=area.m!=null?[area.m]:area.r||area.z!=null?[...new Set(unid(area).map(u=>B.u[u][0]))]:null;
 if(ms){const b=ms.map(m=>B.mun[m].b),x=Math.min(...b.map(q=>q[0])),y=Math.min(...b.map(q=>q[1])),X=Math.max(...b.map(q=>q[2])),Y=Math.max(...b.map(q=>q[3])),g=Math.max(X-x,Y-y)*.06;vb=[x-g,y-g,X-x+2*g,Y-y+2*g]}
 const s=ms&&new Set(ms),k=Math.max(vb[2]/900,vb[3]/560);
 return`<svg class="mapa" viewBox="${vb.join(' ')}" role="img" aria-label="Mapa da Paraíba por município. Os valores estão na tabela desta página.">${B.mun.map((m,i)=>`<path d="${m.d}" data-m="${i}" data-dica="${esc(dica(i))}" fill="${pontos.length&&s?.has(i)?'#EDF3F1':cor(i)}" class="${s&&!s.has(i)?'fora':''}${area.m==i?' sel':''}"/>`).join('')}${pontos.map(p=>`<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="${(p.r*k).toFixed(3)}" fill="${p.c}" fill-opacity=".88" data-dica="${esc(p.d)}"/>`).join('')}</svg>`}
export const barra=(n,v,t,c,tot,mark)=>`<div class="bar"><span class="n">${n}</span><span class="v">${t}</span><span class="f"><i style="width:${Math.max(0,Math.min(100,100*v/tot))}%;background:${c}"></i>${mark!=null?`<u style="left:${Math.min(100,100*mark/tot)}%"></u>`:''}</span></div>`;
let tabN=0;const TB={};
// col: {t,v:linha=>valor de ordenacao,h:linha=>html,d:numero a direita}
export function tabela(cols,rows,{ord=0,desc=true,max=300,csv}={}){const id='t'+ ++tabN;TB[id]={cols,rows,ord,desc,max,csv};return`<div class="tb" id="${id}" tabindex="0" role="region" aria-label="${esc(csv||'Tabela')}">${corpoT(id)}</div>`}
function corpoT(id){const{cols,rows,ord,desc,max}=TB[id],f=cols[ord].v,o=[...rows].sort((a,b)=>{const x=f(a),y=f(b),r=typeof x=='string'?x.localeCompare(y,'pt'):(x??-1e18)-(y??-1e18);return desc?-r:r});
 return`<table><thead><tr>${cols.map((c,i)=>`<th scope="col" class="${c.d?'d':''}"${i==ord?` aria-sort="${desc?'descending':'ascending'}"`:''}><button data-ord="${id}|${i}">${c.t}${i==ord?(desc?' ↓':' ↑'):''}</button></th>`).join('')}</tr></thead><tbody>${o.slice(0,max).map(r=>`<tr>${cols.map(c=>`<td class="${c.d?'d':''}">${c.h?c.h(r):esc(c.v(r))}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${cols.length}">Nenhum resultado com estes filtros.</td></tr>`}</tbody></table>${o.length>max?`<p style="padding:12px 18px"><button data-mais="${id}">Mostrar todas as ${num(o.length)} linhas</button></p>`:''}`}
export const botCSV=h=>{const id=/id="(t\d+)"/.exec(h)[1];return`<button data-csv="${id}">Baixar tabela (CSV)</button>`};
export function baixar(n,linhas){const seg=x=>{x=String(x??'').replace('.',(typeof x=='number')?',':'.');if(/^[=+\-@\t]/.test(x)&&!/^-?[\d.,]+$/.test(x))x="'"+x;return'"'+x.replace(/"/g,'""')+'"'};const b=new Blob(['\ufeff'+linhas.map(l=>l.map(seg).join(';')).join('\r\n')],{type:'text/csv'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=sem(n).replace(/[^a-z0-9]+/g,'-')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}
document.addEventListener('click',e=>{const o=e.target.closest('[data-ord]');if(o){const[id,i]=o.dataset.ord.split('|'),t=TB[id];if(t.ord==i)t.desc=!t.desc;else{t.ord=+i;t.desc=!!t.cols[i].d}$('#'+id).innerHTML=corpoT(id);$(`[data-ord="${id}|${i}"]`)?.focus();return}
 const m=e.target.closest('[data-mais]');if(m){TB[m.dataset.mais].max=1e9;$('#'+m.dataset.mais).innerHTML=corpoT(m.dataset.mais);return}
 const c=e.target.closest('[data-csv]');if(c){const t=TB[c.dataset.csv];baixar(t.csv||'tabela',[t.cols.map(x=>x.t),...t.rows.map(r=>t.cols.map(x=>x.x?x.x(r):x.v(r)))])}});
const D=$('#dica');function mostra(e){const t=e.target.closest?.('[data-dica]');if(!t){D.hidden=true;return}D.innerHTML=t.dataset.dica.split('\n').map((l,i)=>i?esc(l):`<b>${esc(l)}</b>`).join('<br>').replace('</b><br>','</b>');D.hidden=false;const w=D.offsetWidth,h=D.offsetHeight;D.style.left=Math.max(6,Math.min(innerWidth-w-8,e.clientX+14))+'px';D.style.top=(e.clientY+h+24>innerHeight?e.clientY-h-12:e.clientY+16)+'px'}
document.addEventListener('pointermove',mostra);document.addEventListener('pointerdown',mostra);document.addEventListener('scroll',()=>D.hidden=true,true);
export const ops=(l,s)=>l.map(([v,t])=>`<option value="${esc(v)}"${String(v)==String(s??'')?' selected':''}>${esc(t)}</option>`).join('');
export const selMun=(s,v='Todos')=>ops([...(v?[['',v]]:[]),...ORD.map(i=>[i,B.mun[i].n])],s);
