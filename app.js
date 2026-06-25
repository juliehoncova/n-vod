const fortunes = [
  'Dnes najdeš ztracený drobeček štěstí.',
  'Otevři oči — příležitost klepe na dveře.',
  'Drobné radosti přinesou velké úsměvy.',
  'Kafe s kamarádem přinese inspiraci.',
  'Nečekané setkání změní den k lepšímu.',
  'Dnes je dobrý den na menší odvahu.',
  'Poslouchej instinkt — vede tě správně.',
  'Peníze nepřinesou štěstí, ale klid v duši ano.',
  'Zaměř se na to, co můžeš ovlivnit.',
  'Úsměv otevře dveře tam, kde slova selžou.',
  'Dovol si trochu lenosti — načerpáš sílu.',
  'Malý krok dnes, velký posun zítra.'
];

const btn = document.getElementById('askBtn');
const out = document.getElementById('fortune');
let typingInterval = null;

function pickFortune(){
  const i = Math.floor(Math.random()*fortunes.length);
  return fortunes[i];
}

function typeText(el, text, speed=30){
  let idx = 0;
  el.textContent = '';
  return new Promise(resolve=>{
    typingInterval = setInterval(()=>{
      el.textContent += text[idx++] || '';
      if(idx>text.length){
        clearInterval(typingInterval);
        typingInterval = null;
        resolve();
      }
    }, speed);
  });
}

btn.addEventListener('click', async ()=>{
  if(typingInterval) return; // ignore while typing
  btn.disabled = true;
  const f = pickFortune();
  await typeText(out, f, 30);
  setTimeout(()=>{ btn.disabled = false; }, 400);
});
