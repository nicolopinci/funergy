(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.FunergyScanner=factory();})(typeof window==='undefined'?globalThis:window,function(){
'use strict';
// Every operation owns a generation. Late permission/image results cannot
// restart the camera or advance the quiz after a cancellation.
function create({video,canvas,decode,mediaDevices,onDetected,onStatus,onError,loadImage,secure=true,schedule=setTimeout,cancel=clearTimeout}){
  let generation=0,stream=null,timer=null;
  const context=canvas.getContext('2d',{willReadFrequently:true});
  function stop(){
    generation++;
    if(timer!==null){cancel(timer);timer=null;}
    const old=stream;stream=null;
    if(old)old.getTracks().forEach(track=>track.stop());
    video.pause();video.srcObject=null;
  }
  function fail(error,token){if(token!==generation)return;stop();onError(error&&error.name||'ScanError');}
  function pixels(source,width,height,maxSize){
    const scale=Math.min(1,maxSize/Math.max(width,height));
    canvas.width=Math.max(1,Math.round(width*scale));canvas.height=Math.max(1,Math.round(height*scale));
    context.drawImage(source,0,0,canvas.width,canvas.height);
    return context.getImageData(0,0,canvas.width,canvas.height);
  }
  function detect(frame){return decode(frame.data,frame.width,frame.height,{inversionAttempts:'attemptBoth'});}
  function found(){stop();onDetected();}
  function tick(token){
    if(token!==generation)return;
    try{
      if(video.readyState>=2&&video.videoWidth&&video.videoHeight){
        if(detect(pixels(video,video.videoWidth,video.videoHeight,800))){found();return;}
      }
    }catch(error){fail(error,token);return;}
    timer=schedule(()=>tick(token),160);
  }
  async function start(){
    stop();const token=generation;onStatus('starting');
    if(!secure){fail({name:'InsecureContext'},token);return;}
    if(!mediaDevices||typeof mediaDevices.getUserMedia!=='function'){fail({name:'UnsupportedCamera'},token);return;}
    try{
      const acquired=await mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}});
      if(token!==generation){acquired.getTracks().forEach(track=>track.stop());return;}
      stream=acquired;video.srcObject=stream;
      for(const track of stream.getVideoTracks())track.addEventListener('ended',()=>fail({name:'CameraEnded'},token),{once:true});
      await video.play();
      if(token!==generation)return;
      onStatus('scanning');tick(token);
    }catch(error){fail(error,token);}
  }
  async function read(file){
    stop();const token=generation;onStatus('reading');
    if(!file||!file.type.startsWith('image/')){fail({name:'InvalidImage'},token);return;}
    if(file.size>20*1024*1024){fail({name:'ImageTooLarge'},token);return;}
    let image;
    try{
      image=await loadImage(file);
      if(token!==generation)return;
      const width=image.naturalWidth||image.width,height=image.naturalHeight||image.height;
      if(!width||!height)throw {name:'InvalidImage'};
      if(detect(pixels(image,width,height,1600)))found();
      else fail({name:'NoQRCode'},token);
    }catch(error){fail(error&&error.name?error:{name:'InvalidImage'},token);}
    finally{if(image&&image.close)image.close();}
  }
  return {start,stop,read};
}
return {create};
});
