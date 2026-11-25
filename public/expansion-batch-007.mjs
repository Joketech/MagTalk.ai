// Ten separately authored native arrangements; sample photos and every word are replaceable.
const F={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='classic',extra={})=>({field:F[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
const cover=(id,name,font,tone,body)=>({id,name,defaultFont:font,tone,logoBox:[924,1238,92,44],slots:[t('m',[60,112,960,224],font==='modern'?232:241,font==='modern'?'sans':'display',{weight:font==='modern'?800:700,maxLines:1,align:'center'}),t('k',[66,20,250,25],16,'sans',{tracking:.8,maxLines:1}),t('i',[792,22,222,24],15,'sans',{align:'right',maxLines:1}),...body,t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]});
export const expansionBatch007Compositions={
 n160:cover('n160','Citrus Atelier','editorial','dark',[
  t('h',[66,770,420,330],104,'display',{italic:true,maxLines:3,lineHeight:1.02}),
  t('d',[650,1100,364,140],24,'sans',{align:'right',maxLines:4,lineHeight:1.17}),
  t('t',[770,550,244,245],48,'condensed',{weight:700,maxLines:5,align:'right',color:'accent'})]),
 n161:cover('n161','Noir Cadence','modern','dark',[
  t('h',[66,600,234,330],96,'condensed',{weight:800,maxLines:3,lineHeight:.98}),
  t('d',[66,1090,260,155],23,'classic',{maxLines:5,lineHeight:1.17}),
  t('t',[780,870,234,215],36,'display',{maxLines:3,align:'right',color:'accent'})]),
 n162:cover('n162','Iris Verve','editorial','dark',[
  t('h',[66,994,948,163],104,'condensed',{weight:800,maxLines:2,lineHeight:.98}),
  t('d',[66,1185,700,78],22,'sans',{maxLines:3,lineHeight:1.15}),
  t('t',[66,430,240,290],32,'classic',{maxLines:6,color:'accent'})]),
 n163:cover('n163','Carmine Forme','editorial','dark',[
  t('h',[660,760,354,300],90,'display',{maxLines:3,align:'right',lineHeight:1.01}),
  t('d',[66,430,270,250],25,'classic',{maxLines:8,lineHeight:1.2}),
  t('t',[66,890,300,180],37,'sans',{weight:700,maxLines:4,color:'accent'})]),
 n164:cover('n164','Opal Frequency','editorial','light',[
  t('h',[66,1030,948,177],89,'display',{weight:700,maxLines:2,lineHeight:1.03,color:'#ecf3df'}),
  t('d',[760,720,254,215],24,'classic',{maxLines:7,align:'right',lineHeight:1.2}),
  t('t',[66,665,225,245],40,'sans',{weight:700,maxLines:4,color:'accent'})]),
 n165:cover('n165','Saffron Lueur','editorial','dark',[
  t('h',[66,730,338,345],88,'display',{italic:true,maxLines:3,lineHeight:1.03}),
  t('d',[66,1097,300,155],24,'classic',{maxLines:5,lineHeight:1.18}),
  t('t',[790,480,224,270],40,'condensed',{weight:700,maxLines:5,align:'right',color:'accent'})]),
 n166:cover('n166','Silver Axis','modern','dark',[
  t('h',[66,440,270,330],100,'condensed',{weight:800,maxLines:3,lineHeight:.99}),
  t('d',[66,975,310,213],25,'sans',{maxLines:7,lineHeight:1.19}),
  t('t',[770,850,244,205],32,'classic',{italic:true,maxLines:3,align:'right',color:'accent'})]),
 n167:cover('n167','Petal Voltage','editorial','dark',[
  t('h',[66,960,948,222],105,'display',{italic:true,maxLines:2,align:'center',lineHeight:1.02}),
  t('d',[66,1220,850,47],21,'sans',{maxLines:2,lineHeight:1.1}),
  t('t',[66,460,205,240],31,'condensed',{weight:700,maxLines:5,color:'accent'})]),
 n168:cover('n168','Celadon Tempo','editorial','dark',[
  t('h',[600,775,414,400],89,'display',{maxLines:4,align:'right',lineHeight:1.01}),
  t('d',[66,960,360,245],25,'classic',{maxLines:7,lineHeight:1.18}),
  t('t',[66,490,270,205],37,'sans',{weight:700,maxLines:5,color:'accent'})]),
 n169:cover('n169','Pearl Skyline','editorial','dark',[
  t('h',[66,870,380,286],88,'condensed',{weight:800,maxLines:3,lineHeight:.99}),
  t('d',[724,960,290,242],24,'classic',{maxLines:7,align:'right',lineHeight:1.2}),
  t('t',[770,460,244,230],41,'display',{italic:true,maxLines:3,align:'right',color:'accent'})])
};

// Keep this medium portrait's supporting hand clear at the lower frame edge.
expansionBatch007Compositions.n168.slots.find(slot=>slot.field==='brandKit.name').box=[340,1295,340,25];
