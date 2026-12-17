let pdfUrl;
$('pdf').onchange=()=>{
 const f=$('pdf').files[0]; if(!f)return;
 if(pdfUrl) URL.revokeObjectURL(pdfUrl);
 pdfUrl=URL.createObjectURL(f);$('reader').src=pdfUrl;$('reader').hidden=false;
 if($('sourcePicker'))$('sourcePicker').value='';
};
const canvas=$('sketch'),ctx=canvas.getContext('2d');
let strokes=[], active=null;
try{
 $('notes').value=localStorage.getItem('c-study-notes') ?? '';
 strokes=JSON.parse(localStorage.getItem('c-study-sketch') ?? '[]');
}catch{}
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.strokeStyle='#145147'; ctx.fillStyle='#145147';ctx.lineWidth=4;ctx.lineCap='round';ctx.lineJoin='round';
 for(const points of strokes){
  const [x,y]=points[0];
  ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.moveTo(x,y);
  for(const [px,py] of points.slice(1))ctx.lineTo(px,py);
  ctx.stroke();
 }
}
function save(){
 try{
  localStorage.setItem('c-study-notes',$('notes').value);
  localStorage.setItem('c-study-sketch',JSON.stringify(strokes));
  $('save').textContent='Saved in browser';
 }catch{$('save').textContent='Download to keep your notes';}
}
function point(e){
 const r=canvas.getBoundingClientRect();
 return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height];
}
canvas.onpointerdown=e=>{
 if(active!==null || e.button!==0)return;
 active=e.pointerId;canvas.setPointerCapture(active);strokes.push([point(e)]);draw();
};
canvas.onpointermove=e=>{if(active===e.pointerId){strokes.at(-1).push(point(e));draw();}};
canvas.onlostpointercapture=e=>{if(active===e.pointerId){active=null;save();}};
$('undo').onclick=()=>{if(active===null){strokes.pop();draw();save();}};
$('notes').oninput=save;draw();
$('export').onclick=()=>{
 const notes=$('notes').value.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const file=new Blob(['<!doctype html><meta charset=utf-8><title>C study notes</title><pre style="white-space:pre-wrap">'+notes+'</pre><img alt="Sketch" style="max-width:100%" src="'+canvas.toDataURL()+'">'],{type:'text/html'});
 const link=document.createElement('a');link.href=URL.createObjectURL(file);link.download='c-study-notes.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};

