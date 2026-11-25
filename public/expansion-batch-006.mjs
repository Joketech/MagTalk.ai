// Ten additive native editorial architectures: the selected artwork stays frozen.
const F={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='classic',extra={})=>({field:F[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
function cover(id,name,font,tone,body,extra={}){return{id,name,defaultFont:font,tone,logoBox:[924,1238,92,44],slots:[t('m',[60,112,960,224],font==='modern'?232:241,font==='modern'?'sans':'display',{weight:font==='modern'?800:700,maxLines:1,align:'center',color:extra.headerColor||'ink'}),t('k',[66,20,id==='n150'?250:650,25],16,'sans',{weight:700,tracking:1,maxLines:1}),t('i',[792,22,222,24],15,'sans',{align:'right',maxLines:1}),...body,t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})],...extra}}
export const expansionBatch006Compositions={
 n150:cover('n150','Tidal Eclat','modern','dark',[
  t('h',[66,1040,948,174],122,'condensed',{weight:800,maxLines:2,lineHeight:.96}),
  t('d',[190,1232,700,44],21,'classic',{align:'center',maxLines:2,lineHeight:1.05}),
  t('t',[764,530,250,180],34,'classic',{italic:true,maxLines:4,align:'right',color:'accent'})]),
 n151:cover('n151','Petal Nocturne','editorial','dark',[
  t('h',[66,945,948,208],105,'display',{italic:true,maxLines:2,align:'center',lineHeight:1.01}),
  t('d',[332,1190,682,76],25,'classic',{align:'right',maxLines:2,lineHeight:1.16}),
  t('t',[66,420,220,220],38,'sans',{weight:800,maxLines:4,lineHeight:1.02,color:'accent'})]),
 n152:cover('n152','Nacre Continuum','editorial','dark',[
  t('h',[66,865,500,330],90,'display',{italic:true,maxLines:3,lineHeight:1.02}),
  t('d',[685,1143,329,112],25,'classic',{align:'right',maxLines:4,lineHeight:1.17}),
  t('t',[812,450,202,220],31,'sans',{weight:700,maxLines:5,align:'right',color:'accent'})],
  {headerColor:'#273543',monogram:{box:[64,390,952,826],opacity:.12,font:'display',weight:700,color:'accent',size:1200}}),
 n153:cover('n153','Reflective Edge','modern','light',[
  t('h',[66,500,400,360],105,'sans',{weight:800,maxLines:3,lineHeight:.97}),
  t('d',[822,422,192,440],24,'classic',{maxLines:14,align:'right',lineHeight:1.22}),
  t('t',[767,1052,247,160],36,'sans',{weight:800,maxLines:3,align:'right',lineHeight:1.02,color:'accent'})],{headerColor:'accent'}),
 n154:cover('n154','Lotus Atlas','editorial','dark',[
  t('h',[616,895,398,323],90,'display',{weight:700,maxLines:3,align:'right',lineHeight:1.01}),
  t('d',[66,1140,455,115],25,'classic',{maxLines:4,lineHeight:1.18}),
  t('t',[66,450,330,224],43,'condensed',{weight:800,maxLines:3,lineHeight:1.04,color:'accent'})]),
 n155:cover('n155','Liquid Contour','editorial','dark',[
  t('h',[66,1070,630,145],95,'display',{weight:400,maxLines:2,lineHeight:1.01}),
  t('d',[752,990,262,226],25,'classic',{maxLines:7,align:'right',lineHeight:1.18}),
  t('t',[66,775,300,250],58,'display',{weight:700,maxLines:3,lineHeight:1.01,color:'accent'})]),
 n156:cover('n156','Crimson Contour','editorial','light',[
  t('h',[66,1050,948,164],99,'display',{italic:true,maxLines:2,align:'center',lineHeight:1}),
  t('d',[712,818,302,170],25,'classic',{maxLines:5,align:'right',lineHeight:1.18}),
  t('t',[66,390,250,205],44,'condensed',{weight:800,maxLines:3,lineHeight:.99,color:'accent'})]),
 n157:cover('n157','Feral Atelier','modern','dark',[
  t('h',[66,1060,650,170],93,'sans',{weight:800,maxLines:2,lineHeight:.99}),
  t('d',[767,1030,247,214],25,'classic',{maxLines:7,align:'right',lineHeight:1.18}),
  t('t',[66,500,240,250],68,'display',{weight:700,maxLines:3,lineHeight:1.03,color:'accent'})]),
 n158:cover('n158','Obsidian Duet','editorial','dark',[
  t('h',[710,410,304,595],93,'display',{weight:700,maxLines:4,align:'right',lineHeight:1.02}),
  t('d',[66,1210,948,56],23,'classic',{maxLines:2,align:'center',lineHeight:1.16}),
  t('t',[66,505,235,180],33,'sans',{weight:700,maxLines:4,lineHeight:1.02,color:'accent'})]),
 n159:cover('n159','Botanical Sovereign','modern','dark',[
  t('h',[66,1030,948,177],103,'sans',{weight:800,maxLines:2,align:'center',lineHeight:.98}),
  t('d',[230,1223,620,50],22,'classic',{maxLines:2,align:'center',lineHeight:1.12}),
  t('t',[66,520,250,203],35,'classic',{italic:true,maxLines:3,lineHeight:1.05,color:'accent'})])
};

// The approved walking source needs clear space around both feet. Keep the
// original arrangement intact for saved V1/V2 projects and every other cover.
const tidalCatwalk=structuredClone(expansionBatch006Compositions.n150);
tidalCatwalk.id='n150-catwalk';
tidalCatwalk.slots.find(slot=>slot.field==='hook').box[1]=860;
tidalCatwalk.slots.find(slot=>slot.field==='description').box[1]=1060;
expansionBatch006Compositions['n150-catwalk']=tidalCatwalk;
