// Download https://cdn.jsdelivr.net/npm/open-anatomy-3d@0.1.0/models/anatomy-female.glb to .tools/anatomy/open.glb
const fs=require('fs'),crypto=require('crypto');
process.chdir('.tools/anatomy');
const decoder=require(process.cwd()+'/decoder.cjs');
decoder.ready.then(()=>{
 const b=fs.readFileSync('open.glb');
 if(crypto.createHash('sha256').update(b).digest('hex')!=='2eee011f8cb7a189af0757f5e287754e84276dd084faeb2daca45572942f4ce2')throw Error('Unexpected model');
 const l=b.readUInt32LE(12),g=JSON.parse(b.subarray(20,20+l));
 const views=g.bufferViews.map(v=>{
  const x=v.extensions.EXT_meshopt_compression,t=new Uint8Array(x.count*x.byteStride),start=28+l+(x.byteOffset||0);
  decoder.decodeGltfBuffer(t,x.count,x.byteStride,b.subarray(start,start+x.byteLength),x.mode,x.filter);
  return t;
 });
 const parts={};
 for(const n of g.nodes){
  if(n.mesh==null)continue;
  const p=g.meshes[n.mesh].primitives[0],a=g.accessors[p.attributes.POSITION],i=g.accessors[p.indices];
  if(n.rotation||a.componentType!==5122||g.bufferViews[a.bufferView].byteStride!==8)throw Error(n.name);
  const size=i.componentType===5123?2:4;
  fs.writeFileSync(n.name+'.xyz',views[a.bufferView].subarray(a.byteOffset,a.byteOffset+a.count*8));
  fs.writeFileSync(n.name+'.tri',views[i.bufferView].subarray(i.byteOffset,i.byteOffset+i.count*size));
  parts[n.name]=[n.translation,n.scale,size];
 }
 fs.writeFileSync('open-parts.json',JSON.stringify(parts));
});
