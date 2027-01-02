'use strict';
const fmt=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:2});
const ceilQuantity=n=>{const r=Math.round(n);return Math.abs(n-r)<=4*Number.EPSILON*Math.max(1,Math.abs(n))?r:Math.ceil(n);};
function calculate(kind,v){
 const f=1+v.fire/100; const lines=[]; const add=(label,n,unit)=>lines.push(`${label}: ${fmt(n)} ${unit}`);
 if(kind==='sap'){const h=v.alan*v.kalinlik/100;add('Teorik bitmiş şap hacmi',h,'m³');add('Yaklaşık gevşek kum',h*v.kum*f,'m³');add('Yaklaşık çimento',h*v.cimento*f,'kg');add('50 kg çimento torbası',ceilQuantity(h*v.cimento*f/50),'adet');}
 else {const a=(kind==='duvar'?v.uzunluk*v.yukseklik:v.alan)-v.bosluk;if(a<=0)throw Error('Boşluk alanı toplam alandan küçük olmalıdır.');add('Net alan',a,'m²');const panel=v.en*v.boy/10000;if(kind==='duvar'){const board=v.tur.startsWith('Alçıpan');add(board?'İki yüz için levha':'Blok',ceilQuantity(a*f*(board?2:1)/panel),'adet');}else{add('Yalıtım levhası',ceilQuantity(a*f/panel),'adet');add('Yapıştırıcı',a*v.yap*f,'kg');add('Sıva',a*v.siva*f,'kg');add('File',a*f,'m²');add('Dübel',ceilQuantity(a*v.dubel*f),'adet');}}
 return lines.join('\n');
}
if(typeof document!=='undefined')document.querySelectorAll('form[data-calc]').forEach(form=>{const result=form.querySelector('.calc-result'),quote=form.querySelector('.calc-quote');form.addEventListener('input',()=>{quote.hidden=true;result.textContent='Değerler değişti. Yeniden hesaplayın.';});form.addEventListener('submit',e=>{e.preventDefault();quote.hidden=true;const v={};for(const [k,val] of new FormData(form))v[k]=k==='tur'?val:Number(val);try{const output=calculate(form.dataset.calc,v);result.textContent=output;const title=form.closest('section').querySelector('h2').textContent;const inputs=Array.from(form.querySelectorAll('input,select')).map(el=>`${el.parentElement.firstChild.textContent}: ${el.value}`).join('\n');quote.href='https://wa.me/905454932826?text='+encodeURIComponent(`Merhaba, ${title} için teklif almak istiyorum.\n${inputs}\n${output}\nTeslimat adresi:`);quote.hidden=false;}catch(err){result.textContent=err.message;}});});
if(typeof module!=='undefined')module.exports=calculate;
