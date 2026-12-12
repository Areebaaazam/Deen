export const names=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
export const labels=['Dawn','Midday','Afternoon','Sunset','Night'];
export const storageKey='deen.journal.v1';
export function dateKey(day) {
  return [day.getFullYear(),String(day.getMonth()+1).padStart(2,'0'),String(day.getDate()).padStart(2,'0')].join('-');
}
export function plusDays(day,n) {
  return new Date(day.getFullYear(),day.getMonth(),day.getDate()+n,12);
}
export function normalize(raw, latest) {
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return {};
  return Object.fromEntries(Object.entries(raw).filter(([k,v])=>{
    if(!/^\d{4}-\d{2}-\d{2}$/.test(k)||k>latest||!Array.isArray(v)||v.length!==5||!v.every(x=>typeof x==='boolean'))return false;
    const [y,m,d]=k.split('-').map(Number);
    return dateKey(new Date(y,m-1,d,12))===k&&v.some(Boolean);
  }));
}
export function toggle(raw,key,index,latest) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(key)||key>latest||!Number.isInteger(index)||index<0||index>=5)return raw;
  const row=[...(raw[key]??Array(5).fill(false))];row[index]=!row[index];
  const result={...raw,[key]:row};
  if(!row.some(Boolean))delete result[key];
  return result;
}
export function dayCount(row){return row?.filter(Boolean).length??0;}
