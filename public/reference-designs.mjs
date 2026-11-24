// One new AI photograph and one authored composition for each supplied reference.
// These are review drafts, never editions generated from a common layout recipe.
const sceneCrop=[.2,0,1121.6,1402];
const references=[
 {
  id:'reference-paparazzi-focus',sourceReference:'145953',photo:'r-145953-v3',name:'In the Frame',category:'Creator & spotlight',purpose:'service',
  face:[37,17.5,23.5,20],palette:['#bdc1c9','#17171b','#faf8f2'],masthead:'FOCUS',
  hook:'ALL EYES\nON YOUR VISION.',kicker:'THE CREATOR BUSINESS ISSUE',issue:'VOL. 01 / IN THE FRAME',
  description:'A closer look at the person shaping your business.',cta:'Step into your next chapter',
  stories:[['THE WORK\nBEHIND THE IMAGE','Your craft, your process and your signature perspective.'],['A NAME\nTO REMEMBER','Introduce the business behind the first impression.']],
  summary:'An ivory couture portrait surrounded by real-scale cameras, with a broad dark masthead and offset editorial notes.',
  layoutDescription:'Reference 145953: an intentional large medium portrait fills the page. Cameras frame the founder; the face and mouth stay clear. The main story sits over the ivory dress, with compact notes between cameras. No product box.'
 },
 {
  id:'reference-rose-window',sourceReference:'145543',photo:'r-145543-v3',name:'Rosé Reverie',category:'Beauty & cosmetics',purpose:'service',
  face:[37.5,24,27,26],palette:['#733747','#fff1e9','#f7abc0'],masthead:'ROSÉ',
  hook:'ELEGANCE.\nON YOUR TERMS.',kicker:'THE BEAUTY OF A DISTINCT POINT OF VIEW',issue:'THE ROSE EDIT / 01',
  description:'The person, the purpose and the care behind your work.',cta:'Discover the story behind the glow',
  stories:[['A SIGNATURE\nPOINT OF VIEW','The details that make your business feel unmistakably yours.'],['BEAUTY\nWITH PURPOSE','Introduce your expertise, your approach and your next chapter.']],
  summary:'A sculpted chignon, pink tulle and rose jewellery in a sunlit salon, with tall pink type and an expressive lower story.',
  layoutDescription:'Reference 145543: a dominant camera-facing beauty portrait, patterned window light and layered rose textures. Narrow side stories stay outside the face; a broad, elegant lower headline rests on the tulle. No product box.'
 },
 {
  id:'reference-rouge-leather',sourceReference:'145555',photo:'r-145555-v3',name:'The Rouge Statement',category:'Fashion & atelier',purpose:'promotion',
  face:[36,14,29,25],palette:['#8d001c','#fff6ed','#f43f57'],masthead:'ROUGE',
  hook:'THE\nBOLD\nBUSINESS.',kicker:'STYLE / SUBSTANCE / A SIGNATURE VOICE',issue:'THE STATEMENT ISSUE / 01',
  description:'A collection with a point of view. A founder with something to say.',cta:'Discover the signature collection',
  stories:[['CONFIDENCE\nIN THE CRAFT','Introduce the choices that make your collection distinctive.'],['NEW SEASON.\nNEW ENERGY.','The ideas and the person behind what comes next.']],
  summary:'Red satin, a long crimson glove and sculpted black leather, with an asymmetric left statement and compact right notes.',
  layoutDescription:'Reference 145555: a deliberate large medium beauty portrait, visible lips and rich red satin depth. A condensed left-hand declaration contrasts with a wide serif masthead and lower black-leather storytelling. No separate product box.'
 },
 {
  id:'reference-opera-velvet',sourceReference:'145816',name:'The Velvet Opus',category:'Evening & velvet',purpose:'service',
  face:[38.5,10.2,23,21],palette:['#1a1119','#fff3e6','#c996a5'],masthead:'OPERA',
  hook:'An extraordinary\npoint of view.',kicker:'THE PEOPLE BEHIND THE PRESENCE',issue:'COUTURE / BUSINESS / 01',
  description:'A story of expertise, expression and the business you are building.',cta:'Open your next chapter',
  stories:[['THE ART\nOF EXPRESSION','The choices that give your business its own character.'],['PRESENCE\nWITH PURPOSE','Meet the founder, the craft and the thinking behind it.']],
  summary:'Burgundy beaded couture and ivory opera gloves, an airy upper masthead and a theatrical wide lower headline.',
  layoutDescription:'Reference 145816: a symmetrical camera-facing medium portrait, clear face and mouth, deep black curtains and oversized velvet folds. Small notes frame the shoulders; italic lower typography echoes the flowing couture. No product box.'
 },
 {
  id:'reference-heirloom-gold',sourceReference:'145827',name:'Heirloom in Gold',category:'Culture & identity',purpose:'service',
  face:[24,12.5,44,52.5],palette:['#171819','#f4e8cd','#d5b25f'],masthead:'HEIRLOOM',
  hook:'Beyond\nthe expected.',kicker:'IDENTITY / CRAFT / CONTINUITY',issue:'THE GOLD ISSUE / 01',
  description:'An enduring perspective. An unmistakable business story.',cta:'Discover the person behind the work',
  stories:[['THE ELEGANCE\nOF IDENTITY','Your roots, your experience and the work they inspire.'],['DETAILS\nWITH MEANING','Introduce the thinking behind your signature approach.']],
  summary:'A large monochrome South Asian portrait with selective gold jewellery, a gold masthead and sparse outer-edge notes.',
  layoutDescription:'Reference 145827: a full-page close-up with a large protected speaking face. Selective gold jewellery remains part of the replacement photograph. The masthead stays above the forehead; narrow outer stories and a lower-right italic headline preserve the portrait. No product box.'
 },
 {
  id:'reference-aurelle-duality',sourceReference:'130248',name:'The Aurelle Vision',category:'Surreal & sculptural',purpose:'service',
  face:[54.5,8.2,10,11],palette:['#073f43','#fff1d4','#d5b264'],masthead:'AURELLE',
  hook:'VISION,\nAMPLIFIED.',kicker:'A DIFFERENT SCALE OF EXPRESSION',issue:'TEAL / GOLD / VISION',
  description:'Ideas with presence. A business with a point of view.',cta:'Discover the story in full',
  stories:[['THE BIGGER\nPICTURE','Introduce the ambition and the expertise behind your work.'],['SHAPED BY\nINTENTION','The considered details that make your business yours.']],
  summary:'A giant grayscale profile, a complete sapphire-gown founder and flowing gold sculpture, with finely placed gold typography.',
  layoutDescription:'Reference 130248: a two-scale editorial composition, the camera-facing blue-gown founder standing complete in the foreground. That foreground face is the speaker; the oversized grayscale profile is part of the background. Type follows the outer edges and lower gown without covering the speaking face. No product box.'
 },
 {
  id:'reference-peach-muse',sourceReference:'130222',name:'The Peach Muse',category:'Luxury & lifestyle',purpose:'service',
  face:[36.5,8.4,28.5,25.5],palette:['#7a422e','#fff2dd','#4d201d'],masthead:'MUSE',
  hook:'A signature\nall your own.',kicker:'THE BUSINESS OF BEING MEMORABLE',issue:'THE WARMTH EDITION / 01',
  description:'An introduction to your expertise, your presence and your purpose.',cta:'Meet the person behind the brand',
  stories:[['YOUR PERSPECTIVE.\nBEAUTIFULLY EXPRESSED.','Bring the person and the business into the same story.'],['CONSIDERED\nFROM THE START','The details, decisions and care behind your work.']],
  summary:'A dominant peach-fur portrait with bold gold earrings, warm negative space and a handwritten-feeling italic lower story.',
  layoutDescription:'Reference 130222: a warm close-up, expressive face, statement gold jewellery and tactile peach fur. The masthead sits high above the face, restrained side notes frame it, and the personal lower headline sits on the fur. No product box.'
 },
 {
  id:'reference-burgundy-command',sourceReference:'130026',name:'The Presence Issue',category:'Leadership & expertise',purpose:'service',
  face:[49,16.8,13,13],palette:['#480b20','#f5e7d1','#d5a94f'],masthead:'PRESENCE',
  hook:'UNSHAKABLE.\nUNDENIABLE.\nUNFORGETTABLE.',kicker:'A BUSINESS WITH A VOICE',issue:'THE LEADERSHIP EDIT / 01',
  description:'The influence moves in silence. The work speaks for itself.',cta:'Discover the person behind the purpose',
  stories:[['IN AN ERA\nOF NOISE','Introduce the vision and the values behind your business.'],['AUTHORITY\nIN THE DETAILS','Your expertise, expressed with clarity and confidence.']],
  summary:'A complete seated founder in burgundy tailoring, lace sleeves and bold gold accessories, with split-tone editorial type.',
  layoutDescription:'Reference 130026: a complete, commanding seated portrait, rich burgundy upper wall and warm lower panel. The masthead remains above the face; a stacked gold declaration sits left, with dark lower stories on the light wall. No product box.'
 }
];

// Keep original scene dimensions registered so saved drafts with their old photos reopen.
export const referenceSampleDimensions=Object.fromEntries(references.flatMap(s=>[
 ['/assets/references/r-'+s.sourceReference+'.png',[1122,1402]],
 ...(s.photo?[['/assets/references/'+s.photo+'.png',[1122,1402]]]:[])
]));
export const referenceTemplates=references.map(s=>({
 id:s.id,name:s.name,sourceReference:s.sourceReference,referenceFile:'Screenshot 2026-11-23 '+s.sourceReference+'.png',reviewStatus:'new-draft',
 category:s.category,niche:s.category+' magazine',purpose:s.purpose,tags:[s.category.toLowerCase(),'reference '+s.sourceReference,'individually composed'],
 summary:s.summary,layoutDescription:s.layoutDescription,background:s.palette[0],ink:s.palette[1],accent:s.palette[2],
 brand:s.purpose==='promotion'?'YOUR COLLECTION':'YOUR BUSINESS',hook:s.hook,description:s.description,cta:s.cta,
 script:`Meet the people behind our business. ${s.description} ${s.cta}. Visit our website to find out more.`,
 person:[0,0,100,100],personCrop:[...sceneCrop],face:[...s.face],product:null,
 editorial:{layout:'curated',designKey:s.id,masthead:s.masthead,kicker:s.kicker,issue:s.issue,font:'editorial',titleScale:1,coverLines:s.stories.map(([title,body])=>({title,body}))},
 assets:{person:'/assets/references/'+(s.photo||'r-'+s.sourceReference)+'.png'}
}));
