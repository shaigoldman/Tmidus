'use strict';
const $=id=>document.getElementById(id);
const STORE='tmidus-v2', LEGACY='tmidus-v1';
const names=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שביעי'];
const labels=['חומש · קריאה ראשונה','חומש · קריאה שנייה','אונקלוס'];
let data=[],state={parsha:1,aliyah:0,step:0,mikraStep:0,trup:false,size:32,position:null,completed:{},legacyMarks:null};
let restoration=false,saveTimer=null;
try{
 const saved=JSON.parse(localStorage.getItem(STORE)||'null');
 if(saved&&typeof saved==='object')state={...state,...saved};
 else {const old=JSON.parse(localStorage.getItem(LEGACY)||'null');if(old){state.parsha=old.parsha||1;state.aliyah=old.aliyah||0;state.trup=!!old.trup;state.position=old.verse?{...old.verse,offset:0}:null;state.legacyMarks=old.marks||{}}}
}catch(e){}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state))}catch(e){$('error').hidden=false;$('error').textContent='לא ניתן לשמור את ההתקדמות במכשיר. בדקו שהאחסון זמין.'}}
function key(){return `${state.parsha}:${state.aliyah}`}
function done(){return state.completed[key()]||[false,false,false]}
function current(){return data[state.parsha-1]}
function verses(){return current().aliyot[state.aliyah]}
function stripTrup(s){return s.replace(/[\u0591-\u05af]/g,'')}
function heb(n){if(n===15)return 'טו';if(n===16)return 'טז';let s='';for(const [v,c] of [[400,'ת'],[300,'ש'],[200,'ר'],[100,'ק'],[90,'צ'],[80,'פ'],[70,'ע'],[60,'ס'],[50,'נ'],[40,'מ'],[30,'ל'],[20,'כ'],[10,'י'],[9,'ט'],[8,'ח'],[7,'ז'],[6,'ו'],[5,'ה'],[4,'ד'],[3,'ג'],[2,'ב'],[1,'א']])while(n>=v){s+=c;n-=v}return s}
function migrate(){if(!state.legacyMarks)return;for(const p of data)for(let i=0;i<7;i++){const a=p.aliyot[i];state.completed[`${p.id}:${i}`]=[0,1,2].map(n=>a.every(v=>{const mark=state.legacyMarks[`${p.book}:${v.c}:${v.v}`];return Array.isArray(mark)&&!!mark[n]}))}let d=done();state.step=Math.max(0,d.findIndex(x=>!x));state.legacyMarks=null;save()}
function heading(){return document.querySelector('.top').getBoundingClientRect().bottom}
function capture(){if(!data.length||restoration)return;let y=heading()+10;const list=[...document.querySelectorAll('.verse-anchor')];let a=list.find(el=>{let rs=[...el.getClientRects()];return rs.length&&rs[rs.length-1].bottom>y})||list[list.length-1];if(a){state.position={c:Number(a.dataset.c),v:Number(a.dataset.v),offset:Math.round(a.getBoundingClientRect().top-y)};save()}}
function restore(position){restoration=true;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(position){let node=document.querySelector(`.verse-anchor[data-c="${position.c}"][data-v="${position.v}"]`);if(node){let y=window.scrollY+node.getBoundingClientRect().top-heading()-10-(Number(position.offset)||0);window.scrollTo({top:Math.max(0,y),behavior:'instant'})}else window.scrollTo(0,0)}else window.scrollTo(0,0);setTimeout(()=>{restoration=false},100)}))}
function render(position=null){if(!data.length)return;const p=current();$('parsha').value=String(p.id);$('trup').checked=!!state.trup;document.documentElement.style.setProperty('--size',`${state.size}px`);$('aliyahTitle').textContent=names[state.aliyah];$('bottomLabel').textContent=names[state.aliyah];$('stepLabel').textContent=labels[state.step];$('mikra').setAttribute('aria-pressed',String(state.step!==2));$('targum').setAttribute('aria-pressed',String(state.step===2));$('prev').disabled=$('bottomPrev').disabled=state.aliyah===0;$('next').disabled=$('bottomNext').disabled=state.aliyah===6;
 const read=$('reading');read.replaceChildren();let chapter=0;for(const v of verses()){if(v.c!==chapter){chapter=v.c;const h=document.createElement('span');h.className='chapter';h.textContent=`פרק ${heb(v.c)}`;read.append(h)}const anchor=document.createElement('span');anchor.className='verse-anchor';anchor.dataset.c=v.c;anchor.dataset.v=v.v;const n=document.createElement('span');n.className='verse-number';n.setAttribute('aria-label',`פסוק ${heb(v.v)}`);n.textContent=heb(v.v);const text=document.createElement('span');text.className='verse-text';text.textContent=state.step===2?v.t:(state.trup?v.h:stripTrup(v.h));anchor.append(n,document.createTextNode(' '),text,document.createTextNode(' '));read.append(anchor)}
 let d=done();$('stepProgress').textContent=`${d.filter(Boolean).length} מתוך 3 קריאות סומנו בעלייה זו`;$('finish').textContent=state.step===0?'סיימתי · לחומש פעם שנייה':state.step===1?'סיימתי · לאונקלוס':state.aliyah<6?'סיימתי · לעלייה הבאה':state.parsha<54?'סיימתי · לפרשה הבאה':'סיימתי את התורה';restore(position)}
function navigate(a){if(a<0||a>6)return;capture();state.aliyah=a;state.step=0;state.mikraStep=0;state.position=null;save();render()}
function selectMode(step){if((state.step===2)===(step===2))return;capture();let pos=state.position;if(state.step!==2)state.mikraStep=state.step;state.step=step===2?2:(state.mikraStep===1?1:0);save();render(pos)}
$('parsha').onchange=e=>{capture();state.parsha=Number(e.target.value);state.aliyah=0;state.step=0;state.mikraStep=0;state.position=null;save();render()};
$('mikra').onclick=()=>selectMode(0);$('targum').onclick=()=>selectMode(2);
$('prev').onclick=$('bottomPrev').onclick=()=>navigate(state.aliyah-1);$('next').onclick=$('bottomNext').onclick=()=>navigate(state.aliyah+1);
$('smaller').onclick=()=>zoom(-2);$('larger').onclick=()=>zoom(2);
function zoom(delta){capture();let pos=state.position;state.size=Math.max(22,Math.min(54,state.size+delta));save();render(pos)}
$('trup').onchange=e=>{capture();let pos=state.position;state.trup=e.target.checked;save();render(pos)};
$('settings').onclick=()=>{let panel=$('settings-panel');panel.hidden=!panel.hidden;$('settings').setAttribute('aria-expanded',String(!panel.hidden))};
$('finish').onclick=()=>{let d=[...done()];d[state.step]=true;state.completed[key()]=d;if(state.step<2){state.step++;if(state.step===1)state.mikraStep=1}else if(state.aliyah<6){state.aliyah++;state.step=0;state.mikraStep=0}else if(state.parsha<54){state.parsha++;state.aliyah=0;state.step=0;state.mikraStep=0}state.position=null;save();render()};
window.addEventListener('scroll',()=>{if(restoration)return;clearTimeout(saveTimer);saveTimer=setTimeout(capture,120)},{passive:true});window.addEventListener('pagehide',()=>{clearTimeout(saveTimer);capture();save()});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){clearTimeout(saveTimer);capture();save()}});
fetch('data.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{data=d;state.parsha=Math.max(1,Math.min(54,Number(state.parsha)||1));state.aliyah=Math.max(0,Math.min(6,Number(state.aliyah)||0));state.step=Math.max(0,Math.min(2,Number(state.step)||0));state.size=Math.max(22,Math.min(54,Number(state.size)||32));state.completed=state.completed||{};migrate();data.forEach(p=>{let o=document.createElement('option');o.value=p.id;o.textContent=p.name;$('parsha').append(o)});render(state.position)}).catch(()=>{$('error').hidden=false;$('error').textContent='לא ניתן לטעון את התורה. יש להפעיל את האפליקציה משרת HTTPS או localhost.'});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{$('offlineStatus').textContent='זמין ללא רשת'}).catch(()=>{$('offlineStatus').textContent='שמירה ללא רשת נכשלה'});
