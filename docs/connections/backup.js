'use strict';
(() => {
  const tree=window.PolymathTree,{dialog,ids,start}=tree.ui;
  const $=id=>document.getElementById(id);
  const message=t=>{if($('status'))$('status').textContent=t};
  const fileName='polymath-progress.json';
  const types=[{description:'Polymath progress',accept:{'application/json':['.json']}}];
  function snapshot(){
    const raw={format:'Polymath Learning',...tree.read()};
    tree.validate(raw,ids);
    return new File([JSON.stringify(raw)],fileName,{type:'application/json'});
  }
  function download(file){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(file);
    a.download=file.name;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    message('Download requested. Keep the JSON file private unless you want to share your progress.');
  }
  function canShare(file){
    return navigator.share && navigator.canShare?.({files:[file]});
  }
  async function share(){
    try{
      const file=snapshot();
      if(!canShare(file))return download(file);
      await navigator.share({files:[file],title:'Polymath progress'});
      message('File handed to the share menu. Check your chosen app to confirm delivery.');
    }catch(e){if(e.name!=='AbortError')message('Sharing was unavailable. Download the file and share it from your file manager.')}
  }
  async function cloud(){
    try{
      const file=snapshot();
      if(!window.showSaveFilePicker){
        if(canShare(file))return share();
        download(file);
        message('Move the downloaded JSON file to a cloud folder. This browser cannot choose the folder directly.');
        return;
      }
      const handle=await window.showSaveFilePicker({suggestedName:fileName,types});
      const stream=await handle.createWritable();
      await stream.write(file);
      await stream.close();
      const back=await handle.getFile();
      if(await back.text()!==await file.text())throw new Error('Readback failed');
      message('File saved and verified. If you chose a synced folder, check your provider for sync status.');
    }catch(e){message(e.name==='AbortError'?'Save canceled.':'Could not verify the file. Try Download file, then move it into your cloud folder.')}
  }
  function preview(data,legacy=false){
    const current=tree.read(),added=Object.keys(data.facts).filter(id=>!current.facts[id]).length;
    const summary=Object.keys(data.facts).length+' topics · '+added+' new';
    dialog('Review import','<p>'+summary+'</p><p>Merge keeps the strongest evidence for each topic.</p>'+
      '<div class="actions"><button class="action" id="merge">Merge progress</button>'+(legacy?'':'<button id="replace">Replace instead…</button>')+'<button id="cancel">Cancel</button></div>');
    function accept(value){
      $('dialog').close();
      const ok=tree.store(value);
      history.replaceState(null,'',location.pathname);
      start();
      settings(ok?'Import complete. '+tree.mode()+'.':'Loaded in memory. Browser storage failed. Export a backup before leaving.');
    }
    $('merge').onclick=()=>accept(tree.combine(tree.read(),data));
    $('cancel').onclick=()=>settings();
    if($('replace'))$('replace').onclick=()=>{
      dialog('Replace current progress?','<p>This replaces your tree progress, including any progress absent from the imported file. Existing subject saves are separate.</p><div class="actions"><button id="cancel">Cancel</button><button id="accept">Replace progress</button></div>');
      $('accept').onclick=()=>accept(data);
      $('cancel').onclick=()=>settings();
    };
  }
  async function load(file){
    if(!file)return;
    try{
      if(file.size>1024*1024)throw new Error('Size limit');
      preview(tree.validate(JSON.parse(await file.text()),ids));
    }catch{message('Cannot import this file. Choose a valid Polymath progress JSON file under 1 MB. Your progress is unchanged.')}
  }
  function existing(){
    const data=tree.blank();
    const add=(id,kind)=>{if(ids.has(id))data.facts[id]={kind,at:Date.now()}};
    function get(k,def){try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}}
    try{
      for(const [iso,value] of get('polymath-map-progress-v1',{}).solved||[])if(value==='correct')add('geo:'+iso,'recall');
      for(const id of get('polymath.anatomy.learned',[]))add('body:'+id,'study');
      for(const r of get('polymath.anatomy.sequence',[]))if(r.reveal===false)add('body:'+r.id,'recall');
      data.lesson=tree.checkLesson(get('polymath-nepal-pilot-v2',null));
      if(!Object.keys(data.facts).length&&!data.lesson)return message('No earlier compatible progress found in this browser.');
      preview(data,true);
    }catch{message('Could not read these older records. Your current tree is unchanged.')}
  }
  function settings(notice=''){
    dialog('Save & transfer',`
      <p id="status" role="status"></p>
      <label><input id="keep" type="checkbox" ${tree.persistent()?'checked':''}> Keep my tree progress on this device</label>
      <p id="duration"></p>
      <p class="notice">The file includes your studied topics, activity dates, evidence and any archived lesson progress. Separate quiz scores and blank challenge saves stay in their original modules. Anyone with the file can read it.</p>
      <div class="actions"><button class="action" id="download">Download file</button><button id="share">Share file</button><button id="load">Import file</button>
      <input type="file" hidden id="pick" accept=".json,application/json"></div>
      <h3>Personal cloud backup</h3>
      <p>Choose a synced folder such as iCloud Drive, OneDrive or Google Drive. On a phone, choose a drive app from the share menu. If unavailable, move your download there manually.</p>
      <button id="cloud">Save to cloud folder…</button>
      <p><small>Manual backup. Save again after studying, wait for your provider to sync, then choose Import file on the other device. Polymath has no access to your cloud account.</small></p>
      <details><summary>Earlier progress and removal</summary>
        <p>Bring in countries recalled on the blank map, studied or recalled anatomy structures, and your earlier Nepal pilot from this browser.</p>
        <div class="actions"><button id="earlier">Review earlier progress</button><button id="erase">Clear tree progress…</button></div>
      </details>`);
    const duration=()=>{$('duration').textContent=tree.persistent()?'Stored in this browser until you clear it. Export a copy before changing devices.':'This tab only. Closing it can lose this progress. Enable saving or download a file to keep it.'};
    duration();message(notice);
    $('keep').onchange=e=>{
      const ok=tree.store(tree.read(),e.target.checked);
      e.target.checked=tree.persistent();duration();
      message(ok?tree.mode():'Storage unavailable. Download your file before leaving.');
    };
    $('download').onclick=()=>{try{download(snapshot())}catch{message('Unable to create a valid backup. Your progress is unchanged.')}};
    $('cloud').onclick=cloud;
    $('share').onclick=share;
    $('share').hidden=!navigator.share;
    $('load').onclick=()=>$('pick').click();
    $('pick').onchange=e=>{load(e.target.files[0]);e.target.value=''};
    $('earlier').onclick=existing;
    $('erase').onclick=()=>{
      dialog('Clear this tree progress?','<p>This removes the tree progress from this browser. Subject saves and any files you exported are unaffected.</p><div class="actions"><button id="cancel">Cancel</button><button id="accept">Clear progress</button></div>');
      $('cancel').onclick=()=>settings();
      $('accept').onclick=()=>{
        tree.store(tree.blank(),false);
        $('dialog').close();
        history.replaceState(null,'',location.pathname);
        start();
      };
    };
  }
  $('storage').onclick=$('saving').onclick=()=>settings();
  if(tree.ui.saveRequested)settings();
})();
