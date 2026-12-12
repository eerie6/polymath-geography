// Render atlas projections for offline Anki using the same depth buffer as the website.
const fs=require('fs'),{paint,unpack,frame}=require('./renderer.js'),rows=require('./profiles.json');
const dir='.tools/anatomy/cards/';
fs.mkdirSync(dir,{recursive:true});
unpack(rows,fs.readFileSync('anatomy/geometry.bin').buffer);
const entries=rows.filter(r=>!r.parent),support=rows.find(r=>r.system==='Support');
function group(t){return ['Skeletal','Muscular','Integumentary'].includes(t.system)?t.system:'Organs'}
let min=Infinity;
for(const target of entries){
 const focus=frame([target]),size=Math.max(.028,Math.max(...focus.span)*1.85);focus.span=[size,size,size];
 const active=rows.filter(t=>t.scene===target.scene&&(t===support||!t.parent&&(group(t)===group(target)||t.system==='Skeletal')));
 const img=paint(480,480,active,focus,{},t=>t===target?0x36d6cb:t.system==='Skeletal'?0x92979d:t===support?0x68899c:0x906868,target);
 let count=0;for(let id of img.hit)if(id===target.idx)count++;
 min=Math.min(min,count);
 if(count<80)console.log('Small target',target.name,count);
 if(!count)throw Error(target.name);
 fs.writeFileSync(dir+target.id+'.rgba',img.out);
}
console.log(entries.length,'renders. Minimum visible pixels:',min);
