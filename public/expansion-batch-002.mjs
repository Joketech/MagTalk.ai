// Batch 002: ten separately authored cover compositions. No active catalogue mutation.
const F={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t:'editorial.coverLines.0.title',n:'brandKit.name',u:'brandKit.website'};
const t=(field,box,size,font='classic',extra={})=>({field:F[field],box,size,font,minSize:field==='m'?190:field==='h'?32:['k','i','n','u'].includes(field)?13:20,weight:400,lineHeight:1.08,maxLines:3,color:'ink',...extra});
export const expansionBatch002Compositions={
 n110:{id:'n110',name:'Monarch Study',defaultFont:'editorial',tone:'dark',logoBox:[924,1238,92,44],monogram:{box:[56,385,968,864],opacity:.18,font:'display',weight:700,color:'accent',size:1200},slots:[
  t('m',[60,112,960,224],240,'display',{weight:700,maxLines:1,align:'center'}),t('k',[65,73,650,24],16,'sans',{tracking:1.2,maxLines:1}),t('i',[794,74,220,24],15,'classic',{align:'right',maxLines:1}),
  t('h',[66,992,505,214],87,'display',{italic:true,maxLines:3,lineHeight:1.02}),t('d',[685,1098,329,147],25,'classic',{maxLines:5,align:'right',lineHeight:1.17}),t('t',[785,520,229,169],34,'sans',{weight:700,maxLines:3,align:'right',color:'accent'}),
  t('n',[66,1295,582,25],17,'sans',{weight:700,maxLines:1}),t('u',[699,1295,315,25],15,'sans',{align:'right',maxLines:1})]},
 n111:{id:'n111',name:'Vermilion Divide',defaultFont:'modern',tone:'dark',logoBox:[924,1235,92,46],slots:[
  t('m',[60,112,960,224],232,'sans',{weight:800,maxLines:1,align:'center'}),t('k',[66,72,650,25],17,'sans',{weight:700,maxLines:1}),t('i',[792,74,222,24],15,'sans',{align:'right',maxLines:1}),
  t('h',[66,430,460,374],90,'condensed',{weight:800,maxLines:3,lineHeight:.99}),t('d',[708,1014,306,221],26,'sans',{align:'right',maxLines:7,lineHeight:1.15}),t('t',[67,1003,356,166],35,'classic',{maxLines:4,color:'accent'}),
  t('n',[66,1295,585,25],17,'sans',{weight:700,maxLines:1}),t('u',[703,1295,311,25],15,'sans',{align:'right',maxLines:1})]},
 n112:{id:'n112',name:'Feline Signature',defaultFont:'editorial',tone:'dark',logoBox:[925,1238,91,44],slots:[
  t('m',[60,112,960,224],241,'display',{weight:700,color:'accent',maxLines:1,align:'center'}),t('k',[65,72,650,24],16,'sans',{tracking:1,maxLines:1}),t('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  t('h',[65,1016,950,194],105,'sans',{weight:800,maxLines:2,lineHeight:.99,align:'center'}),t('d',[65,849,391,118],25,'classic',{maxLines:4,lineHeight:1.17}),t('t',[791,586,223,157],33,'classic',{align:'right',maxLines:4,color:'accent'}),
  t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]},
 n113:{id:'n113',name:'Velvet Wilderness',defaultFont:'editorial',tone:'dark',logoBox:[924,1238,92,45],slots:[
  t('m',[60,112,960,224],240,'display',{weight:700,maxLines:1,align:'center'}),t('k',[66,72,650,24],16,'sans',{tracking:1.2,maxLines:1}),t('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  t('h',[628,882,386,324],90,'display',{weight:700,align:'right',maxLines:4,lineHeight:1.03}),t('d',[66,1090,437,165],26,'classic',{maxLines:5,lineHeight:1.16}),t('t',[66,444,267,208],36,'sans',{weight:700,maxLines:4,color:'accent'}),
  t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]},
 n114:{id:'n114',name:'Crimson Cadence',defaultFont:'editorial',tone:'dark',logoBox:[924,1236,92,46],slots:[
  t('m',[60,112,960,224],240,'display',{weight:700,maxLines:1,align:'center'}),t('k',[66,73,650,24],16,'sans',{tracking:1,maxLines:1}),t('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  t('h',[66,418,408,217],83,'display',{italic:true,maxLines:3,lineHeight:1.03}),t('d',[802,687,212,382],24,'classic',{maxLines:12,align:'right',lineHeight:1.2}),t('t',[66,1150,549,106],36,'sans',{weight:700,maxLines:3,color:'accent'}),
  t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]},
 n115:{id:'n115',name:'Bloom Beneath',defaultFont:'editorial',tone:'dark',logoBox:[924,1237,92,45],slots:[
  t('m',[60,112,960,224],243,'display',{weight:700,maxLines:1,align:'center'}),t('k',[66,72,650,24],16,'sans',{tracking:1,maxLines:1}),t('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  t('h',[576,936,438,266],91,'display',{italic:true,align:'right',maxLines:3,lineHeight:1.03}),t('d',[66,1145,400,113],25,'classic',{maxLines:4,lineHeight:1.17}),t('t',[66,505,255,183],34,'classic',{maxLines:4,color:'accent'}),
  t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]},
 n116:{id:'n116',name:'Obsidian Tide',defaultFont:'modern',tone:'dark',logoBox:[923,1238,93,44],slots:[
  t('m',[60,112,960,224],232,'sans',{weight:800,maxLines:1,align:'center'}),t('k',[65,72,650,25],17,'sans',{weight:700,maxLines:1}),t('i',[792,74,222,24],15,'sans',{align:'right',maxLines:1}),
  t('h',[66,1046,950,168],107,'sans',{weight:800,maxLines:2,lineHeight:1}),t('d',[758,735,256,180],25,'sans',{align:'right',maxLines:6,lineHeight:1.17}),t('t',[66,451,264,183],34,'sans',{weight:700,maxLines:4,color:'accent'}),
  t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]},
 n117:{id:'n117',name:'Raffia Reverie',defaultFont:'editorial',tone:'dark',logoBox:[924,1237,92,45],slots:[
  t('m',[60,112,960,224],239,'display',{weight:700,maxLines:1,align:'center'}),t('k',[66,72,650,24],16,'sans',{tracking:1.1,maxLines:1}),t('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  t('h',[67,811,347,342],84,'display',{weight:700,maxLines:4,lineHeight:1.02}),t('d',[669,1097,345,157],25,'classic',{align:'right',maxLines:5,lineHeight:1.17}),t('t',[786,490,228,210],33,'classic',{align:'right',maxLines:5,color:'accent'}),
  t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]},
 n118:{id:'n118',name:'Liquid Light',defaultFont:'editorial',tone:'dark',logoBox:[924,1237,92,45],slots:[
  t('m',[60,112,960,224],244,'display',{weight:700,color:'accent',maxLines:1,align:'center'}),t('k',[66,72,650,24],16,'sans',{tracking:1.1,maxLines:1}),t('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  t('h',[66,1058,656,176],92,'display',{italic:true,maxLines:2,lineHeight:1.02}),t('d',[66,1247,725,31],23,'classic',{maxLines:1,lineHeight:1.08}),t('t',[795,1066,219,166],32,'sans',{weight:700,align:'right',maxLines:4,color:'accent'}),
  t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]},
 n119:{id:'n119',name:'Lotus Rhapsody',defaultFont:'editorial',tone:'dark',logoBox:[924,1237,92,45],slots:[
  t('m',[60,112,960,224],239,'display',{weight:700,maxLines:1,align:'center'}),t('k',[66,72,650,24],16,'sans',{tracking:1.1,maxLines:1}),t('i',[792,74,222,24],16,'classic',{align:'right',maxLines:1}),
  t('h',[109,1036,859,174],96,'display',{italic:true,align:'center',maxLines:2,lineHeight:1.03}),t('d',[289,1226,502,49],24,'classic',{align:'center',maxLines:2,lineHeight:1.13}),t('t',[66,490,253,180],33,'sans',{weight:700,maxLines:4,color:'accent'}),
  t('n',[66,1295,583,25],17,'sans',{weight:700,maxLines:1}),t('u',[701,1295,313,25],15,'sans',{align:'right',maxLines:1})]}
};
