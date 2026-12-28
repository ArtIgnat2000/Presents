// ❄️ Падающий снег
(function snow(){
  const c = document.getElementById('snow'), ctx = c.getContext('2d');
  let W, H, flakes = [];
  function resize(){
    W = c.width = innerWidth; H = c.height = innerHeight;
    const n = Math.min(160, Math.floor(W / 9));
    flakes = Array.from({length:n}, () => ({
      x: Math.random()*W, y: Math.random()*H,
      r: Math.random()*2.4 + .7, s: Math.random()*1.1 + .35,
      phase: Math.random()*Math.PI*2, drift: Math.random()*.6 + .2
    }));
  }
  resize(); addEventListener('resize', resize);
  (function loop(t){
    ctx.clearRect(0,0,W,H); ctx.fillStyle = 'rgba(255,255,255,.92)';
    for(const f of flakes){
      f.y += f.s; f.x += Math.sin(t/1400 + f.phase) * f.drift;
      if(f.y > H+5){ f.y = -5; f.x = Math.random()*W; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(loop);
  })(0);
})();

// ⏳ Обратный отсчёт до Нового 2027 года
(function countdown(){
  const target = new Date('2027-01-01T00:00:00');
  const el = id => document.getElementById(id);
  function tick(){
    let diff = target - new Date();
    if(diff < 0) diff = 0;
    const d = Math.floor(diff/864e5),
          h = Math.floor(diff/36e5)%24,
          m = Math.floor(diff/6e4)%60,
          s = Math.floor(diff/1e3)%60;
    el('d').textContent = d; el('h').textContent = h;
    el('m').textContent = m; el('s').textContent = s;
    if(diff === 0) document.querySelector('.hero-badge').textContent = '🎉 С Новым 2027 годом!';
  }
  tick(); setInterval(tick, 1000);
})();

// ✨ "Это сбылось!" + прогресс (запоминается в браузере)
(function wishes(){
  const cards = [...document.querySelectorAll('.card')];
  const TOTAL = cards.length;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('newyear-wishes') || '{}'); } catch(e){}

  const phrases = [
    'Вперёд — к исполнению желаний! 🎅',
    'Первое желание сбылось! Начало положено ✨',
    'Уже два! Волшебство набирает силу 🎄',
    'Три из шести — половина пути! 🎁',
    'Четыре! Новогодняя магия в действии ❄️',
    'Пять! Осталось совсем чуть-чуть 🌟',
    '🎉 Все шесть желаний сбылись! С Новым годом!'
  ];

  function render(){
    let done = 0;
    cards.forEach(card => {
      const on = !!saved[card.dataset.id];
      card.classList.toggle('done', on);
      card.querySelector('.wish-btn').textContent = on ? '✅ Сбылось!' : '✨ Это сбылось!';
      if(on) done++;
    });
    document.getElementById('doneCount').textContent = done;
    document.getElementById('progressFill').style.width = (done/TOTAL*100) + '%';
    document.getElementById('progressText').textContent = phrases[done];
  }

  function burst(x, y){
    const box = document.getElementById('confetti');
    const icons = ['🎉','✨','🎄','⭐','❄️','🎁'];
    for(let i=0;i<16;i++){
      const s = document.createElement('span');
      s.className = 'pop'; s.textContent = icons[i % icons.length];
      s.style.left = (x + (Math.random()*120-60)) + 'px';
      s.style.top  = (y + (Math.random()*30-15)) + 'px';
      box.appendChild(s); setTimeout(()=>s.remove(), 1450);
    }
  }
  function rain(){
    const box = document.getElementById('confetti');
    const icons = ['🎉','✨','🎄','⭐','❄️','🎁','🔴','🟡'];
    for(let i=0;i<60;i++){
      const s = document.createElement('span');
      s.className = 'pop-fall'; s.textContent = icons[i % icons.length];
      s.style.left = Math.random()*innerWidth + 'px';
      s.style.animationDelay = (Math.random()*.6) + 's';
      box.appendChild(s); setTimeout(()=>s.remove(), 3400);
    }
  }

  cards.forEach(card => {
    card.querySelector('.wish-btn').addEventListener('click', e => {
      const id = card.dataset.id;
      saved[id] = !saved[id];
      try { localStorage.setItem('newyear-wishes', JSON.stringify(saved)); } catch(err){}
      render();
      if(saved[id]){
        const r = e.target.getBoundingClientRect();
        burst(r.left + r.width/2, r.top);
        const done = cards.filter(c => saved[c.dataset.id]).length;
        if(done === TOTAL) setTimeout(rain, 350);
      }
    });
  });
  render();
})();

// ✉️ Письмо Деду Морозу
document.getElementById('letterBtn').addEventListener('click', function(){
  document.getElementById('letterDone').hidden = false;
  this.textContent = '✅ Отправлено Деду Морозу';
  const box = document.getElementById('confetti');
  for(let i=0;i<24;i++){
    const s = document.createElement('span');
    s.className = 'pop'; s.textContent = ['🎅','✉️','✨','🎄'][i%4];
    s.style.left = Math.random()*innerWidth + 'px';
    s.style.top = (innerHeight*0.55) + 'px';
    box.appendChild(s); setTimeout(()=>s.remove(), 1450);
  }
});
