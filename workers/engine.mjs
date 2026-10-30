import createCore from '@ffmpeg/core';
import wasmURL from '@ffmpeg/core/wasm';
let core;
self.onmessage=async({data:{id,input,inputName,outputName,args,timeout}})=>{try{
 core??=await createCore({mainScriptUrlOrBlob:location.href+'#'+btoa(JSON.stringify({wasmURL}))});
 if(input)core.FS.writeFile(inputName,input);
 core.setTimeout(timeout);try{core.exec(...args);if(core.ret!==0)throw Error('FFmpeg failed (exit '+core.ret+').');const output=core.FS.readFile(outputName);self.postMessage({id,output},[output.buffer]);}finally{core.reset();try{core.FS.unlink(inputName);}catch{}try{core.FS.unlink(outputName);}catch{}}
 }catch(e){self.postMessage({id,error:e?.message||String(e)});}};
