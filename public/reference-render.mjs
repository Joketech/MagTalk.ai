import {previousTypographySlot} from './previous-mastheads.mjs';
// Eight hand-set compositions. Coordinates are cover pixels on a 1080 × 1350 page.
const fonts={serif:"'Baskerville Old Face', 'Times New Roman', Georgia, serif",classic:"Georgia, 'Times New Roman', serif",sans:"'Segoe UI', Arial, sans-serif",condensed:"'Arial Narrow', 'Bahnschrift Condensed', Arial, sans-serif"};
const fields={m:'editorial.masthead',k:'editorial.kicker',i:'editorial.issue',h:'hook',d:'description',t0:'editorial.coverLines.0.title',b0:'editorial.coverLines.0.body',t1:'editorial.coverLines.1.title',b1:'editorial.coverLines.1.body',c:'cta',n:'brandKit.name',u:'brandKit.website'};
const slot=(field,box,size,font='serif',extra={})=>({field:fields[field],box,size,font,minSize:field==='m'?45:field==='h'?32:['i','k','n','u'].includes(field)?12:17,maxLines:2,lineHeight:1.06,weight:400,color:'ink',...extra});

export const referenceCompositions={
 'reference-paparazzi-focus':{defaultFont:'editorial',logoBox:[919,1185,105,59],fades:[{from:1350,to:1095,color:'#d7d9df',opacity:.64}],slots:[
  slot('m',[43,18,994,100],153,'serif',{maxLines:1,align:'center',tracking:25,display:true}),
  slot('k',[55,146,321,55],18,'sans',{weight:650}),slot('i',[782,352,240,48],17,'sans',{align:'right'}),
  slot('t0',[50,645,258,96],34,'classic',{maxLines:3}),slot('b0',[52,760,246,106],23,'sans',{maxLines:4}),
  slot('t1',[806,627,222,88],32,'classic',{align:'right'}),slot('b1',[806,736,222,107],23,'sans',{align:'right',maxLines:4}),
  slot('h',[350,950,390,175],71,'serif',{align:'center',maxLines:3,lineHeight:.98,display:true}),
  slot('d',[358,1144,394,58],24,'classic',{align:'center'}),
  slot('c',[352,1231,534,32],23,'classic',{italic:true,maxLines:1}),slot('n',[354,1286,385,25],16,'sans',{weight:650,maxLines:1}),slot('u',[760,1286,270,25],14,'sans',{align:'right',maxLines:1})]},
 'reference-rose-window':{defaultFont:'editorial',logoBox:[916,1190,108,58],fades:[{from:1350,to:965,color:'#52202d',opacity:.43}],slots:[
  slot('m',[42,25,996,187],237,'serif',{color:'accent',tracking:42,align:'center',maxLines:1,display:true}),
  slot('k',[59,235,330,35],17,'sans',{maxLines:1}),slot('i',[811,246,215,48],17,'sans',{align:'right'}),
  slot('t0',[50,405,251,105],36,'serif',{color:'accent',maxLines:3}),slot('b0',[53,529,245,117],22,'classic',{maxLines:4}),
  slot('t1',[835,632,192,82],31,'serif',{color:'accent',align:'right'}),slot('b1',[835,736,192,127],22,'classic',{align:'right',maxLines:5}),
  slot('h',[53,974,965,164],91,'serif',{maxLines:2,align:'center',lineHeight:1,display:true}),
  slot('d',[173,1157,707,62],25,'classic',{align:'center'}),slot('c',[60,1244,800,30],24,'classic',{italic:true,maxLines:1}),
  slot('n',[60,1300,515,25],16,'sans',{maxLines:1,weight:650}),slot('u',[679,1300,348,25],14,'sans',{maxLines:1,align:'right'})]},
 'reference-rouge-leather':{defaultFont:'editorial',logoBox:[920,1185,105,56],fades:[{from:1350,to:1010,color:'#10070b',opacity:.57},{from:0,to:385,color:'#680516',opacity:.15,horizontal:true}],slots:[
  slot('m',[45,19,990,94],159,'serif',{align:'center',tracking:12,maxLines:1,display:true}),
  slot('k',[53,151,300,54],18,'sans',{maxLines:2}),slot('i',[813,417,215,57],18,'sans',{align:'right'}),
  slot('h',[48,278,323,292],110,'condensed',{weight:800,maxLines:3,lineHeight:.96,display:true}),
  slot('t0',[51,710,267,78],36,'serif'),slot('b0',[53,808,265,117],23,'classic',{maxLines:4}),
  slot('t1',[796,647,233,83],33,'serif',{align:'right'}),slot('b1',[796,751,233,118],22,'classic',{align:'right',maxLines:4}),
  slot('d',[415,1047,598,85],31,'serif',{italic:true,maxLines:3}),slot('c',[418,1170,460,64],24,'sans',{maxLines:2}),
  slot('n',[55,1284,540,25],17,'sans',{weight:650,maxLines:1}),slot('u',[669,1284,357,25],14,'sans',{align:'right',maxLines:1})]},
 'reference-opera-velvet':{defaultFont:'editorial',logoBox:[923,1246,101,53],fades:[{from:1350,to:966,color:'#100910',opacity:.42}],slots:[
  slot('m',[48,18,985,88],160,'serif',{align:'center',tracking:43,maxLines:1,display:true}),
  slot('k',[51,163,282,63],17,'sans',{maxLines:3}),slot('i',[795,166,233,58],17,'sans',{align:'right'}),
  slot('t0',[51,540,262,72],32,'serif'),slot('b0',[54,633,254,99],22,'classic',{maxLines:4}),
  slot('t1',[805,552,223,81],31,'serif',{align:'right',color:'accent'}),slot('b1',[806,654,221,113],22,'classic',{align:'right',maxLines:4}),
  slot('h',[72,974,936,167],88,'serif',{italic:true,align:'center',maxLines:2,lineHeight:1.03,display:true}),
  slot('d',[197,1162,687,61],25,'classic',{align:'center'}),slot('c',[57,1256,794,35],24,'classic',{italic:true,maxLines:1}),
  slot('n',[56,1310,520,24],15,'sans',{weight:650,maxLines:1}),slot('u',[668,1310,357,24],14,'sans',{align:'right',maxLines:1})]},
 'reference-heirloom-gold':{defaultFont:'editorial',logoBox:[70,1243,113,57],fades:[{from:1350,to:981,color:'#101112',opacity:.58},{from:1080,to:774,color:'#111314',opacity:.4,horizontal:true}],slots:[
  slot('m',[38,20,1007,123],190,'serif',{color:'accent',align:'center',tracking:3,maxLines:1,display:true}),
  slot('k',[47,175,170,71],16,'sans',{maxLines:3}),slot('i',[832,171,195,47],17,'sans',{align:'right'}),
  slot('t0',[48,333,174,111],29,'serif',{color:'accent',maxLines:3}),slot('b0',[50,466,170,131],21,'classic',{maxLines:5}),
  slot('t1',[843,510,183,83],31,'serif',{color:'accent',align:'right'}),slot('b1',[842,617,185,130],21,'classic',{align:'right',maxLines:5}),
  slot('h',[514,1004,514,158],87,'serif',{italic:true,align:'right',maxLines:2,display:true}),
  slot('d',[522,1181,504,65],26,'classic',{align:'right'}),slot('c',[257,1265,769,31],23,'classic',{italic:true,align:'right',maxLines:1}),
  slot('n',[48,1311,520,23],15,'sans',{color:'accent',weight:650,maxLines:1}),slot('u',[672,1311,355,23],14,'sans',{align:'right',maxLines:1})]},
 'reference-aurelle-duality':{defaultFont:'editorial',logoBox:[913,1238,112,57],fades:[{from:1350,to:1100,color:'#06363b',opacity:.6}],slots:[
  slot('m',[37,12,1007,76],136,'serif',{color:'accent',tracking:12,align:'center',maxLines:1,display:true}),
  slot('k',[807,202,218,62],18,'sans',{color:'accent',align:'right',maxLines:3}),slot('i',[819,130,207,51],18,'sans',{align:'right'}),
  slot('t0',[835,288,190,105],30,'serif',{color:'accent',align:'right',maxLines:3}),slot('b0',[835,410,190,117],21,'classic',{align:'right',maxLines:4}),
  slot('h',[49,652,363,208],89,'serif',{color:'accent',maxLines:2,lineHeight:1.02,display:true}),
  slot('d',[52,885,306,106],27,'classic',{maxLines:3}),
  slot('t1',[828,848,199,83],31,'serif',{color:'accent',align:'right'}),slot('b1',[828,949,199,121],22,'classic',{align:'right',maxLines:4}),
  slot('c',[52,1249,804,42],25,'classic',{italic:true,maxLines:1}),slot('n',[53,1310,513,23],15,'sans',{weight:650,maxLines:1}),slot('u',[669,1310,357,23],14,'sans',{align:'right',maxLines:1})]},
 'reference-peach-muse':{defaultFont:'editorial',logoBox:[58,1228,108,58],fades:[{from:1350,to:930,color:'#713c2c',opacity:.28}],slots:[
  slot('m',[43,12,994,83],151,'serif',{color:'accent',align:'center',tracking:62,maxLines:1,display:true}),
  slot('k',[48,151,268,69],17,'sans',{color:'accent',maxLines:3}),slot('i',[826,151,201,49],17,'sans',{color:'accent',align:'right'}),
  slot('t0',[48,301,265,117],32,'sans',{weight:650,color:'accent',maxLines:3}),slot('b0',[50,444,258,113],22,'classic',{color:'accent',maxLines:4}),
  slot('t1',[830,421,196,87],31,'serif',{color:'accent',align:'right'}),slot('b1',[830,530,196,122],21,'classic',{color:'accent',align:'right',maxLines:4}),
  slot('h',[166,958,833,162],99,'serif',{italic:true,maxLines:2,lineHeight:1.01,align:'center',display:true}),
  slot('d',[235,1140,758,69],27,'classic',{align:'center'}),slot('c',[227,1245,800,38],23,'sans',{maxLines:1,align:'right'}),
  slot('n',[52,1310,523,24],15,'sans',{weight:650,maxLines:1}),slot('u',[673,1310,354,24],14,'sans',{align:'right',maxLines:1})]},
 'reference-burgundy-command':{defaultFont:'editorial',logoBox:[894,1155,126,63],fades:[{from:1350,to:1190,color:'#30151a',opacity:.46}],slots:[
  slot('m',[42,18,997,105],159,'serif',{align:'center',tracking:4,maxLines:1,display:true}),
  slot('k',[51,152,380,33],17,'sans',{maxLines:1}),slot('i',[816,167,211,51],17,'sans',{align:'right'}),
  slot('h',[49,276,398,181],70,'sans',{color:'accent',weight:650,maxLines:3,lineHeight:1.03,display:true}),
  slot('d',[52,476,313,59],24,'classic',{maxLines:2}),
  slot('t0',[50,621,225,102],39,'sans',{color:'background',weight:650,maxLines:3}),slot('b0',[52,748,217,128],23,'classic',{color:'background',maxLines:4}),
  slot('t1',[825,669,201,99],32,'serif',{color:'background',align:'right',maxLines:3}),slot('b1',[825,793,201,119],22,'classic',{color:'background',align:'right',maxLines:4}),
  slot('c',[52,1248,795,39],24,'classic',{italic:true,maxLines:1}),slot('n',[53,1310,519,24],15,'sans',{weight:650,maxLines:1}),slot('u',[676,1310,350,24],14,'sans',{align:'right',maxLines:1})]}
};

const valueAt=(p,field)=>field==='brandKit.name'?(p.brandKit?.name||p.brand||''):field==='brandKit.website'?(p.brandKit?.website||p.niche||''):field.split('.').reduce((value,key)=>value?.[key],p)||'';
function wrap(c,text,width,spacing){
 const lines=[],measure=value=>c.measureText(value).width+Math.max(0,value.length-1)*spacing;
 for(const paragraph of String(text).split('\n')){let line='';for(const word of paragraph.trim().split(/\s+/).filter(Boolean)){const next=line?line+' '+word:word;if(measure(next)<=width){line=next;continue}if(line){lines.push(line);line=''}if(measure(word)<=width){line=word;continue}for(const letter of word){if(line&&measure(line+letter)>width){lines.push(line);line=''}line+=letter}}if(line)lines.push(line)}
 return lines;
}
function drawSlot(c,p,composition,s){
 const text=String(valueAt(p,s.field));if(!text)return;
 const [x,y,w,h]=s.box,override=s.display&&p.editorial?.font&&p.editorial.font!==composition.defaultFont;
 const font=override?(p.editorial.font==='modern'?'sans':'serif'):s.font,weight=override?(p.editorial.font==='modern'?750:400):s.weight;
 const scale=s.field==='editorial.masthead'?Math.max(.65,Math.min(1.25,p.editorial?.titleScale||1)):1;
 let size=s.size*scale,spacing=0,lines=[],ascent=0,descent=0;
 const measure=()=>{spacing=(s.tracking||0)*size/s.size;c.font=`${s.italic?'italic ':''}${weight} ${size}px ${fonts[font]}`;lines=wrap(c,text,w,spacing);const metrics=c.measureText('Hg');ascent=Number(metrics.actualBoundingBoxAscent)||size*.76;descent=Number(metrics.actualBoundingBoxDescent)||size*.2};
 measure();while(size>s.minSize&&(lines.length>s.maxLines||ascent+descent+Math.max(0,lines.length-1)*size*s.lineHeight>h)){size--;measure()}
 const allowed=Math.max(1,Math.min(s.maxLines,Math.floor((h-ascent-descent)/(size*s.lineHeight))+1));
 if(lines.length>allowed){lines=lines.slice(0,allowed);let last=lines.at(-1);while(last&&c.measureText(last+'…').width+last.length*spacing>w)last=last.slice(0,-1);lines[lines.length-1]=last+'…'}
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.textAlign='left';c.textBaseline='alphabetic';c.fillStyle=p[s.color]||p.ink;
 const light=/^#[\da-f]{6}$/i.test(c.fillStyle)&&c.fillStyle.slice(1).match(/../g).reduce((sum,hex)=>sum+parseInt(hex,16),0)>480;
 c.shadowColor=light?'#160c1099':'#fff1df66';c.shadowBlur=light?2:1;c.shadowOffsetY=.7;
 lines.forEach((line,index)=>{const width=c.measureText(line).width+Math.max(0,line.length-1)*spacing;let left=s.align==='right'?x+w-width:s.align==='center'?x+(w-width)/2:x;const baseline=y+ascent+index*size*s.lineHeight;if(spacing){for(const letter of line){c.fillText(letter,left,baseline);left+=c.measureText(letter).width+spacing}}else c.fillText(line,left,baseline)});
 c.restore();
}
export function drawReferenceTypography(c,p){
 const composition=referenceCompositions[p.editorial?.designKey||p.templateId];if(!composition)throw Error('Choose a supported reference template.');
 c.save();
 for(const fade of composition.fades){const gradient=c.createLinearGradient(fade.horizontal?fade.from:0,fade.horizontal?0:fade.from,fade.horizontal?fade.to:0,fade.horizontal?0:fade.to);gradient.addColorStop(0,fade.color+Math.round(fade.opacity*255).toString(16).padStart(2,'0'));gradient.addColorStop(1,fade.color+'00');c.fillStyle=gradient;c.fillRect(0,0,1080,1350)}
 for(const originalSlot of composition.slots){const textSlot=previousTypographySlot(p,originalSlot);if(textSlot)drawSlot(c,p,composition,textSlot)}
 c.restore();return composition.logoBox;
}
