// Decode the pinned, hash-checked Svitylo GLB chunks into build-time arrays.
const fs=require('fs'),crypto=require('crypto');
process.chdir('.tools/anatomy');
const decoder=require(process.cwd()+'/decoder.cjs'),manifest=JSON.parse(fs.readFileSync('manifest.json'));
decoder.ready.then(()=>{
for(const chunk of manifest.chunks){
 if(['insertions','joints'].includes(chunk.system))continue;
 const f=chunk.files.standard,b=fs.readFileSync(f.path);
 if(crypto.createHash('sha256').update(b).digest('hex')!==f.sha256)throw Error(f.path);
 const l=b.readUInt32LE(12),g=JSON.parse(b.subarray(20,20+l));
 const views=g.bufferViews.map(v=>{
 const x=v.extensions.EXT_meshopt_compression,t=new Uint8Array(x.count*x.byteStride),start=28+l+(x.byteOffset||0);
 decoder.decodeGltfBuffer(t,x.count,x.byteStride,b.subarray(start,start+x.byteLength),x.mode,x.filter);
 return t;
 });
 for(const n of g.nodes){
 const p=g.meshes[n.mesh].primitives[0],prefix=f.path+'.';
 for(const [k,i] of Object.entries({pos:p.attributes.POSITION,id:p.attributes._ID,ix:p.indices})){
 const a=g.accessors[i],v=views[a.bufferView];
 if(k==='pos'&&a.componentType!==5122||k==='id'&&a.componentType!==5123)throw Error(k);
 fs.writeFileSync(prefix+k,v.subarray(a.byteOffset||0));
 }
 fs.writeFileSync(prefix+'json',JSON.stringify([n.translation,n.scale,g.accessors[p.indices].componentType]));
 }
}
});
