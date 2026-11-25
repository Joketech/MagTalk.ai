// Ten independently arranged, editable fashion covers. Review choices remain separate.
const F={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='classic',extra={})=>({field:F[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
function cover(id,name,font,tone,body,mastheadColor='ink'){return{id,name,defaultFont:font,tone,logoBox:[924,1238,92,44],slots:[t('m',[60,112,960,224],font==='modern'?232:241,font==='modern'?'sans':'display',{weight:font==='modern'?800:700,maxLines:1,align:'center',color:mastheadColor}),t('k',[66,20,id==='n146'?244:650,25],16,'sans',{weight:700,tracking:1,maxLines:1}),t('i',[792,22,222,24],15,'sans',{align:'right',maxLines:1}),...body,t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]}}
export const expansionBatch005Compositions={
 n140:cover('n140','Merlot Equilibrium','editorial','dark',[
  t('h',[66,930,505,273],93,'display',{italic:true,maxLines:3,lineHeight:1.01}),
  t('d',[769,772,245,191],25,'classic',{align:'right',maxLines:6,lineHeight:1.18}),
  t('t',[66,464,201,180],32,'sans',{weight:800,maxLines:5,color:'accent'})]),
 n141:cover('n141','Porcelain Voltage','modern','light',[
  t('h',[66,1040,948,173],100,'sans',{weight:800,maxLines:2,lineHeight:.99}),
  t('d',[66,783,285,180],25,'classic',{maxLines:6,lineHeight:1.18}),
  t('t',[824,640,190,194],31,'classic',{italic:true,maxLines:5,align:'right',color:'ink'})]),
 n142:cover('n142','Fuchsia Cadence','editorial','dark',[
  t('h',[584,511,430,362],85,'display',{weight:700,maxLines:3,align:'right',lineHeight:1}),
  t('d',[66,1030,367,192],26,'classic',{dropCap:true,maxLines:6,lineHeight:1.16}),
  t('t',[66,405,195,197],31,'sans',{weight:800,maxLines:5,color:'accent'})]),
 n143:cover('n143','Ink Reverie','editorial','dark',[
  t('h',[66,956,716,249],100,'display',{weight:700,maxLines:3,lineHeight:.97}),
  t('d',[737,715,277,216],25,'classic',{align:'right',maxLines:7,lineHeight:1.19}),
  t('t',[66,520,244,201],35,'classic',{italic:true,maxLines:5,color:'accent'})]),
 n144:cover('n144','Pearl Tension','editorial','light',[
  t('h',[611,920,403,291],88,'display',{italic:true,maxLines:2,lineHeight:1.02}),
  t('d',[66,449,262,247],25,'classic',{maxLines:8,lineHeight:1.2}),
  t('t',[66,1085,361,123],34,'sans',{weight:800,maxLines:3,color:'accent'})]),
 n145:cover('n145','Saffron Atelier','modern','dark',[
  t('h',[66,522,374,338],89,'condensed',{weight:800,maxLines:4,lineHeight:.98}),
  t('d',[662,1031,352,192],25,'sans',{maxLines:6,align:'right',lineHeight:1.17}),
  t('t',[777,390,237,170],34,'classic',{italic:true,maxLines:4,align:'right',color:'accent'})]),
 n146:cover('n146','Garnet Mirage','editorial','dark',[
  t('h',[66,1028,948,175],110,'display',{weight:700,maxLines:2,align:'center',lineHeight:.99}),
  t('d',[66,752,310,212],25,'classic',{maxLines:7,lineHeight:1.18}),
  t('t',[779,414,235,208],35,'sans',{weight:700,maxLines:4,align:'right',color:'accent'})]),
 n147:cover('n147','Azure Tempo','editorial','dark',[
  t('h',[66,815,429,390],90,'display',{italic:true,maxLines:4,lineHeight:1.01}),
  t('d',[720,516,294,218],25,'classic',{maxLines:7,align:'right',lineHeight:1.18}),
  t('t',[735,1054,279,162],33,'sans',{weight:800,maxLines:4,align:'right',color:'accent'})]),
 n148:cover('n148','Onyx Bloom','modern','dark',[
  t('h',[531,885,483,325],87,'sans',{weight:800,maxLines:4,align:'right',lineHeight:1}),
  t('d',[66,1082,392,172],26,'classic',{maxLines:5,lineHeight:1.17}),
  t('t',[66,422,253,192],36,'classic',{italic:true,maxLines:4,color:'accent'})]),
 n149:cover('n149','Citrine Nocturne','editorial','dark',[
  t('h',[66,996,781,217],103,'display',{italic:true,maxLines:2,lineHeight:1.01}),
  t('d',[728,752,286,205],25,'sans',{maxLines:6,align:'right',lineHeight:1.17}),
  t('t',[66,615,227,203],34,'classic',{weight:700,maxLines:3,color:'accent'})])
};
