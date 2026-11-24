import {templateCatalogue as previous,sampleDimensions as previousDimensions} from './templates.mjs';

// Full photographic scenes replace the old split layouts and portrait insets.
const photographs={
 'scarlet-couture':{size:[1122,1402],face:[44.3,17.6,9,8.2]},
 'paris-muse':{size:[1122,1402],face:[45,15,9,9]},
 'midnight-gold':{size:[1122,1402],face:[40,22,18,17]},
 'city-authority':{size:[1024,1536],face:[40.5,14,11,9],crop:[0,128,1024,1280]},
 'studio-power':{size:[1024,1536],face:[40,22,20,18],crop:[0,128,1024,1280]},
 'azure-founder':{size:[1024,1536],face:[44.5,18,11,8.5],crop:[0,145,1024,1280]},
 'beauty-glow':{size:[1122,1402],face:[46,18,29,30]},
 'fragrance-noir':{size:[1122,1402],face:[43,14,14,14]},
 'creative-alchemist':{size:[1122,1402],face:[39,21,20,20]},
 'restaurant-scene':{size:[1122,1402],face:[52,19,18,17]},
 'plum-atelier':{size:[1122,1402],face:[56,8,14,13]}
};
export const sampleDimensions={...previousDimensions,...Object.fromEntries(Object.entries(photographs).map(([name,{size}])=>['/assets/collection/'+name+'.png',size])),
 '/assets/dark-editorial-studio.png':[1536,1024],'/assets/templates/restaurant-backdrop.png':[1024,1536],'/assets/collection/restaurant-dish.png':[1774,887]};
const rows=[
 {id:'scarlet-couture',base:'couture-founder',name:'The Scarlet Couture',photo:'scarlet-couture',category:'Fashion & luxury',purpose:'promotion',masthead:'COUTURE',hook:'THE POWER\nOF PRESENCE.',palette:['#850c22','#fff2dc','#e9b7a7'],tags:['red','couture','fashion','clothing','rose'],summary:'Dramatic red couture, sculptural roses and a complete standing presenter.'},
 {id:'beauty-atelier',name:'The Beauty Glow',photo:'beauty-glow',masthead:'GLOW',hook:'BEAUTY.\nWITH A VOICE.',palette:['#ca5477','#fff4d8','#d6ef5c'],product:[4,73,53,22],summary:'A large beauty portrait and editable skincare products in a vivid pink campaign.'},
 {id:'executive-profile',name:'The City Authority',photo:'city-authority',masthead:'INFLUENCE',hook:'BUILD YOUR\nOWN LEGACY.',palette:['#342a28','#fff0dc','#deb7a2'],summary:'A commanding founder in burgundy tailoring against rich city architecture.'},
 {id:'product-sculpture',name:'The Fragrance Salon',photo:'fragrance-noir',masthead:'ESSENCE',hook:'THE ART\nOF DISTINCTION.',palette:['#3c2820','#fff0d4','#d8b16d'],product:[4,52,22,23],summary:'A prominent satin-clad presenter and fragrance product in an amber salon.'},
 {id:'expertise-dossier',name:'The Creative Alchemist',photo:'creative-alchemist',category:'Creative services',masthead:'CREATOR',hook:'THE MIND\nBEHIND THE MAGIC.',palette:['#d8dcdb','#182622','#226454'],tags:['creative','studio','agency','photography','technology'],summary:'A large creative-founder portrait surrounded by the tools of her business.'},
 {id:'taste-enterprise',name:'The Restaurant Journal',photo:'restaurant-scene',masthead:'TABLE',hook:'TASTE.\nCRAFT.\nCOMPANY.',palette:['#242c25','#f5e9d2','#e0c08b'],product:[7,76,61,20],productSrc:'/assets/collection/restaurant-dish.png',summary:'A prominent chef-owner at the counter of a warmly lit restaurant.'},
 {id:'paris-muse',base:'couture-founder',name:'The Parisian Muse',photo:'paris-muse',category:'Fashion & lifestyle',purpose:'promotion',masthead:'MUSE',hook:'STYLE.\nWITH A STORY.',palette:['#a47a66','#fff1dd','#f8c2cc'],tags:['paris','pink','silk','fashion','lifestyle'],summary:'Pink silk, Parisian architecture and a complete fashion portrait at dusk.'},
 {id:'midnight-gold',base:'couture-founder',name:'The Midnight Icon',photo:'midnight-gold',masthead:'ICONIC',hook:'PRESENCE\nWITH PURPOSE.',palette:['#17120f','#ead4a1','#cfad62'],tags:['black','gold','gala','luxury','leadership'],summary:'A prominent black-and-gold evening portrait in a rich architectural interior.'},
 {id:'studio-power',base:'executive-profile',name:'The Studio Power',photo:'studio-power',masthead:'AURA',hook:'OWN YOUR\nPERSPECTIVE.',palette:['#3f4349','#f7eee3','#e98c81'],tags:['red','tailoring','executive','studio','professional'],summary:'A dominant medium-shot founder in red tailoring and sculptural studio light.'},
 {id:'azure-founder',base:'executive-profile',name:'The Urban Visionary',photo:'azure-founder',category:'Founders & modern style',masthead:'VISION',hook:'MAKE YOUR\nNEXT MOVE.',palette:['#40585d','#fff9e9','#80e0df'],tags:['menswear','male','turquoise','urban','city'],summary:'A complete male founder portrait in a bold fashion-forward city setting.'},
 {id:'plum-atelier',base:'beauty-atelier',name:'The Colour Atelier',photo:'plum-atelier',category:'Beauty & cosmetics',masthead:'COLOUR',hook:'EXPRESS\nYOUR MOOD.',palette:['#483257','#f5e7f3','#cbb2e0'],product:null,tags:['purple','makeup','palette','cosmetics'],summary:'A prominent seated presenter within a sculptural purple cosmetics campaign.'}
];
function scene(row){
 const source=previous.find(s=>s.id===(row.base||row.id)),photo=photographs[row.photo],src='/assets/collection/'+row.photo+'.png',[w,h]=photo.size;
 const crop=photo.crop||(w/h>.8?[(w-h*.8)/2,0,h*.8,h]:[0,(h-w/.8)/2,w,w/.8]);
 const purpose=row.purpose||source.purpose,product=row.product??null,brand=purpose==='promotion'?'YOUR PRODUCT BRAND':'YOUR BUSINESS';
 const description=row.id==='expertise-dossier'?'The ideas, the process and the people behind your creative business.':row.purpose==='promotion'?'Introduce your collection, your craftsmanship and the people behind your brand.':source.description;
 const editorial={...structuredClone(source.editorial),layout:'scene',masthead:row.masthead,issue:'VOL. 01 / BUSINESS EDIT',font:'editorial',kicker:purpose==='promotion'?'THE PRODUCT & PEOPLE EDITION':'THE PEOPLE BEHIND THE BUSINESS'};
 return {...structuredClone(source),...row,purpose,brand,description,script:`Meet the people behind ${brand.toLowerCase()}. ${description} ${source.cta}. Visit our website to learn more and speak to our team.`,
  layoutDescription:'A prominent camera-facing presenter fills a complete photographic scene. Magazine typography is editable and stays clear of the face. '+(product?'The foreground product is an independent, replaceable image.':'The outfit and environment are part of the sample cover photograph.'),
  background:row.palette[0],ink:row.palette[1],accent:row.palette[2],person:[0,0,100,100],personCrop:crop,face:photo.face,product,editorial,
  assets:{person:src,...(product?{product:row.productSrc||source.assets.product}:{})}};
}
export const templateCatalogue=[structuredClone(previous[0]),...rows.map(scene)];
