import {describe,it,expect} from 'vitest';
import {skills,statusOf,canComplete,parseData,getRank,weeklyActivity} from '@/lib/training';
describe('Training progression',()=>{
 it('starts with one beginner skill available in each tree',()=>expect(skills.filter(s=>statusOf(s,[])==='unlocked').map(s=>s.discipline)).toEqual(['Push','Pull','Core','Legs']));
 it('requires every prerequisite including cross-tree prerequisites',()=>{const s=skills.find(s=>s.id==='hanging-knee-raise')!; expect(statusOf(s,['hollow-hold'])).toBe('locked');expect(statusOf(s,['hollow-hold','dead-hang'])).toBe('unlocked');});
 it('only completes an unlocked skill after its target with safe form',()=>{const s=skills[0]!;expect(canComplete(s,[],12,true)).toBe(true);expect(canComplete(s,[],11,true)).toBe(false);expect(canComplete(s,[],12,false)).toBe(false);expect(canComplete(skills[1]!,[],100,true)).toBe(false);expect(canComplete(s,[s.id],12,true)).toBe(false);});
 it('ranks are earned from completed skills',()=>{expect(getRank(0)).toBe('Initiate');expect(getRank(4)).toBe('Apprentice');expect(getRank(8)).toBe('Challenger');});
 it('recovers corrupted storage without invented progress',()=>expect(parseData('bad').completed).toEqual([]));
 it('counts only the real sessions on the correct day',()=>{const days=weeklyActivity([{id:'x',date:'2026-12-27T12:00:00',name:'Test',duration:20,items:[],notes:'',effort:4}],new Date('2026-12-27T14:00:00'));expect(days.at(-1)?.minutes).toBe(20);expect(days.reduce((n,d)=>n+d.minutes,0)).toBe(20);});
});
