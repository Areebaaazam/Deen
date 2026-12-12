import test from 'node:test';
import assert from 'node:assert/strict';
import {dateKey,plusDays,normalize,toggle,dayCount} from './journal.mjs';
test('calendar keys cross months and years in local time',()=>{
 const day=new Date(2026,11,31,12);
 assert.equal(dateKey(day),'2026-12-31');
 assert.equal(dateKey(plusDays(day,1)),'2027-01-01');
});
test('records toggle and disappear when empty',()=>{
 const day='2026-12-31';let state=toggle({},day,0,day);
 state=toggle(state,day,4,day);assert.equal(dayCount(state[day]),2);
 assert.deepEqual(toggle(state,'2027-01-01',0,day),state);
 assert.deepEqual(toggle(state,day,5,day),state);
 assert.deepEqual(toggle(toggle(state,day,4,day),day,0,day),{});
});
test('stored data rejects invalid dates, future entries, and malformed rows',()=>{
 const day='2026-12-31';const row=[true,false,false,false,false];
 assert.deepEqual(normalize({[day]:row,'2026-11-31':row,'2027-01-01':row,'2026-12-28':[1,0,0,0,0]},day),{[day]:row});
});
