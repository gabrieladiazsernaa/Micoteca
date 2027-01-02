{
/* ---------- utilidades ---------- */
const NOMBRE="Guzmán";
const $=id=>document.getElementById(id);
const P=typeof PH!=="undefined"?PH:{};
let UID=0;
function shade(h,p){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=p<0?0:255,q=Math.abs(p);r=Math.round((t-r)*q+r);g=Math.round((t-g)*q+g);b=Math.round((t-b)*q+b);return"#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
const nm1=s=>s.n.split(",")[0];

function ilus(s,o={}){
 const u="i"+(++UID),[a,b,g]=s.col,st='stroke="rgba(8,6,4,.5)" stroke-width=".6"';
 const C=`url(#${u}c)`,T=`url(#${u}s)`,U=`url(#${u}u)`;
 const gl=(cx,y,rx,n)=>{let l="";for(let k=1;k<n;k++){const x=cx-rx+2*rx*k/n;l+=`<path d="M${cx} ${y+3.2} L${x.toFixed(1)} ${y+.4}" stroke="${shade(g,-.35)}" stroke-width=".35"/>`}return`<ellipse cx="${cx}" cy="${y+1.6}" rx="${rx}" ry="2.6" fill="${U}"/>${l}`};
 let x="";
 switch(s.sh){
 case"boleto":x=`<path d="M37 56 Q30 84 39 91 L61 91 Q70 84 63 56Z" fill="${T}" ${st}/><path d="M40 64 Q50 62 60 64 M39 70 Q50 68 61 70" stroke="${shade(b,-.25)}" stroke-width=".5" fill="none" opacity=".7"/><path d="M14 57 Q50 64 86 57 Q50 69 14 57Z" fill="${g}" opacity=".9"/><path d="M12 58 Q13 21 50 18 Q87 21 88 58 Q50 64 12 58Z" fill="${C}" ${st}/>`;break;
 case"amanita":x=`<path d="M45.5 48 L43.5 88 L56.5 88 L54.5 48Z" fill="${T}" ${st}/><path d="M35 92 Q38 78 50 80 Q62 78 65 92Z" fill="#ece6d4" ${st}/><path d="M39 60 Q50 66 61 60 Q58 56 50 57 Q42 56 39 60Z" fill="${shade(b,.1)}" ${st}/>${gl(50,49,35,16)}<path d="M14 50 Q17 13 50 11 Q83 13 86 50 Q50 54 14 50Z" fill="${C}" ${st}/>${s.dots?'<g fill="#f4efe2" stroke="rgba(0,0,0,.25)" stroke-width=".4"><ellipse cx="33" cy="31" rx="3.6" ry="2.6"/><ellipse cx="51" cy="20" rx="4" ry="2.8"/><ellipse cx="68" cy="33" rx="3.6" ry="2.6"/><ellipse cx="49" cy="39" rx="2.8" ry="2"/><ellipse cx="76" cy="44" rx="2.4" ry="1.6"/><ellipse cx="24" cy="43" rx="2.4" ry="1.6"/><ellipse cx="41" cy="27" rx="2" ry="1.4"/><ellipse cx="60" cy="25" rx="2" ry="1.4"/></g>':""}`;break;
 case"lamina":x=`<path d="M45 50 L43 90 L57 90 L55 50Z" fill="${T}" ${st}/>${gl(50,50,35,18)}<path d="M14 52 Q17 17 50 15 Q83 17 86 52 Q50 56 14 52Z" fill="${C}" ${st}/>${s.sc?'<g fill="#6b3524" opacity=".75"><circle cx="38" cy="33" r="2.4"/><circle cx="55" cy="27" r="2.6"/><circle cx="66" cy="39" r="2.2"/><circle cx="46" cy="42" r="1.8"/><circle cx="30" cy="44" r="1.6"/><circle cx="72" cy="47" r="1.4"/></g>':""}`;break;
 case"embudo":x=`<path d="M44 56 Q42 76 42 90 L58 90 Q58 76 56 56Z" fill="${T}" ${st}/><path d="M12 30 Q50 44 88 30 Q78 52 56 60 L44 60 Q22 52 12 30Z" fill="${U}" ${st}/><path d="M20 36 Q46 50 46 58 M30 40 Q48 50 48 58 M80 36 Q54 50 54 58 M70 40 Q52 50 52 58 M50 42 V58" stroke="${shade(g,-.3)}" stroke-width=".5" fill="none"/><ellipse cx="50" cy="30" rx="38" ry="9" fill="${C}" ${st}/><ellipse cx="50" cy="31" rx="18" ry="4" fill="#000" opacity=".18"/>`;break;
 case"parasol":x=`<path d="M47.5 34 L45.5 90 L54.5 90 L52.5 34Z" fill="${T}" ${st}/><path d="M46 46 l8 -2 M46 58 l8 -2 M46 70 l8 -2 M46 80 l8 -2" stroke="#7a5a3a" stroke-width="1"/><path d="M42 54 Q50 58 58 54 Q56 50 50 51 Q44 50 42 54Z" fill="#efe8d6" ${st}/>${gl(50,35,42,22)}<path d="M6 36 Q20 19 50 15 Q80 19 94 36 Q50 40 6 36Z" fill="${C}" ${st}/><circle cx="50" cy="19" r="5" fill="#6a4a2c"/><g fill="#6a4a2c" opacity=".85"><ellipse cx="30" cy="27" rx="2.4" ry="1.4"/><ellipse cx="70" cy="27" rx="2.4" ry="1.4"/><ellipse cx="18" cy="33" rx="2" ry="1.1"/><ellipse cx="82" cy="33" rx="2" ry="1.1"/><ellipse cx="40" cy="30" rx="2" ry="1.2"/><ellipse cx="60" cy="30" rx="2" ry="1.2"/><ellipse cx="50" cy="27" rx="1.8" ry="1"/><ellipse cx="26" cy="32" rx="1.6" ry=".9"/><ellipse cx="74" cy="32" rx="1.6" ry=".9"/></g>`;break;
 case"morilla":x=`<path d="M41 62 Q40 78 39 90 L61 90 Q60 78 59 62Z" fill="${T}" ${st}/><path d="M29 64 Q24 30 50 9 Q76 30 71 64 Q50 68 29 64Z" fill="${C}" ${st}/><g fill="${shade(g,-.25)}" opacity=".85">${[[42,20],[54,19],[37,31],[49,30],[61,31],[33,43],[45,42],[57,42],[67,44],[34,55],[46,54],[58,54],[66,56]].map(([cx,cy])=>`<ellipse cx="${cx}" cy="${cy}" rx="4" ry="4.6"/>`).join("")}</g>`;break;
 case"cerebro":x=`<path d="M42 60 Q41 76 40 90 L60 90 Q59 76 58 60Z" fill="${T}" ${st}/><path d="M24 62 Q13 44 26 30 Q30 13 48 17 Q63 7 73 24 Q89 32 78 50 Q83 64 64 64Z" fill="${C}" ${st}/><path d="M30 40 Q40 30 48 42 T66 38 M34 54 Q46 47 56 56 T74 50 M40 26 Q50 33 60 24 M28 50 Q32 44 38 48" stroke="${shade(a,-.5)}" stroke-width="2" fill="none" stroke-linecap="round"/>`;break;
 case"ostra":x=`<rect x="2" y="0" width="18" height="96" fill="#3e3024"/><path d="M5 0 V96 M12 0 V96 M17 0 V96" stroke="#2a2018" stroke-width=".8"/><path d="M18 28 Q60 6 90 30 Q72 50 20 44Z" fill="${C}" ${st}/><path d="M20 44 Q58 46 82 34 M20 44 Q50 42 70 38" stroke="${shade(g,-.2)}" stroke-width=".5" fill="none"/><path d="M18 58 Q56 38 82 58 Q64 74 20 70Z" fill="${C}" ${st} opacity=".92"/>`;break;
 case"trompeta":x=`<path d="M40 90 Q45 60 29 21 Q50 30 71 21 Q55 60 60 90Z" fill="${C}" ${st}/><path d="M38 40 Q44 60 44 88 M62 40 Q56 60 56 88" stroke="${shade(a,-.5)}" stroke-width=".7" fill="none"/><ellipse cx="50" cy="21" rx="21" ry="6" fill="#0b0b0b" ${st}/><ellipse cx="50" cy="22" rx="14" ry="3.4" fill="#000"/>`;break;
 case"huso":x=`<path d="M46 70 L45 90 L55 90 L54 70Z" fill="${T}" ${st}/><path d="M34 72 Q29 28 50 9 Q71 28 66 72Z" fill="${C}" ${st}/><path d="M34 72 Q50 77 66 72 L64 65 Q50 69 36 65Z" fill="${g}" opacity=".9"/><g stroke="${shade(a,-.3)}" stroke-width="1.2" stroke-linecap="round" opacity=".7"><path d="M42 28 l4 3 M56 24 l-3 4 M40 44 l5 2 M60 42 l-5 2 M48 54 l4 2 M44 36 l3 2 M57 34 l-3 2 M52 46 l3 1"/></g>`;break;
 case"pincho":x=`<path d="M44 52 L42 90 L58 90 L56 52Z" fill="${T}" ${st}/><g stroke="${shade(g,-.15)}" stroke-width="1.1" stroke-linecap="round">${Array.from({length:26},(_,k)=>{const xx=17+k*2.6;return`<path d="M${xx.toFixed(1)} 51 v${(3+((k*7)%4)).toFixed(0)}"/>`}).join("")}</g><path d="M14 52 Q17 17 50 15 Q83 17 86 52 Q50 56 14 52Z" fill="${C}" ${st}/>`;break;
 case"repisa":x=`<rect x="0" y="0" width="22" height="96" fill="#3e3024"/><path d="M4 0 V96 M12 0 V96 M18 0 V96" stroke="#2a2018" stroke-width=".8"/><path d="M20 30 Q70 16 93 40 Q87 58 20 56Z" fill="${C}" ${st}/><path d="M26 36 Q62 26 86 42 M28 44 Q62 36 88 48" stroke="${shade(a,.3)}" stroke-width="1.4" fill="none" opacity=".5"/><path d="M22 56 Q60 60 91 44" stroke="${g}" stroke-width="3" fill="none"/>`;break;
 case"trufa":x=`<path d="M0 74 Q50 64 100 74 V100 H0Z" fill="#3a2a1c"/><circle cx="50" cy="68" r="24" fill="${C}" ${st}/>${Array.from({length:22},(_,k)=>{const an=k*2.4,r=6+(k*5)%17;return`<path d="M${(50+Math.cos(an)*r).toFixed(1)} ${(68+Math.sin(an)*r).toFixed(1)} l1.6 -2.6 l1.6 2.6Z" fill="${shade(a,.18)}"/>`}).join("")}<path d="M72 50 Q78 44 86 46" stroke="#6a8a4a" stroke-width="1.6" fill="none"/>`;break;
 case"oreja":x=`<rect x="0" y="0" width="20" height="96" fill="#3e3024"/><path d="M4 0 V96 M12 0 V96" stroke="#2a2018" stroke-width=".8"/><path d="M20 30 Q56 7 77 30 Q89 53 66 67 Q48 77 22 63Z" fill="${C}" ${st}/><path d="M32 40 Q52 26 66 42 Q62 58 40 56 M40 34 Q56 32 62 46" stroke="${shade(a,-.45)}" stroke-width="1.4" fill="none"/>`;break;
 }
 const bg=o.bg===false?"":`<rect width="100" height="100" fill="url(#${u}b)"/>`;
 const gr=`<ellipse cx="50" cy="92" rx="36" ry="4" fill="#000" opacity=".4"/><path d="M0 92 Q20 88 34 91 Q50 87 66 91 Q82 88 100 92 V100 H0Z" fill="#26361f"/><path d="M8 93 q3 -6 5 0 M84 93 q3 -7 5 0 M72 94 q2 -4 4 0 M20 95 q2 -4 4 0" stroke="#4c6b37" stroke-width="1.2" fill="none"/><path d="M60 96 q6 -4 12 0 q-6 3 -12 0Z M18 97 q5 -3 10 0 q-5 2 -10 0Z" fill="#6a4524" opacity=".8"/>`;
 return`<svg viewBox="0 0 100 100" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${u}c" cx="36%" cy="28%" r="78%"><stop offset="0" stop-color="${shade(a,.38)}"/><stop offset=".55" stop-color="${a}"/><stop offset="1" stop-color="${shade(a,-.5)}"/></radialGradient><linearGradient id="${u}s" x1="0" x2="1"><stop offset="0" stop-color="${shade(b,-.4)}"/><stop offset=".42" stop-color="${shade(b,.15)}"/><stop offset="1" stop-color="${shade(b,-.45)}"/></linearGradient><linearGradient id="${u}u" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${shade(g,-.5)}"/><stop offset="1" stop-color="${shade(g,.05)}"/></linearGradient><radialGradient id="${u}b" cx="50%" cy="38%" r="72%"><stop offset="0" stop-color="#f4f7f2"/><stop offset="1" stop-color="#d3e0cf"/></radialGradient></defs>${bg}${gr}${x}</svg>`;
}

/* imágenes: foto propia > foto de Wikimedia > ilustración */
let items=[],sal=[],colS=null;const SK="micoteca-salidas";
function miFoto(id){const f=items.filter(x=>x.idCat===id&&x.foto&&x.foto.startsWith("data:image/")).sort((a,b)=>(b.t||0)-(a.t||0))[0];return f?f.foto:null}
function img(s,o={}){
 const m=miFoto(s.id),al=o.dec?"":esc(nm1(s));if(m)return`<img src="${esc(m)}" alt="${o.dec?"":"Tu foto de "+al}" loading="lazy">`;
 if(P[s.id]&&!o.dib)return`<img src="${P[s.id].f}" alt="${al}" loading="lazy" decoding="async">`;
 return ilus(s);
}
function credito(s){if(miFoto(s.id))return"Tu foto";const p=P[s.id];return p?`Foto: ${esc(p.a)} · ${esc(p.l)} · <a href="${esc(p.u)}" style="color:inherit">${/inaturalist/.test(p.u)?"iNaturalist":"Wikimedia Commons"}</a>`:"Ilustración"}
const tagL=k=>`<span class="tag" style="background:${LGL[k][1]}">${LGL[k][0]}</span>`;
const difD=n=>`<span class="dots" title="Dificultad: ${DIF[n]}">${[1,2,3].map(i=>`<i class="${i<=n?"f":""}"></i>`).join("")}</span>`;
const mesAct=new Date().getMonth()+1;

/* ---------- inicio ---------- */
const TILES=[
 ["catalogo","Catálogo",`${S.length} especies con ficha completa`,"boletus"],
 ["identificar","Identificar","Por sus rasgos o con una foto","caesarea"],
 ["consulta","Pregunta y busca","En la app y en la web","rebozuelo"],
 ["claves","Clave paso a paso","Llega a la especie respondiendo preguntas","niscalo"],
 ["comparador","Gemelas","Las confusiones peligrosas, cara a cara","amuscaria"],
 ["esporada","Esporada","El color que delata a cada seta","parasol"],
 ["glosario","Glosario","Volva, himenio, micorriza…","phalloides"],
 ["mapa","Mapa","Dónde sale cada especie","pinophilus"],
 ["temporada","Temporada","¿Habrá setas? Previsión y calendario","colmenilla"],
 ["recetas","Recetas","Cocinar y conservar","perretxiko"],
 ["biblioteca","Mi biblioteca","Tus hallazgos con foto","aereus"],
 ["diario","Diario","Tus salidas al monte","trompeta"],
 ["logros","Logros","Tus insignias y tu álbum","trufa"],
 ["test","Test","Preguntas por niveles y temas","lengua"],
 ["seguridad","Normas y seguridad","Intoxicaciones, permisos y kilos","verna"]
];
const GRP={todo:["Todo",null],aprender:["Aprender",["catalogo","claves","comparador","esporada","glosario","test"]],monte:["Al monte",["identificar","consulta","mapa","temporada","seguridad"]],casa:["En casa",["recetas","biblioteca","diario","logros"]]};
let tG="todo";
const semana=()=>{const d=new Date(),s=new Date(d.getFullYear(),0,1);return Math.floor(((d-s)/864e5+s.getDay())/7)};
function enTemp(){return S.filter(s=>s.m.includes(mesAct)&&isPen(s)&&(P[s.id]||miFoto(s.id)))}
function pintaInicio(){
 const ahora=S.filter(s=>s.m.includes(mesAct)&&isPen(s));
 const com=ahora.filter(s=>["exc","com"].includes(s.e)).length;
 const hr=new Date().getHours();$("hola").textContent=(hr>=6&&hr<14?"Buenos días":hr>=6&&hr<21?"Buenas tardes":"Buenas noches")+", "+NOMBRE;
 $("mesPill").textContent=`Inspírate: ${MESL[mesAct-1]} en el monte`;
 const tc=[...enTemp()].sort((x,y)=>(["exc","com"].includes(y.e))-(["exc","com"].includes(x.e)));
 $("cf").innerHTML=tc.map(s=>`<button class="cfc" data-id="${s.id}"><div class="ph">${img(s,{dec:1})}<b>${nm1(s)}</b></div><small class="glass">${ED[s.e][0]} · ${MESL[s.m[0]-1].slice(0,3)}–${MESL[s.m[s.m.length-1]-1].slice(0,3)}</small></button>`).join("");
 $("cfd").innerHTML=tc.map(()=>"<i></i>").join("");
 requestAnimationFrame(()=>{const el=$("cf"),c=el.children;if(c.length>1&&!el.dataset.ini){el.dataset.ini=1;el.scrollLeft=c[1].offsetLeft-(el.clientWidth-c[1].clientWidth)/2}cfUp()});
 const sem=tc.length?tc[semana()%tc.length]:BY.boletus;
 $("wk").textContent=`Cambia cada lunes`;
 $("sem").innerHTML=`<button class="sem" data-id="${sem.id}">${img(sem)}<div class="tp"><span class="glass">${ED[sem.e][0]}</span><span class="glass">${DIF[X2[sem.id][2]]}</span></div><div class="bt"><b>${nm1(sem)}</b><span>${X2[sem.id][4]}</span></div></button>`;
 $("now").innerHTML=`<div><b>${ahora.length}</b><span>en temporada en la península</span></div><div><b>${com}</b><span>comestibles este mes</span></div><div><b>${encontradas().size}<small style="font-size:15px;color:var(--mut)">/${S.length}</small></b><span>en tu álbum</span></div>`;
 const extra={temporada:`${ahora.length} ahora`,biblioteca:items.length?`${items.length} hallazgos`:"",diario:sal.length?`${sal.length} salidas`:"",logros:`${encontradas().size}/${S.length}`,catalogo:`${S.length} especies`,glosario:`${GL.length} términos`,test:"9 temas"};
 $("tf").innerHTML=Object.entries(GRP).map(([k,[t]])=>`<button class="chip ${tG===k?"on":""}" data-g="${k}">${t}</button>`).join("");
 $("tiles").innerHTML=TILES.map(([h,t,d,sp])=>`<a class="tile ${GRP[tG][1]&&!GRP[tG][1].includes(h)?"hide":""}" href="#${h}">${img(BY[sp],{dec:1})}${extra[h]?`<em class="glass">${extra[h]}</em>`:""}<span class="ar glass"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span><div class="tx"><b>${t}</b><small>${d}</small></div></a>`).join("");
 const nb=$("newsBox");const NW=typeof NEWS!=="undefined"?NEWS:[];nb.hidden=!NW.length;
 if(NW.length)nb.innerHTML=`<div class="sh"><h3>Novedades del <em>mundo micológico</em></h3></div><div class="news">${NW.slice(0,4).map(n=>{const inner=`<small>${esc(n.fecha||"")}</small><b>${esc(n.t)}</b>${esc(n.x||"")}`;return /^https:\/\//.test(n.url||"")?`<a href="${esc(n.url)}">${inner}</a>`:`<div>${inner}</div>`}).join("")}</div>`;
 const fa=typeof ACT!=="undefined"&&ACT.fecha?new Date(ACT.fecha+"T12:00"):null;
 $("upd").textContent=(fa?`Contenido revisado el ${fa.toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"})}. `:"")+"Las especies de temporada, la especie de la semana, el mapa y el test del mes cambian solos con la fecha.";
}
function cfUp(){const el=$("cf");if(!el)return;const mid=el.scrollLeft+el.clientWidth/2;let best=0,bd=1e9;[...el.children].forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.clientWidth/2-mid);if(d<bd){bd=d;best=i}});[...el.children].forEach((c,i)=>c.classList.toggle("on",i===best));[...$("cfd").children].forEach((d,i)=>d.classList.toggle("on",i===best))}
$("hs").onsubmit=e=>{e.preventDefault();const v=$("hq").value.trim();if(!v)return;$("hq").blur();
 const n=norm(v);const hay=S.some(s=>norm(s.n+" "+s.c).includes(n));
 if(hay){$("q").value=v;fQ=n;fR="all";fC="";fE="";location.hash="catalogo";pintaGeo();$("fEd").querySelectorAll("button").forEach((x,i)=>x.classList.toggle("on",i===0));pinta()}
 else{$("cq").value=v;location.hash="consulta";busca()}};
$("cf").addEventListener("scroll",()=>requestAnimationFrame(cfUp),{passive:true});
$("cf").onclick=e=>{const b=e.target.closest(".cfc");if(b)ficha(b.dataset.id)};
$("sem").onclick=e=>{const b=e.target.closest(".sem");if(b)ficha(b.dataset.id)};
$("tf").onclick=e=>{const b=e.target.closest("button");if(!b)return;tG=b.dataset.g;$("tf").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));$("tiles").querySelectorAll(".tile").forEach(t=>{const h=t.getAttribute("href").slice(1);t.classList.toggle("hide",!!(GRP[tG][1]&&!GRP[tG][1].includes(h)))})};
{const hp=P.amuscaria;$("insImg").innerHTML=hp?`<img src="${hp.f}" alt="" fetchpriority="high">`:ilus(BY.amuscaria)}
/* ---------- catálogo ---------- */
let fE="",fQ="",fR="pen",fC="";
const norm=t=>t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const CONT=[["pen","Península Ibérica"],["Europa","Europa"],["Asia","Asia"],["África","África"],["América del Norte","América del Norte"],["América del Sur","América del Sur"],["Oceanía","Oceanía"],["all","Todo el mundo"]];
const isPen=s=>(GEO[s.id]||[]).some(c=>c==="España"||c==="Portugal"||c==="Andorra");
const inCont=(s,k)=>k==="all"||(k==="pen"?isPen(s):(GEO[s.id]||[]).some(c=>PAIS[c]===k));
function pintaGeo(){
 $("fGeo").innerHTML=CONT.map(([k,t])=>`<button class="chip ${fR===k?"on":""}" data-r="${k}">${t}<span class="n">${S.filter(s=>inCont(s,k)).length}</span></button>`).join("");
 const ps=fR==="pen"||fR==="all"?[]:[...new Set(S.flatMap(s=>(GEO[s.id]||[]).filter(c=>PAIS[c]===fR)))].sort((x,y)=>x.localeCompare(y,"es"));
 $("fPais").innerHTML=ps.length?`<button class="chip ${fC?"":"on"}" data-c="">Todos los países</button>`+ps.map(c=>`<button class="chip ${fC===c?"on":""}" data-c="${c}">${c}<span class="n">${S.filter(s=>(GEO[s.id]||[]).includes(c)).length}</span></button>`).join(""):"";
 $("fPais").hidden=!ps.length;
}
$("fGeo").onclick=e=>{const b=e.target.closest("button");if(!b)return;fR=b.dataset.r;fC="";pintaGeo();pinta()};
$("fPais").onclick=e=>{const b=e.target.closest("button");if(!b)return;fC=b.dataset.c;pintaGeo();pinta()};
$("fEd").innerHTML=`<button class="chip on" data-e="">Todas</button>`+Object.keys(ED).map(k=>`<button class="chip" data-e="${k}">${ED[k][0]}</button>`).join("")+`<button class="chip" data-e="now">En temporada</button>`;
$("fEd").onclick=e=>{const b=e.target.closest("button");if(!b)return;fE=b.dataset.e;$("fEd").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));pinta()};
$("q").oninput=e=>{fQ=norm(e.target.value);pinta()};
function pinta(){
 const l=S.filter(s=>inCont(s,fR)&&(!fC||(GEO[s.id]||[]).includes(fC))&&(!fE||(fE==="now"?s.m.includes(mesAct):s.e===fE))&&(!fQ||norm(s.n+" "+s.c).includes(fQ)));
 const rn=fC||CONT.find(c=>c[0]===fR)[1];
 $("cnt").textContent=`${l.length} especies · ${rn}`;
 $("lista").innerHTML=l.map(s=>`<button class="card" data-id="${s.id}"><div class="im">${img(s,{dec:1})}</div><div class="tg">${tag(s.e)}</div><div class="tx"><b>${nm1(s)}</b><span class="sci">${s.c}</span>${difD(X2[s.id][2])}</div></button>`).join("")||'<p class="it">Ninguna especie coincide.</p>';
}
$("lista").onclick=e=>{const b=e.target.closest(".card");if(b)ficha(b.dataset.id)};
pintaGeo();

/* ---------- ficha ---------- */
const dlg=$("dlg"),dc=$("dcont");let fTab=0;
function ficha(id,tab){
 const s=BY[id];if(!s)return;fTab=tab||0;
 const x=EX[id],z2=X2[id];
 dc.innerHTML=`<div class="fh">${img(s)}<button class="x glass" id="dx" aria-label="Cerrar">×</button><span class="cr">${credito(s)}</span></div>
 <div class="fb"><h3>${nm1(s)}</h3><span class="it">${s.c}${s.n.includes(",")?" · "+s.n.split(",").slice(1).join(",").trim():""}</span><br>${tag(s.e)}${tagL(z2[1])}<span class="tag o">${DIF[z2[2]]}</span>
 ${s.tox?`<div class="tox"><b>Toxicidad.</b> ${s.tox}</div>`:""}
 ${s.e==="tox"||s.e==="mor"?`<div class="sosF"><b>Si alguien la ha comido</b><div class="tl"><a href="tel:112">Llamar al 112<small>Emergencias</small></a><a href="tel:+34915620420">91 562 04 20<small>Toxicología 24 h</small></a></div>Guarda los restos (crudos o cocinados, en papel, no en plástico), apunta a qué hora se comió y quién comió. ${s.e==="mor"?"Ve a urgencias aunque los síntomas tarden horas o parezca que mejora: en las intoxicaciones graves es lo habitual.":"No esperes a ver si se pasa."}</div>`:""}
 <div class="sab"><b>Sabías que…</b> ${z2[4]}<br><small>${z2[3]}</small></div>
 <div class="seg" role="tablist"><button data-t="0">Identificación</button><button data-t="1">Ecología</button><button data-t="2">Cocina y salud</button></div>
 <div id="ft"></div></div>`;
 const T=[
 ()=>`<h4>Cómo reconocerla</h4><p>${s.ras}</p>
 <h4>Ficha técnica</h4><div class="kv"><div><small>Tamaño</small>${x[0]}</div><div><small>Olor</small>${x[1]}</div><div><small>Carne</small>${x[2]}</div><div><small>Esporada</small><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${SPO[x[4]][1]};border:1px solid #555;vertical-align:-1px"></span> ${SPO[x[4]][0]}</div></div>
 <h4>Con qué se puede confundir</h4><div class="conf">${s.conf.map(([k,t])=>{const r=ref(k);return r?`<button data-id="${r.id}"><div class="th">${img(r)}</div><span><b>${nm1(r)} <span class="it">${r.c}</span></b>${tag(r.e)}<br>${t}</span></button>`:`<div><span></span><span><b class="it">${k}</b>${t}</span></div>`}).join("")}</div>
 <p class="fbtn"><button class="btn" id="dcmp">Comparar con su gemela</button><button class="btn alt" id="dask">Buscar más información</button></p>`,
 ()=>`<h4>Hábitat</h4><p>${s.hab}</p>
 <div class="kv" style="margin-top:10px"><div><small>Árbol o sustrato</small>${x[3]}</div><div><small>Forma de vida</small>${NUTL[z2[0]]}</div></div>
 <h4>Temporada</h4><div class="months">${MES.map((m,i)=>`<div class="${s.m.includes(i+1)?"y":""} ${i+1===mesAct?"c":""}"><span></span>${m}</div>`).join("")}</div>
 <h4>Zonas conocidas</h4><p>${s.z.map(z=>z[2]).join(" · ")}</p>
 <p class="fbtn"><button class="btn" id="dmap">Ver en el mapa</button></p>`,
 ()=>`<h4>Comestibilidad</h4><p>${tag(s.e)} ${tagL(z2[1])}</p>
 <h4>Beneficios</h4><ul>${s.ben.map(i=>`<li>${i}</li>`).join("")}</ul>
 <h4>Inconvenientes</h4><ul>${s.con.map(i=>`<li>${i}</li>`).join("")}</ul>
 <h4>Usos</h4><ul>${s.uso.map(i=>`<li>${i}</li>`).join("")}</ul>
 ${REC.some(r=>r.sp.includes(id))?`<h4>Recetas</h4><p>${REC.filter(r=>r.sp.includes(id)).map(r=>`<button class="lk" data-r="${id}">${r.t}</button>`).join("")}</p>`:""}`
 ];
 function tabs(){
  dc.querySelectorAll(".seg button").forEach(b=>b.classList.toggle("on",+b.dataset.t===fTab));
  $("ft").innerHTML=T[fTab]();
  dc.querySelectorAll(".conf button").forEach(b=>b.onclick=()=>ficha(b.dataset.id));
  const g=s.conf.map(([k])=>ref(k)).find(Boolean);
  const bc=$("dcmp");if(bc){if(!g)bc.remove();else bc.onclick=()=>{dlg.close();compara(id,g.id);location.hash="comparador"}}
  const ba=$("dask");if(ba)ba.onclick=()=>{dlg.close();location.hash="consulta";$("cq").value=s.c;busca()};
  const bm=$("dmap");if(bm)bm.onclick=()=>{dlg.close();mapSel.value=id;location.hash="mapa";setTimeout(()=>dibujaPuntos(true),80)};
  dc.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{dlg.close();recF=b.dataset.r;pintaRec();location.hash="recetas"});
 }
 dc.querySelector(".seg").onclick=e=>{const b=e.target.closest("button");if(b){fTab=+b.dataset.t;tabs()}};
 tabs();
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
 $("dx").onclick=()=>dlg.close();
}
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});

/* ---------- pregunta y busca ---------- */
let sample=null,chat=[];
(async()=>{try{sample=await claude.use("sample");if(sample)$("aiBox").hidden=false}catch(e){}})();
const SYS=`Eres «el micólogo» de Micoteca, una guía de setas para un aficionado en España. Responde en español, claro y con rigor, como un micólogo experto y cercano. Sé concreto: rasgos para distinguir especies, hábitat, temporada, cocina, conservación, normativa general y toxicología. Frases cortas y, si ayuda, listas con guiones. Sin tablas.
Reglas que nunca rompes: no confirmes jamás que una seta concreta sea comestible a partir de una descripción o una foto; la identificación definitiva requiere el ejemplar en mano y, ante la duda, una sociedad micológica. Si alguien ha comido una seta y se encuentra mal o tiene dudas, que llame al 112 o al Servicio de Información Toxicológica (91 562 04 20) y guarde restos. Si no sabes algo, dilo.
Especies del catálogo: ${S.map(s=>s.c+" ("+nm1(s)+")").join(", ")}.`;
/* índice de contenido de la app */
const IDX=[
 ...S.map(s=>({t:nm1(s)+" · "+s.c,k:"Especie",x:s.ras,f:[s.n,s.c,s.ras,s.hab,s.ben.join(" "),s.con.join(" "),s.uso.join(" "),s.tox||"",EX[s.id].join(" "),X2[s.id][3],X2[s.id][4],ED[s.e][0],s.m.map(m=>MESL[m-1]).join(" ")].join(" "),go:()=>ficha(s.id)})),
 ...GL.map(([a,b])=>({t:a,k:"Glosario",x:b,f:a+" "+b,go:()=>{location.hash="glosario";$("gq").value=a.split(" (")[0];pintaGlo(a.split(" (")[0])}})),
 ...REC.map(r=>({t:r.t,k:"Receta",x:r.ti+" · "+r.sp.map(i=>nm1(BY[i])).join(", "),f:[r.t,r.ing.join(" "),r.p.join(" "),r.sp.map(i=>BY[i].n+" "+BY[i].c).join(" ")].join(" "),go:()=>{recF=r.sp[0];pintaRec();location.hash="recetas"}})),
 ...CONS.map(([t,d,p])=>({t:"Conservación: "+t,k:"Receta",x:d,f:[t,d,p.join(" "),"conservar guardar"].join(" "),go:()=>{location.hash="recetas"}})),
 ...SIND.map(x=>({t:"Síndrome "+x.n.toLowerCase(),k:"Seguridad",x:x.s,f:[x.n,x.s,"latencia "+x.l,x.t,"intoxicación síntomas",x.sp.map(i=>BY[i].n+" "+BY[i].c).join(" ")].join(" "),go:()=>{location.hash="seguridad"}})),
 {t:"Qué hacer ante una intoxicación",k:"Seguridad",x:"112 y Servicio de Información Toxicológica: 91 562 04 20.",f:"intoxicación urgencia emergencia teléfono 112 toxicología envenenamiento me encuentro mal síntomas",go:()=>{location.hash="seguridad"}},
 {t:"Permisos y kilos por comunidad",k:"Normativa",x:"Castilla y León, Aragón, Andalucía, Comunidad Valenciana, Cataluña, Madrid.",f:"normativa permiso permisos kilos ley multa micocyl castilla león aragón andalucía valencia cataluña madrid recolectar recoger",go:()=>{location.hash="seguridad";setTimeout(()=>$("v-normativa").scrollIntoView(),60)}},
 {t:"Qué sale ahora",k:"Temporada",x:"Previsión según lluvia y temperatura, y calendario de cada especie.",f:"temporada mes cuándo salen ahora calendario lluvia previsión "+MESL.join(" "),go:()=>{location.hash="temporada"}},
 {t:"Cómo hacer una esporada",k:"Esporada",x:"El color de las esporas ayuda a separar especies parecidas.",f:"esporada esporas color papel",go:()=>{location.hash="esporada"}}
].map(o=>({...o,n:norm(o.f)}));
const STOP=new Set("el la los las de del y o a en un una que como con por para se es son qué cómo cuál cuándo dónde sobre al lo mi su sus hay puedo".split(" "));
const TOP=[["Qué sale en "+MESL[mesAct-1],"boletus"],["La volva y las Amanitas","caesarea"],["Conservar setas","trompeta"],["Síntomas de intoxicación","phalloides"],["Níscalos","niscalo"],["Permisos y kilos","cardo"],["La esporada","agaricus"],["Trufas","trufa"]];
const ICO={Glosario:'<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M8 20a3 3 0 0 1 0-6h9"/>',Receta:'<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M9 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',Seguridad:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M12 8v5M12 16v.5"/>',Normativa:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7"/>',Temporada:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',Esporada:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/>'};
function sinT(){$("sug").innerHTML=`<div class="sh"><h3 style="margin:0">Temas <em>populares</em></h3></div><div class="topics">${TOP.map(([t,sp])=>`<button class="topic" data-q="${esc(t)}">${img(BY[sp])}<b>${esc(t)}</b></button>`).join("")}</div>`}
function busca(){
 const q=$("cq").value.trim();const box=$("sres");
 if(!q){box.innerHTML="";sinT();return}
 $("sug").innerHTML="";
 const ws=norm(q).split(/[^a-zñ0-9]+/).filter(w=>w.length>2&&!STOP.has(w));
 const r=IDX.map(o=>({o,sc:ws.reduce((s,w)=>s+(o.n.includes(w)?(norm(o.t).includes(w)?3:1):0),0)})).filter(x=>x.sc>0).sort((x,y)=>y.sc-x.sc).slice(0,8);
 const qe=encodeURIComponent(q+(/seta|hongo|amanita|boletus|lactarius|trufa/i.test(q)?"":" setas"));
 const th=o=>{if(o.k==="Especie"){const s=S.find(x=>o.t.endsWith(x.c));return`<div class="th">${s?img(s):""}</div>`}return`<div class="th ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICO[o.k]||ICO.Glosario}</svg></div>`};
 box.innerHTML=(r.length?`<div class="sr">${r.map((x,i)=>`<button data-i="${i}">${th(x.o)}<span><small>${x.o.k}</small><b>${esc(x.o.t)}</b>${esc(x.o.x).slice(0,110)}${x.o.x.length>110?"…":""}</span></button>`).join("")}</div>`:'<p class="it" style="margin-top:18px">No hay nada en la app sobre eso. Sigue buscando en la web:</p>')+
 `<div class="webc"><p>Buscar «${esc(q)}» en la web</p><div class="webg"><a href="https://www.google.com/search?q=${qe}"><i>G</i>Google</a><a href="https://www.google.com/search?tbm=isch&q=${qe}"><i>▣</i>Imágenes</a><a href="https://es.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}"><i>W</i>Wikipedia</a><a href="https://www.inaturalist.org/taxa/search?q=${encodeURIComponent(q)}"><i>iN</i>iNaturalist</a></div></div>`;
 box.querySelectorAll(".sr button").forEach(b=>b.onclick=()=>r[+b.dataset.i].o.go());
}
$("sug").onclick=e=>{const b=e.target.closest(".topic");if(b){$("cq").value=b.dataset.q;busca();$("cq").blur()}};
$("cform").onsubmit=e=>{e.preventDefault();busca();$("cq").blur()};
$("cq").oninput=()=>busca();
sinT();
function md(el,t){
 el.textContent="";let ul=null;
 t.split("\n").forEach(l=>{
  const li=/^\s*[-*•]\s+/.test(l);const tx=l.replace(/^\s*[-*•]\s+/,"").replace(/^#+\s*/,"");
  if(!tx.trim()){ul=null;return}
  const node=document.createElement(li?"li":"p");node.style.margin="0 0 6px";
  tx.split(/(\*\*[^*]+\*\*)/).forEach(p=>{if(/^\*\*[^*]+\*\*$/.test(p)){const b=document.createElement("b");b.textContent=p.slice(2,-2);node.append(b)}else node.append(p)});
  if(li){if(!ul){ul=document.createElement("ul");ul.style.cssText="margin:0 0 6px;padding-inline-start:20px";el.append(ul)}ul.append(node)}else{ul=null;el.append(node)}
 });
}
function burbuja(rol,t){const d=document.createElement("div");d.className="msg "+rol;if(rol==="u")d.textContent=t;else md(d,t);$("chat").append(d);d.scrollIntoView({block:"nearest"});return d}
$("cnew").onclick=()=>{chat=[];$("chat").innerHTML=""};
let ocupado=false;
$("askAI").onclick=async()=>{
 const q=$("cq").value.trim();if(!q||ocupado||!sample)return;
 burbuja("u",q);chat.push({role:"user",content:q});
 const msgs=chat.map((m,i)=>i===0?{role:"user",content:SYS+"\n\nPregunta: "+m.content}:m);
 const d=burbuja("a","Pensando…");ocupado=true;
 try{const r=await sample(msgs,{cache:false,onText:({text})=>{md(d,text||"Pensando…")}});md(d,r.text);chat.push({role:"assistant",content:r.text})}
 catch(err){d.textContent=err&&err.code==="rate_limited"?"Demasiadas consultas seguidas. Espera un poco.":"La IA no está disponible: hace falta la sesión de Claude iniciada. Usa los botones de búsqueda en la web.";chat.pop()}
 ocupado=false;
};

/* ---------- identificar por rasgos ---------- */
const RQ=[
 ["h","Debajo del sombrero tiene…",[["L","Láminas"],["P","Poros (esponja)"],["G","Pliegues gruesos"],["A","Pinchos"],["O","Otra forma (panal, bola, oreja…)"]]],
 ["c","Color del sombrero (puedes marcar varios)",[["blanco","#f2efe6"],["crema","#e8d7b0"],["amarillo","#f0c63a"],["naranja","#ec8a2c"],["rojo","#d0342a"],["rosa","#e6a59a"],["marron","#7a4f2c"],["gris","#8a8a86"],["negro","#222"],["verde","#9aa55a"],["violeta","#7a5a90"]]],
 ["a","¿Tiene anillo en el pie?",[[1,"Sí"],[0,"No"]]],
 ["v","¿Tiene volva (saco) en la base?",[[1,"Sí"],[0,"No"]]],
 ["l","Al cortarla, ¿suelta líquido?",[["","No"],["naranja","Naranja"],["rojo","Rojo vino"],["blanco","Blanco"]]],
 ["s","¿Dónde crece?",[["s","En el suelo"],["m","Sobre madera"]]],
 ["t","¿Solo especies de temporada ("+MESL[mesAct-1]+")?",[[1,"Sí"],[0,"No"]]]
];
const RS={c:[]};
$("rasgos").innerHTML=RQ.map(([k,q,o])=>`<div class="rq"><p>${q}</p><div class="bar">${o.map(([v,t],i)=>`<button class="chip" data-k="${k}" data-i="${i}">${k==="c"?`<i style="background:${t}"></i>${v==="marron"?"marrón":v}`:t}</button>`).join("")}</div></div>`).join("")+`<button class="lk" id="rreset">Borrar todo</button><div class="warn">Si no ves la base del pie, no descartes una Amanita: vuelve a por la seta y desentiérrala.</div>`;
$("rasgos").onclick=e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.id==="rreset"){for(const k in RS)delete RS[k];RS.c=[];$("rasgos").querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));return pintaRas()}
 const k=b.dataset.k,v=RQ.find(q=>q[0]===k)[2][+b.dataset.i][0];
 if(k==="c"){RS.c=RS.c.includes(v)?RS.c.filter(x=>x!==v):[...RS.c,v];b.classList.toggle("on")}
 else{const on=RS[k]===v;$("rasgos").querySelectorAll(`.chip[data-k="${k}"]`).forEach(x=>x.classList.remove("on"));if(on)delete RS[k];else{RS[k]=v;b.classList.add("on")}}
 pintaRas();
};
function pintaRas(){
 const n=Object.keys(RS).filter(k=>k!=="c").length+(RS.c.length?1:0);
 if(!n){$("rcnt").textContent="Marca al menos un rasgo y verás aquí las especies que encajan.";$("rres").innerHTML="";return}
 const r=S.map(s=>{const t=TR[s.id];let sc=0,mx=0;
  if("h" in RS){mx+=3;sc+=t[0]===RS.h?3:-4}
  if(RS.c.length){mx+=2;sc+=RS.c.some(c=>t[4].includes(c))?2:-2}
  if("a" in RS){mx+=2;sc+=t[1]===RS.a?2:-3}
  if("v" in RS){mx+=3;sc+=t[2]===RS.v?3:-4}
  if("l" in RS){mx+=3;sc+=t[3]===RS.l?3:-4}
  if("s" in RS){mx+=1;sc+=t[5]===RS.s?1:-2}
  if(RS.t===1&&!s.m.includes(mesAct))sc-=99;
  return{s,p:mx?Math.round(Math.max(0,sc)/mx*100):0}}).filter(x=>x.p>0).sort((a,b)=>b.p-a.p).slice(0,10);
 $("rcnt").textContent=r.length?`${r.length} especies encajan. Toca una para comprobar todos sus rasgos.`:"Ninguna especie del catálogo encaja. Puede ser una de las miles que no están en él.";
 $("rres").innerHTML=r.map(({s,p})=>`<button data-id="${s.id}"><div class="th">${img(s)}</div><span><b>${nm1(s)}</b><br><span class="it">${s.c}</span><br>${tag(s.e)}</span><em>${p}%</em></button>`).join("");
}
$("rres").onclick=e=>{const b=e.target.closest("button");if(b)ficha(b.dataset.id)};
$("idSeg").onclick=e=>{const b=e.target.closest("button");if(!b)return;$("idSeg").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));$("idR").hidden=b.dataset.m!=="r";$("idF").hidden=b.dataset.m!=="f"};
pintaRas();

/* ---------- identificar ---------- */
let fotos=[];
const inF=$("foto"),bId=$("bId"),res=$("res");
$("bFoto").onclick=()=>inF.click();
function reduce(file,max,q){return new Promise((ok,ko)=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(im.src);c.toBlob(b=>ok({blob:b,url:c.toDataURL("image/jpeg",q)}),"image/jpeg",.85)};im.onerror=ko;im.src=URL.createObjectURL(file)})}
inF.onchange=async()=>{
 const fs=[...inF.files].slice(0,3);if(!fs.length)return;fotos=[];
 for(const f of fs){try{const big=await reduce(f,1200,.6);const th=await reduce(f,420,.62);fotos.push({blob:big.blob,thumb:th.url})}catch(e){}}
 $("thumbs").innerHTML=fotos.map(f=>`<img src="${f.thumb}" alt="">`).join("");bId.disabled=!fotos.length;inF.value="";if(fotos.length){res.innerHTML='<p class="it" style="margin:12px 0 0">Elige la especie si la sabes y guárdala.</p>';formGuardar({})}
};
const catTxt=S.map(s=>`${s.id}: ${s.c} (${s.n})`).join("\n");
bId.onclick=async()=>{
 if(!fotos.length)return;
 if(!sample){res.innerHTML='<p>La identificación con IA necesita la sesión de Claude iniciada. Prueba con Seek o Google Lens (botones de la izquierda), o con la pestaña «Por rasgos», y guarda aquí tu foto:</p>';formGuardar({});return}
 bId.disabled=true;res.innerHTML='<p class="it">Analizando las fotos…</p>';
 const prompt=`Eres un micólogo experto en setas de la península ibérica y Europa. Analiza las fotos (son de la misma seta) y responde SOLO con un JSON válido, sin texto adicional, en español, con este formato:
{"es_seta":true,"candidatos":[{"comun":"","cientifico":"","confianza":0,"id_catalogo":"id o null","motivo":"rasgos visibles que apoyan esta opción"}],"comestibilidad":"excelente|comestible|precaucion|toxica|mortal|no culinaria|desconocida","toxicidad":"texto breve o vacío","confusiones":[{"especie":"","peligro":"texto"}],"beneficios":[""],"inconvenientes":[""],"usos":[""],"habitat_temporada":"","comprobar":["rasgos a comprobar en mano: volva, esporada, olor, látex, cambio de color..."]}
Da de 1 a 3 candidatos ordenados por confianza (0-100); sé prudente si faltan rasgos clave (base del pie, parte inferior del sombrero). Los datos de comestibilidad, beneficios, etc. son del candidato principal. Si no es una seta, es_seta false y candidatos vacío.
Catálogo de la app (usa el id si coincide):
${catTxt}`;
 try{
  const lim=await sample.limits().catch(()=>({images:true}));
  if(lim&&lim.images===false)throw{code:"no_images"};
  const r=await sample(prompt,{images:fotos.map(f=>f.blob),modelTier:"complex"});
  const m=(r.text||"").match(/\{[\s\S]*\}/);muestra(JSON.parse(m?m[0]:r.text));
 }catch(e){const c=e&&e.code;res.innerHTML=`<p>${c==="rate_limited"?"Demasiadas consultas seguidas; espera un poco.":c==="no_images"?"Esta vista no permite enviar imágenes.":"La IA no está disponible (hace falta la sesión de Claude iniciada). Prueba con Seek, Google Lens o «Por rasgos»."}</p>`;formGuardar({})}
 bId.disabled=false;
};
const EDMAP={excelente:"exc",comestible:"com",precaucion:"pre","precaución":"pre",toxica:"tox","tóxica":"tox",mortal:"mor","no culinaria":"med"};
function muestra(j){
 res.innerHTML="";
 if(!j.es_seta||!(j.candidatos||[]).length){res.innerHTML='<p>No parece una seta o no se distingue bien. Prueba con otra foto más cercana y con buena luz.</p>';return}
 const c0=j.candidatos[0],ek=EDMAP[(j.comestibilidad||"").toLowerCase()];
 const h=document.createElement("div");const t=document.createElement("h3");t.style.fontSize="30px";t.textContent=c0.comun||c0.cientifico;
 const s=document.createElement("div");s.className="it";s.textContent=c0.cientifico||"";h.append(t,s);
 if(ek){const sp=document.createElement("span");sp.innerHTML=tag(ek);h.append(sp)}res.append(h);
 const w=document.createElement("div");w.className="warn";w.innerHTML="<b>Resultado orientativo.</b> No lo uses para decidir si comerla.";res.append(w);
 if(j.toxicidad){const d=document.createElement("div");d.className="tox";d.textContent=j.toxicidad;res.append(d)}
 j.candidatos.forEach(c=>{
  const d=document.createElement("div");d.className="cand";
  const b=document.createElement("b");b.textContent=(c.comun||"")+" ";const i=document.createElement("span");i.className="it";i.textContent=c.cientifico||"";b.append(i);
  const mt=document.createElement("div");mt.className="meter";const bar=document.createElement("i");const pc=Math.max(0,Math.min(100,+c.confianza||0));bar.style.width=pc+"%";mt.append(bar);
  const p=document.createElement("small");p.style.color="var(--mut)";p.textContent=`Confianza ${pc} % · ${c.motivo||""}`;d.append(b,mt,p);
  if(c.id_catalogo&&BY[c.id_catalogo]){const bt=document.createElement("button");bt.className="btn alt";bt.style.marginTop="8px";bt.textContent="Abrir ficha completa";bt.onclick=()=>ficha(c.id_catalogo);d.append(bt)}
  res.append(d);
 });
 const sec=(tit,arr)=>{if(!arr||!arr.length)return;const h4=document.createElement("h4");h4.textContent=tit;const ul=document.createElement("ul");ul.style.margin="0";arr.forEach(x=>{const li=document.createElement("li");li.textContent=typeof x==="string"?x:`${x.especie}: ${x.peligro}`;ul.append(li)});res.append(h4,ul)};
 sec("Comprueba en mano",j.comprobar);sec("Con qué se confunde",j.confusiones);sec("Beneficios",j.beneficios);sec("Inconvenientes",j.inconvenientes);sec("Usos",j.usos);if(j.habitat_temporada)sec("Hábitat y temporada",[j.habitat_temporada]);
 const idc=c0.id_catalogo&&BY[c0.id_catalogo]?c0.id_catalogo:null;
 formGuardar({especie:c0.comun||c0.cientifico,cientifico:c0.cientifico||"",idCat:idc,confianza:+c0.confianza||0});
}
function formGuardar(base){
 const f=document.createElement("form");f.style.marginTop="18px";
 f.innerHTML=`<h4>Guardar en mi biblioteca</h4><label class="field">¿Qué seta es?<select name="sp"><option value="">No lo sé todavía</option>${[...S].sort((a,b)=>a.n.localeCompare(b.n,"es")).map(s=>`<option value="${s.id}">${nm1(s)} (${s.c})</option>`).join("")}<option value="otra">Otra especie (escríbela en notas)</option></select></label><label class="field">Lugar<input name="l" maxlength="120" placeholder="p. ej., pinar de Covaleda"></label><label class="field">Notas<textarea name="n" rows="2" maxlength="500" placeholder="árbol cercano, olor, tamaño…"></textarea></label><button class="btn">Guardar</button> <span class="it"></span>`;
 if(base.idCat)f.sp.value=base.idCat;
 f.onsubmit=async e=>{e.preventDefault();const bt=f.querySelector("button");bt.disabled=true;
  const v=f.sp.value,s=BY[v];
  const o=s?{especie:nm1(s),cientifico:s.c,idCat:v}:v==="otra"?{especie:"Otra especie",cientifico:"",idCat:null}:(base.especie?{especie:base.especie,cientifico:base.cientifico||"",idCat:null}:{especie:"Sin identificar",cientifico:"",idCat:null});
  await guarda({...base,...o,lugar:f.l.value,notas:f.n.value,foto:fotos[0]?fotos[0].thumb:""});f.querySelector("span").textContent=`Guardado en tu biblioteca, ${NOMBRE} ✓`};
 res.append(f);
}

/* ---------- biblioteca ---------- */
let col=null;const LK="micoteca-hallazgos";
try{items=JSON.parse(localStorage.getItem(LK)||"[]")}catch(e){}
(async()=>{try{const d=await claude.use("db"),u=await claude.use("user");if(d&&u){const uid=await u.id();col=d.collection("data/users/"+uid);col.onSnapshot(sn=>{items=sn.docs.map(x=>({...x.data(),_id:x.id}));refresca()},()=>{})}}catch(e){}refresca()})();
async function guarda(h){h.t=Date.now();if(col){try{await col.doc("h"+h.t).set(h);return}catch(e){}}items=[{...h,_id:"h"+h.t},...items];try{localStorage.setItem(LK,JSON.stringify(items))}catch(e){}refresca()}
async function borra(id){if(col){try{await col.doc(id).delete();return}catch(e){}}items=items.filter(x=>x._id!==id);try{localStorage.setItem(LK,JSON.stringify(items))}catch(e){}refresca()}
function pintaLib(){
 const a=[...items].sort((x,y)=>(y.t||0)-(x.t||0));
 $("stats").innerHTML=`<div><b>${a.length}</b>hallazgos</div><div><b>${new Set(a.map(x=>x.cientifico||x.especie)).size}</b>especies distintas</div><div><b>${new Set(a.filter(x=>x.idCat).map(x=>x.idCat)).size}/${S.length}</b>del catálogo</div>`;
 $("libNote").textContent=col?"Se guardan en tu cuenta y solo los ves tú.":"Se guardan solo en este móvil. Haz una copia de seguridad de vez en cuando.";
 $("libgrid").innerHTML=a.length?a.map(x=>`<div class="lib">${x.foto&&x.foto.startsWith("data:image/")?`<img src="${esc(x.foto)}" alt="">`:""}<div><b>${esc(x.especie||"Sin identificar")}</b><small class="it">${esc(x.cientifico||"")}</small><small>${new Date(x.t||0).toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"})}${x.lugar?" · "+esc(x.lugar):""}</small>${x.notas?`<small>${esc(x.notas)}</small>`:""}</div>${x.idCat&&BY[x.idCat]?`<button data-f="${esc(x.idCat)}">Ver ficha</button>`:""}<button data-b="${esc(x._id)}">Eliminar</button></div>`).join(""):`<p class="it">Aún no hay hallazgos, ${NOMBRE}. Ve a Identificar, haz una foto y guárdala.</p>`;
}
$("libgrid").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.f)ficha(b.dataset.f);if(b.dataset.b){if(b.dataset.c)borra(b.dataset.b);else{b.dataset.c=1;b.textContent="¿Seguro? Toca otra vez";b.style.color="var(--red)"}}};

/* ---------- clave ---------- */
let kp=[];
function clave(){
 const cur=kp.length?kp[kp.length-1][1]:"ini",kb=$("clave");
 let h=kp.length?`<div class="bar">${kp.map(([r])=>`<span class="chip on" style="cursor:default">${r}</span>`).join(" ")}</div>`:"";
 if(cur==="!")h+=`<div class="tox"><b>Para aquí.</b> Sin ver la base no se puede descartar una Amanita mortal. Vuelve a por la seta y desentiérrala con una navaja, o descártala.</div>`;
 else if(cur[0]==="="){const s=BY[cur.slice(1)];h+=`<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:14px;align-items:center"><div style="border-radius:16px;overflow:hidden;aspect-ratio:1">${img(s)}</div><div><h3 style="font-size:28px;margin:0">${nm1(s)}</h3><span class="it">${s.c}</span><br>${tag(s.e)}</div></div><p style="margin-top:12px">${s.ras}</p><p class="cnt">Que coincida no garantiza que sea esta especie: el catálogo tiene ${S.length} y en España hay miles. Revisa todos los rasgos de la ficha.</p><button class="btn" id="kf">Ver ficha completa</button>`}
 else{const n=K[cur];h+=`<p style="font-size:22px;font-weight:700;letter-spacing:-.02em;margin:4px 0">${n.q}</p><div class="opts">${n.o.map(([t],i)=>`<button data-i="${i}">${t}</button>`).join("")}</div>`}
 if(kp.length)h+=`<p style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn alt" id="kb">← Atrás</button><button class="btn alt" id="kr">Empezar de nuevo</button></p>`;
 kb.innerHTML=h;
 kb.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{const o=K[cur].o[+b.dataset.i];kp.push([o[0],o[1]]);clave()});
 if($("kf"))$("kf").onclick=()=>ficha(cur.slice(1));
 if($("kb"))$("kb").onclick=()=>{kp.pop();clave()};
 if($("kr"))$("kr").onclick=()=>{kp=[];clave()};
}

/* ---------- gemelas ---------- */
const ca=$("ca"),cb=$("cb");
const opS=[...S].sort((a,b)=>a.n.localeCompare(b.n,"es")).map(s=>`<option value="${s.id}">${nm1(s)}</option>`).join("");
ca.innerHTML=opS;cb.innerHTML=opS;
$("pares").innerHTML=PARES.map(([a,b],i)=>`<button class="chip" style="flex:none" data-i="${i}">${nm1(BY[a])} / ${nm1(BY[b])}</button>`).join("");
$("pares").onclick=e=>{const b=e.target.closest("button");if(b)compara(...PARES[+b.dataset.i])};
function compara(a,b){
 ca.value=a;cb.value=b;const A=BY[a],B=BY[b],xa=EX[a],xb=EX[b];
 const rows=[["Rasgos",s=>s.ras,0],["Tamaño",s=>EX[s.id][0]],["Olor",s=>EX[s.id][1]],["Carne",s=>EX[s.id][2]],["Árbol o sustrato",s=>EX[s.id][3]],["Esporada",s=>SPO[EX[s.id][4]][0]],["Meses",s=>s.m.map(m=>MESL[m-1].slice(0,3)).join(", ")],["Venta",s=>LGL[X2[s.id][1]][0]]];
 const col1=s=>`<div><div class="im">${img(s)}</div><div class="tx"><h3>${nm1(s)}</h3><span class="it">${s.c}</span><br>${tag(s.e)}<dl>${rows.map(([t,f,c])=>`<dt>${t}</dt><dd class="${c!==0&&f(A)!==f(B)?"d":""}">${f(s)}</dd>`).join("")}${s.tox?`<dt>Toxicidad</dt><dd>${s.tox}</dd>`:""}</dl><p><button class="btn alt" data-id="${s.id}">Ficha</button></p></div></div>`;
 $("cmp").innerHTML=col1(A)+col1(B);
}
ca.onchange=cb.onchange=()=>compara(ca.value,cb.value);
$("cmp").onclick=e=>{const b=e.target.closest("button[data-id]");if(b)ficha(b.dataset.id)};

/* ---------- esporada ---------- */
$("spo").innerHTML=Object.entries(SPO).map(([k,[n,c]])=>{const l=S.filter(s=>EX[s.id][4]===k);return l.length?`<div><i style="background-color:${c}"></i><span><b>${n}</b><br>${l.map(s=>`<button class="lk" data-id="${s.id}">${nm1(s)}</button>`).join("")}</span></div>`:""}).join("");
$("spo").onclick=e=>{const b=e.target.closest("button");if(b)ficha(b.dataset.id)};

/* ---------- glosario ---------- */
const GCAT={Partes:["Sombrero","Himenio","Láminas","Poros","Aguijones","Pliegues","Pie","Anillo","Volva","Verrugas","Cortina","Mamelón","Retículo"],Rasgos:["Decurrente","Látex","Esporada","Carne inmutable"],Ecología:["Micelio","Micorriza","Saprófito","Parásito","Hipogeo","Corro de brujas"],Conceptos:["Basidiomiceto","Ascomiceto","Latencia"]};
const GPH={Anillo:["g_anillo","verna"],Volva:["caesarea"],Sombrero:["boletus"],Himenio:["g_laminas","xanthodermus"],Láminas:["g_laminas","xanthodermus"],Poros:["g_poros","felleus"],Aguijones:["g_aguijones","lengua"],Pliegues:["g_pliegues","rebozuelo"],Decurrente:["ostra"],Pie:["aereus"],Retículo:["g_reticulo","boletus"],Cortina:["g_cortina","cortinarius"],Mamelón:["g_mamelon","parasol"],Verrugas:["amuscaria"],Látex:["g_latex","sanguifluus"],Esporada:["g_esporada","agaricus"],"Carne inmutable":["boletus"],Micelio:["g_micelio","ostra"],Micorriza:["g_micorriza","niscalo"],Saprófito:["ostra"],Parásito:["laetiporus"],Hipogeo:["trufa"],Basidiomiceto:["agaricus"],Ascomiceto:["colmenilla"],"Corro de brujas":["g_corro","perretxiko"],Latencia:["phalloides"]};
const gkey=t=>t.split(" (")[0];
function gfoto(t){for(const k of GPH[gkey(t)]||[]){if(k.startsWith("g_")){if(P[k])return{h:`<img src="${P[k].f}" alt="${esc(gkey(t))}" loading="lazy">`,cr:`${esc(P[k].a)} · ${esc(P[k].l)}`}}else if(BY[k])return{h:img(BY[k]),cr:P[k]?`${nm1(BY[k])} · ${esc(P[k].a)} · ${esc(P[k].l)}`:nm1(BY[k]),sp:k}}return{h:"",cr:""}}
let gC="";
function pintaGlo(q){
 const n=norm(q||"");
 $("gcat").innerHTML=`<button class="chip ${gC?"":"on"}" data-c="">Todo</button>`+Object.keys(GCAT).map(c=>`<button class="chip ${gC===c?"on":""}" data-c="${c}">${c}</button>`).join("");
 const L=GL.filter(([a2,b2])=>(!n||norm(a2+" "+b2).includes(n))&&(!gC||GCAT[gC].includes(gkey(a2))));
 $("glo").innerHTML=L.map(([t,d])=>{const f=gfoto(t);const sp=(GPH[gkey(t)]||[]).find(k=>BY[k]);return`<div class="gc"><div class="im">${f.h}<small>${f.cr}</small></div><div class="tx"><b>${t}</b>${d}${sp?`<br><button class="lk" data-id="${sp}">Ver ejemplo: ${nm1(BY[sp])}</button>`:""}</div></div>`}).join("")||'<p class="it">Sin resultados.</p>';
}
$("gq").oninput=e=>pintaGlo(e.target.value);
$("gcat").onclick=e=>{const b=e.target.closest("button");if(b){gC=b.dataset.c;pintaGlo($("gq").value)}};
$("glo").onclick=e=>{const b=e.target.closest("button[data-id]");if(b)ficha(b.dataset.id)};

/* ---------- mapa ---------- */
const mapSel=$("mSel");
mapSel.innerHTML+=[...S].sort((x,y)=>x.n.localeCompare(y.n,"es")).map(s=>`<option value="${s.id}">${nm1(s)} (${s.c})</option>`).join("");
$("leg").innerHTML=Object.keys(ED).map(k=>`<span><i style="background:${EDHEX[k]}"></i>${ED[k][0]}</span>`).join("");
let mapa=null,capa=null,mNow=true;
$("mF").innerHTML=`<button class="chip on" data-m="1">Ahora en temporada</button><button class="chip" data-m="0">Todo el año</button>`;
$("mF").onclick=e=>{const b=e.target.closest("button");if(!b)return;mNow=b.dataset.m==="1";$("mF").querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));dibujaPuntos()};
const LBC=[["Portugal",39.6,-8.1],["Francia",46.6,2.4],["Marruecos",31.8,-6.6],["Argelia",28.5,2.6],["Italia",42.8,12.5],["Reino Unido",53,-1.8],["Irlanda",53.2,-8],["Alemania",51,10.4],["Suiza",46.8,8.2],["Bélgica",50.6,4.6],["Países Bajos",52.2,5.6],["Austria",47.6,14.1],["Polonia",52,19.4],["Chequia",49.8,15.5],["Hungría",47.1,19.4],["Croacia",45.3,16],["Grecia",39.3,22],["Túnez",34,9.5],["Libia",27,17],["Egipto",26.8,30.8],["Turquía",39,35],["Suecia",62,15],["Noruega",61,9],["Finlandia",63,26],["Rusia",60,60],["China",35,103],["Japón",36.5,138.5],["Corea del Sur",36.4,127.8],["India",22,79],["Nepal",28.4,84],["Arabia Saudí",24,45],["Estados Unidos",39,-98],["Canadá",57,-100],["México",23.6,-102.5],["Brasil",-10,-53],["Chile",-30,-71],["Argentina",-35,-64],["Uruguay",-32.8,-56],["Australia",-25,134],["Nueva Zelanda",-42,173],["Zambia",-13.5,27.8],["R. D. del Congo",-2.9,23.6],["Malaui",-13.2,34.3],["Tanzania",-6.3,34.8],["Sudáfrica",-30.5,24.7],["Mauritania",20,-10.9],["Mali",17.5,-4]];
const LBK=[["Europa",54,20],["Asia",45,90],["África",5,20],["América del Norte",48,-100],["América del Sur",-15,-60],["Oceanía",-25,140]];
const CCC=["#dce9d3","#e6eed8","#d3e4d0","#e9efdc","#d9e7d8","#e2ebd2"];
const lb=(t,la,lo,c)=>L.marker([la,lo],{interactive:false,keyboard:false,icon:L.divIcon({className:"lb "+c,html:"<span>"+esc(t)+"</span>",iconSize:null})});
function zc(){const z=mapa.getZoom(),el=$("map");el.classList.remove("z0","z1","z2","z3");el.classList.add(z<3?"z0":z<5?"z1":z<7?"z2":"z3")}
/* evita que los nombres se pisen: se dibujan por orden de importancia y se ocultan los que chocan */
function declutter(){const el=$("map");if(!el)return;const P0={"lb-k":0,"lb-c":1,"lb-a":2,"lb-p":3};
 const L=[...el.querySelectorAll(".lb")].map(x=>({x,p:P0[[...x.classList].find(c=>c in P0)]??9})).sort((p,q)=>p.p-q.p);const kept=[];
 L.forEach(({x})=>{x.classList.remove("oc");const s=x.firstChild;if(!s)return;const r=s.getBoundingClientRect();if(!r.width)return;
  const hit=kept.some(k=>r.left<k.right+6&&r.right>k.left-6&&r.top<k.bottom+3&&r.bottom>k.top-3);if(hit)x.classList.add("oc");else kept.push(r)})}
async function iniciaMapa(){
 if(mapa){mapa.invalidateSize();return}
 const el=$("map");if(!window.L||!window.topojson){el.innerHTML='<p class="it" style="padding:20px">No se pudo cargar el mapa.</p>';return}
 el.innerHTML="";mapa=L.map(el,{zoomSnap:.5,worldCopyJump:true,minZoom:1.5,maxZoom:10,attributionControl:false});mapa.setView([40.2,-3.7],5.5);
 const lbls=L.layerGroup();
 try{const t=await (await fetch("world.json")).json();L.geoJSON(topojson.feature(t,t.objects.countries),{style:f=>({color:"#aebfaa",weight:.7,fillColor:f.id==="724"?"#e4eddc":"#f4f6f1",fillOpacity:1}),interactive:false}).addTo(mapa)}catch(e){}
 try{const t=await (await fetch("es.json")).json();
  const pr=topojson.feature(t,t.objects.provinces),ca=topojson.feature(t,t.objects.autonomous_regions);
  let n=0;const lc=L.geoJSON(ca,{style:()=>({color:"#7e9a7f",weight:1.3,fillColor:CCC[(n++)%CCC.length],fillOpacity:1}),interactive:false}).addTo(mapa);
  L.geoJSON(pr,{style:{color:"#9fb39d",weight:.6,dashArray:"2 3",fill:false},interactive:false}).addTo(mapa);
  const NA=new Set();lc.eachLayer(l=>{const nmr=l.feature.properties.name.split("/")[0].replace("Ciudad Autónoma de ","").replace("Comunidad Foral de ","").replace("Comunidad de ","").replace("Principado de ","").replace("Región de ","");if(/Gibraltar/.test(nmr))return;NA.add(nmr.toLowerCase());const c=l.getBounds().getCenter();lbls.addLayer(lb(nmr,c.lat,c.lng,"lb-a"))});
  L.geoJSON(pr).eachLayer(l=>{let n=l.feature.properties.name.split("/")[0];const m=n.match(/^(.*), (.*)$/);if(m)n=m[2]+" "+m[1];if(NA.has(n.toLowerCase())||/Balears|Baleares/.test(n))return;const c=l.getBounds().getCenter();lbls.addLayer(lb(n,c.lat,c.lng,"lb-p"))});
 }catch(e){}
 LBC.forEach(([t,la,lo])=>lbls.addLayer(lb(t,la,lo,"lb-c")));LBK.forEach(([t,la,lo])=>lbls.addLayer(lb(t,la,lo,"lb-k")));
 lbls.addTo(mapa);mapa.on("zoomend",()=>{zc();declutter();setTimeout(declutter,120)});mapa.on("moveend",()=>{declutter();setTimeout(declutter,120)});zc();setTimeout(declutter,50);
 capa=L.layerGroup().addTo(mapa);dibujaPuntos();
}
function dibujaPuntos(aj){
 if(!mapa)return;capa.clearLayers();const sel=mapSel.value,lst=sel?[BY[sel]]:S.filter(s=>!mNow||s.m.includes(mesAct)),pts=[];
 lst.forEach(s=>s.z.forEach(([la,lo,lab])=>{pts.push([la,lo]);const m=L.circleMarker([la,lo],{radius:sel?10:7,color:"#ffffff",weight:2,fillColor:EDHEX[s.e],fillOpacity:.95});
  const d=document.createElement("div");const b1=document.createElement("b");b1.textContent=nm1(s);const p=document.createElement("div");p.textContent=lab;p.style.color="#6c7a6f";const bt=document.createElement("button");bt.textContent="Ver ficha";bt.onclick=()=>ficha(s.id);d.append(b1,p,bt);m.bindPopup(d);capa.addLayer(m)}));
 if(aj&&sel&&pts.length)mapa.fitBounds(pts,{padding:[30,30],maxZoom:6});
}
mapSel.onchange=()=>dibujaPuntos(true);
$("mEs").onclick=()=>{$("mEs").classList.add("on");$("mMu").classList.remove("on");mapa&&mapa.setView([40.2,-3.7],5.5)};
$("mMu").onclick=()=>{$("mMu").classList.add("on");$("mEs").classList.remove("on");mapa&&mapa.setView([25,10],1.8)};

/* ---------- temporada ---------- */
$("tTit").innerHTML="Calendario de <em>temporada</em>";
let calM="now";
function pintaCal(){
 const ah=S.filter(s=>s.m.includes(mesAct)&&isPen(s));
 $("tSub").textContent=calM==="now"?`${ah.length} especies de la península salen en ${MESL[mesAct-1]}. Cada casilla es un mes; la marcada es el actual.`:"Todas las especies del catálogo. Cada casilla es un mes; la marcada es el actual.";
 $("calF").innerHTML=`<button class="chip ${calM==="now"?"on":""}" data-m="now">Este mes</button><button class="chip ${calM==="all"?"on":""}" data-m="all">Todo el año</button>`;
 const L=(calM==="now"?ah:[...S]).sort((x,y)=>(y.m.includes(mesAct))-(x.m.includes(mesAct))||x.n.localeCompare(y.n,"es"));
 $("cal").innerHTML=L.map(s=>`<button class="cr" data-id="${s.id}"><div class="h"><b>${nm1(s)}</b>${tag(s.e)}</div><div class="mm">${MES.map((m,i)=>`<i class="${s.m.includes(i+1)?"y":""} ${i+1===mesAct?"c":""}" style="${s.m.includes(i+1)?`background:${EDHEX[s.e]}`:""}">${m}</i>`).join("")}</div></button>`).join("");
}
$("calF").onclick=e=>{const b=e.target.closest("button");if(b){calM=b.dataset.m;pintaCal()}};
$("cal").onclick=e=>{const b=e.target.closest("button");if(b)ficha(b.dataset.id)};
pintaCal();
const pI=["pR","pT","pD","pH","pF","pV"].map($);
function prevision(){
 const [r,t,d,h,f,v]=pI,R_=+r.value,T=+t.value,D=+d.value;
 $("pRv").textContent=R_+" l/m²";$("pTv").textContent=T+" °C";$("pDv").textContent=D+" días";
 const sr=R_<10?.05:Math.min(1,R_/55),st=T>=8&&T<=20?1:(T>=5&&T<8)||(T>20&&T<=24)?.6:.2,sd=D>=7&&D<=15?1:(D>=4&&D<7)||(D>15&&D<=21)?.6:.3;
 let k=sr*st*sd;if(f.checked)k*=.4;if(v.checked)k*=.7;const idx=Math.round(k*100);
 const et=idx<15?"muy baja":idx<35?"baja":idx<55?"media":idx<75?"buena":"excelente";
 const lst=S.filter(s=>s.m.includes(mesAct)&&EX[s.id][5].includes(h.value)),com=lst.filter(s=>["exc","com","pre"].includes(s.e)),pel=lst.filter(s=>["tox","mor"].includes(s.e));
 const nm=a=>a.map(s=>`<button class="lk" data-id="${s.id}">${nm1(s)}</button>`).join("")||'<span class="it">Ninguna del catálogo este mes</span>';
 $("pres").innerHTML=`<div class="big">${idx}</div><b>Probabilidad ${et}</b><div class="gauge"><i style="width:${idx}%"></i></div><p class="cnt">${R_<20?"Falta agua: sin lluvia apenas salen setas.":D<5?"Ha llovido hace poco: dale unos días.":D>20?"Hace tiempo que no llueve fuerte: el suelo se estará secando.":T<5?"Hace demasiado frío para la mayoría de especies.":T>22?"Hace calor: busca en umbrías y zonas altas.":"Las condiciones acompañan."}</p><h4 style="color:var(--sage);font-size:13px;margin:14px 0 4px">Pueden salir en ${MESL[mesAct-1]} en este monte</h4>${nm(com)}<h4 style="color:var(--red);font-size:13px;margin:14px 0 4px">Y ojo con estas</h4>${nm(pel)}`;
}
pI.forEach(i=>i.oninput=i.onchange=prevision);
$("pres").onclick=e=>{const b=e.target.closest("button[data-id]");if(b)ficha(b.dataset.id)};

/* ---------- recetas ---------- */
let recF="";
function pintaRec(){
 const conR=[...new Set(REC.flatMap(r=>r.sp))];
 $("rf").innerHTML=`<button class="chip ${recF?"":"on"}" style="flex:none" data-s="">Todas</button>`+conR.map(id=>`<button class="chip ${recF===id?"on":""}" style="flex:none" data-s="${id}">${nm1(BY[id])}</button>`).join("");
 $("rec").innerHTML=REC.filter(r=>!recF||r.sp.includes(recF)).map(r=>`<details><summary>${r.t}<small>${r.ti} · ${r.sp.map(x=>nm1(BY[x])).join(", ")}</small></summary><b>Ingredientes</b><ul>${r.ing.map(x=>`<li>${x}</li>`).join("")}</ul><b>Pasos</b><ol>${r.p.map(x=>`<li>${x}</li>`).join("")}</ol></details>`).join("");
}
$("rf").onclick=e=>{const b=e.target.closest("button");if(b){recF=b.dataset.s;pintaRec()}};
$("cons").innerHTML=CONS.map(([t,d,p])=>`<details><summary>${t}<small>${d}</small></summary><ol>${p.map(x=>`<li>${x}</li>`).join("")}</ol></details>`).join("");

/* ---------- diario ---------- */
const hoy=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
$("dF").value=hoy();
$("dE").innerHTML=[...S].sort((a,b)=>a.n.localeCompare(b.n,"es")).map(s=>`<label><input type="checkbox" value="${s.id}">${nm1(s)}</label>`).join("");
try{sal=JSON.parse(localStorage.getItem(SK)||"[]")}catch(e){}
(async()=>{try{const d=await claude.use("db"),u=await claude.use("user");if(d&&u){const id=await u.id();colS=d.collection("data/users/"+id+"/lists/salidas");colS.onSnapshot(sn=>{sal=sn.docs.map(x=>({...x.data(),_id:x.id}));refresca()},()=>{})}}catch(e){}})();
$("dform").onsubmit=async e=>{
 e.preventDefault();const f=e.target,bt=f.querySelector("button");bt.disabled=true;
 const o={fecha:$("dF").value,lugar:$("dL").value.slice(0,120),tiempo:$("dT").value,kg:Math.max(0,+$("dK").value||0),especies:[...f.querySelectorAll("#dE input:checked")].map(i=>i.value),notas:$("dN").value.slice(0,600),t:Date.now()};
 let ok=false;if(colS){try{await colS.doc("s"+o.t).set(o);ok=true}catch(err){}}
 if(!ok){sal=[{...o,_id:"s"+o.t},...sal];try{localStorage.setItem(SK,JSON.stringify(sal))}catch(err){}refresca()}
 f.reset();$("dF").value=hoy();$("dOk").textContent=`Salida guardada, ${NOMBRE} ✓`;bt.disabled=false;
};
function pintaSal(){
 const a=[...sal].sort((x,y)=>(y.fecha||"").localeCompare(x.fecha||"")||(y.t||0)-(x.t||0));
 $("dS").innerHTML=`<div><b>${a.length}</b>salidas</div><div><b>${a.reduce((s,x)=>s+(+x.kg||0),0).toLocaleString("es-ES",{maximumFractionDigits:1})}</b>kilos</div><div><b>${new Set(a.flatMap(x=>x.especies||[])).size}</b>especies vistas</div>`;
 $("dLst").innerHTML=a.length?a.map(x=>`<div class="sal"><b>${esc(x.lugar||"Sin lugar")}</b> <small>· ${x.fecha?new Date(x.fecha+"T12:00").toLocaleDateString("es-ES",{weekday:"short",day:"numeric",month:"long",year:"numeric"}):""} · ${esc(x.tiempo||"")}${x.kg?" · "+esc(x.kg)+" kg":""}</small><div>${(x.especies||[]).filter(i=>BY[i]).map(i=>`<button class="lk" data-id="${esc(i)}">${nm1(BY[i])}</button>`).join("")}</div>${x.notas?`<small>${esc(x.notas)}</small>`:""}<div><button class="lk" data-del="${esc(x._id)}" style="color:var(--mut)">Eliminar</button></div></div>`).join(""):'<p class="it" style="margin-top:14px">Aún no hay salidas apuntadas.</p>';
}
$("dLst").onclick=async e=>{
 const b=e.target.closest("button");if(!b)return;if(b.dataset.id)return ficha(b.dataset.id);
 if(b.dataset.del){if(!b.dataset.c){b.dataset.c=1;b.textContent="¿Seguro? Toca otra vez";b.style.color="var(--red)";return}
  const id=b.dataset.del;let ok=false;if(colS){try{await colS.doc(id).delete();ok=true}catch(err){}}
  if(!ok){sal=sal.filter(x=>x._id!==id);try{localStorage.setItem(SK,JSON.stringify(sal))}catch(err){}refresca()}}
};

/* ---------- logros ---------- */
function encontradas(){return new Set([...items.filter(x=>x.idCat).map(x=>x.idCat),...sal.flatMap(x=>x.especies||[])].filter(i=>BY[i]))}
function tst(){try{return JSON.parse(localStorage.getItem("micoteca-t2")||"{}")}catch(e){return{}}}
function tsave(o){try{localStorage.setItem("micoteca-t2",JSON.stringify(o))}catch(e){}}
function pintaLogros(){
 const enc=encontradas(),b=tst().best||{},vals=Object.entries(b);
 const temas=new Set(vals.filter(([k,v])=>v>=6&&!k.startsWith("general")).map(([k])=>k.split("_")[0]));
 const est=new Set(sal.map(x=>x.fecha&&+x.fecha.slice(5,7)).filter(Boolean).map(m=>Math.floor((m%12)/3)));
 const B=[["1","Primer hallazgo","Guarda tu primera seta",items.length>=1],["5","Buscador","5 especies distintas",enc.size>=5],["15","Micólogo aficionado","15 especies distintas",enc.size>=15],["30","Enciclopedia andante","30 especies distintas",enc.size>=30],["B","Rey del bosque","Boleto común, negro y pinícola",["boletus","aereus","pinophilus"].every(i=>enc.has(i))],["P","Primavera","Perretxiko, colmenilla o marzuelo",["perretxiko","colmenilla","marzuelo"].some(i=>enc.has(i))],["T","Diamante negro","Encontrar una trufa",enc.has("trufa")],["!","Ojo con la gemela","Registrar una especie tóxica o mortal",[...enc].some(i=>["tox","mor"].includes(BY[i].e))],["1","Primera salida","Apunta una salida",sal.length>=1],["10","Montañero","10 salidas apuntadas",sal.length>=10],["4","Todo el año","Salidas en las 4 estaciones",est.size>=4],["?","Primer test","Completa un test",vals.length>=1],["8","Sobresaliente","8/10 o más en un test",vals.some(([k,v])=>v>=8)],["E","Nivel experto","Aprueba un test experto",vals.some(([k,v])=>k.endsWith("_e")&&v>=6)],["10","Perfecto","10/10 en un test",vals.some(([k,v])=>v===10)],["✓","Sabelotodo","Aprueba los 8 temas",temas.size>=8]];
 const got=B.filter(x=>x[3]).length;
 $("lgS").textContent=`${NOMBRE}, llevas ${got} de ${B.length} insignias y ${enc.size} de ${S.length} especies en tu álbum.`;
 $("bad").innerHTML=B.map(([i,t,d,ok])=>`<div class="${ok?"si":""}"><i>${i}</i><span><b>${t}</b><small>${ok?"Conseguido":d}</small></span></div>`).join("");
 $("alb").innerHTML=S.map(s=>`<button class="${enc.has(s.id)?"":"no"}" data-id="${s.id}">${img(s)}${nm1(s)}</button>`).join("");
}
$("alb").onclick=e=>{const b=e.target.closest("button");if(b)ficha(b.dataset.id)};

/* ---------- test ---------- */
const LV=[["p","Principiante"],["i","Intermedio"],["e","Experto"]];
let lvl="p",QS=null;
const TT=[["general","Test general","Preguntas de todos los temas mezcladas","boletus"],["mes","Setas de "+MESL[mesAct-1],"Las que salen ahora; cambia cada mes","perretxiko"],["foto","¿Qué seta es?","Reconócela por la foto","caesarea"],["distingue","Distingue a la gemela","Elige la foto correcta","amuscaria"],["edib","¿Se come o no?","Comestibles, tóxicas y mortales","phalloides"],["mundo","Setas del mundo","Países y continentes","shiitake"],["temporada","Temporada","¿Cuándo sale cada una?","colmenilla"],["glosario","Glosario","Partes y términos","parasol"],["seguridad","Seguridad","Síntomas y síndromes","verna"],["cocina","Cocina","Recetas y conservación","rebozuelo"]];
const shf=arr=>arr.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const pk=arr=>arr[Math.floor(Math.random()*arr.length)];
const hasF=s=>!!(P[s.id]||miFoto(s.id));
function pool(){const pen=S.filter(isPen);if(lvl==="p")return pen.filter(s=>X2[s.id][2]<=2&&hasF(s));if(lvl==="i")return pen.filter(hasF);return S.filter(hasF)}
const nO=()=>lvl==="p"?3:4;
function dis(s,n,base){let c=base.filter(x=>x!==s&&nm1(x)!==nm1(s));if(lvl!=="p"){const sim=c.filter(x=>x.sh===s.sh||s.conf.some(([k])=>ref(k)===x));c=[...shf(sim),...shf(c.filter(x=>!sim.includes(x)))]}else c=shf(c);return c.slice(0,n)}
function mk(q,good,bad,o={}){const op=shf([{t:good,c:1,h:o.gh},...bad.map((t,i)=>({t,c:0,h:o.bh&&o.bh[i]}))]);return{q,img:o.img||"",opts:op,ex:o.ex||"",ph:!!o.ph,key:q+"|"+good}}
const exS=s=>`${nm1(s)} (${s.c}): ${ED[s.e][0].toLowerCase()}. ${s.ras.split(". ")[0]}.`;
const SEAS=[["Invierno",[12,1,2]],["Primavera",[3,4,5]],["Verano",[6,7,8]],["Otoño",[9,10,11]]];
const CAT=s=>["exc","com"].includes(s.e)?"Comestible":s.e==="pre"?"Con precaución":s.e==="tox"?"Tóxica":s.e==="mor"?"Mortal":"No culinaria";
const CATS=["Comestible","Con precaución","Tóxica","Mortal","No culinaria"];
const QB=[
["seguridad","p","Has comido setas y los síntomas empiezan 10 horas después. ¿Qué haces?",["Ir a urgencias aunque parezca leve","Esperar a ver si se pasa","Tomar leche y descansar"],"Una latencia de más de 6 horas es la señal de las intoxicaciones graves, como la de Amanita phalloides."],
["seguridad","p","¿Destruye la cocción la toxina de la oronja verde?",["No","Sí, si se hierve 20 minutos","Sí, si se seca antes"],"Las amatoxinas resisten el calor, el secado y la congelación."],
["seguridad","p","¿Sirven el ajo que ennegrece o la cuchara de plata para detectar setas tóxicas?",["No, son mitos","Sí, siempre","Solo con Amanitas"],"Ningún truco casero detecta las toxinas: solo una identificación segura."],
["seguridad","p","¿Por qué hay que sacar la seta entera, con la base del pie?",["Para ver si tiene volva","Para que pese más","Para que no se estropee"],"La volva enterrada es el rasgo que delata a las Amanitas mortales."],
["seguridad","i","Además del 112, ¿a qué servicio puedes llamar si sospechas una intoxicación por setas?",["Información Toxicológica","Protección Civil","Agentes forestales"],"El Servicio de Información Toxicológica atiende las 24 h en el 91 562 04 20."],
["seguridad","i","¿Por qué se lleva la cosecha en cesta y no en bolsa de plástico?",["Airea las setas y evita que fermenten","Es más bonita","Pesa menos"],"En bolsa se calientan y fermentan; además la cesta deja caer esporas."],
["seguridad","e","¿Qué toxina tiene Cortinarius orellanus y a qué órgano daña?",["Orellanina, al riñón","Amatoxina, al hígado","Muscarina, al corazón"],"La orellanina daña el riñón y los síntomas pueden tardar hasta 17 días."],
["seguridad","e","¿Qué seta perdió su fama de comestible al descubrirse casos de rabdomiólisis?",["Seta de los caballeros","Níscalo","Parasol"],"Tricholoma equestre, comida varios días seguidos, puede destruir el músculo."],
["seguridad","i","¿Qué Amanita mortal sale en primavera, a la vez que el perretxiko?",["Amanita verna","Amanita caesarea","Amanita muscaria"],"La oronja blanca (Amanita verna) es primaveral y mortal."],
["cocina","p","¿Qué seta es tóxica cruda y debe cocinarse siempre a fondo?",["Colmenilla","Rebozuelo","Champiñón silvestre"],"La colmenilla cruda o poco hecha es tóxica."],
["cocina","i","¿Cuál es la mejor forma de conservar el rebozuelo?",["Congelarlo ya salteado","Secarlo al sol","Dejarlo en agua"],"Seco pierde textura; salteado y congelado aguanta muy bien."],
["cocina","i","¿Por qué las setas en aceite caseras deben ir a la nevera y consumirse pronto?",["Por el riesgo de botulismo","Para que no pierdan color","Porque el aceite se enrancia"],"Sin acidez ni esterilización, el aceite puede favorecer el botulismo."],
["cocina","p","¿Qué no se debe hacer nunca con la trufa blanca?",["Cocinarla","Laminarla cruda","Rallarla sobre pasta"],"El calor destruye su aroma: se usa cruda."],
["cocina","i","¿Qué ocurre si bebes alcohol después de comer coprino entintado?",["Sofocos y palpitaciones","Nada","Te da sueño"],"Su coprina bloquea la eliminación del alcohol, como algunos fármacos contra el alcoholismo."],
["mundo","p","¿Cuál es la seta comestible más grande del mundo?",["Termitomyces titanicus","Boletus edulis","Macrolepiota procera"],"Su sombrero puede superar el metro de diámetro."],
["mundo","p","¿Qué provincia española es una de las mayores productoras de trufa negra del mundo?",["Teruel","Lugo","Murcia"],"La comarca de Sarrión, en Teruel, es una de las grandes zonas truferas."],
["mundo","i","¿Qué hongo crece sobre una oruga en las praderas del Himalaya?",["Cordyceps del Tíbet","Matsutake","Enoki"],"Ophiocordyceps sinensis parasita larvas de polilla enterradas."],
["mundo","i","¿De qué país es típico el digüeñe, que se come crudo en ensalada?",["Chile","Japón","Marruecos"],"Cyttaria espinosae crece en los robles del sur de Chile y Argentina."],
["glosario","p","¿Qué parte del hongo es «el hongo de verdad» y vive bajo tierra o en la madera?",["El micelio","El sombrero","La volva"],"La seta es solo el fruto; el micelio es el organismo."],
["glosario","i","¿Qué es una micorriza?",["Una alianza entre hongo y raíces de árbol","Un tipo de veneno","Las esporas de las trufas"],"Por eso cada seta sale junto a ciertos árboles."]
];
function genQ(t){
 const po=pool(),n=nO()-1;
 if(!["foto","distingue","edib","mes"].includes(t)&&Math.random()<.35){const b=QB.filter(x=>x[0]===t&&(lvl==="e"||x[1]==="p"||(lvl==="i"&&x[1]==="i")));if(b.length){const x=pk(b);return mk(x[2],x[3][0],shf(x[3].slice(1)).slice(0,n),{ex:x[4]})}}
 if(t==="mes"){const pm=po.filter(s=>s.m.includes(mesAct));const pp=pm.length>=4?pm:po;const s=pk(pp);if(Math.random()<.5)return mk(`Esta seta sale en ${MESL[mesAct-1]}. ¿Cuál es?`,nm1(s),dis(s,n,po).map(nm1),{img:img(s),ex:exS(s)});return mk(`¿Cómo se clasifica ${nm1(s)}, que sale ahora en ${MESL[mesAct-1]}?`,CAT(s),shf(["Comestible","Tóxica","Mortal","No culinaria"].filter(x=>x!==CAT(s))).slice(0,n),{img:img(s),ex:exS(s)})}
 if(t==="foto"){const s=pk(po);return mk("¿Qué seta es?",nm1(s),dis(s,n,po).map(nm1),{img:img(s),ex:exS(s)})}
 if(t==="distingue"){const s=pk(po);const d=dis(s,n,po);return mk(`¿Cuál de estas es ${nm1(s)}?`,nm1(s),d.map(nm1),{ph:1,gh:img(s),bh:d.map(x=>img(x)),ex:exS(s)})}
 if(t==="edib"){const s=pk(po);const c=CAT(s);return mk(`¿Cómo se clasifica ${nm1(s)}?`,c,shf(CATS.filter(x=>x!==c)).slice(0,n),{img:img(s),ex:exS(s)+(s.tox?" "+s.tox.split(". ")[0]+".":"")+(s.e==="pre"?" «Con precaución» no significa comestible sin más: lee siempre sus inconvenientes.":"")})}
 if(t==="mundo"){
  /* solo especies de distribución concreta (fuera de la península), para que no haya respuestas «incorrectas» que en realidad sean ciertas */
  const W=S2.filter(hasF),E=W.filter(s=>["shiitake","matsutake","cordyceps","termitomyces","terfezia","bisporigera","cyttaria","aseroe","magnatum"].includes(s.id)),cont=s=>new Set((GEO[s.id]||[]).map(c=>PAIS[c]));
  if(Math.random()<.5){const s=pk(E);const cs=cont(s);const ok=pk(GEO[s.id].filter(c=>c!=="España"));const bad=shf(Object.keys(PAIS).filter(c=>!cs.has(PAIS[c])));return mk(`¿En qué país se conoce ${nm1(s)}?`,ok,bad.slice(0,n),{img:img(s),ex:`${nm1(s)} se conoce en: ${GEO[s.id].join(", ")}.`})}
  const s=pk(W);const c=pk(GEO[s.id].filter(x=>x!=="España"));const bad=shf(E.filter(x=>x!==s&&![...cont(x)].includes(PAIS[c])));return mk(`¿Cuál de estas setas es típica de ${c} (${PAIS[c]})?`,nm1(s),bad.slice(0,n).map(nm1),{ex:`${nm1(s)}: ${s.hab}`})}
 if(t==="temporada"){const c=po.filter(isPen).map(s=>{const k=SEAS.map(([nm,ms])=>[nm,ms.filter(m=>s.m.includes(m)).length]).sort((x,y)=>y[1]-x[1]);return k[0][1]>k[1][1]?[s,k[0][0]]:null}).filter(Boolean);const [s,ok]=pk(c);return mk(`¿En qué estación es más fácil encontrar ${nm1(s)}?`,ok,shf(SEAS.map(x=>x[0]).filter(x=>x!==ok)).slice(0,n),{img:img(s),ex:`Sale en ${s.m.map(m=>MESL[m-1]).join(", ")}.`})}
 if(t==="glosario"){const g=pk(GL);const f=gfoto(g[0]);return mk(`«${g[1]}» ¿A qué término corresponde?`,gkey(g[0]),shf(GL.filter(x=>x!==g)).slice(0,n).map(x=>gkey(x[0])),{ex:`${gkey(g[0])}: ${g[1]}`})}
 if(t==="seguridad"){const x=pk(SIND);if(Math.random()<.5){const s=BY[pk(x.sp)];return mk(`¿Qué tipo de intoxicación produce ${nm1(s)}?`,x.n,shf(SIND.filter(y=>y!==x&&!y.sp.includes(s.id)).map(y=>y.n)).slice(0,n),{img:hasF(s)?img(s):"",ex:`${x.n}: ${x.s}`})}
  return mk(`¿Cuánto tardan en aparecer los síntomas del síndrome ${x.n.toLowerCase()}?`,x.t,shf([...new Set(SIND.filter(y=>y.t!==x.t).map(y=>y.t))]).slice(0,n),{ex:`${x.n}: ${x.s}`})}
 if(t==="cocina"){const r=pk(REC);const s=BY[r.sp[0]];return mk(`¿Qué seta protagoniza la receta «${r.t}»?`,nm1(s),dis(s,n,S.filter(x=>!r.sp.includes(x.id))).map(nm1),{img:hasF(s)?"":"",ex:`${r.t}: ${r.p[0]}`})}
 return null;
}
function empieza(k){const qs=[],seen=new Set();let tr=0;while(qs.length<10&&tr<300){tr++;let q=null;try{q=genQ(k==="general"?pk(TT.slice(1))[0]:k)}catch(e){}if(q&&q.opts.length>1&&!seen.has(q.key)){seen.add(q.key);qs.push(q)}}QS={k,qs,i:0,ok:0};pintaQ();window.scrollTo(0,0)}
function menuTest(){
 QS=null;const b=tst().best||{};
 $("quiz").innerHTML=`<p class="lead">${NOMBRE}, elige tu nivel y un tema, o haz el test general. Cada test tiene 10 preguntas; tu mejor nota queda guardada.</p><div class="lvl" id="lvl">${LV.map(([k,t])=>`<button data-l="${k}" class="${lvl===k?"on":""}">${t}</button>`).join("")}</div><div class="qt">${TT.map(([k,t,d,sp],i)=>{const be=b[k+"_"+lvl];return`<button data-k="${k}" class="${i===0?"wide":""}">${img(BY[sp])}${be!=null?`<em class="glass">${be}/10</em>`:""}<div class="tx"><b>${t}</b><small>${d}</small></div></button>`}).join("")}</div>`;
 $("lvl").onclick=e=>{const x=e.target.closest("button");if(x){lvl=x.dataset.l;menuTest()}};
 $("quiz").querySelectorAll(".qt button").forEach(x=>x.onclick=()=>empieza(x.dataset.k));
}
function pintaQ(){
 const S_=QS,q=S_.qs[S_.i],tt=TT.find(x=>x[0]===S_.k)[1];
 if(!q)return fin();
 $("quiz").innerHTML=`<div class="qz"><div class="qp"><button id="qx" aria-label="Salir">×</button><div class="bar2"><i style="width:${S_.i/S_.qs.length*100}%"></i></div><span>${S_.i+1}/${S_.qs.length}</span></div><div class="qc">${q.img?`<div class="im">${q.img}</div>`:""}<div class="tx"><p class="cnt" style="margin:0 0 4px">${tt} · ${LV.find(x=>x[0]===lvl)[1]}</p><p class="q">${q.q}</p>${q.ph?`<div class="po">${q.opts.map((o,i)=>`<button data-i="${i}" aria-label="Opción ${i+1}">${o.h}<span>${o.t}</span></button>`).join("")}</div>`:`<div class="opts">${q.opts.map((o,i)=>`<button data-i="${i}">${o.t}</button>`).join("")}</div>`}<div id="qe"></div></div></div></div>`;
 $("qx").onclick=menuTest;
 $("quiz").querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{
  if(q.done)return;q.done=1;const o=q.opts[+b.dataset.i];if(o.c)S_.ok++;
  $("quiz").querySelectorAll("[data-i]").forEach(x=>{const oo=q.opts[+x.dataset.i];if(oo.c)x.classList.add("ok");else if(x===b)x.classList.add("ko")});
  const po=$("quiz").querySelector(".po");if(po)po.classList.add("done");
  $("qe").innerHTML=`<div class="qe ${o.c?"ok":"ko"}"><b>${o.c?`¡Correcto, ${NOMBRE}!`:`No es esa, ${NOMBRE}.`}</b> ${q.ex}</div><p style="margin-top:12px"><button class="btn" id="qn">${S_.i+1<S_.qs.length?"Siguiente":"Ver resultado"}</button></p>`;
  $("qn").onclick=()=>{S_.i++;pintaQ();window.scrollTo(0,0)};
 });
}
function fin(){
 const S_=QS,k=S_.k+"_"+lvl,o=tst();o.best=o.best||{};const prev=o.best[k];o.best[k]=Math.max(prev||0,S_.ok);tsave(o);
 const m=S_.ok===10?`¡Perfecto, ${NOMBRE}! Eres todo un micólogo.`:S_.ok>=8?`¡Sobresaliente, ${NOMBRE}!`:S_.ok>=6?`Aprobado, ${NOMBRE}. Repasa las fichas y sube nota.`:`${NOMBRE}, toca repasar: prueba un nivel más fácil o mira el catálogo.`;
 $("quiz").innerHTML=`<div class="qr"><p class="cnt">${TT.find(x=>x[0]===S_.k)[1]} · ${LV.find(x=>x[0]===lvl)[1]}</p><div class="big">${S_.ok}<span style="font-size:34px;color:var(--mut)">/10</span></div><p style="font-size:18px;font-weight:700;margin:8px 0 4px">${m}</p><p class="cnt">${prev!=null?`Tu mejor nota anterior: ${prev}/10`:"Primera vez en este test."}</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px"><button class="btn" id="qa">Repetir</button><button class="btn alt" id="qm">Elegir otro test</button></div></div>`;
 $("qa").onclick=()=>empieza(S_.k);$("qm").onclick=menuTest;
}

/* ---------- seguridad y normativa ---------- */
$("sind").innerHTML=SIND.map(x=>`<div class="${x.l==="larga"?"l":""}"><b>${x.n}</b><small>Latencia ${x.l}: ${x.t}</small>${x.s}<br>${x.sp.map(i=>`<button class="lk" data-id="${i}">${nm1(BY[i])}</button>`).join("")}</div>`).join("");
$("sind").onclick=e=>{const b=e.target.closest("button");if(b)ficha(b.dataset.id)};
$("rules").innerHTML=[["Solo lo que conoces al 100 %","Si dudas entre dos especies, no es comestible. Ni una foto ni una app bastan."],["Saca la seta entera","Desentierra la base con navaja: la volva separa a las Amanitas mortales del resto."],["Cesta, nunca bolsa","La cesta airea, evita que fermenten y deja caer esporas. Separa las dudosas."],["Cocinar no desintoxica","Las toxinas graves resisten calor, secado y congelación. La colmenilla es la excepción: siempre bien hecha."],["Sin mitos","El ajo que ennegrece, la cuchara de plata o «si los animales la comen» no sirven para nada."],["Poca cantidad al principio","Con una especie nueva y segura, come poco la primera vez y guarda un ejemplar crudo."],["Nunca a niños pequeños ni embarazadas","Si no hay certeza absoluta, mejor ni probar."],["Pide ayuda experta","Las sociedades micológicas revisan cestas en temporada."]].map(([a,b])=>`<div><b>${a}</b><p>${b}</p></div>`).join("");
$("kg").innerHTML=[["Aragón","3 kg sin permiso",3],["Andalucía","3–5 kg según provincia",5],["C. Valenciana","hasta unos 6 kg",6],["Aragón con permiso","hasta 12 kg en zonas reguladas",12],["La mayoría","entre 3 y 5 kg",5]].map(([a,b,w])=>`<div><b>${a}</b><span><i style="width:${w/12*100}%"></i><small style="color:var(--mut)">${b}</small></span></div>`).join("");
$("nrm").innerHTML=[["Castilla y León","La más estricta. En los montes del programa Micocyl hace falta permiso incluso para consumo propio (micocyl.es o su app), por día, varios días o temporada. Los menores de 14 años no lo necesitan, pero van con un adulto que lo tenga. No se recoge donde haya cacería colectiva."],["Aragón","Sin permiso, hasta 3 kg por persona y día para consumo propio. En zonas reguladas, el permiso recreativo permite hasta 12 kg."],["Andalucía","Cada provincia publica sus condiciones cada temporada, con límites de 3 a 5 kg. Solo de la salida a la puesta del sol."],["Comunidad Valenciana","Para consumo propio, hasta unos 6 kg; por encima hace falta permiso."],["Cataluña","No hay un sistema general de permisos, pero sí recomendaciones, y espacios naturales y fincas pueden tener normas propias."],["Madrid","En parte de la Sierra de Guadarrama solo se puede recoger en zonas reguladas."],["En todas partes","Cesta y navaja, nada de rastrillos. No remuevas el suelo ni rompas lo que no te lleves. En fincas privadas manda el propietario."]].map(([a,b])=>`<div><b>${a}</b><p>${b}</p></div>`).join("");
$("soc").innerHTML=[["Sociedad Micológica de Madrid","Una de las más veteranas; exposiciones y cursos."],["Societat Catalana de Micologia","Referencia en Cataluña."],["Sociedad de Ciencias Aranzadi","Su departamento de micología es muy activo en el País Vasco."],["Asociación Vallisoletana de Micología","Colabora en las jornadas de Castilla y León."]].map(([a,b])=>`<div><b>${a}</b><p>${b}</p></div>`).join("");

/* ---------- créditos ---------- */
{const L=S.filter(s=>P[s.id]).map(s=>[nm1(s),P[s.id]]).concat(Object.keys(P).filter(k=>k.startsWith("g_")).map(k=>[k.slice(2),P[k]]));
 $("cred").innerHTML=L.map(([n,p])=>`<li><b>${esc(n)}</b>: ${esc(p.a)} · ${esc(p.l)} · <a href="${/^https:\/\//.test(p.u)?esc(p.u):"#"}">${/inaturalist/.test(p.u)?"iNaturalist":"Wikimedia Commons"}</a></li>`).join("")}
/* ---------- app instalable ---------- */
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
 navigator.serviceWorker.register("sw.js").then(reg=>{
  const show=w=>{const t=$("upd2");t.hidden=false;t.onclick=()=>{t.textContent="Actualizando…";w.postMessage("actualizar")}};
  if(reg.waiting&&navigator.serviceWorker.controller)show(reg.waiting);
  /* en iPhone/Android la app instalada se "despierta" sin recargar: busca versión nueva al volver a ella y cada 30 min */
  const chk=()=>{if(navigator.onLine)reg.update().catch(()=>{})};document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")chk()});window.addEventListener("focus",chk);window.addEventListener("online",chk);setInterval(chk,30*60*1000);chk();
  reg.addEventListener("updatefound",()=>{const w=reg.installing;w&&w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)show(w)})});
  setInterval(()=>reg.update().catch(()=>{}),36e5);
 }).catch(()=>{});
 let rl=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!rl){rl=true;location.reload()}});
}
{const sa=matchMedia("(display-mode: standalone)").matches||navigator.standalone;let dp=null;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 if(!sa&&ios){$("instBox").hidden=false;$("instTx").textContent="En el iPhone: toca Compartir y luego «Añadir a pantalla de inicio».";$("instBtn").hidden=true}
 addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;$("instBox").hidden=false});
 $("instBtn").onclick=async()=>{if(!dp)return;dp.prompt();await dp.userChoice.catch(()=>{});dp=null;$("instBox").hidden=true};
 addEventListener("appinstalled",()=>{$("instBox").hidden=true});}
/* copia de seguridad */
$("bkExp").onclick=()=>{
 const o={app:"micoteca",v:1,fecha:new Date().toISOString(),hallazgos:items,salidas:sal,test:tst()};
 const b=new Blob([JSON.stringify(o)],{type:"application/json"});const u=URL.createObjectURL(b);
 const a=document.createElement("a");a.href=u;a.download="micoteca-copia-"+hoy()+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
 $("bkOk").textContent="Copia descargada. Guárdala en Drive o envíatela por correo.";
};
$("bkImp").onclick=()=>$("bkFile").click();
$("bkFile").onchange=async()=>{
 const f=$("bkFile").files[0];if(!f)return;
 try{const o=JSON.parse(await f.text());if(o.app!=="micoteca")throw 0;
  const mix=(a,b)=>{const m=new Map(a.map(x=>[x._id,x]));(b||[]).forEach(x=>{if(x&&x._id&&!m.has(x._id))m.set(x._id,x)});return[...m.values()]};
  items=mix(items,o.hallazgos);sal=mix(sal,o.salidas);
  try{localStorage.setItem(LK,JSON.stringify(items));localStorage.setItem(SK,JSON.stringify(sal))}catch(e){}
  if(o.test&&o.test.best){const t=tst();t.best=t.best||{};for(const[k,v]of Object.entries(o.test.best))t.best[k]=Math.max(t.best[k]||0,+v||0);tsave(t)}
  refresca();$("bkOk").textContent=`Copia restaurada: ${items.length} hallazgos y ${sal.length} salidas.`;
 }catch(e){$("bkOk").textContent="Ese archivo no es una copia de Micoteca."}
 $("bkFile").value="";
};
/* ubicación */
const gps=(ok,ko)=>{if(!navigator.geolocation)return ko("Este móvil no permite la ubicación.");navigator.geolocation.getCurrentPosition(p=>ok(p.coords),()=>ko("No se pudo obtener la ubicación. Revisa el permiso de ubicación."),{enableHighAccuracy:true,timeout:15000,maximumAge:60000})};
$("dGPS").onclick=()=>{const b=$("dGPS");b.textContent="Buscando…";gps(c=>{$("dL").value=($("dL").value?$("dL").value+" · ":"")+c.latitude.toFixed(4)+", "+c.longitude.toFixed(4);b.textContent="Ubicación añadida"},m=>{b.textContent="Usar mi ubicación";$("dOk").textContent=m})};
let yo=null;
$("mYo").onclick=()=>{gps(c=>{if(!mapa)return;if(yo)yo.remove();yo=L.circleMarker([c.latitude,c.longitude],{radius:9,color:"#fff",weight:3,fillColor:"#2f6fd6",fillOpacity:1}).addTo(mapa).bindPopup("Estás aquí");mapa.setView([c.latitude,c.longitude],9);yo.openPopup()},m=>alert(m))};


/* ---------- modo campo ---------- */
{const CK="micoteca-campo",b=$("campoB");const set=on=>{document.body.classList.toggle("campo",on);b.setAttribute("aria-pressed",on);try{localStorage.setItem(CK,on?"1":"")}catch(e){}};
 let on=false;try{on=localStorage.getItem(CK)==="1"}catch(e){}set(on);b.onclick=()=>set(!document.body.classList.contains("campo"))}

/* ---------- recordatorio de copia de seguridad ---------- */

function recuerdaCopia(){const box=$("bkRem");if(!box)return;let st={};try{st=JSON.parse(localStorage.getItem("micoteca-copia")||"{}")}catch(e){}
 const n=items.length,dias=t=>t?(Date.now()-t)/864e5:1e9;
 const nuevos=n-(st.n||0);const show=n>0&&nuevos>0&&dias(st.copia)>30&&dias(st.luego)>7;box.hidden=!show;
 if(show)$("bkRemTx").textContent=st.copia?`Tienes ${nuevos} ${nuevos===1?"hallazgo nuevo":"hallazgos nuevos"} desde tu última copia. Si pierdes el móvil o borras la app, se pierden.`:`Tus ${n} ${n===1?"hallazgo solo está":"hallazgos solo están"} en este móvil. Si lo pierdes o borras la app, se pierden.`}
const apuntaCopia=()=>{let st={};try{st=JSON.parse(localStorage.getItem("micoteca-copia")||"{}")}catch(e){}st.copia=Date.now();st.n=items.length;try{localStorage.setItem("micoteca-copia",JSON.stringify(st))}catch(e){}recuerdaCopia()};
{const ex=$("bkExp").onclick;$("bkExp").onclick=()=>{ex();apuntaCopia()}}
$("bkRemGo").onclick=()=>{$("bkExp").onclick();$("bkRem").hidden=true};
$("bkRemX").onclick=()=>{let st={};try{st=JSON.parse(localStorage.getItem("micoteca-copia")||"{}")}catch(e){}st.luego=Date.now();try{localStorage.setItem("micoteca-copia",JSON.stringify(st))}catch(e){}$("bkRem").hidden=true};
recuerdaCopia();
/* ---------- avistamientos recientes cerca (iNaturalist) ---------- */
let avC=null;
const SCI={};S.forEach(s=>{SCI[s.c.toLowerCase()]=s.id});
function km(a,b,c,d){const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))}
$("avB").onclick=()=>{const tx=$("avTx"),L0=$("avL");
 if(!navigator.onLine){tx.textContent="Sin conexión: esto necesita internet. El resto de la app funciona igual.";return}
 tx.textContent="Buscando tu ubicación…";L0.innerHTML="";
 gps(async c=>{tx.textContent="Buscando avistamientos…";
  const d1=new Date(Date.now()-30*864e5).toISOString().slice(0,10);
  const u=`https://api.inaturalist.org/v1/observations?lat=${c.latitude.toFixed(3)}&lng=${c.longitude.toFixed(3)}&radius=40&iconic_taxa=Fungi&quality_grade=research&d1=${d1}&photos=true&order_by=observed_on&order=desc&per_page=40&locale=es`;
  try{const r=await fetch(u);if(!r.ok)throw 0;const j=await r.json();const R=(j.results||[]).filter(o=>o.taxon&&o.geojson);
   if(!R.length){tx.textContent="No hay avistamientos verificados en los últimos 30 días a menos de 40 km. Prueba otro día o más cerca del monte.";return}
   tx.textContent=`${R.length} avistamientos en los últimos 30 días a menos de 40 km. Verificados por la comunidad de iNaturalist: orientan, pero no confirman que una seta concreta sea igual.`;
   if(mapa){if(avC)avC.remove();avC=L.layerGroup().addTo(mapa)}
   L0.innerHTML=R.map((o,i)=>{const [lo,la]=o.geojson.coordinates,t=o.taxon,sci=(t.name||"").toLowerCase(),id=SCI[sci];
    const foto=(o.photos[0]&&o.photos[0].url||"").replace("square","small");const nom=t.preferred_common_name||t.name;
    if(avC)L.circleMarker([la,lo],{radius:7,color:"#fff",weight:2,fillColor:"#8a5cc2",fillOpacity:.95}).addTo(avC).bindPopup(`<b>${esc(nom)}</b><br><i>${esc(t.name)}</i><br>${esc(o.observed_on||"")}`);
    return `<button class="av" data-i="${i}"${id?` data-id="${id}"`:""}><img src="${esc(foto)}" alt="" loading="lazy"><span><b>${esc(nom)}</b><i>${esc(t.name)}</i> · ${Math.round(km(c.latitude,c.longitude,la,lo))} km · ${o.observed_on?new Date(o.observed_on+"T12:00").toLocaleDateString("es-ES",{day:"numeric",month:"short"}):""}${id?"<br><em>Ver ficha</em>":""}</span></button>`}).join("");
   L0.querySelectorAll(".av").forEach(b=>b.onclick=()=>{if(b.dataset.id)ficha(b.dataset.id);else window.open("https://www.inaturalist.org/observations/"+R[+b.dataset.i].id,"_blank","noopener")});
   if(mapa){if(yo)yo.remove();yo=L.circleMarker([c.latitude,c.longitude],{radius:9,color:"#fff",weight:3,fillColor:"#2f6fd6",fillOpacity:1}).addTo(mapa).bindPopup("Estás aquí");mapa.setView([c.latitude,c.longitude],9)}
  }catch(e){tx.textContent="No se pudo conectar con iNaturalist. Inténtalo de nuevo en un rato."}
 },m=>{tx.textContent=m})};
/* ---------- nombre de Seek o Lens ---------- */
const SYN={"rovello":"niscalo","robellon":"niscalo","saffron milk cap":"niscalo","red pine mushroom":"niscalo","boleto comestible":"boletus","hongo":"boletus","porcini":"boletus","cep":"boletus","penny bun":"boletus","king bolete":"boletus","calabaza":"boletus","cantarela":"rebozuelo","chantarela":"rebozuelo","chanterelle":"rebozuelo","girolle":"rebozuelo","girgola":"ostra","oyster mushroom":"ostra","king oyster":"cardo","perrechico":"perretxiko","seta de san jorge":"perretxiko","st george":"perretxiko","galamperna":"parasol","apagador":"parasol","parasol mushroom":"parasol","matacandil":"barbuda","shaggy ink cap":"barbuda","shaggy mane":"barbuda","lawyer":"barbuda","champinon":"agaricus","field mushroom":"agaricus","meadow mushroom":"agaricus","yellow stainer":"xanthodermus","death cap":"phalloides","fly agaric":"amuscaria","panther cap":"pantherina","caesar":"caesarea","destroying angel":"bisporigera","chicken of the woods":"laetiporus","sulphur shelf":"laetiporus","lion's mane":"hericium","melena de leon":"hericium","morel":"colmenilla","morilla":"colmenilla","false morel":"gyromitra","black trumpet":"trompeta","horn of plenty":"trompeta","hedgehog mushroom":"lengua","wood hedgehog":"lengua","black truffle":"trufa","perigord":"trufa","white truffle":"magnatum","alba truffle":"magnatum","desert truffle":"terfezia","criadilla":"terfezia","octopus stinkhorn":"clathrus","devil's fingers":"clathrus","starfish fungus":"aseroe","anemone stinkhorn":"aseroe","velvet shank":"enoki","jelly ear":"oreja","wood ear":"oreja","deadly webcap":"cortinarius","fool's webcap":"cortinarius","sickener":"emetica","devil's bolete":"satanas","satan's bolete":"satanas","bitter bolete":"felleus","slippery jack":"suillus","jack-o'-lantern":"omphalotus","jack o lantern":"omphalotus","yellow knight":"equestre","man on horseback":"equestre","grey knight":"negrilla","charcoal burner":"cyanoxantha","false chanterelle":"hygrophoropsis","woolly milkcap":"torminosus","livid pinkgill":"entoloma","common ink cap":"atramentaria","march mushroom":"marzuelo","lingzhi":"reishi","shiitake":"shiitake","enokitake":"enoki","caterpillar fungus":"cordyceps","yartsa":"cordyceps","boletus satanas":"satanas","coprinus atramentarius":"atramentaria","inocybe patouillardii":"inocybe","tricholoma flavovirens":"equestre","tricholoma auratum":"equestre","lentinus edodes":"shiitake","cordyceps sinensis":"cordyceps","ganoderma lingzhi":"reishi","lepiota procera":"parasol","rubroboletus":"satanas","boletus aereus":"aereus","lactarius vinosus":"sanguifluus","lactarius semisanguifluus":"sanguifluus","calocybe":"perretxiko","flammulina filiformis":"enoki"};
function nombreA(txt){
 const n=norm(txt||"").replace(/[^a-z0-9ñ' -]/g," ").replace(/\s+/g," ").trim();if(!n)return{n:"",ex:[],gen:[]};
 const ex=[];const add=s=>{if(s&&!ex.includes(s))ex.push(s)};
 S.forEach(s=>{if(n.includes(norm(s.c)))add(s)});
 S.forEach(s=>s.n.split(",").forEach(x=>{const k=norm(x.trim());if(k.length>3&&n.includes(k))add(s)}));
 Object.entries(SYN).forEach(([k,id])=>{if(n.includes(norm(k)))add(BY[id])});
 const gen=ex.length?[]:S.filter(s=>{const g=norm(s.c.split(" ")[0]);return g.length>3&&n.split(" ").includes(g)});
 return{n,ex,gen};
}
function pintaNom(txt){
 const box=$("nomRes");const t=(txt||"").trim();if(!t){box.innerHTML="";return}
 const r=nombreA(t);const q=encodeURIComponent(t);
 const fila=s=>`<button data-id="${s.id}"><div class="th">${img(s,{dec:1})}</div><span><b>${nm1(s)}</b><span class="it">${s.c}</span><br>${tag(s.e)}</span><em>Ficha</em></button>`;
 let h="";
 if(r.ex.length)h=`<p class="cnt" style="margin-top:14px">Coincide con:</p><div class="rr">${r.ex.slice(0,4).map(fila).join("")}</div><div class="warn">Abre la ficha y revisa sus gemelas peligrosas antes de fiarte del resultado.</div>`;
 else if(r.gen.length)h=`<div class="warn" style="margin-top:14px">${r.n.split(" ").length>1?"<b>Esa especie exacta no tiene ficha</b>, pero estas son de su mismo género. Compáralas con cuidado:":"<b>Solo ha llegado al género.</b> Hay varias especies posibles y alguna puede ser peligrosa: compara con estas fichas."}</div><div class="rr" style="margin-top:10px">${r.gen.map(fila).join("")}</div>`;
 else h=`<p class="cnt" style="margin-top:14px">Esa especie no está en el catálogo de la app. Puedes consultarla aquí:</p><div class="webg"><a href="https://www.inaturalist.org/taxa/search?q=${q}"><i>iN</i>iNaturalist</a><a href="https://www.google.com/search?q=${q}+seta+toxicidad"><i>G</i>Google</a></div><div class="warn">Sin ficha no hay forma de ver sus gemelas peligrosas: no la consumas.</div>`;
 box.innerHTML=h;
 box.querySelectorAll("button[data-id]").forEach(b=>b.onclick=()=>ficha(b.dataset.id));
}
$("nomF").onsubmit=e=>{e.preventDefault();pintaNom($("nomQ").value);$("nomQ").blur()};
$("nomQ").oninput=()=>pintaNom($("nomQ").value);
/* llegada desde «Compartir» en Android */
{const sp=new URLSearchParams(location.search);if(sp.has("text")||sp.has("title")||sp.has("url")){const t=[sp.get("title"),sp.get("text"),sp.get("url")].filter(Boolean).join(" ");history.replaceState(null,"",location.pathname+"#identificar");setTimeout(()=>{$("idSeg").querySelector('[data-m="f"]').click();$("nomQ").value=t.slice(0,200);pintaNom(t)},0)}}

/* ---------- navegación ---------- */
const TAB={catalogo:["catalogo"],identificar:["identificar"],consulta:["consulta"],claves:["claves"],comparador:["comparador"],esporada:["esporada"],glosario:["glosario"],mapa:["mapa"],temporada:["prevision","temporada"],recetas:["recetas"],biblioteca:["biblioteca"],diario:["diario"],logros:["logros"],test:["test"],seguridad:["seguridad","normativa"]};
const TIT=Object.fromEntries(TILES.map(([h,t])=>[h,t]));
const ALIAS={prevision:"temporada",normas:"seguridad",normativa:"seguridad"};
const secs=[...document.querySelectorAll("section.v")];
let iniciado={};
function refresca(){if(typeof recuerdaCopia==="function")recuerdaCopia();pintaLib();pintaSal();pintaInicio();if(location.hash==="#logros")pintaLogros();if(location.hash==="#catalogo")pinta()}
let cur=null;const POS={};
function ruta(){
 if(cur!==null)POS[cur]=window.scrollY;
 const h=location.hash.slice(1),tab=TAB[h]?h:ALIAS[h]||"";
 const home=!tab;cur=tab||"home";
 $("home").classList.toggle("on",home);$("main").hidden=home;$("top").classList.toggle("on",!home);
 document.querySelectorAll("#nav a").forEach(x=>{const on=x.dataset.t===tab;x.classList.toggle("on",on);if(on)x.setAttribute("aria-current","page");else x.removeAttribute("aria-current")});
 if(home){pintaInicio();const y=POS.home||0;requestAnimationFrame(()=>{window.scrollTo(0,y);requestAnimationFrame(()=>window.scrollTo(0,y))});return}
 $("topT").textContent=TIT[tab];
 const vs=TAB[tab];secs.forEach(s=>s.classList.toggle("on",vs.includes(s.id.slice(2))));
 if(!iniciado[tab]){iniciado[tab]=1;({catalogo:pinta,claves:clave,comparador:()=>compara("caesarea","amuscaria"),glosario:()=>pintaGlo(""),temporada:prevision,recetas:pintaRec,test:menuTest})[tab]?.()}
 if(tab==="catalogo")pinta();if(tab==="mapa")iniciaMapa();if(tab==="logros")pintaLogros();
 window.scrollTo(0,0);
}
if("scrollRestoration" in history)history.scrollRestoration="manual";
addEventListener("hashchange",ruta);
ruta();
}
