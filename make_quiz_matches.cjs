// Run from the repository root after updating flags or silhouettes.
const fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try{
    const page=await browser.newPage();
    const shapes=require('./quiz-shapes.json');
    const rows=Object.entries(shapes).map(([iso,path])=>({
      iso,path,flag:fs.readFileSync('docs/media/flag_'+iso.toLowerCase()+'.svg','base64')
    }));
    const matches=await page.evaluate(async rows=>{
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=40;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      for(const row of rows){
        ctx.clearRect(0,0,40,40);
        ctx.save();
        ctx.filter="blur(2px)";
        ctx.scale(1/15,1/15);
        ctx.fill(new Path2D(row.path),'evenodd');
        ctx.restore();
        row.mask=ctx.getImageData(0,0,40,40).data.filter((_,i)=>i%4===3);
        row.area=row.mask.reduce((a,b)=>a+b,0);
        const image=new Image();
        image.src='data:image/svg+xml;base64,'+row.flag;
        await image.decode();
        ctx.clearRect(0,0,40,40);
        ctx.drawImage(image,0,0,40,40);
        row.colors=ctx.getImageData(0,0,40,40).data;
      }
      const result={};
      for(const a of rows){
        const distances=[];
        for(const b of rows){
          if(a===b)continue;
          let overlap=0,flag=0;
          for(let i=0;i<a.mask.length;i++){
            overlap+=Math.min(a.mask[i],b.mask[i]);
            for(let j=4*i;j<4*i+4;j++)flag+=Math.abs(a.colors[j]-b.colors[j]);
          }
          distances.push({iso:b.iso,shape:1-2*overlap/(a.area+b.area),flag});
        }
        const closest=key=>distances.sort((x,y)=>x[key]-y[key]).slice(0,16).map(d=>d.iso);
        result[a.iso]={shape:closest('shape'),flag:closest('flag')};
      }
      return result;
    },rows);
    const regions=new Map(require('./countries-source.json').map(r=>[r.cca3,r.subregion]));
    for(const iso in matches)matches[iso].region=regions.get(iso)||'Southeast Europe';
    const data='const quizMatches='+JSON.stringify(matches)+';';
    for(const file of ['quiz-controls.js','study-guide-template.html','docs/index.html','docs/downloads/Geography Study Guide.html','Geography Study Kit/Geography Study Guide.html']){
      const source=fs.readFileSync(file,'utf8');
      fs.writeFileSync(file,source.replace(/(?:const quizMatches=.*\n)?function quizOptions\(/,data+'\nfunction quizOptions('));
    }
  }finally{await browser.close()}
})();
