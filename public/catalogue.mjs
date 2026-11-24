import {applyOriginalCopy} from './original-copy.mjs';
import {originalPhotographs} from './original-photographs.mjs';
import {originalCompositions} from './original-layouts.mjs';
import {templateCatalogue as approved,sampleDimensions as approvedDimensions} from './collection.mjs';
import {layoutFamilies,buildLayoutRecipe} from './layout-engine.mjs';
import {editorialTemplates,editorialSampleDimensions} from './editorial-designs.mjs';
import {campaignTemplates,campaignSampleDimensions} from './campaign-designs.mjs';
import {referenceTemplates,referenceSampleDimensions} from './reference-designs.mjs';
import {curatedTemplates,curatedSampleDimensions} from './curated-designs.mjs';
import {selectedTemplates,selectionSnapshot} from './selected-template-data.mjs';
import {expansionDrafts} from './expansion-data.mjs';

// All sample photography is original AI artwork. Photos are shared across editable layouts.
const additionalPhotos={
 'runway-silver':{size:[1122,1402],face:[44,18.5,11,10.5],palette:['#111a22','#fff5e3','#cedbe7']},
 'newspaper-couture':{size:[1122,1402],face:[37.5,10.5,12.5,12.5],palette:['#353a3c','#faf3df','#a9c4d6']},
 'sapphire-lounge':{size:[1122,1402],face:[34,18,14,13],palette:['#0a2034','#f3eadb','#93c9ed']},
 'gold-heritage':{size:[1122,1402],face:[39,25,23,21],palette:['#171211','#f0d991','#cca447']},
 'monochrome-lime':{size:[1122,1402],face:[44,22,14,14],palette:['#202326','#f1f4de','#dcec49']},
 'ivory-salon':{size:[1122,1402],face:[38,18,20,21],palette:['#b6a18d','#2b201c','#795433']},
 'executive-onyx':{size:[1122,1402],face:[43,10,11,11],palette:['#181c20','#f4e9d6','#c3a16a']},
 'teal-gold-couture':{size:[1122,1402],face:[42.5,15,11,11],palette:['#073c42','#f4e9ca','#d2b269']}
};
export const sampleDimensions={...Object.fromEntries(Object.values(originalPhotographs).map(p=>[p.src,p.size])),...approvedDimensions,...curatedSampleDimensions,...referenceSampleDimensions,...campaignSampleDimensions,...editorialSampleDimensions,...Object.fromEntries(Object.entries(additionalPhotos).map(([id,p])=>['/assets/library/'+id+'.png',p.size])),...Object.fromEntries(selectedTemplates.map(s=>[s.assets.person,s.sampleSize])),...Object.fromEntries(expansionDrafts.flatMap(d=>[[d.photo,d.size],...(d.previousPhotos||[]).map(p=>[p.src,p.size])]))};
const photos=new Map();
for(const source of approved.filter(s=>s.editorial.layout==='scene')){
 const src=source.assets.person,id=src.split('/').at(-1).replace('.png','');
 photos.set(id,{id,src,size:sampleDimensions[src],face:source.face,crop:source.personCrop,palette:[source.background,source.ink,source.accent]});
}
for(const [id,p]of Object.entries(additionalPhotos))photos.set(id,{...p,id,src:'/assets/library/'+id+'.png'});
export const aiPhotoLibrary=[...photos.values()].map(p=>({id:p.id,src:p.src,dimensions:p.size,origin:'AI-generated sample photography'}));

const families=[
 {photos:['scarlet-couture','midnight-gold','teal-gold-couture','ivory-salon','paris-muse'],purpose:'promotion',category:'Fashion & couture',mastheads:['COUTURE','PRESENCE','FORME','ATELIER','EXPRESSION'],hooks:['PRESENCE.\nBY DESIGN.','THE ART\nOF DETAIL.','MAKE YOUR\nSTATEMENT.','CRAFT.\nWITH VISION.','STYLE.\nWITH PURPOSE.']},
 {photos:['city-authority','azure-founder','executive-onyx','monochrome-lime'],category:'City & business',mastheads:['INFLUENCE','CITY EDIT','VISION','MOMENTUM','DIRECTION'],hooks:['OWN YOUR\nNEXT CHAPTER.','BUSINESS.\nIN MOTION.','A CLEAR\nPERSPECTIVE.','BUILD YOUR\nOWN STORY.','LEAD WITH\nPURPOSE.']},
 {photos:['beauty-glow','ivory-salon','plum-atelier','teal-gold-couture'],purpose:'promotion',product:'skincare',category:'Beauty & cosmetics',mastheads:['GLOW','BEAUTY','ATELIER','MUSE','RADIANCE'],hooks:['BEAUTY.\nWITH A VOICE.','YOUR BEAUTY\nPERSPECTIVE.','THE DETAIL\nEDIT.','EXPRESS\nYOUR BRAND.','BEHIND\nTHE BEAUTY.']},
 {photos:['runway-silver','scarlet-couture','midnight-gold','azure-founder'],purpose:'promotion',category:'Runway & collection',mastheads:['RUNWAY','COLLECTION','STYLE','FORME','SPOTLIGHT'],hooks:['THE NEXT\nEXPRESSION.','MADE TO\nBE SEEN.','STYLE IN\nMOTION.','YOUR\nCOLLECTION.','THE POWER\nOF DETAIL.']},
 {photos:['newspaper-couture','creative-alchemist','monochrome-lime'],category:'Editorial & print',mastheads:['THE EDIT','PAPER','JOURNAL','EDITION','NARRATIVE'],hooks:['YOUR STORY.\nIN PRINT.','IDEAS\nWITH IMPACT.','THE BUSINESS\nBEHIND IT.','PERSPECTIVE.\nON PAPER.','MAKE YOUR\nOWN HEADLINES.']},
 {photos:['monochrome-lime','executive-onyx','studio-power'],category:'Monochrome & contrast',mastheads:['ICON','CONTRAST','MONO','PRESENCE','FOCUS'],hooks:['THE ART\nOF CONTRAST.','A CLEAR\nPOINT OF VIEW.','YOUR WORK.\nYOUR STORY.','STAND\nIN YOUR STYLE.','PRESENCE.\nWITH PURPOSE.']},
 {photos:['gold-heritage','midnight-gold','fragrance-noir','ivory-salon'],category:'Luxury & gold',mastheads:['GOLD','PRESTIGE','ICONIC','AURA','SIGNATURE'],hooks:['A SIGNATURE\nPERSPECTIVE.','THE ART\nOF PRESENCE.','BEYOND\nFIRST IMPRESSIONS.','BUSINESS.\nBEAUTIFULLY TOLD.','YOUR NEXT\nCHAPTER.']},
 {photos:['azure-founder','studio-power','creative-alchemist','monochrome-lime'],category:'Contemporary business',mastheads:['MODERN','EDGE','DIRECTION','FORM','NOW'],hooks:['YOUR NEXT\nMOVE.','THINK.\nCREATE.\nBUILD.','A MODERN\nPERSPECTIVE.','IDEAS INTO\nACTION.','MAKE YOUR\nMARK.']},
 {photos:['executive-onyx','city-authority','studio-power','gold-heritage'],category:'Founders & leadership',mastheads:['FOUNDER','LEADERS','PRESENCE','INFLUENCE','VISION'],hooks:['MEET THE\nFOUNDER.','THE PERSON\nBEHIND THE BRAND.','YOUR WORK.\nYOUR VISION.','LEAD WITH\nA STORY.','BUILT WITH\nPURPOSE.']},
 {photos:['creative-alchemist','newspaper-couture','monochrome-lime'],category:'Creative services',mastheads:['CREATOR','THE STUDIO','IDEAS','PROCESS','MAKER'],hooks:['THE MIND\nBEHIND THE WORK.','CREATE\nWITH PURPOSE.','IDEAS\nIN FOCUS.','YOUR CREATIVE\nPERSPECTIVE.','FROM VISION\nTO DETAIL.']},
 {photos:['paris-muse','ivory-salon','scarlet-couture'],purpose:'promotion',category:'Parisian & lifestyle',mastheads:['MUSE','MAISON','STYLE','ATELIER','CHAPTER'],hooks:['STYLE.\nWITH A STORY.','THE ART\nOF ELEGANCE.','A CONSIDERED\nCOLLECTION.','DETAILS TO\nREMEMBER.','YOUR NEXT\nEXPRESSION.']},
 {photos:['beauty-glow','studio-power','ivory-salon','gold-heritage'],category:'Portrait & profile',mastheads:['PROFILE','PORTRAIT','ICON','PRESENCE','PERSONA'],hooks:['THE FACE\nOF THE BUSINESS.','YOUR STORY.\nIN FOCUS.','A PERSONAL\nPERSPECTIVE.','MEET THE\nPERSON BEHIND IT.','A BUSINESS\nWITH A VOICE.']},
 {photos:['sapphire-lounge','midnight-gold','fragrance-noir','ivory-salon'],category:'Evening & velvet',mastheads:['VELVET','EVENING','NOIR','ICONIC','AURA'],hooks:['AFTER DARK.\nIN FOCUS.','QUIET\nCONFIDENCE.','THE ART\nOF EXPRESSION.','PRESENCE.\nWITH INTENTION.','YOUR SIGNATURE\nSTYLE.']},
 {photos:['gold-heritage','teal-gold-couture','newspaper-couture'],category:'Culture & identity',mastheads:['HERITAGE','IDENTITY','AURA','LEGACY','PRESENCE'],hooks:['ROOTED IN\nYOUR STORY.','CULTURE.\nCRAFT.\nVISION.','YOUR OWN\nEXPRESSION.','A DISTINCT\nPERSPECTIVE.','THE POWER\nOF IDENTITY.']},
 {photos:['teal-gold-couture','plum-atelier','sapphire-lounge'],purpose:'promotion',category:'Surreal & sculptural',mastheads:['FORME','DREAM','COLOUR','EXPRESSION','MUSE'],hooks:['BEYOND\nTHE EVERYDAY.','A NEW\nEXPRESSION.','SHAPED BY\nYOUR VISION.','COLOUR.\nWITH PURPOSE.','THE ART\nOF POSSIBILITY.']},
 {photos:['fragrance-noir','beauty-glow','plum-atelier'],purpose:'promotion',product:'mixed',category:'Product & people',mastheads:['ESSENCE','THE DETAIL','ATELIER','OBJECT','COLLECTION'],hooks:['THE PERSON.\nTHE PRODUCT.','DETAILS\nWITH A STORY.','CRAFTED\nWITH INTENTION.','MEET YOUR\nCOLLECTION.','THE BUSINESS\nBEHIND IT.']},
 {photos:['beauty-glow','ivory-salon','plum-atelier'],purpose:'promotion',product:'skincare',category:'Wellness & skincare',mastheads:['WELL','GLOW','BALANCE','CARE','RADIANCE'],hooks:['YOUR DAILY\nPERSPECTIVE.','THE STORY\nOF YOUR CARE.','BEHIND\nTHE COLLECTION.','DETAILS\nTHAT MATTER.','WELLNESS.\nWITH A VOICE.']},
 {photos:['restaurant-scene'],purpose:'promotion',product:'food',category:'Food & hospitality',mastheads:['TABLE','TASTE','THE KITCHEN','CRAFT','COMPANY'],hooks:['TASTE.\nCRAFT.\nCOMPANY.','MEET THE\nPERSON BEHIND IT.','BEHIND\nTHE TABLE.','YOUR MENU.\nYOUR STORY.','THE SIGNATURE\nEDIT.']},
 {photos:['executive-onyx','studio-power','city-authority','creative-alchemist'],category:'Services & expertise',mastheads:['EXPERTISE','PRACTICE','INSIGHT','PROCESS','REVIEW'],hooks:['YOUR EXPERTISE.\nIN FOCUS.','HOW YOUR\nBUSINESS WORKS.','MEET THE\nPRACTICE.','IDEAS.\nPROCESS.\nPURPOSE.','A CLEAR\nWAY FORWARD.']},
 {photos:['creative-alchemist','azure-founder','executive-onyx','monochrome-lime'],category:'Technology & future',mastheads:['FUTURE','VISION','NEXT','SYSTEMS','IDEAS'],hooks:['YOUR NEXT\nPERSPECTIVE.','THE PEOPLE\nBEHIND THE IDEAS.','BUILDING\nYOUR NEXT CHAPTER.','A BUSINESS\nIN MOTION.','THINKING\nFORWARD.']}
];
const editionNames=['Signature','Presence','Poise','Statement','Perspective','Spotlight','Atelier','Modern','Studio','Crafted','Focus','Muse','Prestige','Narrative','Contrast','Icon','Momentum','Elegance','Detail','Direction','Heritage','Bold','Vision','Essence','Finale'];
function cropFor(photo){const [w,h]=photo.size;return photo.crop||(w/h>.8?[(w-h*.8)/2,0,h*.8,h]:[0,(h-w/.8)/2,w,w/.8])}
function coverFace(photo,crop){const [w,h]=photo.size;return [(photo.face[0]*w/100-crop[0])/crop[2]*100,(photo.face[1]*h/100-crop[1])/crop[3]*100,photo.face[2]*w/crop[2],photo.face[3]*h/crop[3]]}
function productFor(spec,photo){
 if(!spec.product)return null;
 if(spec.product==='food')return {src:'/assets/collection/restaurant-dish.png',box:[7,76,61,20]};
 if(spec.product==='mixed'&&photo.id==='fragrance-noir')return {src:'/assets/templates/perfume-product.png',box:[4,52,22,23]};
 return {src:'/assets/templates/skincare-product.png',box:[4,74,50,21]};
}
function makeTemplate(familyIndex,editionIndex){
 const spec=families[familyIndex],family=layoutFamilies[familyIndex],photo=photos.get(spec.photos[editionIndex%spec.photos.length]),crop=cropFor(photo),face=coverFace(photo,crop),product=productFor(spec,photo),purpose=spec.purpose||'service';
 const recipe=buildLayoutRecipe(familyIndex,editionIndex,face,product?.box||null),brand=purpose==='promotion'?'YOUR PRODUCT BRAND':'YOUR BUSINESS';
 const name=family.name+' · '+editionNames[editionIndex],hook=spec.hooks[editionIndex%spec.hooks.length];
 const description=purpose==='promotion'?'Introduce your collection, its details and the people behind your brand.':'Introduce your expertise, your approach and the people behind your business.';
 return {id:'mag-'+family.id+'-'+String(editionIndex+1).padStart(2,'0'),name,category:spec.category,niche:spec.category+' magazine',purpose,tags:[...family.tags,...spec.photos,editionNames[editionIndex].toLowerCase(),family.id],
  summary:family.name+' typography and a prominent full-page AI sample photograph. '+(product?'Includes a separate product overlay.':'Business-shoot layout with no product box.'),
  layoutDescription:'An editable '+family.name.toLowerCase()+' composition. Your main photo fills the cover; masthead, headline, supporting copy, issue details, business identity and cover stories are replaceable.',
  background:photo.palette[0],ink:photo.palette[1],accent:photo.palette[2],brand,hook,description,cta:purpose==='promotion'?'Explore the collection':'Discover our story',
  script:`Meet the people behind ${brand.toLowerCase()}. ${description} Visit our website to learn more and start a conversation.`,
  person:[0,0,100,100],personCrop:crop,face:photo.face,product:product?.box||null,
  editorial:{layout:'library',designKey:recipe.designKey,designFace:face,productFrame:product?.box||null,masthead:spec.mastheads[editionIndex%spec.mastheads.length],font:family.defaultFont||'editorial',titleScale:1,
   kicker:purpose==='promotion'?'THE PRODUCT & PEOPLE EDIT':'THE PEOPLE BEHIND THE BUSINESS',issue:'VOL. '+String(editionIndex+1).padStart(2,'0')+' / BUSINESS EDIT',
   coverLines:[{title:editionIndex%2?'THE DETAIL\nEDIT':'MEET THE\nFOUNDER',body:editionIndex%2?'The work, the craft and the story behind it.':'Introduce the person and the purpose.'},{title:editionIndex%3?'YOUR NEXT\nCHAPTER':'A CLEAR\nPERSPECTIVE',body:'Your ideas. Your approach. Your business story.'}]},
  assets:{person:photo.src,...(product?{product:product.src}:{})},aiSample:photo.id,family:family.id};
}
const additions=[];
for(let family=0;family<20;family++)for(let edition=0;edition<25&&additions.length<488;edition++)additions.push(makeTemplate(family,edition));
// The generated recipes are variations, not 488 completed original designs.
// Keep them importable for existing projects, but never count or list them as originals.
export const generatedVariations=additions.map((s,index)=>({...s,catalogueNo:index+13,reviewStatus:'unreviewed-variation'}));
export const archivedTemplates=[...approved.map(s=>({...structuredClone(s),reviewStatus:'approved-original'})),...curatedTemplates,...referenceTemplates,...campaignTemplates,...editorialTemplates].map((s,index)=>({...s,catalogueNo:index+1}));
export const legacyFashionTemplates=archivedTemplates.filter(s=>originalPhotographs[s.id]).map((s,index)=>{
 const next=applyOriginalCopy(s),photo=originalPhotographs[s.id],layout=originalCompositions[s.id];
 const light=/ivory|pale|pearl|warm grey|luminous/i.test(next.artDirectionNotes[0])&&!/black|dark|obsidian/i.test(next.artDirectionNotes[0]);
 Object.assign(next,{catalogueNo:index+1,category:['Couture & silhouette','Evening & glamour','Editorial portrait','Tailoring & attitude','Jewellery & beauty','Architectural fashion'][archivedTemplates.indexOf(s)%6],background:light?'#d3c8b6':'#181310',ink:light?'#231a17':'#f5eddf',accent:light?'#786042':'#c7aa7c',person:[0,0,100,100],personCrop:photo.crop,face:photo.face,product:null,assets:{person:photo.src}});
 next.editorial={...next.editorial,layout:'curated',designKey:'original-'+s.id,font:layout.defaultFont,titleScale:1};
 return next;
});
// Only the captured user selections are offered as new magazine templates.
// Old identifiers remain importable so removing a gallery entry cannot damage a saved issue.
export const templateCatalogue=selectedTemplates;
export const importableTemplates=[...templateCatalogue,...legacyFashionTemplates,...archivedTemplates.filter(s=>!legacyFashionTemplates.some(n=>n.id===s.id)),...generatedVariations];
export const catalogueFacts={designs:templateCatalogue.length,selectedDesigns:templateCatalogue.length,selectedCurrent:selectionSnapshot.current,selectedPrevious:selectionSnapshot.previous,selectedExpansion:selectionSnapshot.expansion||0,approvedOriginals:0,newDrafts:0,target:500,remaining:500-templateCatalogue.length,unreviewedVariations:generatedVariations.length,aiSampleScenes:new Set(templateCatalogue.map(s=>s.assets.person)).size,businessShoots:templateCatalogue.filter(s=>!s.product).length,productOverlays:templateCatalogue.filter(s=>s.product).length};
