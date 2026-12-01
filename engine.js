(function(root){
 'use strict';
 function shuffle(items,random=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 function pool(data,language,level='all'){const seen=new Set();return data.filter(q=>{const key=q.id+':'+q.lang;if(q.lang!==language||(level!=='all'&&q.level!==Number(level))||seen.has(key))return false;seen.add(key);return true;});}
 function createRound(items,size,random=Math.random){return shuffle(items,random).slice(0,size==='all'?items.length:Number(size));}
 function choices(q,random=Math.random){return shuffle([{text:q.correct,correct:true},{text:q.wrong,correct:false}],random);}
 function score(history){return {correct:history.filter(x=>x.correct).length,total:history.length,accuracy:history.length?Math.round(history.filter(x=>x.correct).length/history.length*100):0};}
 const api={shuffle,pool,createRound,choices,score};root.FunergyEngine=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);
