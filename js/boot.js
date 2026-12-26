
(function(){
 try{const P=CanvasRenderingContext2D.prototype;if(!P.roundRect){P.roundRect=function(x,y,w,h,r){r=Array.isArray(r)?r:[r||0];const a=r[0]||0,b=r.length>1?r[1]:a,c=r.length>2?r[2]:a,d=r.length>3?r[3]:b;this.moveTo(x+a,y);this.lineTo(x+w-b,y);this.quadraticCurveTo(x+w,y,x+w,y+b);this.lineTo(x+w,y+h-c);this.quadraticCurveTo(x+w,y+h,x+w-c,y+h);this.lineTo(x+d,y+h);this.quadraticCurveTo(x,y+h,x,y+h-d);this.lineTo(x,y+a);this.quadraticCurveTo(x,y,x+a,y);this.closePath()}}}catch(e){}
 let shown=0;function show(m){if(shown++>0)return;const d=document.createElement('div');d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99999;background:#fff3f3;border:2px solid #e55;border-radius:12px;padding:10px;font:12px sans-serif;color:#600;word-break:break-all';d.textContent='오류가 났어요. 이 글을 알려주세요: '+m;document.body.appendChild(d)}
 window.addEventListener('error',e=>show((e.message||'')+' @'+(e.lineno||'')));window.addEventListener('unhandledrejection',e=>show(String(e.reason)));
})();
