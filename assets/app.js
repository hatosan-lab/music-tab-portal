(()=>{"use strict";
const D=window.HML_DATA;
const U="UNISON SQUARE GARDEN";

const CR=window.HML_CREDITS;
const credit=s=>CR.songs[s.uid]||null;
const names=(s,k)=>credit(s)?.[k]||[];
const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
const creditLines=s=>{const c=credit(s);if(!c)return[];if(!c.l.length&&!c.c.length)return[["作詞・作曲","未確認"]];const j=a=>a.join("・")||"未確認";return same(c.l,c.c)?[["作詞・作曲",j(c.l)]]:[["作詞",j(c.l)],["作曲",j(c.c)]]};
const creditText=s=>creditLines(s).map(([k,v])=>`${k}：${v}`).join(" ／ ");
const SONGS=[];D.songs.forEach(s=>{SONGS[s.id]=s});
const US=SONGS.filter(s=>s.artist===U);
const rels=s=>[...new Set([...s.releases.filter(r=>r!=="シングル"||!s.singles?.length),...(s.singles||[]).map(n=>"シングル「"+n.replace("（配信）","")+"」")])];
const mediaOf=(s,kind)=>D.media.filter(m=>(!kind||m.kind===kind)&&m.list.some(e=>e[0]===s.id));
const h=(tag,attrs,...kids)=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs||{})){if(v==null||v===false)continue;if(k.startsWith("on"))e.addEventListener(k.slice(2),v);else if(k==="class")e.className=v;else e.setAttribute(k,v===true?"":v)}e.append(...kids.flat(Infinity).filter(x=>x!=null&&x!==false));return e};
const link=(to,text,cls)=>h("a",{href:"#"+to,class:cls},text);
const panel=(...k)=>h("section",{class:"panel"},k);
const cards=items=>h("ul",{class:"cards"},items.map(([to,t,...d])=>h("li",{},h("a",{href:"#"+to,class:"focus-card"},h("strong",{},t),d.map(x=>h("span",{},x))))));
const def=(target,unit,period,method,coverage)=>h("dl",{class:"def"},[["集計対象",target],["集計単位",unit],["対象期間",period],["計算方法",method],["網羅性",coverage]].filter(x=>x[1]).map(([t,d])=>h("div",{},h("dt",{},t),h("dd",{},d))));
const songLinks=(...k)=>h("div",{class:"song-links"},k);
const H2=(t,sub)=>h("h2",{},t,sub&&h("small",{},sub));
const note=t=>h("p",{class:"note"},t);
const HOSTS={tab:["store.piascore.com"],video:["youtube.com","www.youtube.com","m.youtube.com","youtu.be","x.com","twitter.com","www.twitter.com"],article:["note.com","www.note.com"],contact:["teal-freighter-656.notion.site"]};
const SOURCES=new Set();(function walk(x){if(typeof x==="string"){if(/^https?:\/\//.test(x))SOURCES.add(x)}else if(x&&typeof x==="object")Object.values(x).forEach(walk)})([D,SONGS]);
const source=(u,text="出典 ↗")=>(Array.isArray(u)&&(u=u[0]),SOURCES.has(u))&&/^https?:\/\//.test(u)?h("a",{href:u,target:"_blank",rel:"noopener noreferrer",class:"src"},text):null;
const safeUrl=(raw,kind)=>{if(typeof raw!=="string"||!/^https:\/\//i.test(raw))return null;try{const u=new URL(raw);if(u.protocol!=="https:"||u.username||u.password||u.port||!HOSTS[kind].includes(u.hostname.toLowerCase()))return null;return u.href}catch{return null}};
const ext=(url,kind,text,cls,title)=>{const u=safeUrl(url,kind);return u&&h("a",{href:u,target:"_blank",rel:"noopener noreferrer",class:cls,title},text)};
const tabUrl=s=>/^[1-9]\d{0,11}$/.test(String(s.scoreId||""))?`https://store.piascore.com/scores/${s.scoreId}`:null;
const norm=v=>String(v??"").normalize("NFKC").toLocaleLowerCase("ja-JP");
const songLink=s=>link(`/song/${s.id}`,s.title);
const LABELED=/日$|日・公開日$|曲順|キー|カポ|BPM|曲数|曲目|未取得|映像|音源|収録ページ|DISC|形態|相手|理由/;
const table=(heads,rows)=>(rows.forEach(r=>[...r.children].forEach((td,i)=>{const t=td.textContent.trim();if(t==="—")td.classList.add("na");td.setAttribute("data-l",i&&!["曲名","TAB","#"].includes(heads[i])&&(LABELED.test(heads[i])||/^([0-9.]+%?|未確認|不明|なし|あり)$/.test(t))?heads[i]:"")})),h("div",{class:"list scroll"},h("table",{class:"stack"},h("thead",{},h("tr",{},heads.map(x=>h("th",{},x)))),h("tbody",{},rows))));
const bars=(items,{sample}={})=>{const max=Math.max(1,...items.map(i=>i.v));return h("div",{class:"bars"},items.map(i=>{const f=h("span",{class:"f"});f.style.width=`${i.v/max*100}%`;const kids=[h("span",{class:"l",title:i.l},i.l),h("span",{class:"t"},f),h("span",{class:"v"},i.txt??String(i.v))];const cls="bar"+(sample?" smp":"");const tip_=`${i.l}\n${i.tip||i.txt||i.v}`;return i.to?h("a",{href:"#"+i.to,class:cls,"data-tip":tip_},kids):i.on?h("button",{type:"button",class:cls,onclick:i.on,"data-tip":tip_},kids):h("div",{class:cls,"data-tip":tip_,tabindex:"0"},kids)}))};
const columns=(items,{sample,every=1}={})=>{const max=Math.max(1,...items.map(i=>i.v));return h("div",{class:"columns"},items.map((i,n)=>{const b=h("i");b.style.height=`${i.v/max*85}%`;const kids=[h("em",{},i.miss?"–":i.v?String(i.v):""),b,h("span",{class:n%every?"thin":null},i.l)];const a={class:"col"+(sample?" smp":""),"data-tip":i.tip||`${i.full||i.l}：${i.v}`,tabindex:"0","aria-label":`${i.full||i.l} ${i.v}`};return i.on?h("button",{...a,type:"button",onclick:i.on},kids):h("div",a,kids)}))};
const chips=(opts,cur,on)=>h("div",{class:"chips"},opts.map(([v,l])=>h("button",{type:"button","aria-pressed":String(v===cur),onclick:()=>on(v)},l)));
const stats=items=>h("div",{class:"stats"},items.map(([v,l,s])=>h("div",{},h("b",{},String(v)),l," ",s&&SAMPLE())));
const uniq=a=>[...new Set(a)];
const count=(arr,f)=>arr.reduce((m,x)=>{for(const k of[].concat(f(x)))if(k!=null&&k!=="")m.set(k,(m.get(k)||0)+1);return m},new Map());


const saved={};
const capos=s=>(s.artist===U?[s.capo]:s.artist==="Aooo"?[s.lead,s.rhythm]:[]).filter(c=>c!=null);
const capoMatch=(c,v)=>c.length>0&&(v==="yes"?c.some(x=>x>0):v==="no"?c.every(x=>x===0):c.includes(+v));
const searchNorm=v=>norm(v).replace(/[♯]/g,"#").replace(/[♭]/g,"b").replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[〜～]/g,"~").replace(/\s+/g,"");
const hay=s=>[s.title,s.artist,...rels(s),...s.keys,s.bpm??"",...names(s,"l"),...names(s,"c")].map(searchNorm).join("\u0001");
const partMatch=(c,v,na)=>!v||(!na&&c!=null&&(v==="yes"?c>0:v==="no"?c===0:c===+v));
const songList=(key,base,{init,lazy,closed}={})=>{
 const f=saved[key]=saved[key]||{...init};
 const out=h("div"),cnt=h("strong",{"aria-live":"polite"});
 const field=(label,el,cls)=>h("div",{class:cls?cls+" field":"field"},h("label",{},label,el));
 const sel=(name,label,opts)=>{const s=h("select",{name,onchange:e=>{f[name]=e.target.value;if(name==="artist"){for(const k of["lyric","music","key","capo","lead","rhythm","effect","release","year","sync"])delete f[k];buildFilters();grid.querySelector("[name=artist]").focus()}draw()}},opts.map(([v,l])=>h("option",{value:v},l)));s.value=f[name]||opts[0][0];return field(label,s)};
 const all=(vals,fmt=x=>x)=>[["","すべて"],...vals.map(v=>[String(v),fmt(v)])];
 const q=h("input",{type:"search",placeholder:"曲名・アーティスト名などで検索","aria-label":"曲を検索",autocomplete:"off",oninput:e=>{f.q=e.target.value;draw()}});q.value=f.q||"";
 const tabBtn=h("button",{type:"button",class:"tab-toggle","aria-pressed":String(!!f.tab),onclick:()=>{f.tab=!f.tab;tabBtn.setAttribute("aria-pressed",String(f.tab));draw()}},"TAB販売中のみ");
 const multi=uniq(base.map(s=>s.artist)).length>1;
 const grid=h("div",{class:"filter-grid"});
 const sum=h("summary",{}),panel_=h("details",{class:"fbox",open:f.open??(!closed&&wide()),ontoggle:e=>{f.open=e.target.open}},sum,h("div",{class:"filters song-filters",role:"group","aria-label":"絞り込み条件"},grid));
 const FKEYS=["artist","lyric","music","key","bpm","capo","lead","rhythm","effect","release","year","sync"];
 function buildFilters(){
  const sc=f.artist?base.filter(s=>s.artist===f.artist):base;
  const caps=uniq(sc.flatMap(capos)),aooo=sc.every(s=>s.artist==="Aooo");
  const part=(name,label,vals)=>sel(name,label,[["","すべて"],["no","カポなし"],["yes","カポあり"],...uniq(vals.filter(c=>c>0)).sort().map(c=>[String(c),`${c}カポ`])]);
  const ctl=[
   multi&&sel("artist","アーティスト",all(uniq(base.map(s=>s.artist)).sort((a,b)=>a.localeCompare(b,"ja")))),
   ...[["lyric","作詞","l"],["music","作曲","c"]].map(([nm,label,k])=>{const n=count(sc,s=>names(s,k));return n.size>0&&sel(nm,label,[["","すべて"],...[...n].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],"ja")).map(([v,c])=>[v,`${v}（${c}曲）`])])}),
   sc.some(s=>s.keys.length)&&sel("key","登場キー",all(uniq(sc.flatMap(s=>s.keys)).sort())),
   sel("bpm","BPM帯",[["","すべて"],...[100,120,140,160,180,200].map(b=>[String(b),b===100?"119以下":b===200?"200以上":`${b}〜${b+19}`])]),
   aooo&&part("lead","Lead Gtのカポ",sc.map(s=>s.lead)),
   aooo&&part("rhythm","Rhythm Gtのカポ",sc.filter(s=>!s.rhythmNA).map(s=>s.rhythm)),
   caps.length>0&&sel("capo",aooo?"カポ（どちらかのパート）":sc.some(s=>s.artist==="Aooo")?"カポ（全パート対象）":"カポ",[["","すべて"],["yes",aooo?"どちらかにカポあり":"カポあり"],["no",aooo?"両方ともカポなし":"カポなし"],...caps.filter(c=>c>0).sort().map(c=>[String(c),aooo?`どちらかが${c}カポ`:`${c}カポ`])]),
   sc.some(s=>s.effects.length)&&sel("effect","特殊エフェクト",all(uniq(sc.flatMap(s=>s.effects)))),
   sc.some(s=>s.releases.length)&&sel("release","収録作品",all(uniq(sc.flatMap(rels)))),
   sc.some(s=>s.fd||s.year)&&sel("year",sc.every(s=>s.artist===U)?"初出年":"初出・リリース年",all(uniq(sc.map(yearOf).filter(Boolean)).sort((a,b)=>b-a))),
   sc.some(s=>s.artist===U)&&sel("sync","同期音源",[["","すべて"],["yes","あり"],["no","なし"]])];
  grid.replaceChildren(...ctl.filter(Boolean),...[aooo&&h("p",{class:"note fnote"},"複数の条件を指定すると、すべてを満たす曲を表示します。Rhythm Gtがない曲は、Rhythm Gtのカポで絞り込むと表示されません。")].filter(Boolean));
 }
 const active_=h("div",{class:"active-f"});
 const FLAB={artist:"アーティスト",lyric:"作詞",music:"作曲",key:"登場キー",bpm:"BPM",capo:"カポ",lead:"Lead Gtのカポ",rhythm:"Rhythm Gtのカポ",effect:"特殊エフェクト",release:"収録作品",year:"年",sync:"同期音源"};
 const drawActive=()=>{const items=[];
  if(String(f.q||"").trim())items.push([`検索語：${f.q}`,()=>{delete f.q;q.value=""}]);
  if(f.tab)items.push(["TAB販売中のみ",()=>{f.tab=false;tabBtn.setAttribute("aria-pressed","false")}]);
  FKEYS.filter(k=>f[k]).forEach(k=>{const el=grid.querySelector(`[name=${k}]`);items.push([`${FLAB[k]}：${(el?.selectedOptions[0]?.textContent||f[k]).replace(/（\d+曲）$/,"")}`,()=>{delete f[k];buildFilters()}])});
  active_.replaceChildren(...(items.length?[h("span",{class:"f-lab"},"指定中（押すと解除）"),...items.map(([t,fn])=>h("button",{type:"button","aria-label":`${t} を解除`,onclick:()=>{fn();draw()}},t))]:[]))};
 const sortSel=h("select",{"aria-label":"並び順",name:"sort",onchange:e=>{f.sort=e.target.value;draw()}},[["year","新しい順"],["old","古い順"],["title","曲名順"],["bpm","BPM順"]].map(([v,t])=>h("option",{value:v},t)));sortSel.value=f.sort||"year";
 const clear=h("button",{type:"button",class:"linkbtn",onclick:()=>{saved[key]={open:f.open};render()}},"条件をクリア");
 buildFilters();

 const bpmBand=b=>b<120?100:b>=200?200:Math.floor(b/20)*20;
 function draw(){
  const n=FKEYS.filter(k=>f[k]).length;sum.textContent=n?`絞り込み（${n}件指定中）`:"絞り込み";
  const active=!lazy||f.show||Object.entries(f).some(([k,v])=>v&&!["sort","show","open"].includes(k));
  head.hidden=!active;clear.hidden=!(n||f.q||f.tab);drawActive();
  if(!active){out.replaceChildren(h("button",{type:"button",class:"button secondary",onclick:()=>{f.show=true;draw()}},`${base.length}曲の一覧を表示`));return}
  const terms=String(f.q||"").split(/[\s\u3000]+/).map(searchNorm).filter(Boolean);
  const list=base.filter(s=>{const t=terms.length?hay(s):"";return terms.every(x=>t.includes(x))
   &&(!f.artist||s.artist===f.artist)&&(!f.lyric||names(s,"l").includes(f.lyric))&&(!f.music||names(s,"c").includes(f.music))&&(!f.release||rels(s).includes(f.release))&&(!f.key||s.keys.includes(f.key))
   &&(!f.year||yearOf(s)===f.year)&&(!f.effect||s.effects.includes(f.effect))
   &&(!f.capo||capoMatch(capos(s),f.capo))&&partMatch(s.lead,f.lead)&&partMatch(s.rhythm,f.rhythm,s.rhythmNA)
   &&(!f.sync||s.sync===(f.sync==="yes"))&&(!f.bpm||(s.bpm!=null&&bpmBand(s.bpm)===+f.bpm))&&(!f.tab||tabUrl(s))});
  const so=f.sort||"year";
  list.sort((a,b)=>so==="title"?a.title.localeCompare(b.title,"ja"):so==="bpm"?(a.bpm??1e9)-(b.bpm??1e9):so==="old"?byFirst(1)(a,b):byFirst(-1)(a,b));
  cnt.textContent=`${list.length}曲`;
  const many=uniq(base.map(s=>s.artist)).length>1&&!f.artist;
  out.replaceChildren(list.length?paged(list,l=>h("div",{class:"song-grid"},l.map(s=>songCard(s,many))),50,50,key+JSON.stringify([f.q,f.tab,so,...FKEYS.map(k=>f[k])])):h("div",{class:"empty"},"条件に一致する楽曲がありません。",h("button",{type:"button",class:"linkbtn",onclick:()=>clear.click()},"条件をクリア")));
 }
 
 const head=h("div",{class:"result-head"},cnt,sortSel);
 draw();
 return[h("div",{class:"search-box"},q,h("p",{class:"search-help"},"曲名、アーティスト名、収録作品、作詞・作曲者、キー、BPMで検索できます。複数の言葉を空白で区切ると、すべてに当てはまる曲を表示します。")),h("div",{class:"search-row"},tabBtn,clear),panel_,active_,head,out];
};
const capoShort=s=>{const t=c=>c==null?"未確認":c===0?"なし":`${c}`;if(s.artist===U)return t(s.capo);
 if(s.artist!=="Aooo")return"";const l=s.lead,r=s.rhythm,na=s.rhythmNA;if(l==null&&(na||r==null))return"未確認";if(!na&&l===0&&r===0)return"なし";
 return`Lead ${t(l)}・Rhythm ${na?"該当なし":t(r)}`};
const tabCell=s=>ext(tabUrl(s),"tab","TAB譜 ↗","tabbtn",`${s.title}のTAB譜をPiascoreで見る${s.tabNote?`（${s.tabNote}）`:""}`)||h("span",{class:"notab"},"TAB未販売");
const keyChips=s=>s.keys.length+s.effects.length>0&&h("div",{class:"sr-t"},[...s.keys,...s.effects].map(x=>tagLink(x)));
const songCard=(s,showArtist)=>{
 const uni=s.artist===U,date=uni||s.artist==="Aooo"?(s.fd?`初出 ${s.fd}`:"発売・配信日未確認"):s.year&&`${s.year}年`,capo=capoShort(s);
 const links=[...s.videos.map(([t,u,l])=>ext(u,"video",(l||"演奏動画")+" ↗","mini",t)),...s.articles.map(([t,u,l])=>ext(u,"article",(l||"解説note")+" ↗","mini",t))].filter(Boolean);
 const spec=(l,v,c)=>h("span",{class:c},v!==""&&v!=null&&[h("i",{},l),String(v)]);
 return h("article",{class:"song-card row"},
  h("h3",{},songLink(s)),tabCell(s),
  h("p",{class:"sr-m"},[showArtist&&s.artist,s.cover&&`カバー（原曲：${s.cover.artist}）`,date].filter(Boolean).join(" ・ ")),
  h("p",{class:"sr-s"},spec("BPM",s.bpm??"未確認","c1"),spec("カポ",capo,"c2")),
  s.tabNote&&h("p",{class:"sr-c"},s.tabNote),
  credit(s)&&h("p",{class:"sr-c"},creditText(s)),
  keyChips(s),h("div",{class:"sr-t rel"},relTags(s)),
  links.length>0&&h("div",{class:"sr-l"},links));
};
const yearOf=s=>s.fd?s.fd.slice(0,4):s.year?String(s.year):"";
const toList=preset=>{saved.unison={...preset,show:true};go("/unison/songs")};
const relLabel=w=>[w.date||"発売日未確認",w.type].join(" ・ ");
const discoIdx=name=>D.disco.findIndex(w=>w.master===name);
const yearRange=Array.from({length:2026-2005+1},(_,i)=>2005+i);
const yc=(f,on,every=3)=>columns(yearRange.map(y=>({l:"’"+String(y).slice(2),full:y+"年",v:f(y),on:on&&(()=>on(y))})),{every});
const index=items=>h("ul",{class:"index"},items.map(([to,t,d])=>h("li",{},h("a",{href:"#"+to},h("span",{},h("strong",{},t)),h("span",{},d)))));
const top=(list,f,n)=>list.map(s=>({l:s.title,v:f(s),to:`/song/${s.id}`})).filter(x=>x.v).sort((a,b)=>b.v-a.v||a.l.localeCompare(b.l,"ja")).slice(0,n);
const PG=new Map;let pgSeq=0;addEventListener("hashchange",()=>pgSeq=0);
const paged=(rows,build,step=20,def=50,sig="")=>{const id=location.hash+"|"+build.toString().slice(0,60)+"|"+rows.length+"|"+sig;const st=PG.get(id)||{size:matchMedia("(max-width:640px)").matches?Math.min(20,def||20):def,page:1};PG.set(id,st);const box=h("div");
 const draw=()=>{const size=st.size||rows.length||1,pages=Math.max(1,Math.ceil(rows.length/size));st.page=Math.min(st.page,pages);const from=(st.page-1)*size;
  const sel=h("select",{"aria-label":"表示件数",onchange:e=>{st.size=+e.target.value;st.page=1;draw()}},[[10,"10件"],[20,"20件"],[50,"50件"],[100,"100件"],[0,"全件"]].map(([v,t])=>h("option",{value:String(v)},t)));sel.value=String(st.size);
  const jump=h("select",{"aria-label":"ページ",onchange:e=>{st.page=+e.target.value;draw();box.scrollIntoView({block:"start"})}},Array.from({length:pages},(_,i)=>h("option",{value:String(i+1)},`${i+1} / ${pages}ページ`)));jump.value=String(st.page);
  const nav=(t,d)=>{const x=h("button",{type:"button",class:"button secondary",onclick:()=>{st.page+=d;draw();box.scrollIntoView({block:"start"})}},t);x.disabled=st.page+d<1||st.page+d>pages;return x};
  const bar=(rows.length>20||pages>1)&&h("div",{class:"pager"},pages>1&&h("span",{},`${from+1}–${Math.min(rows.length,from+size)}件目`),sel,pages>1&&nav("前へ",-1),pages>1&&jump,pages>1&&nav("次へ",1));
  const end=pages>1&&h("div",{class:"pager end"},nav("前へ",-1),h("span",{},`${st.page} / ${pages}ページ`),nav("次へ",1));box.replaceChildren(...[bar,build(rows.slice(from,from+size),from),end].filter(Boolean))};draw();return box};
const tabBtn=s=>ext(tabUrl(s),"tab","ギターTAB ↗","button secondary");
const pages={
tab(kind="tab"){
 const k=["tab","video","article"].includes(kind)?kind:"tab";
 const head=[h("h1",{},"TAB・演奏動画・解説"),chips([["tab","ギターTAB"],["video","演奏・解説動画"],["article","解説記事"]],k,v=>go(`/unison/tab/${v}`))];
 if(k==="tab")return[...head,note("TABはPiascoreで販売しています。"),...songList("tabs",US.filter(tabUrl))];
 const rows=US.flatMap(s=>(k==="video"?s.videos:s.articles).map(([t,u,l])=>h("tr",{},h("td",{},songLink(s)),h("td",{},ext(u,k==="video"?"video":"article",t||l)))));
 return[...head,table(["曲名",k==="video"?"動画":"記事"],rows)]},
missing(){return[h("h1",{},"ページがありません"),link("/","トップへ戻る")]}
};
const HELD_TEXT="ライブの公演記録、セットリスト、演奏回数は、出典とデータの利用条件を確認中のため掲載していません。";
const heldPage=(title,text,links)=>[h("nav",{class:"crumb","aria-label":"現在の場所"},link("/","トップ")),h("h1",{},title),note(text),h("div",{class:"song-links"},links.map(([to,t])=>link(to,t)))];
const HELD_LINKS=[["/unison","UNISON SQUARE GARDENのページ"],["/unison/disco","ディスコグラフィ"],["/unison/media","映像・音源"],["/unison/analysis/music","曲の特徴（BPM・キー・カポ）"],["/unison/method","掲載範囲"]];
const livePage=()=>heldPage("このページは現在掲載していません",HELD_TEXT,HELD_LINKS);
pages.live=pages.tour=pages.setlist=livePage;
pages.analysis=(tab)=>{
 if(tab!=="music")return livePage();
  const bands=[["","119以下",US.filter(s=>s.bpm!=null&&s.bpm<120).length],...[120,140,160,180,200].map(v=>[String(v),v===200?"200〜":`${v}〜`,US.filter(s=>s.bpm!=null&&s.bpm>=v&&(v===200||s.bpm<v+20)).length])];
  const m=(f,pre)=>bars([...count(US,f)].sort((p,q)=>q[1]-p[1]).map(([k,v])=>({l:pre(k)[0],v,on:()=>toList(pre(k)[1])})));
  return[crumbs(["トップ","/"],[U,"/unison"],["曲の特徴"]),h("h1",{},"曲の特徴（BPM・キー・カポ）"),note("掲載曲をBPMやキーなどで集計しています。グラフの棒を選ぶと該当する曲を表示します。複数のキーやエフェクトが登場する曲は、それぞれの項目に数えています。"),h("div",{class:"cols"},
   panel(H2("BPM",`登録 ${US.filter(s=>s.bpm!=null).length}/${US.length}曲`),columns(bands.map(([v,l,n])=>({l,v:n,full:"BPM "+l,on:()=>toList({bpm:v||"100"})})))),
   panel(H2("登場キー"),m(s=>s.keys,k=>[k,{key:k}])),panel(H2("カポ","Leadギター"),m(s=>String(s.capo),k=>[k==="0"?"なし":k+"カポ",{capo:k==="0"?"no":k}])),
   panel(H2("特殊エフェクト",`登録 ${US.filter(s=>s.effects.length).length}曲`),m(s=>s.effects,k=>[k,{effect:k}])),panel(H2("同期音源"),m(s=>s.sync?"yes":"no",k=>[k==="yes"?"あり":"なし",{sync:k}])))];
};
pages.method=()=>[crumbs(["トップ","/"],["掲載範囲"]),h("h1",{},"掲載範囲について"),
 panel(H2("掲載しているもの"),h("ul",{class:"points"},["楽曲の一覧と、キー・BPM・カポ・エフェクト・同期音源などの情報","自作TAB譜の販売ページ（Piascore）へのリンク","ディスコグラフィと、公式の商品情報で確認できた収録曲","公式サイト・公式YouTubeの動画へのリンク、自作の演奏動画・解説"].map(t=>h("li",{},t)))),
 panel(H2("現在は掲載していないもの"),h("p",{},HELD_TEXT),h("p",{},"ライブ映像・音源は、公式に発売された作品の収録内容を掲載しています。公演全体のセットリストや演奏回数とは区別しています。")),
 panel(H2("表示の読み方"),h("p",{},"「未確認」は情報を確認できていない項目です。0や「なし」とは区別しています。登場キーは曲の中で使われるキーの一覧で、先頭が主なキーとは限りません。"),h("p",{},"初出日は、正式に発売・配信された日のうち、確認できた最も早い日です。自主制作デモ、限定配布音源、ライブ初演、制作時期は含めていません。")),
 panel(H2("非公式サイトです"),h("p",{},"ファンが個人で運営する非公式サイトです。アーティスト本人、所属事務所、レコード会社などとは関係ありません。歌詞、ジャケット画像、他サイトの記事本文は掲載していません。"),h("p",{},link("/contribute","情報提供・お問い合わせはこちら")))];
const nk=t=>String(t).normalize("NFKC").replace(/\s+/g,"").toLowerCase();
const releaseIdx=n=>{let i=D.disco.findIndex(w=>w.name===n||w.master===n);if(i<0){const k=nk(n.replace("（配信）",""));i=D.disco.findIndex(w=>nk(w.name).startsWith(k))}return i};
const tagLink=(text,to,on)=>to?h("a",{href:"#"+to,class:"tg"},text):on?h("button",{type:"button",class:"tg",onclick:on},text):h("span",{class:"tg"},text);
const tags=a=>a.length?h("span",{class:"tgs"},a):"";
const dash="—";
const capoText=c=>c==null?"未確認":c===0?"なし":`${c}カポ`;
const firstText=s=>s.artist===U||s.artist==="Aooo"?(s.fd||"発売・配信日未確認"):(s.year?`${s.year}年`:"未登録");
const songCapo=s=>s.artist===U?capoText(s.capo):s.artist==="Aooo"?[`Lead ${capoText(s.lead)}`,s.rhythmNA?"":`Rhythm ${capoText(s.rhythm)}`].filter(Boolean).join("・"):dash;
const relTags=s=>{if(s.artist!==U)return tags(rels(s).map(r=>tagLink(r)));const seen=new Set;if(!(s.rel||[]).length&&s.fw)return tags([tagLink(s.fw)]);return tags((s.rel||[]).filter(r=>!seen.has(r.n)&&seen.add(r.n)).map(r=>{const i=releaseIdx(r.n);return tagLink(r.n.replace("（配信）",""),i>=0?`/unison/disco/${i}`:null)}))};

const byFirst=dir=>(a,b)=>{const x=a.fd||"",y=b.fd||"";if(!x!==!y)return x?-1:1;if(!x)return (b.year??-1)-(a.year??-1)||a.title.localeCompare(b.title,"ja");return x!==y?dir*x.localeCompare(y):(a.fo??99)-(b.fo??99)||(a.fw||"").localeCompare(b.fw||"","ja")||(a.fdisc??9)-(b.fdisc??9)||(a.ftr??999)-(b.ftr??999)||a.title.localeCompare(b.title,"ja")};
const wide=()=>matchMedia("(min-width:900px)").matches;

const dateRows=s=>[s.first?.src&&["初出日の出典",h("span",{},h("a",{href:s.first.src,target:"_blank",rel:"noopener noreferrer",class:"src"},"出典 ↗"),h("span",{class:"sub-line"},`出典の確度：${s.first.conf}`))],s.early&&["その他の収録・記録",h("span",{},s.early.map(x=>h("span",{class:"sub-line"},x)))]].filter(Boolean);
const kv=(title,rows)=>h("section",{class:"panel"},h("h2",{},title),h("table",{class:"kv"},h("tbody",{},rows.filter(Boolean).map(([k,v])=>h("tr",{},h("th",{scope:"row"},k),h("td",{},v===""||v==null?"未確認":v))))));
const mvOf=s=>(D.mv||[]).filter(m=>m.sid===s.id);
const isAlbum=t=>/アルバム|記念盤|B面|ベスト|ミニ/.test(t)&&!/トリビュート/.test(t);
pages.disco=id=>{
 if(id!==undefined){const w=D.disco[+id];if(!w)return pages.missing();const src=(w.forms||[]).map(f=>f.src);const m=D.media.filter(x=>(x.work?x.work===w.uid:x.released===w.date)&&x.titles.length&&(w.type.startsWith("ライブ")&&x.key[0]==="W"||src.includes(x.src)));const st=(D.studio||[]).filter(x=>src.includes(x.src));const mvd=(D.mv||[]).filter(v=>(v.discs||[]).some(d=>src.includes(d[1])));
  const trackRows=l=>tracks(l.map(sid=>[sid,SONGS[sid].title]),{extra:true,numbers:w.ordered!==false});
  const body=w.tribute?[panel(H2("形態と収録内容"),table(["内容","対象の形態"],w.editions.map(([a,b])=>h("tr",{},h("td",{},a),h("td",{},b))))),
    panel(H2("収録曲",`${w.tribute.length}曲`),table(["#","曲名","DISC 1 カバー","DISC 2 本人","映像"],w.tribute.map(([sid,a],k)=>h("tr",{},h("td",{class:"n"},String(k+1)),h("td",{class:"ttl"},songLink(SONGS[sid])),h("td",{},a),h("td",{},"STUDIO LIVE音源"),h("td",{},"初回限定盤のみ")))),
     note("DISC 2の曲順は、公式サイトでは「未定」の表記のままです（番号は販売店の掲載順）。"))]
   :(w.discs||[["",w.ids]]).filter(([,l])=>l.length).map(([label,l])=>panel(H2(label||"収録曲",`${l.length}曲`),trackRows(l),w.ordered===false&&note("曲順は未確認です。")));
  return[h("div",{class:"crumb"},link("/unison/disco","ディスコグラフィ")),h("h1",{},w.name),note(`${relLabel(w)}${w.edition?" ・ "+w.edition:""}`),w.note&&note(w.note),
   w.forms&&panel(H2("発売形態",`${w.forms.length}種`),table(["形態・ディスク構成","商品ページ"],w.forms.map(f=>h("tr",{},h("td",{class:"ttl"},f.form),h("td",{},f.src?source(f.src,"開く ↗"):dash))))),
   st.length>0&&panel(H2("スタジオライブ（特典）"),table(["収録内容","曲目"],st.map(x=>h("tr",{},h("td",{},x.title,x.orig&&h("span",{class:"sub-line"},x.orig)),h("td",{},x.songs.flatMap((i,n)=>[n?"／":"",songLink(SONGS[i])])))))),
   mvd.length>0&&panel(H2("収録MV",`${mvd.length}本`),h("p",{},mvd.flatMap((v,n)=>[n?"／":"",songLink(SONGS[v.sid])]))),
   body.length?body:m.length?null:note("収録曲は未確認です。"),w.extra?.length>0&&note(`この商品の追加収録（音源の種類は未確認）：${w.extra.join("、")}`),
   h("p",{class:"sources"},"出典 ",source(w.official||w.src,"公式・商品情報 ↗"),w.list_src&&[" ",source(w.list_src,"収録曲の出典 ↗")])]}
 const grp=(t,f)=>{const l=D.disco.map((w,i)=>[w,i]).filter(([w])=>f(w.type)).sort((a,b)=>b[0].date.localeCompare(a[0].date));
  return l.length>0&&panel(H2(t,`${l.length}件`),table(["作品名","種別","発売日","曲数"],l.map(([w,i])=>{const n=w.tribute?w.tribute.length:w.ids.length||w.ntracks;return h("tr",{},h("td",{class:"ttl"},link(`/unison/disco/${i}`,w.name)),h("td",{},w.type),h("td",{class:"nw"},w.date||"未確認"),h("td",{class:"n"},n?String(n):""))})))};
 return[h("h1",{},"ディスコグラフィ"),note("発売日の新しい順に掲載しています。ジャケット画像は権利確認が済んでいないため掲載していません。"),
  grp("アルバム・企画盤",isAlbum),grp("シングル・配信",t=>/^(シングル|配信)/.test(t)),grp("ライブ映像作品",t=>t.startsWith("ライブ映像")),grp("トリビュート・参加作品・書籍",t=>/トリビュート|書籍/.test(t)),coverPanel()];
};
const coverPanel=()=>panel(H2("公式に発売しているカバー曲",`${D.covers.length}曲`),table(["曲名","原曲アーティスト","原曲の発売日","USG版の発売日","公式音源・映像"],D.covers.map(c=>h("tr",{},h("td",{class:"ttl"},songLink(SONGS[c.sid])),h("td",{},c.orig?(c.origSrc?h("a",{href:c.origSrc,target:"_blank",rel:"noopener noreferrer"},c.orig):c.orig):"未確認",c.note&&h("span",{class:"sub-line"},c.note)),h("td",{class:"nw"},c.origDate||"未確認"),h("td",{class:"nw"},c.verDate||"未確認"),h("td",{},c.official)))));
const mediumOf=w=>w.kind==="音源"?"CD":/BD/.test(w.title)&&!/DVD/.test(w.title)?"Blu-ray":"映像ディスク（BD・DVD）";
const mstate={view:null,dir:-1};
pages.media=(type="映像",key)=>{
 const m=key!==undefined&&D.media.find(x=>x.key===key);
 if(key!==undefined&&!m)return D.heldMedia.includes(key)?heldPage("この収録ページは現在掲載していません","公式の商品情報で曲目を確認できていないため、収録曲は掲載していません。",[["/unison/media","映像・音源の一覧"],["/unison/disco","ディスコグラフィ"]]):pages.missing();
 if(m){
  return[h("div",{class:"crumb"},link(`/unison/media/${m.kind}`,"映像・音源収録")),h("h1",{},mediaTitle(m)),note(`ライブ${m.kind} ・ ${m.released} 発売 ・ ${mediumOf(m)}`),
   MI.has(m.key)&&h("p",{class:"prod-ref"},"収録作品：",link(`/unison/disco/${MI.get(m.key).wi}`,D.disco[MI.get(m.key).wi].name),badges(D.disco[MI.get(m.key).wi]),scope(MI.get(m.key).x,D.disco[MI.get(m.key).wi])&&h("span",{class:"bd"},scope(MI.get(m.key).x,D.disco[MI.get(m.key).wi]))),
   panel(H2("収録曲"),tracks(m.list,{numbers:m.numbers!==false}),note(m.note||"曲目は調査時に確認できた順に掲載しています。正式なディスク・トラック番号は未確認です。ドラムソロなども含みます。")),
   h("p",{class:"sources"},"出典 ",source(m.src),(m.moreProducts||[]).map(u=>[" ",source(u,"別の版の商品ページ ↗")]),m.product&&[" ",source(m.product,"商品ページ ↗")])]}
 if(!["映像","音源","スタジオ","MV"].includes(type))type="映像";
 const top_=[h("h1",{},"映像・音源"),chips([["映像","ライブ映像"],["音源","ライブ音源"],["スタジオ","スタジオライブ"],["MV","公式MV・公開動画"]],type,v=>go(`/unison/media/${v}`))];
 if(type==="MV"){const l=(D.mv||[]).slice().sort((a,b)=>byFirst(-1)(SONGS[a.sid],SONGS[b.sid]));
  return[...top_,note(`公式サイトと公式YouTubeで確認できた動画です（${D.mvChecked}時点）。公開日は公式情報で確認できたものを掲載しています。`),
   panel(H2("一覧",`${l.length}本・${new Set(l.map(x=>x.sid)).size}曲`),paged(l,x=>table(["曲名","内容","公開日","円盤収録","リンク"],x.map(v=>h("tr",{},h("td",{class:"ttl"},songLink(SONGS[v.sid])),h("td",{},v.kind),h("td",{class:"nw"},v.date||"未確認"),h("td",{},v.discs?.length?v.discs.flatMap(([d,u],n)=>[n?"、":"",h("a",{href:u,target:"_blank",rel:"noopener noreferrer"},d)]):"未確認"),h("td",{},h("a",{href:v.url||v.src,target:"_blank",rel:"noopener noreferrer"},v.url?"動画 ↗":"公式MOVIE ↗"))))),30))]}
 if(type==="スタジオ"){const t=D.disco[D.disco.findIndex(w=>w.tribute)];
  return[...top_,note("スタジオで演奏を収録した公式の音源・映像です。"),
   panel(H2("一覧"),table(["作品・収録内容","媒体","形態","発売日","曲数"],[h("tr",{},h("td",{},link(`/unison/disco/${D.disco.indexOf(t)}`,`${t.name} 聴き比べ盤`)),h("td",{},"CD・映像"),h("td",{},"音源は全形態、映像は初回限定盤"),h("td",{class:"nw"},t.date),h("td",{class:"n"},"12")),
    ...(D.studio||[]).map(x=>h("tr",{},h("td",{},h("a",{href:x.src,target:"_blank",rel:"noopener noreferrer"},x.title),h("span",{class:"sub-line"},x.songs.flatMap((i,n)=>[n?"／":"",songLink(SONGS[i])]))),h("td",{},x.medium),h("td",{},"限定盤特典"),h("td",{class:"nw"},x.date),h("td",{class:"n"},String(x.songs.length))))]))]}
 const all=D.media.filter(x=>x.kind===type);
 const view=mstate.view==="table"?"table":"group";
 const l=all.slice().sort((a,b)=>mstate.dir*a.released.localeCompare(b.released)||a.title.localeCompare(b.title,"ja"));
 const sel=h("select",{"aria-label":"並び順",onchange:e=>{mstate.dir=+e.target.value;render()}},[["-1","発売日の新しい順"],["1","発売日の古い順"]].map(([v,t])=>h("option",{value:v},t)));sel.value=String(mstate.dir);
 const cnt=w=>w.list.filter(e=>e[0]!=null).length;
 return[...top_,note("公式の商品情報で曲目を確認できたライブ映像・音源を掲載しています。全作品・全曲を網羅した一覧ではありません。"),
  h("div",{class:"toolbar"},sel,h("div",{class:"seg",role:"group","aria-label":"表示の切り替え"},[["group","作品ごと"],["table","表"]].map(([v,t])=>h("button",{type:"button","aria-pressed":String(v===view),onclick:()=>{mstate.view=v;render()}},t)))),
  panel(H2("収録内容",`${l.length}件・${byProduct(l).length}作品`),view==="group"?(matchMedia("(max-width:640px)").matches?paged(byProduct(l),x=>productBlocks(x),10,10,type+mstate.dir):productBlocks(byProduct(l))):paged(l,x=>table(["作品・収録内容","内容","媒体","発売日","収録曲数"],x.map(w=>h("tr",{},h("td",{class:"ttl"},link(`/unison/media/${type}/${w.key}`,mediaTitle(w)),D.officialNames[w.key]&&MI.has(w.key)&&h("span",{class:"sub-line"},D.disco[MI.get(w.key).wi].name)),h("td",{},`ライブ${type}`),h("td",{},mediumShort(w)),h("td",{class:"nw"},w.released),h("td",{class:"n"},String(cnt(w)))))),30,0)),
  type==="映像"&&panel(H2("収録曲を確認していない特典映像",`${D.bonusOpen.length}件`),table(["作品・収録内容","発売日","理由"],D.bonusOpen.map(x=>h("tr",{},h("td",{},h("a",{href:x.src,target:"_blank",rel:"noopener noreferrer"},x.title)),h("td",{class:"nw"},x.released),h("td",{},x.why.replace("（青森・横浜公演分は登録済み）",""))))))];
};
var MI=new Map;Object.entries(D.discset||{}).forEach(([wi,list])=>list.forEach(x=>{if(x.key&&!MI.has(x.key))MI.set(x.key,{wi:+wi,x})}));
var order={dir:-1};
const LIMITS=[[/ファンクラブ|FC会員|会員限定/,"ファンクラブ限定"],[/受注生産限定|完全受注/,"受注生産限定"],[/完全生産限定|完全限定/,"完全生産限定"],[/初回生産限定/,"初回生産限定"],[/初回限定/,"初回限定"]];

const videoFirst=(w,l,cats)=>w&&w.type.startsWith("ライブ映像")?l.slice().sort((a,b)=>cats(a)-cats(b)):l;
const isAudio=x=>x.cat==="ライブ映像"?0:x.cat==="ライブ音源"?1:2;
const badges=w=>{if(!w)return null;const e=w.edition||"",fs=(w.forms||[]).map(f=>f.form);if(/通常/.test(e)||fs.some(f=>/通常/.test(f)))return null;
 const l=LIMITS.filter(([re])=>re.test(e)||(fs.length&&fs.every(f=>re.test(f)))).map(x=>x[1]);return l.length?l.map(t=>h("span",{class:"bd"},t)):null};
const shortForms=w=>{const fs=(w.forms||[]).map(f=>f.form),cut=f=>{const a=f.split("+")[0];return a.replace(/\s*\d*(LIVE CD|CD|BD|DVD)$/,"").trim()||a.replace(/^\d+/,"").trim()||f};
 const s=fs.map(cut);return new Map(fs.map((f,i)=>[f,s.indexOf(s[i])===s.lastIndexOf(s[i])?s[i]:f]))};
const scope=(x,w)=>{const n=(w.forms||[]).length;if(!x||!n||x.forms.length>=n)return"";const m=shortForms(w);return x.forms.map(f=>m.get(f)||f).join("・")+"のみ"};
const contentName=(x,w)=>{if(x.main)return"本編";if(x.key&&D.officialNames[x.key])return D.officialNames[x.key];let n=x.name;const head=w.name.split(/[「『"“]| at /)[0].trim();
 n=n.replace(/^.*?(完全生産限定盤|受注生産限定盤|初回生産限定盤|初回限定盤)\s*(特典BD)?/,(m,a,b)=>b?"特典 ":"").trim();
 const p=n.match(/^特典?\s*（(.+)）$|^（(.+)）$/);if(p)n=p[1]||p[2];return n||x.name};
const mediaTitle=m=>D.officialNames[m.key]||m.title;
const rowInfo=m=>{const e=MI.get(m.key),w=e&&D.disco[e.wi],x=e?.x,main=!!m.main;
 return{w,x,wi:e?.wi,main,label:main?"本編":D.officialNames[m.key]||(x?contentName(x,w):m.title),songs:m.list.filter(v=>v[0]!=null).length}};
const mediumShort=m=>{const e=MI.get(m.key);return m.kind==="音源"?"CD":e?e.x.medium.replace(" 本編",""):mediumOf(m)};
const kindTag=(t,c)=>h("span",{class:"kt "+c},t);
const mediaRow=(m,tagged=true)=>{const i=rowInfo(m),sc=i.w&&scope(i.x,i.w);return h("li",{},h("a",{href:`#/unison/media/${m.kind}/${m.key}`,class:"mrow"+(tagged?"":" bare")},
  tagged&&kindTag(m.kind==="映像"?"ライブ映像":"ライブ音源",m.kind==="映像"?"v":"a"),
  h("span",{class:"ml"},i.label,sc&&h("span",{class:"bd"},sc),h("span",{class:"sub-line"},[mediumShort(m),`${i.songs}曲`].filter(Boolean).join(" ・ ")))))};

const discPos=m=>{const e=MI.get(m.key);return e?D.discset[e.wi].indexOf(e.x):0};
const byProduct=l=>{const g=new Map;l.forEach(m=>{const e=MI.get(m.key),k=e?e.wi:"k"+m.key;if(!g.has(k))g.set(k,{wi:e?.wi,items:[]});g.get(k).items.push(m)});
 g.forEach(p=>p.items.sort((a,b)=>rowInfo(b).main-rowInfo(a).main||(a.kind!==b.kind?(a.kind==="映像"?-1:1):0)||discPos(a)-discPos(b)));return[...g.values()]};
const productHead=(wi,fallback,date)=>{const w=wi!=null?D.disco[wi]:null;return h("div",{class:"ph"},w?h("a",{href:`#/unison/disco/${wi}`,class:"pt"},w.name):h("span",{class:"pt"},fallback),h("span",{class:"pm"},`${date} 発売`,badges(w)))};
const productBlocks=g=>{const mixed=new Set(g.flatMap(p=>p.items.map(m=>m.kind))).size>1;return h("div",{class:"prods"},g.map(p=>h("article",{class:"prod"},productHead(p.wi,p.items[0].title,p.items[0].released),h("ul",{},p.items.map(m=>mediaRow(m,mixed))))))};


const tracks=(list,{extra,numbers=true}={})=>h("ol",{class:"trk"},list.map(([sid,t],k)=>{const s=sid==null?null:SONGS[sid];return h("li",{class:s?null:"other"},h("span",{class:"no"},numbers?String(k+1):"–"),
  h("span",{class:"t"},s?songLink(s):t),extra&&s&&h("span",{class:"x"},s.fd&&h("span",{},s.fd),trkTab(s)),!extra&&s&&trkTab(s))}));
const trkTab=s=>ext(tabUrl(s),"tab",s.tabNote?"TAB（SSS ver.）↗":"TAB ↗","mini",s.tabNote);
const fold=(title,...k)=>h("details",{class:"fold"},h("summary",{},title),k);
const openAll=nodes=>{const b=h("button",{type:"button",class:"linkbtn",onclick:()=>{const l=[nodes].flat(Infinity).filter(n=>n?.tagName==="DETAILS"),o=l.some(n=>!n.open);l.forEach(n=>n.open=o);b.textContent=o?"すべて閉じる":"すべて開く"}},"すべて開く");return b};
let mf="all";
const songMedia=(s,mvs,media,trib)=>{
 const ext_=(href,t)=>h("a",{href,target:"_blank",rel:"noopener noreferrer",class:"mrow"},t);
 const studio=(D.studio||[]).filter(x=>x.songs.includes(s.id));
 const groups=new Map;const add=(k,o,type,node)=>{if(!groups.has(k))groups.set(k,{...o,rows:[]});groups.get(k).rows.push({type,node})};
 byProduct(media).forEach(p=>p.items.forEach(m=>add(p.wi??"k"+m.key,{wi:p.wi,title:m.title,date:m.released},m.kind,mediaRow(m))));
 studio.forEach(x=>{const wi=D.disco.findIndex(w=>(w.forms||[]).some(f=>f.src===x.src));add(wi>=0?wi:x.title,{wi:wi>=0?wi:null,title:x.title,date:x.date},"スタジオ",h("li",{},ext_(x.src,[kindTag("スタジオライブ","s"),h("span",{class:"ml"},x.title,h("span",{class:"sub-line"},`${x.medium} ・ 限定盤特典`))])))});
 if(trib){const wi=D.disco.indexOf(trib);add(wi,{wi,title:trib.name,date:trib.date},"スタジオ",h("li",{},h("a",{href:`#/unison/disco/${wi}`,class:"mrow"},kindTag("スタジオライブ","s"),h("span",{class:"ml"},"STUDIO LIVE",h("span",{class:"sub-line"},"CD（全形態）・映像は初回限定盤")))))}
 const mvRows=mvs.map(m=>({type:"MV",node:h("li",{},ext_(m.url||m.src,[kindTag(m.kind,"m"),h("span",{class:"ml"},m.url?"公式YouTube ↗":"公式サイトMOVIE掲載 ↗",(m.date||m.disc)&&h("span",{class:"sub-line"},[m.date&&`${m.date} 公開`,m.disc&&`収録：${m.disc}`].filter(Boolean).join(" ・ ")))]))}));
 const counts={映像:0,音源:0,スタジオ:0,MV:mvRows.length};groups.forEach(g=>g.rows.forEach(r=>counts[r.type]++));
 const opts=[["all","すべて"],["映像","ライブ映像"],["音源","ライブ音源"],["スタジオ","スタジオ"],["MV","MV・動画"]].filter(([v])=>v==="all"||counts[v]);
 if(!opts.some(o=>o[0]===mf))mf="all";
 const out=h("div");
 const draw=()=>{const ok=r=>mf==="all"||r.type===mf;
  const gs=[...groups.values()].map(g=>({...g,rows:g.rows.filter(ok)})).filter(g=>g.rows.length).sort((a,b)=>order.dir*String(a.date).localeCompare(String(b.date)));
  const mv=mvRows.filter(ok);
  out.replaceChildren(...[h("div",{class:"chips tight",role:"group","aria-label":"種類で絞り込む"},opts.map(([v,t])=>h("button",{type:"button","aria-pressed":String(v===mf),onclick:()=>{mf=v;draw()}},v==="all"?t:`${t} ${counts[v]}`))),
   mv.length>0&&h("article",{class:"prod"},h("div",{class:"ph"},h("span",{class:"pt"},"公式MV・公開動画")),h("ul",{},mv.map(r=>r.node))),
   gs.length>0&&h("div",{class:"disc-tools"},h("span",{class:"note"},`${gs.length}作品 ・ 発売日の${order.dir<0?"新しい":"古い"}順`),h("button",{type:"button",class:"linkbtn",onclick:()=>{order.dir*=-1;render()}},order.dir<0?"古い順にする":"新しい順にする")),
   h("div",{class:"prods"},gs.map(g=>h("article",{class:"prod"},productHead(g.wi,g.title,g.date),h("ul",{},g.rows.map(r=>r.node)))))].filter(Boolean))};
 draw();return out};


const TL=[["all","すべて"],["release","CD・配信"],["video","映像作品"],["event","活動の出来事"]];
const timeline=()=>{
 const ev=[],used=new Set;
 D.disco.forEach((w,i)=>{if(!w.date)return;
  const kind=w.type.startsWith("ライブ映像")?"video":/書籍|トリビュート/.test(w.type)&&!/^トリビュート/.test(w.type)?"event":"release";
  const merged=D.history.map((e,k)=>[e,k]).filter(([e])=>e["時期"]===w.date&&e.wids&&e.wids.includes(w.uid));
  merged.forEach(([,k])=>used.add(k));
  ev.push({d:w.date,kind,tag:w.type,extra:merged.map(([e])=>e["分類"]).filter(c=>!/作品/.test(c)),body:[link(`/unison/disco/${i}`,w.name)]})});
 D.history.forEach((e,k)=>{if(!used.has(k))ev.push({d:e["時期"],kind:"event",tag:e["分類"],extra:[],body:[e["内容"]]})});
 return ev.sort((a,b)=>a.d.localeCompare(b.d)||a.kind.localeCompare(b.kind));
};
const tlState={y:""};
const md=d=>{if(!/^\d{4}(-\d\d){0,2}$/.test(d))return d;const[,m,day]=d.split("-");return day?`${+m}月${+day}日`:m?`${+m}月`:d};
pages.history=(kind="all")=>{
 if(["tour","live","mv"].includes(kind))return heldPage("このページは現在掲載していません",HELD_TEXT,[["/unison/history","活動史・年表"],["/unison/disco","ディスコグラフィ"]]);
 if(!TL.some(x=>x[0]===kind))kind="all";
 const all=timeline().filter(x=>kind==="all"||x.kind===kind);
 const ys=uniq(all.map(x=>x.d.slice(0,4))).sort().reverse();
 if(!ys.includes(tlState.y))tlState.y="";
 const sel=h("select",{"aria-label":"年",onchange:e=>{tlState.y=e.target.value;render()}},[h("option",{value:""},"すべての年"),...ys.map(y=>h("option",{value:y},y+"年"))]);sel.value=tlState.y;
 const shown=ys.filter(y=>!tlState.y||y===tlState.y).slice().reverse();
 return[h("h1",{},"活動史・年表"),chips(TL,kind,v=>go(`/unison/history/${v}`)),h("div",{class:"toolbar"},sel),
  note("古い順。"),
  shown.map(y=>{const l=all.filter(x=>x.d.startsWith(y));return panel(H2(`${y}年`,`${l.length}件`),h("ul",{class:"tl"},l.map(x=>h("li",{class:"k-"+(/^配信/.test(x.tag)?"digital":x.kind)},h("time",{datetime:x.d},md(x.d),x.end&&x.end!==x.d&&h("span",{},`〜${x.end.slice(0,4)===x.d.slice(0,4)?md(x.end):x.end}`)),h("div",{},h("span",{class:"tag k-"+x.kind},x.tag),x.extra.map(c=>h("span",{class:"tag"},c)),x.body)))))}),
  panel(H2("年ごとの新曲数","棒を押すとその年の曲一覧へ"),note("掲載曲を初出年ごとに集計しています。"),yc(y=>US.filter(s=>s.fd?.startsWith(String(y))).length,y=>toList({year:String(y)}))),
  h("p",{class:"sources"},"出典",uniq(D.history.map(e=>e["出典URL"])).map((u,i)=>[" ",source(u,`出典${i+1} ↗`)]))];
};
const tip=h("div",{class:"tip",role:"tooltip",hidden:true});document.body.append(tip);
let tipped=null;
const readout=h("div",{class:"readout",role:"status"});
const showTip=el=>{tipped=el;const[t,...rest]=el.dataset.tip.split("\n");
 if(touch){tip.hidden=true;readout.replaceChildren(h("b",{},t),rest.join("\n"),el.matches("a[href],button.col,button.bar")?h("div",{},"もう一度タップすると移動します"):"");
  const at=el.closest(".columns,.scroll")||el;at.after(readout);return}
 readout.remove();tip.replaceChildren(h("b",{},t),...rest.map(x=>{const m=x.match(/^(.*?)[ ：]+([0-9][0-9,.]*[^ ]*)$/);return h("div",{class:"tr"},m?[h("span",{},m[1]),h("span",{},m[2])]:x)}));tip.hidden=false;const r=el.getBoundingClientRect(),w=tip.offsetWidth,ht=tip.offsetHeight;
 tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";tip.style.top=(r.top-ht-6<8?r.bottom+6:r.top-ht-6)+"px"};
const hideTip=()=>{tip.hidden=true;if(!touch)tipped=null};
let touch=false;
document.addEventListener("pointerdown",e=>{touch=e.pointerType!=="mouse";if(!touch&&!e.target.closest?.("[data-tip]"))hideTip()},true);
document.addEventListener("pointerover",e=>{if(e.pointerType!=="mouse")return;const el=e.target.closest?.("[data-tip]");el?showTip(el):hideTip()});
document.addEventListener("focusin",e=>{const el=e.target.closest?.("[data-tip]");if(el&&!touch)showTip(el)});
document.addEventListener("click",e=>{const el=e.target.closest?.("[data-tip]");if(el&&touch&&tipped!==el){e.preventDefault();e.stopPropagation();showTip(el)}},true);
addEventListener("scroll",hideTip,{passive:true});addEventListener("hashchange",hideTip);


const WORK_COLORS=Object.fromEntries(D.disco.filter(w=>w.color).flatMap(w=>(w.colorKey?[w.colorKey]:[w.name,w.name.split(/ \(|／/)[0]]).map(n=>[n,w.color])));
const KIND_COLORS={"オリジナルアルバム":"#1d4fb8","アルバム":"#1d4fb8","ミニアルバム":"#5b57a6","ベスト":"#c2269a","カップリング":"#173f8a","トリビュート":"#222222","シングル":"#2e7d5b","配信限定シングル":"#14808c","配信":"#14808c","ライブ映像":"#a4501f","ライブ音源":"#8a3f6b","スタジオライブ":"#6b4a8a","MV":"#b3341f"};
const hsl=h_=>`hsl(${h_} 55% 38%)`;
const tagColor=t=>{const k=t.replace(/（.*$/,"").replace(/ ?↗$/,"").trim();if(!k)return null;
 if(WORK_COLORS[k])return WORK_COLORS[k];
 const w=Object.keys(WORK_COLORS).find(x=>k.startsWith(x+" ")||k.startsWith(x+"("));if(w)return WORK_COLORS[w];
 const key=k.match(/^([A-G])([#♯♭b]?)(m?)$/);if(key){const base={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[key[1]]+(/[#♯]/.test(key[2])?1:/[♭b]/.test(key[2])?-1:0);return`hsl(${((base+12)%12)*30} 60% ${key[3]?28:42}%)`}
 const c=Object.keys(KIND_COLORS).find(x=>k.startsWith(x));if(c)return KIND_COLORS[c];
 let n=0;for(const ch of k)n=(n*31+ch.codePointAt(0))%360;return hsl(n)};
const paint=()=>document.querySelectorAll("main .tg:not([data-c]),main .tag:not([data-c]),main .key-chip:not([data-c])").forEach(el=>{const c=tagColor(el.textContent);if(!c)return;el.dataset.c=c;el.style.setProperty("--tc",c)});
new MutationObserver(paint).observe(document.body,{childList:true,subtree:true});paint();
const discsOf=id=>(D.discset||{})[id];
const discNo=(list,x)=>"#"+(list.indexOf(x)+1);
const STATUS_NOTE={"公式明細":"公式の商品ページ等で確認"};
const oldDisco=pages.disco;
pages.disco=id=>{
 const list=id===undefined?null:discsOf(id);if(!list)return oldDisco(id);
 const w=D.disco[+id],forms=w.forms||[],names=shortForms(w);
 const discs=[];list.forEach(x=>{const k=/^DISC/.test(x.name)?`${x.medium}|${x.name}|${x.forms}`:`${x.medium}|${x.forms}`;let d=discs.find(y=>y.k===k);if(!d)discs.push(d={k,label:/^DISC/.test(x.name)?`${x.medium} ${x.name}`:x.medium,forms:x.forms,items:[]});d.items.push(x)});
 const inDiscs=new Set(list.flatMap(x=>x.tracks.map(([sid,t])=>sid===null?t:SONGS[sid].title))),extraLeft=(w.extra||[]).filter(t=>!inDiscs.has(t));
 const isMain=x=>!w.type.startsWith("ライブ映像")&&x.cat==="スタジオ録音"&&x.tracks.some(([sid])=>sid!==null&&(w.ids||[]).includes(sid));
 const guest=x=>w.ordered===false&&x.tracks.length===1;
 const all=d=>d.forms.length===forms.length;
 const groups=[];discs.forEach(d=>{const t=all(d)?"全形態共通":`${d.forms.map(f=>names.get(f)||f).join("・")}のみ`;let g=groups.find(y=>y.t===t);if(!g)groups.push(g={t,common:all(d),d:[]});g.d.push(d)});
 groups.sort((a,b)=>b.common-a.common);
 groups.forEach(g=>g.d=videoFirst(w,g.d,d=>Math.min(...d.items.map(isAudio))));
 const sig=x=>x.tracks.map(([s,t])=>s??t).join(",");
 let first=true;
 const els=new Map;
 const discEl=d=>{const n=d.items.reduce((a,x)=>a+x.tracks.length,0);
   const open=first&&d.items.some(x=>x.cat==="ライブ映像"||x.cat==="スタジオ録音");if(open)first=false;
   const st=uniq(d.items.map(x=>STATUS_NOTE[x.status]).filter(Boolean));
   const el=h("details",{class:"disc",open},h("summary",{},h("span",{class:"pt"},d.label),h("span",{class:"pm"},[uniq(d.items.map(x=>x.cat)).join("・"),d.items.length>1?`${d.items.length}件の収録`:contentName(d.items[0],w),n?`${n}項目`:""].filter(Boolean).join(" ・ "))),
    d.items.map(x=>{const same=x.tracks.length>0&&x.cat==="ライブ音源"&&list.find(y=>y!==x&&y.cat==="ライブ映像"&&sig(y)===sig(x));return h("section",{class:"cont"},
     d.items.length>1&&h("h3",{},contentName(x,w),h("small",{},[x.cat,x.tracks.length?`${x.tracks.length}項目`:""].filter(Boolean).join(" ・ "))),
     same&&note("曲目と曲順は本編映像と同じです。"),
     x.tracks.length?tracks(x.tracks,{extra:isMain(x),numbers:!guest(x)&&x.numbers!==false}):note(x.held?"公式の商品情報で曲目を確認できていないため、収録曲は掲載していません。":"曲目の個別情報はありません。"),
     w.ordered===false&&x.cat==="スタジオ録音"&&note(guest(x)?"参加曲だけを載せています。作品内の曲順は楽曲ページに表示しています。":"曲順は未確認です（番号は掲載順）。"),
     x.note&&note(x.note),
     h("p",{class:"sources"},st.length>1&&STATUS_NOTE[x.status]&&`${STATUS_NOTE[x.status]} ・ `,x.src&&["出典 ",source(x.src,"開く ↗")],x.key&&MI.has(x.key)&&[" ",link(`/unison/media/${D.media.find(m=>m.key===x.key).kind}/${x.key}`,"映像・音源の詳細 ›")]))}),
    st.length===1&&h("p",{class:"sources"},st[0]));
   els.set(d,el);return el};
 const body=groups.map(g=>[h("h2",{class:g.common?"grp":"grp add"},g.t,h("small",{},`${g.d.length}点`)),g.d.map(discEl)]);
 const jump=d=>{const el=els.get(d);el.open=true;el.scrollIntoView({block:"start"})};
 const goods=forms.filter(f=>f.goods);
 const matrix=forms.length>1&&h("table",{class:"mx"},h("thead",{},h("tr",{},h("th",{},"収録ディスク"),forms.map(f=>h("th",{},names.get(f.form))))),
   h("tbody",{},groups.flatMap(g=>g.d).map(d=>h("tr",{class:all(d)?null:"add"},h("th",{scope:"row"},h("button",{type:"button",class:"linkbtn",onclick:()=>jump(d)},d.label),h("span",{class:"sub-line"},d.items.length===1?contentName(d.items[0],w):`${d.items.length}件の収録`)),forms.map(f=>{const on=d.forms.includes(f.form);return h("td",{class:on?"on":"off","aria-label":on?"収録":"なし"},on?"●":"–")})))));
 return[h("div",{class:"crumb"},link("/unison/disco","ディスコグラフィ")),h("h1",{},w.name),h("p",{class:"note"},`${relLabel(w)}${w.edition?" ・ "+w.edition:""}`,badges(w)),w.note&&note(w.note),
  panel(H2("発売形態",`${forms.length}形態`),matrix,
    h("ul",{class:"forms"},forms.map(f=>h("li",{},h("span",{},f.form,f.checked==="未確認"&&h("span",{class:"sub-line"},"個別の商品情報は未確認")),f.src?source(f.src,"商品ページ ↗"):null))),
    note("BD版とDVD版は同じ欄にまとめる場合があります。")),
  goods.length>0&&panel(H2("封入特典・グッズ"),h("ul",{class:"forms"},goods.map(f=>h("li",{},h("span",{},h("strong",{},names.get(f.form)),h("span",{class:"sub-line"},f.goods)))))),
  h("div",{class:"disc-tools"},h("h2",{},"収録内容"),openAll(body)),
  body,
  extraLeft.length>0&&note(`この商品の追加収録（音源の種類は未確認）：${extraLeft.join("、")}`),
  h("p",{class:"sources"},"出典 ",source(w.official||w.src,"公式・商品情報 ↗"),w.list_src&&[" ",source(w.list_src,"収録曲の出典 ↗")])]};


const oldDiscoTitle=pages.disco;
pages.disco=id=>{const base=[oldDiscoTitle(id)].flat(Infinity).filter(Boolean),w=D.disco[+id];
 if(w?.fullTitle){const i=base.findIndex(n=>n.classList?.contains("panel"));base.splice(i<0?base.length:i,0,note(`正式表記：${w.fullTitle}`))}return base};

function albumDiscs(n){return D.disco.find(w=>w.name===n||w.master===n)?.discs?.length||1}
const narrow=()=>matchMedia("(max-width:640px)").matches;
const CATALOG=SONGS.filter(Boolean);
const AOOO=CATALOG.filter(s=>s.artist==="Aooo"),OTHERS=CATALOG.filter(s=>s.artist!==U&&s.artist!=="Aooo");
const tabN=l=>l.filter(tabUrl).length;
const FORM_URL="https://teal-freighter-656.notion.site/83170d19670b42d9b829fac219ff3265?pvs=105";
const NOTE_SONGS=CATALOG.filter(s=>s.articles.length);
const crumbs=(...l)=>h("nav",{class:"crumb","aria-label":"現在の場所"},l.filter(Boolean).flatMap(([t,to],i)=>[i?h("span",{class:"sep","aria-hidden":"true"}," › "):null,to?link(to,t):h("span",{},t)]));
const jumpBar=items=>{const l=items.filter(x=>x&&x[1]);if(l.length<2)return null;return h("div",{class:"jump",role:"group","aria-label":"このページ内の移動"},l.map(([t,el])=>h("button",{type:"button",onclick:()=>el.scrollIntoView({block:"start"})},t)))};
const block=(title,sub,...k)=>h("section",{class:"block"},H2(title,sub),k);
const soon=(title,text)=>h("div",{class:"soon"},h("strong",{},title),h("span",{class:"state"},"準備中"),h("p",{},text));


const quickSearch=({key,base,all,label})=>{
 const st=saved["q:"+key]=saved["q:"+key]||{q:""};
 const out=h("div",{class:"quick-out","aria-live":"polite"});
 const match=(l,terms)=>l.filter(s=>{const t=searchNorm(s.title)+"\u0001"+searchNorm(s.artist);return terms.every(x=>t.includes(x))});
 const toAll=()=>{saved[all.key]={q:st.q,show:true,open:false};go(all.to)};
 const row=s=>h("li",{},h("a",{href:`#/song/${s.id}`,class:"q-song"},h("span",{class:"q-t"},s.title),h("span",{class:"q-a"},[s.artist,s.cover&&"カバー",s.tabNote&&"TABはSSS ver."].filter(Boolean).join(" ・ "))),tabCell(s));
 const draw=()=>{
  const terms=st.q.split(/[\s\u3000]+/).map(searchNorm).filter(Boolean);
  if(!terms.length){out.replaceChildren();return}
  const l=match(base,terms);
  const head=t=>{const n=searchNorm(t.title),q=searchNorm(st.q);return n===q?0:n.startsWith(q)?1:2};
  l.sort((a,b)=>head(a)-head(b)||byFirst(-1)(a,b));
  out.replaceChildren(...[h("p",{class:"q-n"},l.length?`${l.length}曲`:"一致する曲がありません"),
   h("ul",{class:"q-list"},l.slice(0,6).map(s=>row(s))),
   l.length>6&&h("button",{type:"button",class:"button secondary wide",onclick:toAll},`${l.length}曲すべてを見る`)].filter(Boolean))};
 const input=h("input",{type:"search",id:"q-"+key,placeholder:"曲名・アーティスト名",autocomplete:"off",enterkeyhint:"search",oninput:e=>{st.q=e.target.value;draw()}});input.value=st.q;
 const form=h("form",{class:"quick",role:"search",onsubmit:e=>{e.preventDefault();if(st.q.trim())toAll()}},h("label",{for:"q-"+key},label),h("div",{class:"quick-row"},input,h("button",{type:"submit",class:"button"},"検索")));
 draw();return h("div",{class:"quick-wrap"},form,out);
};
const tile=(to,title,desc,meta,cls)=>h("li",{},h("a",{href:"#"+to,class:"focus-card"+(cls?" "+cls:"")},h("strong",{},title),desc&&h("span",{},desc),meta&&h("span",{class:"meta-line"},meta)));
const tiles=(...k)=>h("ul",{class:"cards"},k);
const chipLinks=l=>h("div",{class:"song-links"},l.map(([to,t])=>link(to,t)));
pages.home=()=>[
 h("div",{class:"hero2"},h("div",{class:"lead"},h("p",{class:"eyebrow"},"非公式・個人運営の音楽ポータル"),h("h1",{class:"brand-title"},"Hatosan Music Lab"),
  h("p",{class:"lead-text"},"ユニゾンとAoooを中心に、ギターTAB譜や曲ごとのBPM・キー・カポ、収録作品をまとめています。曲の解説や楽曲分析も掲載しています。"),
  h("a",{href:"#/tabs",class:"button cta"},`ギターTAB譜を探す（販売中${tabN(CATALOG)}曲）`)),
 h("div",{class:"hero-search"},quickSearch({key:"home",base:CATALOG,all:{key:"search",to:"/search"},label:"曲名・アーティスト名で探す"}),
 h("p",{class:"more-l"},link("/search",`キー・BPM・カポなどの詳しい条件で探す（全${CATALOG.length}曲）`)))),
 block("アーティストから探す","",tiles(
  tile("/unison",U,"TAB譜、BPM・キー・カポ、収録作品・映像",`${US.length}曲 ・ ギターTAB ${tabN(US)}曲`),
  tile("/aooo","Aooo","TAB譜、BPM・キー・カポ",`${AOOO.length}曲 ・ ギターTAB ${tabN(AOOO)}曲`),
  tile("/others","その他のアーティスト",uniq(OTHERS.map(s=>s.artist)).join("、"),`${OTHERS.length}曲 ・ ギターTAB ${tabN(OTHERS)}曲`))),
 h("div",{class:"home-two"},block("学ぶ・調べる","",tiles(
  tile("/theory","ギター・音楽理論","音楽理論、ギターの弾き方、曲の解説",`公開中の解説 ${NOTE_SONGS.length}件`),
  tile("/research","音楽研究・楽曲分析","BPM・キー・カポ・エフェクト別の曲数を見る",`対象：${U}`))),
 block("情報提供・お問い合わせ","",tiles(tile("/contribute","情報提供・お問い合わせ","情報の訂正・追加、ギターの質問、TAB譜のリクエスト")))),
 h("p",{class:"note"},"ファンが個人で運営する非公式サイトです。")];

const searchPage=(title,key,base,opts,lead)=>[h("h1",{},title),lead&&note(lead),...songList(key,base,opts)];
pages.search=()=>[crumbs(["トップ","/"],["詳しい条件で探す"]),...searchPage("曲を詳しく探す","search",CATALOG,{},`楽曲一覧の全${CATALOG.length}曲が対象です。`)];
pages.tabs=()=>[crumbs(["トップ","/"],["TAB譜を探す"]),...searchPage("ギターTAB譜を探す","all",CATALOG,{init:{tab:true}},`販売中のTABは${tabN(CATALOG)}曲です。Piascoreで購入できます。`)];
pages.songs=()=>[crumbs(["トップ","/"],[U,"/unison"],["楽曲一覧"]),h("h1",{},"楽曲一覧"),note(`${U}の${US.length}曲`),...songList("unison",US)];
pages.others=()=>[crumbs(["トップ","/"],["その他のアーティスト"]),h("h1",{},"その他のアーティスト"),note("TAB譜を作成するなど、これまで扱った曲に限って掲載しています。"),...songList("others",OTHERS)];


const artistTop=({name,intro,key,base,play,works,live,analysis,reading,direct})=>{
 const list=block(direct?"楽曲一覧・TAB譜":"楽曲一覧・TAB譜を探す",`${base.length}曲 ・ ギターTAB ${tabN(base)}曲`,...songList(key,base,{lazy:!direct,closed:true}));
 const sec=[play&&["演奏",block("演奏する人向け","",play)],["一覧",list],["作品",block("作品","",works)],live&&["ライブ",block("ライブ","",live)],analysis&&["分析",block("分析","",analysis)],["解説",block("関連解説","",reading)]].filter(Boolean);
 return[crumbs(["トップ","/"],[name]),h("h1",{},name),note(intro),jumpBar(sec),...sec.map(x=>x[1])];
};
pages.unison=()=>{const sections=artistTop({name:U,intro:"2004年7月結成、2008年7月23日メジャーデビュー。2026年7月から活動を休止し、2027年1月1日に斎藤宏介と田淵智也の2人で活動を再開すると発表しました。",key:"utop",base:US,
 play:tiles(tile("/unison/tab","TAB譜一覧",`ギターTAB ${tabN(US)}曲`),tile("/unison/tab/video","演奏・解説動画",`${US.filter(s=>s.videos.length).length}曲`),tile("/unison/analysis/music","BPM・キー・カポで探す","キー・BPM・カポ・エフェクトの分布")),
 works:tiles(tile("/unison/disco","ディスコグラフィ","作品ごとの形態・ディスク・曲順"),tile("/unison/media","映像・音源","ライブ映像、ライブ音源、スタジオライブ、MV"),tile("/unison/history","活動史・年表","出来事と発売作品")),
 analysis:tiles(tile("/unison/analysis/music","曲の特徴","キー・BPM・カポ・エフェクトの分布"),tile("/unison/method","掲載範囲","掲載中・準備中の情報")),
 reading:tiles(tile("/unison/tab/article","曲の解説記事",`公開中 ${US.filter(s=>s.articles.length).length}曲`),tile("/theory","ギター・音楽理論","音楽理論とギターの解説"))});
 const r=D.restart2027;
 sections.splice(3,0,panel(H2("活動再開・2027年のライブ予定"),h("p",{},"再始動後初のライブは、3月に開催予定の対バンツアーです。"),h("h3",{},r.タイトル),table(["公演日","会場","共演"],r.予定.map(e=>h("tr",{},h("td",{},md(e.日)),h("td",{},e.会場),h("td",{},e.共演)))),note("2027年1月1日発表。日程は変更される場合があります。"),h("p",{},source(r.発表URL,"再始動のお知らせ（公式）"),"　",source(r.特設URL,"ライブ詳細（公式特設サイト）"))));
 return sections;};

const aoooWorks=()=>{const g=new Map;AOOO.slice().sort(byFirst(-1)).forEach(s=>{const k=s.fw||"作品未確認";if(!g.has(k))g.set(k,[]);g.get(k).push(s)});
 return[note("掲載曲を初出作品ごとにまとめています。作品ごとの全収録曲ではありません。"),
  h("div",{class:"works"},[...g].map(([name,l])=>h("details",{class:"work"},h("summary",{},h("span",{class:"pt"},name),h("span",{class:"pm"},[l[0].fd&&`${l[0].fd} 発売・配信`,`${l.length}曲`].filter(Boolean).join(" ・ "))),h("ul",{class:"q-list"},l.map(s=>h("li",{},h("a",{href:`#/song/${s.id}`,class:"q-song"},h("span",{class:"q-t"},s.title)),tabCell(s)))))))]};
pages.aooo=sub=>{
 if(sub==="songs")return[crumbs(["トップ","/"],["Aooo","/aooo"],["楽曲一覧"]),h("h1",{},"Aoooの楽曲一覧"),...songList("aooosongs",AOOO)];
 const v=AOOO.filter(s=>s.videos.length);
 return artistTop({name:"Aooo",intro:"曲ごとのBPM・キー、ギターTAB譜、Lead Gt・Rhythm Gtのカポを掲載しています。収録作品の情報は一部のみです。",key:"aooo",base:AOOO,direct:true,
  works:aoooWorks(),
  reading:[v.length>0&&fold(`演奏動画のある曲（${v.length}曲）`,tags(v.map(s=>tagLink(s.title,`/song/${s.id}`)))),soon("解説記事","Aoooの曲の解説記事は、まだありません。")]});
};

const toSearch=(preset)=>()=>{saved.search={...preset,show:true,open:true};go("/search")};
const CATS=[["Ⅰ","基礎理論","音名、音程・度数、スケールとキー、コードの仕組み、コード進行、リズム"],["Ⅱ","ギター実践","指板、フォーム、ボイシング、カポと移調、アンサンブル、耳コピ、アレンジ"],["Ⅲ","発展・探究","響き、特徴的な進行、調性、ギター特有の現象、理論への疑問"],["Ⅳ","楽曲研究","曲ごとの解説、フレーズや進行、演奏の攻略、構成、コラム"]];
const articleList=()=>h("ul",{class:"index"},NOTE_SONGS.flatMap(s=>s.articles.map(([t,u])=>h("li",{},h("div",{class:"art"},ext(u,"article",t+" ↗"),h("span",{class:"sub-line"},"曲のページ：",songLink(s)))))));
pages.theory=()=>[crumbs(["トップ","/"],["ギター・音楽理論"]),h("h1",{},"ギター・音楽理論"),note("理論の記事は準備中です。"),
 block("公開中の記事・機能","",articleList(),h("ul",{class:"cards"},
  h("li",{},h("button",{type:"button",class:"focus-card as-btn",onclick:toSearch({})},h("strong",{},"キーやカポで曲を選ぶ"),h("span",{},"BPM・キー・カポなどで検索"))),
  tile("/unison/analysis/music","キー・テンポの分布を見る",`${U}の曲`),
  tile("/unison/tab/video","演奏を見て確かめる","演奏・解説動画のある曲"),
  tile("/contribute","別の解釈や疑問を伝える","情報提供・お問い合わせ"))),
 block("分野","",h("ol",{class:"cats compact"},CATS.map(([no,t])=>h("li",{},h("span",{class:"cat-no"},no),h("strong",{},t),h("span",{class:"state"},no==="Ⅳ"&&NOTE_SONGS.length?"一部公開":"準備中")))),
  fold("扱う予定の内容",h("dl",{class:"def"},CATS.map(([no,t,d])=>h("div",{},h("dt",{},no),h("dd",{},`${t}：${d}`)))))),
 h("p",{class:"more-l"},link("/research","音楽研究・楽曲分析へ ›"))];
pages.research=()=>[crumbs(["トップ","/"],["音楽研究・楽曲分析"]),h("h1",{},"音楽研究・楽曲分析"),
 note(`現在はユニゾンの曲を対象に分析しています。`),
 block("楽曲の特徴","",tiles(tile("/unison/analysis/music","BPM・キー・カポ・エフェクト","掲載曲の集計"))),
 block("読む","",tiles(tile("/unison/method","掲載範囲","掲載中・準備中の情報"),tile("/theory","ギター・音楽理論","音楽理論と曲の解説")))];
pages.contribute=()=>[crumbs(["トップ","/"],["情報提供・お問い合わせ"]),h("h1",{},"情報提供・お問い合わせ"),
 note("誤りや不足に気付いたら、分かる範囲で教えてください。"),
 h("p",{},ext(FORM_URL,"contact","お問い合わせフォームを開く ↗","button cta")),
 block("お問い合わせの種類","",table(["内容","フォームで選ぶ種別"],[["誤り・不足の指摘、ライブや収録の情報","ポータルサイトの修正・情報提供"],["ギターの弾き方などの質問","ギターに関する質問"],["曲の解説のリクエスト","ギター・楽曲解説のリクエスト"],["TAB譜の作成リクエスト","TAB作成リクエスト"],["音作り、奏法、コードや理論の解釈、その他","その他お問い合わせ"]].map(([a,b])=>h("tr",{},h("td",{},a),h("td",{},b))))),
 block("届いた情報の扱い","",h("ul",{class:"points"},["匿名で送れます。Xのユーザー名は任意です。","情報は、掲載に同意いただいた場合に限って掲載します。","ハンドルネームは希望される場合のみ掲載します。","内容によっては返信や掲載ができない場合があります。","届いた内容が自動で公開されることはありません。","届いた内容の整理にAIを使うことがあります。"].map(t=>h("li",{},t))),
  h("p",{class:"caution"},"現在のフォームでは掲載への同意を受け付けていません。送信された内容をそのままサイトに掲載することはありません。"),
  h("p",{class:"note"},"TAB譜・楽譜・歌詞・市販教材の内容や、氏名・住所・電話番号・メールアドレスなどの個人情報は送らないでください。"))];


pages.song=id=>{
 const s=SONGS[+id];if(!s)return D.retiredSongIds.includes(+id)?heldPage("この曲のページは現在掲載していません","楽曲一覧への登録が確定していないため、掲載を保留しています。",[["/search","曲を探す"],["/unison","UNISON SQUARE GARDENのページ"]]):pages.missing();const uni=s.artist===U,aooo=s.artist==="Aooo";
 const listTo=uni?["楽曲一覧","/unison/songs"]:aooo?["楽曲一覧","/aooo/songs"]:null;
 const preset=p=>()=>uni?toList(p):toSearch(p)();
 const base=s.mergeTo!=null?SONGS[s.mergeTo]:null;
 const capo=c=>c==null?"未確認":c===0?"なし":`${c}カポ`;
 const capoRows=uni?[["カポ",capo(s.capo)]]:aooo?[["Lead Gtのカポ",capo(s.lead)],["Rhythm Gtのカポ",s.rhythmNA?"該当なし":capo(s.rhythm)]]:[];
 const quick=[["BPM",s.bpm!=null?String(s.bpm):"未確認"],["キー",s.keys.join("・")||"未確認"],...capoRows];
 const buy=ext(tabUrl(s),"tab","ギターTAB譜を見る（Piascore）↗","button cta");
 const vids=s.videos.map(([t,u,l])=>ext(u,"video",(l||"演奏動画")+" ↗","button secondary",t)).filter(Boolean);
 const arts=s.articles.map(([t,u,l])=>ext(u,"article",(l||"解説note")+" ↗","button secondary",t)).filter(Boolean);
 const head=[crumbs(["トップ","/"],uni?[U,"/unison"]:aooo?["Aooo","/aooo"]:["その他のアーティスト","/others"],listTo),
  h("h1",{},s.title),h("p",{class:"note"},s.artist,s.cover&&` ・ カバー（原曲：${s.cover.artist}）`),
  h("div",{class:"hero-song"},quick.length>0&&h("dl",{class:"quick-facts"},quick.map(([k,v])=>h("div",{},h("dt",{},k),h("dd",{},v)))),   buy?h("div",{class:"buy"},buy,s.tabNote&&h("p",{class:"part"},s.tabNote),s.tabPart&&h("p",{class:"part"},`収録パート：${s.tabPart}`)):h("p",{class:"nosale"},"この曲のTAB譜は販売していません。"),
   vids.length+arts.length>0&&h("div",{class:"actions"},vids,arts))];
 
 const cr=credit(s);
 const creditRows=cr?[...creditLines(s),cr.src.length&&["作詞・作曲の出典",h("span",{},cr.src.map(k=>{const[label,url]=CR.sources[k];return h("span",{class:"srcline"},url?h("a",{href:url,target:"_blank",rel:"noopener noreferrer",class:"src"},label+" ↗"):label)}),h("span",{class:"sub-line"},`${cr.st==="self"?"当サイトで確認":cr.st==="diff"?"出典の間で違いあり":"確認済み"}（${CR.checked}時点）`),cr.note&&h("span",{class:"sub-line"},cr.note))]].filter(Boolean):[];
 const trackList=[],seen=new Set;const albums=[],singles=[];(s.rel||[]).forEach(r=>{if(seen.has(r.n))return;seen.add(r.n);const i=releaseIdx(r.n);(r.k==="single"?singles:albums).push(tagLink(`${r.n.replace("（配信）","")}${r.tr?`（${r.disc>1||albumDiscs(r.n)>1?`DISC ${r.disc}・`:""}${r.tr}曲目）`:""}`,i>=0?`/unison/disco/${i}`:null))});
 const mvs=uni?mvOf(s):[],media=uni?["映像","音源"].flatMap(ty=>mediaOf(s,ty)):[],trib=s.tribute&&D.disco[D.disco.findIndex(w=>w.tribute)];
 const rowsM=uni?[...mvs,...media,...(D.studio||[]).filter(x=>x.songs.includes(s.id)),...(trib?[trib]:[])]:[];
 const rows=[...creditRows,
  base&&["原曲のページ",h("span",{},"別アレンジ版です。原曲：",songLink(base))],
  (uni||aooo)&&["初出日",s.fd||"発売・配信日未確認"],s.fw&&["初出作品",s.fw],...(uni||aooo?dateRows(s):[]),
  s.dig&&["配信開始日",h("span",{},h("a",{href:s.dig.src,target:"_blank",rel:"noopener noreferrer"},s.dig.date),h("span",{class:"sub-line"},s.dig.note))],s.cdDate&&["CD収録日（確認分）",s.cdDate],s.ftr&&["作品内の曲順",`${s.ftr}曲目${s.ftrNote?`（${s.ftrNote}）`:""}`],
  uni&&["シングル・配信",singles.length?tags(singles):"該当する収録作品は未確認"],uni&&["アルバム等",albums.length?tags(albums):"該当する収録作品は未確認"],
  !uni&&["収録作品",relTags(s)||"未登録"],!uni&&s.year&&["リリース年",String(s.year)],
  uni&&s.versions.length>0&&["別バージョン",s.versions.map(v=>h("div",{},`${v[0]}（${v[1]}）${v[2]}`))],
  s.cover&&["原曲",`${s.cover.artist}「${s.cover.title}」${s.cover.date?` ${s.cover.date} 発売`:""}`],uni&&s.cover&&["USG版の発売日",s.fd],
  s.tribute&&["トリビュート",tags([tagLink(D.disco.find(w=>w.tribute).name,`/unison/disco/${D.disco.findIndex(w=>w.tribute)}`)])],
  uni&&!rowsM.length&&["公式の映像・音源","公式の収録作品・MVは未確認"]].filter(Boolean);
 const basic=rows.length>0&&kv("基本情報",rows);
 const gRows=[["基準BPM",s.bpm!=null?String(s.bpm):"未確認"],["登場キー",s.keys.length?tags(s.keys.map(k=>tagLink(k,null,preset({key:k})))):"未確認"],
  ...(uni||aooo?capoRows:[["カポ","掲載対象外（ユニゾン・Aoooのみ）"]]),["特殊エフェクト",s.effects.length?tags(s.effects.map(e=>tagLink(e,null,preset({effect:e})))):"登録なし"],uni&&["同期音源",s.sync?"あり":"なし"],s.tabPart&&["TABの収録パート",s.tabPart]].filter(Boolean);
 let guitar=gRows.length>0&&kv("ギター情報",gRows);
 if(guitar&&(uni||aooo))guitar.append(h("p",{class:"legend"},aooo?"カポを使わない曲は「なし」、使用状況が分からない曲は「未確認」、そのパートがない曲は「該当なし」と表示します。":"カポを使わない曲は「なし」、使用状況が分からない曲は「未確認」と表示します。"));
 let mediaP=null;
 if(rowsM.length){const m=songMedia(s,mvs,media,trib);mediaP=panel(H2("公式の映像・音源",`${rowsM.length}件`),rowsM.length>6?fold(`一覧を開く（${rowsM.length}件）`,m):m,!mvs.some(x=>x.kind==="MV"||x.kind==="MV（Short）")&&note("公式サイト・公式YouTubeで確認できたMVはありません。"))}
 const by=new Map;let n=0;Object.entries(D.discset||{}).forEach(([wi,l])=>l.forEach(x=>{if(x.tracks.some(t=>t[0]===s.id)){if(!by.has(+wi))by.set(+wi,[]);by.get(+wi).push(x);n++}}));
 let discs=null;
 if(n){const works=[...by.keys()].sort((a,b)=>order.dir*D.disco[a].date.localeCompare(D.disco[b].date));
  const blocks=works.map(wi=>{const w=D.disco[wi],l=videoFirst(w,by.get(wi),isAudio);return h("details",{class:"prod",open:works.length<=2},
   h("summary",{},h("span",{class:"pt"},w.name),h("span",{class:"pm"},`${w.date} 発売`,badges(w),h("span",{class:"inc"},uniq(l.map(x=>x.medium)).join("・")))),
   h("ul",{class:"discl"},l.map(x=>h("li",{},h("strong",{},x.medium),h("span",{},contentName(x,w)),h("span",{class:"sub-line"},[x.cat,x.forms.length===(w.forms||[]).length?"全形態":scope(x,w)].filter(Boolean).join(" ・ "))))),
   h("p",{class:"more-l"},link(`/unison/disco/${wi}`,"作品の詳細 ›")))});
  discs=panel(H2("収録ディスク",`${works.length}作品・${n}件`),works.length>4?fold(`作品ごとの収録を開く（${works.length}作品）`,openAll(blocks),blocks):[openAll(blocks),blocks])}
 
 const reading=(arts.length+vids.length>0)&&panel(H2("解説・動画"),h("ul",{class:"index"},[...s.articles.map(([t,u,l])=>["article",t,u,l]),...s.videos.map(([t,u,l])=>["video",t,u,l])].map(([k,t,u,l])=>h("li",{},h("div",{class:"art"},ext(u,k,(t||l)+" ↗"))))),h("p",{},link("/theory","ギター・音楽理論の入口へ")));
 
 const pool=uni?US:aooo?AOOO:[];
 const same=(label,fn,p)=>{const l=pool.filter(x=>x!==s&&fn(x));return l.length>0&&h("tr",{},h("th",{scope:"row"},label),h("td",{},tags(l.sort(byFirst(1)).slice(0,p?6:l.length).map(x=>tagLink(x.title,`/song/${x.id}`))),p&&l.length>6&&h("button",{type:"button",class:"linkbtn",onclick:preset(p)},`一覧で見る（${l.length}曲）`)))};
 const relRows=[s.fw&&same("同じ初出作品の曲",x=>x.fw===s.fw),uni&&s.albums?.length>0&&(s.albums[0]!==s.fw||D.disco.some(w=>w.albumPanel&&w.name===s.albums[0]))&&same(`${s.albums[0]} の曲`,x=>x.releases.includes(s.albums[0]),{release:s.albums[0]}),...(uni?(s.singles||[]).map(x=>x.replace("（配信）","")).filter(x=>x!==s.fw).map(x=>same(`シングル「${x}」の曲`,y=>y.singles.some(m=>m.replace("（配信）","")===x))):[]),uni&&s.capo>0&&same(`${s.capo}カポの曲`,x=>x.capo===s.capo,{capo:String(s.capo)}),uni&&s.keys.length>0&&same(`${s.keys[0]} が登場する曲`,x=>x.keys.includes(s.keys[0]),{key:s.keys[0]})].filter(Boolean);
 const rel=relRows.length>0&&panel(H2("関連する曲"),h("table",{class:"kv"},h("tbody",{},relRows)));
 const srcs=uni?uniq([s.first?.src,s.cover?.src,...(s.rel||[]).map(r=>D.disco[releaseIdx(r.n)]?.official)].filter(Boolean)):[];
 return[...head,jumpBar([["基本",basic],["ギター",guitar],["映像",mediaP],["収録",discs],["解説",reading],["関連",rel]]),
  basic&&guitar?h("div",{class:"cols"},basic,guitar):[basic,guitar],mediaP,discs,reading,rel,
  srcs.length>0&&h("p",{class:"sources"},"出典",srcs.map((u,i)=>[" ",source(u,`出典${i+1} ↗`)]))];
};
const discoBase=pages.disco;
pages.disco=id=>{const base=[discoBase(id)].flat(Infinity).filter(Boolean);
 if(id!==undefined){const w=D.disco[+id];
  if(w)base.splice(0,1,crumbs(["トップ","/"],[U,"/unison"],["ディスコグラフィ","/unison/disco"],["作品"]));
  if(narrow()){const mx=base.map(n=>n.querySelector?.("table.mx")).find(Boolean);
   if(mx){const forms=[...mx.querySelectorAll("thead th")].slice(1).map(x=>x.textContent);const rows=[...mx.querySelectorAll("tbody tr")];
    const list=h("div",{class:"by-form"},forms.map((f,i)=>h("details",{class:"work"},h("summary",{},h("span",{class:"pt"},f),h("span",{class:"pm"},`ディスク${rows.filter(r=>r.cells[i+1].classList.contains("on")).length}点`)),
      h("ul",{class:"discl"},rows.filter(r=>r.cells[i+1].classList.contains("on")).map(r=>h("li",{},h("button",{type:"button",class:"linkbtn",onclick:()=>r.cells[0].firstElementChild.click()},r.cells[0].firstElementChild.textContent),h("span",{class:"sub-line"},r.cells[0].querySelector(".sub-line")?.textContent||"")))))));
    mx.after(h("h3",{},"形態ごとに見る"),list);mx.classList.add("mx-sp")}}}
 return base};

const historyBase=pages.history;
pages.history=kind=>{const base=[historyBase(kind)].flat(Infinity).filter(Boolean);
 if(narrow()){const years=base.filter(n=>n.tagName==="SECTION"&&n.querySelector("ul.tl"));
  (years.length>1?years:[]).forEach((sec,k)=>{const h2=sec.querySelector("h2"),list=sec.querySelector("ul.tl");const d=h("details",{class:"fold year",open:k===years.length-1},h("summary",{},[...h2.childNodes].map(x=>x.textContent).join("　")),list);base[base.indexOf(sec)]=d});
  if(years.length>1){const i=base.findIndex(n=>n.classList?.contains("toolbar"));const ys=base.filter(n=>n.classList?.contains("year"));base.splice(i+1,0,openAll(ys))}}
 return base};


const historyFold=pages.history;
pages.history=kind=>{const base=[historyFold(kind)].flat(Infinity).filter(Boolean);
 const bar=base.find(n=>n.classList?.contains("toolbar"));
 if(bar){const jump=()=>{if(tlState.y){tlState.y="";render()}const l=[...document.querySelectorAll("#main .fold.year, #main section.panel")].filter(x=>x.querySelector("ul.tl")),el=l[l.length-1];if(!el)return;if(el.tagName==="DETAILS")el.open=true;el.scrollIntoView({block:"start",behavior:"instant"})};
  const sel=bar.querySelector("select");if(sel)bar.prepend(h("button",{type:"button",class:"button secondary",onclick:jump},"最新の年へ移動"),h("label",{class:"year-pick"},"年を指定",sel))}
 return base};

let path="/";
const DEF=document.body.dataset.route||"/",T0=document.title;
const fromHash=()=>{try{const v=decodeURIComponent(location.hash.slice(1));if(v.startsWith("/"))return v;return v==="catalog"&&DEF==="/"?"/search":DEF}catch{return DEF}};

const POS=new Map;let cur=history.state?.k??0,seq=cur;
try{history.scrollRestoration="manual";history.replaceState({k:cur},"")}catch{}
const snap=()=>POS.set(cur,{y:scrollY,d:[...document.querySelectorAll("#main details")].map(x=>x.open)});
const jumpTo=y=>scrollTo({top:y,left:0,behavior:"instant"});
function go(p){snap();path=p;cur=++seq;try{history.pushState({k:cur},"","#"+encodeURI(p))}catch{}render()}
const SUB=[["/unison/tab","TAB譜・動画"],["/unison/songs","楽曲検索"],["/unison","概要"],["/unison/disco","ディスコグラフィ"],["/unison/history","年表"],["/unison/media","映像・音源"],["/unison/analysis/music","曲の特徴"],["/unison/method","掲載範囲"]];
let last="";
function render(){
 const p=path.split("/").filter(Boolean);
 let name="home",args=[];
 if(p[0]==="unison"){name=p[1]||"unison";args=p.slice(2)}else if(p[0]){name=p[0];args=p.slice(1)}
 const fn=Object.hasOwn(pages,name)?pages[name]:pages.missing;
 const main=document.getElementById("main");
 main.replaceChildren(...[fn(...args)].flat(Infinity).filter(Boolean));
 const uni=p[0]==="unison"||(p[0]==="song"&&SONGS[+p[1]]?.artist===U);
 const sub=document.getElementById("sub");sub.hidden=!uni||(p.length===1&&p[0]==="unison");sub.setAttribute("aria-label",U);
 const sec=p[0]==="song"?"/unison/songs":name==="analysis"?"/unison/analysis/music":name==="unison"?"/unison":"/unison/"+name;
 sub.firstElementChild.replaceChildren(...SUB.map(([to,t])=>h("a",{href:"#"+to,"aria-current":to===sec?"page":null},t)));
 document.querySelectorAll(".top-nav a[href^='#']").forEach(a=>{const k=a.getAttribute("href").slice(2);const on=k==="unison"?uni:k==="theory"?p[0]==="theory"||p[0]==="research":p[0]===k;on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});
 document.title=location.hash.startsWith("#/")?(main.querySelector("h1")?.textContent||"")+" | Hatosan Music Lab":T0;
 const cur=sub.querySelector("[aria-current]");if(cur){const box=sub.firstElementChild;box.scrollLeft=0;const x=cur.getBoundingClientRect().left-box.getBoundingClientRect().left;if(x+cur.offsetWidth>box.clientWidth)box.scrollLeft=x-(box.clientWidth-cur.offsetWidth)/2}
 
 const view=p.slice(0,p[0]==="unison"&&(["analysis","tab","history"].includes(name)||(name==="media"&&p.length<4))?2:4).join("/");
 if(view!==last)jumpTo(0);last=view;
 tipped=null;tip.hidden=true;
}
document.addEventListener("click",e=>{const a=e.target.closest?.("a[href^='#']");if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();go(a.getAttribute("href").slice(1))});
addEventListener("popstate",e=>{snap();cur=e.state?.k??(seq=seq+1);path=fromHash();render();const st=POS.get(cur);if(st){document.querySelectorAll("#main details").forEach((x,i)=>{if(i<st.d.length)x.open=st.d[i]});jumpTo(st.y);requestAnimationFrame(()=>jumpTo(st.y))}});
matchMedia("(max-width:640px)").addEventListener("change",()=>render());
path=fromHash();render();
})();
