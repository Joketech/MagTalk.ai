// Independent rose, crimson, evening and monochrome editorial arrangements.
const F={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='classic',extra={})=>({field:F[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
const cover=(id,name,font,tone,body)=>({id,name,defaultFont:font,tone,logoBox:[924,1238,92,44],slots:[t('m',[60,112,960,224],font==='modern'?232:241,font==='modern'?'sans':'display',{weight:font==='modern'?800:700,maxLines:1,align:'center'}),t('k',[66,20,250,25],16,'sans',{tracking:.8,maxLines:1}),t('i',[792,22,222,24],15,'sans',{align:'right',maxLines:1}),...body,t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]});
export const expansionBatch008Compositions={
 n170:cover('n170','Rose Allegro','editorial','dark',[
  t('h',[66,480,330,370],104,'display',{italic:true,maxLines:3,lineHeight:1.03}),
  t('d',[360,1140,430,110],24,'classic',{maxLines:4,align:'center',lineHeight:1.18}),
  t('t',[810,640,204,190],35,'sans',{weight:700,maxLines:4,align:'right',color:'accent'})]),
 n171:cover('n171','Scarlet Rhetoric','modern','dark',[
  t('h',[66,590,300,295],100,'condensed',{weight:800,maxLines:3,lineHeight:.98}),
  t('d',[650,1150,364,120],23,'sans',{maxLines:4,align:'right',lineHeight:1.15}),
  t('t',[790,480,224,245],32,'classic',{italic:true,maxLines:5,align:'right',color:'accent'})]),
 n172:cover('n172','Ivory Verite','editorial','dark',[
  t('h',[66,800,490,340],107,'display',{maxLines:3,lineHeight:1.02}),
  t('d',[66,1165,550,75],22,'sans',{maxLines:3,lineHeight:1.15}),
  t('t',[785,420,229,205],35,'sans',{weight:700,maxLines:4,align:'right',color:'accent'})]),
 n173:cover('n173','Onyx Overture','editorial','dark',[
  t('h',[66,485,300,330],102,'display',{maxLines:3,lineHeight:1.02,color:'#fff1dc'}),
  t('d',[350,1160,440,95],23,'sans',{maxLines:3,align:'center',lineHeight:1.16}),
  t('t',[800,660,214,260],31,'classic',{italic:true,maxLines:6,align:'right',color:'accent'})]),
 n174:cover('n174','Crimson Sculpt','editorial','dark',[
  t('h',[66,990,948,190],111,'display',{weight:700,maxLines:2,lineHeight:1.02}),
  t('d',[66,500,285,245],25,'classic',{maxLines:8,lineHeight:1.19}),
  t('t',[790,450,224,250],38,'condensed',{weight:700,maxLines:5,align:'right',color:'accent'})]),
 n175:cover('n175','Clay and Carmine','editorial','light',[
  t('h',[650,820,364,330],89,'display',{maxLines:3,align:'right',lineHeight:1.02}),
  t('d',[66,1000,330,220],25,'classic',{maxLines:7,lineHeight:1.18}),
  t('t',[66,430,270,240],42,'sans',{weight:700,maxLines:4,color:'accent'})]),
 n176:cover('n176','Rouge Voltage','modern','dark',[
  t('h',[66,500,300,420],100,'condensed',{weight:800,maxLines:4,lineHeight:.98}),
  t('d',[710,850,304,140],23,'sans',{maxLines:5,align:'right',lineHeight:1.17}),
  t('t',[800,520,214,260],33,'classic',{maxLines:5,align:'right',color:'accent'})]),
 n177:cover('n177','Shadow Axiom','editorial','light',[
  t('h',[66,930,500,260],104,'display',{weight:700,maxLines:3,lineHeight:1.02}),
  t('d',[66,370,255,220],24,'sans',{maxLines:7,lineHeight:1.19}),
  t('t',[785,770,229,205],31,'classic',{italic:true,maxLines:4,align:'right',color:'accent'})]),
 n178:cover('n178','Noire Muse','editorial','dark',[
  t('h',[66,1020,948,180],111,'display',{weight:700,maxLines:2,align:'center',lineHeight:1.01}),
  t('d',[206,1220,668,50],21,'sans',{maxLines:2,align:'center',lineHeight:1.12}),
  t('t',[66,450,245,285],34,'display',{maxLines:5,color:'accent'})]),
 n179:cover('n179','Metro Lime','editorial','dark',[
  t('h',[66,370,450,300],92,'sans',{weight:800,maxLines:3,lineHeight:.99,color:'accent'}),
  t('d',[66,1050,285,185],22,'sans',{maxLines:7,lineHeight:1.19}),
  t('t',[800,430,214,280],35,'classic',{maxLines:5,align:'right',color:'accent'})])
};
// The right-side footwear belongs to the image, not a text footer.
expansionBatch008Compositions.n172.slots.find(slot=>slot.field==='brandKit.website').box=[66,1260,260,24];
expansionBatch008Compositions.n173.slots.find(slot=>slot.field==='brandKit.name').box=[340,1295,340,25];
