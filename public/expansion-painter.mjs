import {drawExpansionTypography,drawExpansionMasthead,expansionMastheadBox,expansionComposition} from './expansion-layouts.mjs';
import {expansionMaskIndex} from './expansion-data.mjs';
import {paintMastheadBehindSubject} from './subject-masthead-layer.mjs';
import {withReadableText} from './layout-engine.mjs';

// A review-only painter. New drafts cannot overwrite an approved studio project.
export function paintExpansionCover(c,p,{images,canvasFactory}={}){
 const person=p.layers?.find(l=>l.id==='person'),stored=images?.get(person?.src),photo=stored?.i||stored;
 if(!photo||photo.complete===false)throw Error('The new cover photograph is still loading.');
 c.save();
 try{
  c.clearRect(0,0,1080,1350);c.fillStyle=p.background;c.fillRect(0,0,1080,1350);
  const crop=person.crop||[0,0,photo.naturalWidth||photo.width,photo.naturalHeight||photo.height];
  c.drawImage(photo,...crop,0,0,1080,1350);
  const title=()=>{
   const painted=paintMastheadBehindSubject(c,p,{images,drawMasthead:drawExpansionMasthead,box:expansionMastheadBox(p),maskIndex:expansionMaskIndex,...(canvasFactory?{canvasFactory}:{})});
   if(!painted)throw Error('The cover silhouette is still loading.');
  };
  // A derived initial is part of the background artwork; body words paint over it.
  const monogram=Boolean(expansionComposition(p)?.monogram);
  if(monogram)title();
  withReadableText(c,p,()=>drawExpansionTypography(c,p,{skipMasthead:true}));
  if(!monogram)title();
 }finally{c.restore()}
}
