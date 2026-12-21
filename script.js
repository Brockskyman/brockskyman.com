
(() => {
 const NS="http://www.w3.org/2000/svg";
 for(const value of document.querySelectorAll(".face a:not(.ring)")){
   const g=value.querySelector("[data-word]"), b=g.getBBox();
   if(!b.width||!b.height) continue;
   const rect=document.createElementNS(NS,"rect");
   const pad=7;
   for(const [name,n] of Object.entries({x:b.x-pad,y:b.y-pad,width:b.width+pad*2,height:b.height+pad*2,rx:8})) rect.setAttribute(name,n);
   rect.setAttribute("class","hit");rect.setAttribute("aria-hidden","true");
   value.insertBefore(rect,g);
 }
 for(const svg of document.querySelectorAll("svg[data-fit]")){
   const group=svg.querySelector("[data-word]"), b=group.getBBox();
   if(!b.width||!b.height) continue;
   const p=Math.max(b.width,b.height)*.078;
   svg.setAttribute("viewBox",[b.x-p,b.y-p,b.width+2*p,b.height+2*p].join(" "));
 }
})();