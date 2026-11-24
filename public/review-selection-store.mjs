export const SELECTION_KEYS=Object.freeze({current:'magtalk-kept-fashion-looks-v1',previous:'magtalk-kept-previous-looks-v1'});
function storageKey(collection){if(!Object.hasOwn(SELECTION_KEYS,collection))throw Error('Unknown review collection.');return SELECTION_KEYS[collection]}
export function readSelection(storage,collection){
 const key=storageKey(collection);try{const raw=storage.getItem(key);if(raw===null)return {ids:new Set(),ok:true,error:null};const values=JSON.parse(raw);if(!Array.isArray(values)||values.some(v=>typeof v!=='string'||!v))throw Error('Invalid saved choices.');return {ids:new Set(values),ok:true,error:null}}
 catch{return {ids:new Set(),ok:false,error:'Your saved choices could not be read. They have not been replaced.'}}
}
export function toggleSelection(storage,collection,id,checked){
 if(typeof id!=='string'||!id||typeof checked!=='boolean')throw Error('Invalid choice.');
 const key=storageKey(collection),saved=readSelection(storage,collection);if(!saved.ok)throw Error(saved.error);
 const next=new Set(saved.ids);checked?next.add(id):next.delete(id);storage.setItem(key,JSON.stringify([...next]));return next;
}
