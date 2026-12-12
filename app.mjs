import {names,labels,storageKey,dateKey,plusDays,normalize,toggle,dayCount} from './journal.mjs';
const el=id=>document.getElementById(id);
const node=(tag,css,text)=>{
 const e=document.createElement(tag);
 if(css)e.className=css;
 if(text!==undefined)e.textContent=text;
 return e;
};
const getToday=()=>plusDays(new Date(),0);
let reference=getToday(),latest=dateKey(reference),weekOffset=0,selected=latest,records={},storageOK=true;
try{records=normalize(JSON.parse(localStorage.getItem(storageKey)??'{}'),latest);}
catch{storageOK=false;}
const weekday=new Intl.DateTimeFormat('en',{weekday:'short'}),fullDate=new Intl.DateTimeFormat('en',{weekday:'long',month:'long',day:'numeric'});
function visibleDays(){return Array.from({length:7},(_,i)=>plusDays(reference,weekOffset*7+i-6));}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(records));storageOK=true;}
 catch{storageOK=false;}
}
function render(focus,announce=true){
 const days=visibleDays();const day=days.find(d=>dateKey(d)===selected)??days.at(-1);
 selected=dateKey(day); const row=records[selected]??Array(5).fill(false);
 el('day-title').textContent=selected===latest?'Today, '+fullDate.format(day):fullDate.format(day);
 el('next').disabled=weekOffset===0;el('prior').disabled=weekOffset<=-52;
 const week=el('week');week.replaceChildren();
 for(const dayItem of days){
  const key=dateKey(dayItem),b=node('button','weekday');b.type='button';b.dataset.key=key;
  b.append(node('span','weekday-short',weekday.format(dayItem)),node('strong','',dayItem.getDate()),node('span','count',dayCount(records[key])+'/5'));
  b.setAttribute('aria-label',fullDate.format(dayItem)+', '+dayCount(records[key])+' of five prayers recorded'+(key===latest?', today':''));
  b.setAttribute('aria-pressed',String(key===selected));
  b.onclick=()=>{selected=key;render(b.dataset.key);};
  week.append(b);
 }
 const list=el('prayers');list.replaceChildren();
 names.forEach((name,i)=>{
  const b=node('button','prayer');b.type='button';b.setAttribute('aria-pressed',String(row[i]));b.setAttribute('aria-label',name);b.dataset.pray=String(i);
  const label=node('span','prayer-copy');label.append(node('strong','',name),node('span','',labels[i]));
  const tick=node('span','tick',row[i]?'✓':'');tick.setAttribute('aria-hidden','true');
  b.append(label,tick);
  b.onclick=()=>{records=toggle(records,selected,i,latest);persist();render(i);};
  list.append(b);
 });
 const overview=el('overview');overview.replaceChildren();
 for(const dayItem of days){
  const n=dayCount(records[dateKey(dayItem)]),line=node('div','overview-row');
  const mark=node('div','marks');
  for(let j=0;j<5;j++)mark.append(node('i',j<n?'marked':''));
  mark.setAttribute('aria-hidden','true');
  line.append(node('span','',weekday.format(dayItem)),mark,node('strong','',n+'/5'));
  overview.append(line);
 }
 if(announce)el('status').textContent=dayCount(row)+' of 5 prayers recorded.'+(!storageOK?' Browser storage is unavailable; changes may not survive a reload.':'');
 if(typeof focus==='number')list.querySelector('[data-pray="'+focus+'"]')?.focus({preventScroll:true});
 if(typeof focus==='string')week.querySelector('[data-key="'+focus+'"]')?.focus({preventScroll:true});
}
el('prior').onclick=()=>{weekOffset=Math.max(-52,weekOffset-1);selected=dateKey(visibleDays().at(-1));render();};
el('next').onclick=()=>{weekOffset=Math.min(0,weekOffset+1);selected=dateKey(visibleDays().at(-1));render();};
el('today').onclick=()=>{reference=getToday();latest=dateKey(reference);weekOffset=0;selected=latest;render(selected);};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)return;
 const now=getToday(),nowKey=dateKey(now);
 if(nowKey!==latest){
  const showsToday=selected===latest;reference=now;latest=nowKey;
  if(showsToday){weekOffset=0;selected=latest;}render(undefined,false);
 }
});
render();
