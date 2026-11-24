import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SELECTION_KEYS,readSelection,toggleSelection} from './public/review-selection-store.mjs';

function memoryStorage(entries={}){
 const values=new Map(Object.entries(entries)),writes=[];
 return {values,writes,getItem(key){return values.get(key)??null},setItem(key,value){writes.push([key,value]);values.set(key,value)}};
}

test('existing current choices load without rewriting their saved bytes or dropping unknown IDs',()=>{
 const raw='[\n  "couture-founder", "future-kept-look", "couture-founder"\n]';
 const storage=memoryStorage({[SELECTION_KEYS.current]:raw});
 assert.equal(SELECTION_KEYS.current,'magtalk-kept-fashion-looks-v1');
 assert.notEqual(SELECTION_KEYS.previous,SELECTION_KEYS.current);
 const result=readSelection(storage,'current');
 assert.equal(result.ok,true);assert.equal(result.error,null);
 assert.deepEqual([...result.ids],['couture-founder','future-kept-look']);
 assert.equal(storage.getItem(SELECTION_KEYS.current),raw);
 assert.deepEqual(storage.writes,[],'opening the review must never rewrite existing choices');
 assert.deepEqual([...readSelection(storage,'previous').ids],[],'earlier pictures are not preselected from their current versions');
 assert.deepEqual(storage.writes,[]);
});

test('the same cover ID can be kept separately in both versions without changing the current selection',()=>{
 const raw='[ "shared-cover", "current-only" ]';
 const storage=memoryStorage({[SELECTION_KEYS.current]:raw});
 assert.deepEqual([...toggleSelection(storage,'previous','shared-cover',true)],['shared-cover']);
 assert.equal(storage.getItem(SELECTION_KEYS.current),raw);
 assert.equal(readSelection(storage,'current').ids.has('shared-cover'),true);
 assert.equal(readSelection(storage,'previous').ids.has('shared-cover'),true);
 toggleSelection(storage,'previous','shared-cover',false);
 assert.equal(storage.getItem(SELECTION_KEYS.current),raw);
 assert.deepEqual([...readSelection(storage,'previous').ids],[]);
 assert.ok(storage.writes.every(([key])=>key===SELECTION_KEYS.previous),'choosing an earlier picture writes only its own collection');
});

test('separate review tabs merge against the latest saved choices rather than an old snapshot',()=>{
 const storage=memoryStorage({[SELECTION_KEYS.current]:'["already-kept","unknown-older-id"]'});
 const firstTab=readSelection(storage,'current'),secondTab=readSelection(storage,'current');
 toggleSelection(storage,'current','chosen-in-first-tab',true);
 toggleSelection(storage,'current','chosen-in-second-tab',true);
 assert.equal(firstTab.ids.has('chosen-in-second-tab'),false);
 assert.equal(secondTab.ids.has('chosen-in-first-tab'),false);
 assert.deepEqual([...readSelection(storage,'current').ids],['already-kept','unknown-older-id','chosen-in-first-tab','chosen-in-second-tab']);
 toggleSelection(storage,'current','already-kept',false);
 assert.deepEqual([...readSelection(storage,'current').ids],['unknown-older-id','chosen-in-first-tab','chosen-in-second-tab']);
});

test('malformed current data is retained and cannot be silently replaced when earlier choices are saved',()=>{
 const raw='{broken saved selection';
 const storage=memoryStorage({[SELECTION_KEYS.current]:raw});
 const result=readSelection(storage,'current');
 assert.equal(result.ok,false);assert.equal(typeof result.error,'string');assert.ok(result.error.length>0);
 assert.equal(storage.getItem(SELECTION_KEYS.current),raw);assert.deepEqual(storage.writes,[]);
 assert.throws(()=>toggleSelection(storage,'current','replacement',true));
 assert.equal(storage.getItem(SELECTION_KEYS.current),raw);assert.deepEqual(storage.writes,[]);
 toggleSelection(storage,'previous','older-favourite',true);
 assert.equal(storage.getItem(SELECTION_KEYS.current),raw);
 assert.deepEqual([...readSelection(storage,'previous').ids],['older-favourite']);
});

test('removing a current choice leaves previous choices untouched and a failed save preserves existing data',()=>{
 const currentRaw='["shared-cover","retain-this"]',previousRaw='[ "shared-cover", "earlier-only" ]';
 const storage=memoryStorage({[SELECTION_KEYS.current]:currentRaw,[SELECTION_KEYS.previous]:previousRaw});
 toggleSelection(storage,'current','shared-cover',false);
 assert.deepEqual([...readSelection(storage,'current').ids],['retain-this']);
 assert.equal(storage.getItem(SELECTION_KEYS.previous),previousRaw);
 const before=storage.getItem(SELECTION_KEYS.current);
 storage.setItem=()=>{throw Error('Storage quota denied')};
 assert.throws(()=>toggleSelection(storage,'current','not-saved',true));
 assert.equal(storage.getItem(SELECTION_KEYS.current),before);
 assert.equal(storage.getItem(SELECTION_KEYS.previous),previousRaw);
 const unavailable={getItem(){throw Error('Storage unavailable')},setItem(){assert.fail('Unavailable storage must not be written')}};
 assert.equal(readSelection(unavailable,'current').ok,false);
 assert.throws(()=>toggleSelection(unavailable,'current','not-saved',true));
});
