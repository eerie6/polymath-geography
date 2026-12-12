// Orthographic, double-sided triangle rasterizer. The depth and hit buffers share
// the same samples so taps resolve the visible surface even without WebGL.
function unpack(rows,buffer){
 let off=0;
 for(const [idx,r] of rows.entries()){
  const header=new DataView(buffer,off),n=header.getUint32(0,true),m=header.getUint32(4,true);
  off+=8;
  const xyz=new Int16Array(buffer,off,n*3); off+=xyz.byteLength;
  const tri=new Uint16Array(buffer,off,m*3); off+=tri.byteLength;
  const norms=new Float32Array(n*3);
  for(let i=0;i<tri.length;i+=3){
   const a=3*tri[i],b=3*tri[i+1],c=3*tri[i+2];
   const u=xyz[b]-xyz[a],v=xyz[b+1]-xyz[a+1],w=xyz[b+2]-xyz[a+2],
    f=xyz[c]-xyz[a],g=xyz[c+1]-xyz[a+1],h=xyz[c+2]-xyz[a+2];
   const nx=v*h-w*g,ny=w*f-u*h,nz=u*g-v*f;
   for(let j=i;j<i+3;j++){const k=tri[j]*3;norms[k]+=nx;norms[k+1]+=ny;norms[k+2]+=nz}
  }
  for(let i=0;i<norms.length;i+=3){
   const len=Math.hypot(norms[i],norms[i+1],norms[i+2])||1;
   norms[i]/=len;norms[i+1]/=len;norms[i+2]/=len;
  }
  Object.assign(r,{xyz,tri,norms,idx,center:r.bounds.slice(0,3).map((x,i)=>(x+r.bounds[i+3])/2)});
 }
 if(off!==buffer.byteLength)throw Error('Mesh library size mismatch');
}
function frame(rs){
 const lo=[Infinity,Infinity,Infinity],hi=lo.map(x=>-x);
 for(const r of rs)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],r.bounds[i]);hi[i]=Math.max(hi[i],r.bounds[i+3])}
 return {center:lo.map((n,i)=>(n+hi[i])/2),span:lo.map((n,i)=>hi[i]-n)};
}
const palette={Skeletal:0xe1d7bd,Muscular:0xd37264,Cardiovascular:0xd85865,Respiratory:0xe69b95,Digestive:0xe9b172,Urinary:0xc08bad,Nervous:0xeacc76,Endocrine:0x92bdde,Reproductive:0xd795a7,Lymphatic:0x8fc696,Sensory:0xadcbee,Integumentary:0xce9577};
function paint(W,H,items,focus,pose,color,overlay){
 const {center,span}=focus,{yaw=0,pitch=0,zoom=1,x=0,y=0}=pose;
 const scale=zoom*.86*Math.min(W/Math.max(span[0],span[2],.0001),H/Math.max(span[1],span[2],.0001));
 const left=W*(.5+x),top=H*(.5+y),sn=Math.sin(yaw),cs=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
 const out=new Uint8ClampedArray(W*H*4),z=new Float32Array(W*H).fill(-Infinity),hit=new Int16Array(W*H).fill(-1);
 const projected=new Float32Array(4*Math.max(...items.map(r=>r.xyz.length/3),1));
 function draw(r){
  const {xyz,tri,norms,idx}=r,p=projected,col=color(r),red=col>>16,green=col>>8&255,blue=col&255;
  const dx=center[0]*16000,dy=center[1]*16000,dz=center[2]*16000,unit=scale/16000;
  for(let i=0,j=0;i<xyz.length;i+=3,j+=4){
   const a=xyz[i]-dx,b=xyz[i+1]-dy,c=xyz[i+2]-dz,d=c*cs-a*sn;
   p[j]=left+(a*cs+c*sn)*unit;p[j+1]=top-(b*cp-d*sp)*unit;p[j+2]=d*cp+b*sp;
   const nx=norms[i]*cs+norms[i+2]*sn,nd=norms[i+2]*cs-norms[i]*sn,ny=norms[i+1]*cp-nd*sp,nz=nd*cp+norms[i+1]*sp;
   p[j+3]=.43+.42*Math.abs(nz)+.27*Math.abs(.74*nz-.4*nx+.54*ny);
  }
  for(let i=0;i<tri.length;i+=3){
   const a=tri[i]*4,b=tri[i+1]*4,c=tri[i+2]*4,ax=p[a],ay=p[a+1],bx=p[b],by=p[b+1],cx=p[c],cy=p[c+1];
   const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.floor(Math.max(ax,bx,cx)));
   if(x0>x1)continue;
   const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.floor(Math.max(ay,by,cy)));
   if(y0>y1)continue;
   const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,det=ux*vy-uy*vx;
   if(Math.abs(det)<1e-7)continue;
   const inv=1/det;
   for(let yy=y0;yy<=y1;yy++)for(let xx=x0;xx<=x1;xx++){
    const u=((xx-ax)*vy-(yy-ay)*vx)*inv,v=((yy-ay)*ux-(xx-ax)*uy)*inv;
    if(u<0||v<0||u+v>1)continue;
    const k=yy*W+xx,t=1-u-v,depth=p[a+2]*t+p[b+2]*u+p[c+2]*v;
    if(depth<z[k])continue;
    z[k]=depth;hit[k]=idx;
    const l=p[a+3]*t+p[b+3]*u+p[c+3]*v;
    out[k*4]=red*l;out[k*4+1]=green*l;out[k*4+2]=blue*l;out[k*4+3]=255;
   }
  }
 }
 for(const r of items)if(r!==overlay)draw(r);
 if(overlay){z.fill(-Infinity);draw(overlay)}
 for(let k=W;k<hit.length;k++)if(hit[k]>=0&&(hit[k]!==hit[k-1]||hit[k]!==hit[k-W])){
  out[k*4]*=.72;out[k*4+1]*=.72;out[k*4+2]*=.72;
 }
 return {out,hit};
}
if(typeof module!=='undefined')module.exports={unpack,frame,paint,palette};
