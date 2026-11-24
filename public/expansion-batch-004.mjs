// Ten original native typography arrangements for the fourth review batch.
const F={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='classic',extra={})=>({field:F[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
function cover(id,name,font,tone,body,mastheadColor='ink'){return {id,name,defaultFont:font,tone,logoBox:[924,1238,92,44],slots:[t('m',[60,112,960,224],font==='modern'?232:241,font==='modern'?'sans':'display',{weight:font==='modern'?800:700,maxLines:1,align:'center',color:mastheadColor}),t('k',[66,72,650,25],16,'sans',{weight:700,tracking:1,maxLines:1}),t('i',[792,74,222,24],15,'sans',{align:'right',maxLines:1}),...body,t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]}}
export const expansionBatch004Compositions={
 n130:cover('n130','Garnet Atelier','editorial','dark',[
  t('h',[66,930,570,280],89,'display',{italic:true,maxLines:3,lineHeight:1.03}),t('d',[714,1080,300,175],25,'classic',{align:'right',maxLines:5,lineHeight:1.17}),t('t',[790,456,224,195],33,'sans',{weight:700,maxLines:4,align:'right',color:'accent'})]),
 n131:cover('n131','Alabaster Muse','editorial','light',[
  t('h',[66,1030,948,178],108,'display',{weight:700,maxLines:2,align:'center',lineHeight:1.01}),t('d',[66,820,306,170],25,'classic',{maxLines:5,lineHeight:1.18}),t('t',[66,440,183,180],31,'sans',{weight:700,maxLines:5,color:'accent'})]),
 n132:cover('n132','Cobalt Salon','modern','dark',[
  t('h',[625,450,389,326],92,'condensed',{weight:800,maxLines:3,align:'right',lineHeight:1.01}),t('d',[66,1102,450,153],25,'classic',{maxLines:4,lineHeight:1.17}),t('t',[727,1052,287,174],34,'classic',{italic:true,maxLines:4,align:'right',color:'accent'})]),
 n133:cover('n133','Desert Nocturne','editorial','light',[
  t('h',[66,1004,705,204],91,'display',{weight:700,maxLines:2,lineHeight:1.02}),t('d',[66,425,265,252],25,'classic',{maxLines:8,lineHeight:1.18}),t('t',[809,1044,205,201],32,'sans',{weight:700,maxLines:5,align:'right',color:'accent'})]),
 n134:cover('n134','Silver Echo','modern','dark',[
  t('h',[66,648,462,557],86,'sans',{weight:800,maxLines:4,lineHeight:1.02}),t('d',[667,1040,347,215],25,'sans',{maxLines:6,align:'right',lineHeight:1.17}),t('t',[766,472,248,150],32,'classic',{italic:true,maxLines:4,align:'right',color:'accent'})]),
 n135:cover('n135','Orchid Sovereign','editorial','light',[
  t('h',[110,995,862,212],106,'display',{italic:true,maxLines:2,align:'center',lineHeight:1.02}),t('d',[66,755,286,199],25,'classic',{maxLines:6,lineHeight:1.17}),t('t',[811,447,203,214],32,'sans',{weight:700,maxLines:5,align:'right',color:'accent'})]),
 n136:cover('n136','Ivory Élan','editorial','dark',[
  t('h',[569,833,445,374],80,'display',{weight:700,maxLines:3,align:'right',lineHeight:1.03}),t('d',[66,1056,420,198],26,'classic',{maxLines:6,lineHeight:1.17}),t('t',[66,418,266,185],35,'sans',{weight:700,maxLines:4,color:'accent'})],'accent'),
 n137:cover('n137','Midnight Bloom','editorial','dark',[
  t('h',[590,440,424,380],96,'display',{italic:true,maxLines:3,lineHeight:1.03}),t('d',[66,1085,450,169],25,'classic',{maxLines:5,lineHeight:1.18}),t('t',[752,1040,262,196],34,'sans',{weight:700,maxLines:4,align:'right',color:'accent'})]),
 n138:cover('n138','Coral Command','modern','dark',[
  t('h',[66,1023,948,181],111,'sans',{weight:800,maxLines:2,lineHeight:.99}),t('d',[66,775,290,185],25,'classic',{maxLines:6,lineHeight:1.17}),t('t',[841,465,173,166],29,'sans',{weight:700,maxLines:5,align:'right',color:'accent'})]),
 n139:cover('n139','Emerald Pavilion','editorial','light',[
  t('h',[66,452,450,360],86,'display',{weight:700,maxLines:4,lineHeight:.99}),t('d',[365,1172,649,82],25,'classic',{align:'right',maxLines:3,lineHeight:1.16}),t('t',[66,1010,250,217],33,'sans',{weight:700,maxLines:5,color:'accent'})])
};
