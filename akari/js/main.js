
(function(){
const KEY='akari-progress';
let mem=0;
let storable=true;
function load(){try{return Number(localStorage.getItem(KEY))||0}catch(e){storable=false;return mem}}
function save(n){mem=n;try{localStorage.setItem(KEY,String(n))}catch(e){storable=false}}
const files=['index.html','chapter1.html','chapter2.html','chapter3.html','chapter4.html','epilogue.html'];
const names=['玄関','一章','二章','三章','最終章','終章'];
const key=document.body.dataset.page;
const page=key==='h'?-1:Number(key);
let progress=load();
if(storable&&page>progress){location.replace(files[progress]);return}
const $=s=>document.querySelector(s);
const all=s=>document.querySelectorAll(s);
function nav(){$('#nav').innerHTML=files.slice(0,progress+1).map((f,i)=>'<a href="'+f+'">'+names[i]+'</a>').join('')}
nav();
function solve(){progress=Math.max(progress,page+1);save(progress);location.href=files[page+1]}
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s。、！!]/g,'').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const answers={0:['ただいま'],2:['まつ','待つ','matsu'],3:['ほこり','誇り'],4:['おかえり','お帰り']};
const form=$('#answer');
if(form)form.addEventListener('submit',e=>{e.preventDefault();
 if(answers[page].includes(norm($('#a').value)))solve();
 else $('#msg').textContent='鍵は回らない。言葉をもう一度確かめて。'});
all('.gear').forEach(g=>{g.hidden=progress<4;g.onclick=()=>{g.textContent='歯の数 '+g.dataset.teeth+'　刻まれた文字「'+g.dataset.char+'」'}});
if(page===1){
 let t=0;
 const draw=()=>{const h=Math.floor(t/60)%12,m=t%60;
  $('#hh').style.transform='rotate('+(t/2)+'deg)';$('#mh').style.transform='rotate('+(m*6)+'deg)';
  $('#time').textContent=(h||12)+'時'+m+'分'};
 all('[data-add]').forEach(b=>b.onclick=()=>{
  const add=Number(b.dataset.add);
  t=add===60?(t+60)%720:Math.floor(t/60)*60+(t%60+5)%60;draw()});
 $('#setclock').onclick=()=>{if(t===355)solve();else $('#msg').textContent='振り子はすぐに止まった。'};
 draw();
}
if(page===2){
 let timers=[];
 const play=()=>{timers.forEach(clearTimeout);timers=[];$('#lamp').className='';
  let at=800;
  ['--','.-','-','...','..-'].forEach(letter=>{
   [...letter].forEach(s=>{const len=s==='.'?250:900;
    timers.push(setTimeout(()=>$('#lamp').className='on',at));
    timers.push(setTimeout(()=>$('#lamp').className='',at+len));
    at+=len+300});
   at+=1400});
  timers.push(setTimeout(play,at+2500))};
 $('#blink').onclick=play;play();
}
if(page===5){
 $('#name').oninput=e=>$('#who').textContent=e.target.value||'帰ってきたあなた';
 $('#date').textContent=new Date().toLocaleDateString('ja-JP')+'　灯時計店';
}
all('[data-need]').forEach(s=>s.hidden=storable&&Number(s.dataset.need)>progress);
$('#reset').onclick=e=>{const b=e.target;
 if(b.dataset.sure){save(0);location.href='index.html'}else{b.dataset.sure='1';b.textContent='もう一度押すと消去'}};
$('#debug').onclick=()=>{progress=5;save(5);nav();
 all('[data-need]').forEach(s=>s.hidden=false);all('.gear').forEach(g=>g.hidden=false);
 $('#debug').textContent='全章を開放しました'};
})();
