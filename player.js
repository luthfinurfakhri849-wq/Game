// Memuat game yang dipublish Studio, otomatis update saat dipublish ulang.
(async()=>{
const css=document.createElement('style');css.textContent='#bar,#hier,#side,#down,#box,#pv{display:none!important}#msg{position:absolute;left:8px;right:8px;top:8px;z-index:30;background:#000c;color:#fff;padding:10px;border-radius:8px;font:14px sans-serif;text-align:center}#msg[hidden]{display:none}';document.head.append(css);
save=async()=>{};
const msg=document.createElement('div');msg.id='msg';$('app').append(msg);
const show=t=>{msg.textContent=t;msg.hidden=!t};
const gid=new URLSearchParams(location.search).get('g')||'';
if(!/^[0-9a-f]{32}$/.test(gid)){msg.innerHTML='<form>Masukkan kode game<br><input name="g" required pattern="[0-9a-f]{32}" maxlength="32"> <button>Main</button></form>';return}
show('Memuat game...');
while(hi<0)await new Promise(r=>setTimeout(r,100));
async function start(v){if(!v)return show('Game belum dipublish');const j=JSON.parse(v.json);stopPreview(true);assets={};
for(const k in j.assets)await addAsset(k,j.assets[k].name,unb64(j.assets[k].b));
sel=[];load(j.data);grid.visible=axes.visible=false;resetCam();startPreview();show('')}
let chain=Promise.resolve();const fail=e=>show('Gagal memuat: '+e.message);
try{firebase.database().ref('games/'+gid).on('value',s=>{chain=chain.then(()=>start(s.val())).catch(fail)},fail)}catch(e){fail(e)}
})();
