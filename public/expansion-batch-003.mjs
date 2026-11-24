// Ten separately authored editorial arrangements for the third review batch.
const F={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='classic',extra={})=>({field:F[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
function cover(id,name,font,tone,body){return {id,name,defaultFont:font,tone,logoBox:[924,1238,92,44],slots:[
 t('m',[60,112,960,224],font==='modern'?232:241,font==='modern'?'sans':'display',{weight:font==='modern'?800:700,maxLines:1,align:'center'}),
 t('k',[66,72,650,25],16,'sans',{weight:700,tracking:1,maxLines:1}),t('i',[792,74,222,24],15,'sans',{align:'right',maxLines:1}),...body,
 t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]}}
export const expansionBatch003Compositions={
 n120:cover('n120','Ivory Architecture','editorial','light',[
  t('h',[66,900,480,304],79,'display',{weight:700,maxLines:3,lineHeight:1.03}),t('d',[805,555,209,238],25,'classic',{align:'right',maxLines:8,lineHeight:1.18}),t('t',[680,1100,334,136],36,'sans',{weight:700,maxLines:3,align:'right',color:'accent'})]),
 n121:cover('n121','Scarlet Profile','modern','dark',[
  t('h',[66,1008,948,199],112,'sans',{weight:800,maxLines:2,lineHeight:.98}),t('d',[634,1227,380,48],23,'classic',{align:'right',maxLines:2,lineHeight:1.1}),t('t',[66,494,186,180],31,'classic',{maxLines:5,color:'accent'})]),
 n122:cover('n122','Midnight Terrace','editorial','dark',[
  t('h',[66,854,470,351],82,'display',{weight:700,maxLines:3,lineHeight:1.02}),t('d',[667,1090,347,164],25,'classic',{align:'right',maxLines:5,lineHeight:1.17}),t('t',[799,446,215,201],34,'sans',{weight:700,maxLines:4,align:'right',color:'accent'})]),
 n123:cover('n123','Jade Sculptress','editorial','dark',[
  t('h',[569,710,445,436],86,'sans',{weight:800,maxLines:3,align:'right',lineHeight:1.02}),t('d',[66,1081,445,173],26,'classic',{maxLines:5,lineHeight:1.17}),t('t',[66,410,270,161],34,'classic',{italic:true,maxLines:4,color:'accent'})]),
 n124:cover('n124','Saffron Manifesto','editorial','dark',[
  t('h',[522,944,492,271],84,'display',{italic:true,maxLines:3,align:'left',lineHeight:1.03}),t('d',[66,442,300,290],25,'classic',{dropCap:true,maxLines:9,lineHeight:1.18}),t('t',[66,1070,330,166],34,'sans',{weight:700,maxLines:4,color:'accent'})]),
 n125:cover('n125','Platinum Afterglow','editorial','dark',[
  t('h',[66,1015,948,199],111,'display',{italic:true,maxLines:2,lineHeight:1.01}),t('d',[66,520,257,200],25,'classic',{maxLines:6,lineHeight:1.17}),t('t',[804,800,210,145],32,'sans',{weight:700,maxLines:4,align:'right',color:'accent'})]),
 n126:cover('n126','Rose Horizon','editorial','light',[
  t('h',[645,760,369,454],91,'display',{weight:700,maxLines:5,align:'right',lineHeight:1.01}),t('d',[66,1112,450,142],25,'classic',{maxLines:4,lineHeight:1.17}),t('t',[66,430,280,190],35,'sans',{weight:700,maxLines:4,color:'accent'})]),
 n127:cover('n127','Onyx Reverie','modern','dark',[
  t('h',[66,720,375,487],100,'condensed',{weight:800,maxLines:3,lineHeight:.99}),t('d',[637,1045,377,210],25,'classic',{align:'right',maxLines:6,lineHeight:1.17}),t('t',[766,425,248,203],33,'classic',{italic:true,maxLines:5,align:'right',color:'accent'})]),
 n128:cover('n128','Cerulean Form','modern','light',[
  t('h',[66,470,492,400],107,'sans',{weight:800,maxLines:4,lineHeight:.98}),t('d',[684,1072,330,183],25,'sans',{align:'right',maxLines:6,lineHeight:1.16}),t('t',[66,1115,450,140],35,'classic',{italic:true,maxLines:3,color:'accent'})]),
 n129:cover('n129','Violet Rebellion','editorial','dark',[
  t('h',[466,885,548,327],96,'display',{weight:700,maxLines:3,align:'right',lineHeight:1.03}),t('d',[66,1100,382,154],25,'classic',{maxLines:5,lineHeight:1.17}),t('t',[66,475,279,205],35,'sans',{weight:700,maxLines:4,color:'accent'})])
};
