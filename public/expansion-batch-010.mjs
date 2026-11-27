// Ten independently arranged companion, beauty, city and coastal editorials.
const F={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='classic',extra={})=>({field:F[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
const cover=(id,name,font,tone,body)=>({id,name,defaultFont:font,tone,logoBox:[924,1238,92,44],slots:[t('m',[60,112,960,224],font==='modern'?232:241,font==='modern'?'sans':'display',{weight:font==='modern'?800:700,maxLines:1,align:'center'}),t('k',[66,20,380,25],16,'sans',{tracking:.8,maxLines:1}),t('i',[792,22,222,24],15,'sans',{align:'right',maxLines:1}),...body,t('n',[66,1295,340,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]});
export const expansionBatch010Compositions={
 n190:cover('n190','Midnight Poise','editorial','dark',[
  t('h',[680,620,334,205],103,'display',{maxLines:2,align:'right',lineHeight:1.01}),
  t('d',[400,1210,430,55],21,'sans',{maxLines:2,align:'center',lineHeight:1.15}),
  t('t',[66,390,250,190],33,'classic',{italic:true,maxLines:4,color:'accent'})]),
 n191:cover('n191','Scarlet Regent','modern','dark',[
  t('h',[66,390,240,230],92,'condensed',{weight:800,maxLines:3,lineHeight:1}),
  t('d',[410,1120,350,120],23,'sans',{maxLines:4,align:'center',lineHeight:1.17}),
  t('t',[805,430,209,290],36,'classic',{italic:true,maxLines:6,align:'right',color:'accent'})]),
 n192:cover('n192','Apricot Muse','editorial','light',[
  t('h',[66,950,500,240],111,'display',{italic:true,maxLines:2,lineHeight:1.02}),
  t('d',[66,1220,600,55],21,'sans',{maxLines:2,lineHeight:1.14}),
  t('t',[820,690,194,160],32,'classic',{maxLines:4,align:'right',color:'accent'})]),
 n193:cover('n193','Copper Cadence','modern','dark',[
  t('h',[66,440,300,300],100,'condensed',{weight:800,maxLines:3,lineHeight:1}),
  t('d',[805,820,209,170],23,'classic',{maxLines:6,align:'right',lineHeight:1.17}),
  t('t',[410,960,350,100],45,'display',{italic:true,maxLines:2,align:'center',color:'accent'})]),
 n194:cover('n194','Rubellite Noir','editorial','dark',[
  t('h',[66,900,250,300],98,'condensed',{weight:800,maxLines:3,lineHeight:1.01}),
  t('d',[66,1220,600,55],21,'sans',{maxLines:2,lineHeight:1.14}),
  t('t',[835,865,179,300],32,'classic',{italic:true,maxLines:7,align:'right',color:'accent'})]),
 n195:cover('n195','Electric Reverie','modern','dark',[
  t('h',[66,900,550,260],104,'sans',{weight:800,maxLines:3,lineHeight:.99}),
  t('d',[66,1200,390,75],22,'classic',{maxLines:3,lineHeight:1.17}),
  t('t',[800,420,214,230],36,'display',{maxLines:5,align:'right',color:'accent'})]),
 n196:cover('n196','Crimson Bloom','editorial','dark',[
  t('h',[66,500,370,250],107,'display',{italic:true,maxLines:2,lineHeight:1.01}),
  t('d',[350,1170,360,100],22,'classic',{maxLines:4,align:'center',lineHeight:1.16}),
  t('t',[805,415,209,210],31,'sans',{weight:700,maxLines:4,align:'right',color:'accent'})]),
 n197:cover('n197','Indigo Accord','modern','dark',[
  t('h',[66,410,280,300],96,'condensed',{weight:800,maxLines:3,lineHeight:.99}),
  t('d',[66,920,260,220],24,'classic',{maxLines:7,lineHeight:1.18}),
  t('t',[800,370,214,230],35,'display',{maxLines:5,align:'right',color:'accent'})]),
 n198:cover('n198','Prism Obsidian','editorial','dark',[
  t('h',[66,730,948,220],115,'display',{weight:700,maxLines:2,align:'center',lineHeight:1.02}),
  t('d',[360,1160,330,100],22,'sans',{maxLines:4,align:'center',lineHeight:1.15}),
  t('t',[66,410,250,180],34,'classic',{italic:true,maxLines:4,color:'accent'})]),
 n199:cover('n199','Pearl Nocturne','editorial','dark',[
  t('h',[66,820,440,330],103,'display',{maxLines:3,lineHeight:1.01}),
  t('d',[66,1180,360,80],22,'sans',{maxLines:3,lineHeight:1.15}),
  t('t',[810,480,204,250],34,'sans',{weight:700,maxLines:5,align:'right',color:'accent'})])
};
for(const id of ['n190','n191'])expansionBatch010Compositions[id].slots.find(s=>s.field===F.n).box=[340,1295,340,25];
expansionBatch010Compositions.n191.slots.find(s=>s.field===F.n).box=[500,1295,190,25];
expansionBatch010Compositions.n199.slots.find(s=>s.field===F.u).box=[800,1200,214,24];
