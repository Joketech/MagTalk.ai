// Original companion portraits, water couture and tactile editorial arrangements.
const F={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='classic',extra={})=>({field:F[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
const cover=(id,name,font,tone,body)=>({id,name,defaultFont:font,tone,logoBox:[924,1238,92,44],slots:[t('m',[60,112,960,224],font==='modern'?232:241,font==='modern'?'sans':'display',{weight:font==='modern'?800:700,maxLines:1,align:'center'}),t('k',[66,20,380,25],16,'sans',{tracking:.8,maxLines:1}),t('i',[792,22,222,24],15,'sans',{align:'right',maxLines:1}),...body,t('n',[66,1295,340,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]});
export const expansionBatch009Compositions={
 n180:cover('n180','Leon Atelier','editorial','dark',[
  t('h',[66,820,300,300],97,'condensed',{weight:800,maxLines:3,lineHeight:.99}),
  t('d',[410,960,300,105],23,'classic',{maxLines:4,align:'center',lineHeight:1.17}),
  t('t',[805,370,209,120],38,'display',{maxLines:2,align:'right',color:'accent'})]),
 n181:cover('n181','Ivory Stride','editorial','light',[
  t('h',[66,390,240,260],76,'sans',{weight:800,maxLines:3,lineHeight:1.01}),
  t('d',[66,1000,230,210],24,'classic',{maxLines:7,lineHeight:1.18}),
  t('t',[800,980,214,180],34,'display',{italic:true,maxLines:4,align:'right',color:'accent'})]),
 n182:cover('n182','Sable Companion','modern','dark',[
  t('h',[710,480,304,335],94,'condensed',{weight:800,maxLines:4,lineHeight:1.01}),
  t('d',[710,1180,304,95],22,'sans',{maxLines:4,align:'right',lineHeight:1.15}),
  t('t',[66,540,225,150],35,'classic',{italic:true,maxLines:4,color:'accent'})]),
 n183:cover('n183','Amethyst Familiar','editorial','dark',[
  t('h',[66,400,260,300],88,'condensed',{weight:800,maxLines:3,lineHeight:1.01}),
  t('d',[520,1200,450,70],21,'sans',{maxLines:3,align:'right',lineHeight:1.13}),
  t('t',[795,450,219,190],31,'classic',{italic:true,maxLines:4,align:'right',color:'accent'})]),
 n184:cover('n184','Cognac Affinity','editorial','dark',[
  t('h',[66,390,300,300],95,'condensed',{weight:800,maxLines:3,lineHeight:1.02}),
  t('d',[815,800,199,240],23,'classic',{maxLines:8,align:'right',lineHeight:1.18}),
  t('t',[340,1040,350,100],40,'display',{italic:true,maxLines:2,align:'center',color:'accent'})]),
 n185:cover('n185','Aqua Lumen','editorial','dark',[
  t('h',[66,950,520,270],110,'display',{maxLines:3,lineHeight:1.01}),
  t('d',[710,1110,304,125],23,'sans',{maxLines:5,align:'right',lineHeight:1.15}),
  t('t',[66,480,230,220],35,'classic',{italic:true,maxLines:5,color:'accent'})]),
 n186:cover('n186','Bloom Current','editorial','dark',[
  t('h',[66,630,290,350],93,'display',{maxLines:3,lineHeight:1.02}),
  t('d',[360,1000,400,100],22,'sans',{maxLines:4,align:'center',lineHeight:1.15}),
  t('t',[805,500,209,250],34,'classic',{italic:true,maxLines:6,align:'right',color:'accent'})]),
 n187:cover('n187','Orchid Afloat','editorial','dark',[
  t('h',[66,850,450,270],101,'display',{maxLines:3,lineHeight:1.02}),
  t('d',[66,1180,410,80],22,'sans',{maxLines:3,lineHeight:1.15}),
  t('t',[805,390,209,130],36,'sans',{weight:700,maxLines:3,align:'right',color:'accent'})]),
 n188:cover('n188','Emerald Geometry','modern','light',[
  t('h',[66,380,250,250],75,'condensed',{weight:800,maxLines:3,lineHeight:.99}),
  t('d',[66,960,300,120],23,'classic',{maxLines:4,lineHeight:1.18}),
  t('t',[800,870,214,190],42,'display',{maxLines:3,align:'right',color:'accent'})]),
 n189:cover('n189','Garnet Cadence','editorial','dark',[
  t('h',[66,460,250,335],88,'condensed',{weight:800,maxLines:3,lineHeight:1.01}),
  t('d',[66,1210,600,60],21,'sans',{maxLines:2,lineHeight:1.16}),
  t('t',[805,470,209,260],34,'classic',{italic:true,maxLines:6,align:'right',color:'accent'})])
};
expansionBatch009Compositions.n180.slots.find(s=>s.field===F.n).box=[66,1295,260,25];
expansionBatch009Compositions.n181.slots.find(s=>s.field===F.n).box=[66,1295,260,25];
expansionBatch009Compositions.n182.slots.find(s=>s.field===F.n).box=[340,1295,340,25];
expansionBatch009Compositions.n184.slots.find(s=>s.field===F.n).box=[66,882,280,25];
expansionBatch009Compositions.n184.slots.find(s=>s.field===F.u).box=[770,1110,244,24];
