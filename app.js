(() => {
  const $ = (id) => document.getElementById(id);
  const data = window.SITE_CONTENT;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('introName').innerHTML = `${data.recipient}<span>...</span>`;
  $('letterText').textContent = data.note;

  // Countdown target: midnight at the start of 1 January 2027 in Dhaka (UTC+6).
  const target = new Date('2027-01-01T00:00:00+06:00').getTime();
  function updateCountdown() {
    const remaining = Math.max(0, target - Date.now());
    if (remaining <= 0) {
      $('countdownWrap').classList.add('hidden');
      $('countdownMessage').textContent = 'HAPPY NEW YEAR 2027 ✨';
      return;
    }
    const d = Math.floor(remaining / 86400000);
    const h = Math.floor((remaining % 86400000) / 3600000);
    const m = Math.floor((remaining % 3600000) / 60000);
    const s = Math.floor((remaining % 60000) / 1000);
    $('days').textContent = String(d).padStart(2,'0');
    $('hours').textContent = String(h).padStart(2,'0');
    $('minutes').textContent = String(m).padStart(2,'0');
    $('seconds').textContent = String(s).padStart(2,'0');
  }
  updateCountdown();
  const countdownTimer = setInterval(updateCountdown, 1000);

  // Editable photo gallery; missing files show a designed placeholder instead of broken icons.
  const gallery = $('gallery');
  data.memories.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.style.setProperty('--tilt', `${[-2,1.5,-1][i % 3]}deg`);
    const visual = document.createElement('div');
    visual.className = 'photo-placeholder';
    visual.textContent = '✧';
    if (item.image) {
      const img = document.createElement('img');
      img.src = item.image; img.alt = `Gallery image ${i+1}`;
      img.onerror = () => { img.remove(); visual.textContent = '✧'; };
      visual.appendChild(img);
    }
    const caption = document.createElement('p');
    caption.textContent = item.caption;
    card.append(visual, caption); gallery.appendChild(card);
  });

  data.messages.forEach((message, i) => {
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'reason-card';
    card.innerHTML = `<span class="num">${String(i+1).padStart(2,'0')} ✧</span><span class="msg">ট্যাপ করে দেখো</span>`;
    card.addEventListener('click', () => {
      const wasActive = card.classList.contains('active');
      document.querySelectorAll('.reason-card').forEach(c => { c.classList.remove('active'); c.querySelector('.msg').textContent = 'ট্যাপ করে দেখো'; });
      if (!wasActive) { card.classList.add('active'); card.querySelector('.msg').textContent = message; sparkle(card); }
    });
    $('reasonGrid').appendChild(card);
  });

  $('enterBtn').addEventListener('click', () => $('countdown').scrollIntoView({behavior: reduced ? 'auto' : 'smooth'}));
  $('openNote').addEventListener('click', () => {
    $('envelope').classList.add('open');
    $('letter').classList.remove('hidden');
    $('openNote').textContent = 'চিঠি খোলা হয়েছে ✓';
    $('letter').scrollIntoView({behavior: reduced ? 'auto' : 'smooth', block:'nearest'});
  });
  $('sparkBtn').addEventListener('click', () => { burstAt($('cosmos')); toast('তোমার জন্য একমুঠো আলো ✨'); });
  $('fireworkBtn').addEventListener('click', () => { for(let i=0;i<6;i++) setTimeout(()=>burstAt($('fireworks')),i*180); });
  $('surpriseBtn').addEventListener('click', () => { burstAt(document.body); toast('নতুন বছর হোক আনন্দময়! ✨'); });
  $('replayBtn').addEventListener('click', () => { window.scrollTo({top:0,behavior:reduced?'auto':'smooth'}); });
  $('copyBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); toast('ওয়েবসাইটের লিংক কপি হয়েছে।'); }
    catch { toast('ব্রাউজারের address bar থেকে লিংক কপি করো।'); }
  });

  // Original soft chime generated only after an explicit user action; no autoplay.
  let audioCtx = null, soundOn = false;
  $('soundToggle').addEventListener('click', () => {
    soundOn = !soundOn;
    $('soundToggle').setAttribute('aria-pressed', String(soundOn));
    $('soundToggle').querySelector('span').textContent = soundOn ? 'Sound on' : 'Sound off';
    if (soundOn) { try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); chime(); } catch {} }
  });
  function chime() {
    if (!soundOn || !audioCtx) return;
    const now = audioCtx.currentTime;
    [523.25,659.25,783.99].forEach((freq,i) => {
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type='sine'; osc.frequency.value=freq;
      gain.gain.setValueAtTime(.0001,now+i*.13);
      gain.gain.exponentialRampToValueAtTime(.045,now+i*.13+.03);
      gain.gain.exponentialRampToValueAtTime(.0001,now+i*.13+.45);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now+i*.13); osc.stop(now+i*.13+.48);
    });
  }

  function sparkle(el) {
    if (reduced) return;
    const rect=el.getBoundingClientRect();
    for(let i=0;i<9;i++){const dot=document.createElement('i');dot.className='burst';dot.style.left=(rect.left+rect.width/2)+'px';dot.style.top=(rect.top+rect.height/2+scrollY)+'px';dot.style.setProperty('--x',`${Math.cos(i*Math.PI*2/9)*65}px`);dot.style.setProperty('--y',`${Math.sin(i*Math.PI*2/9)*65}px`);document.body.appendChild(dot);setTimeout(()=>dot.remove(),1300);}
  }
  function burstAt(el) {
    if (reduced) return;
    const rect=el.getBoundingClientRect();
    const x=rect.left+rect.width*(.2+Math.random()*.6), y=rect.top+rect.height*(.2+Math.random()*.6);
    for(let i=0;i<22;i++){const dot=document.createElement('i');dot.className='burst';dot.style.left=x+'px';dot.style.top=(y+scrollY)+'px';dot.style.setProperty('--x',`${Math.cos(i*Math.PI/11)* (45+Math.random()*70)}px`);dot.style.setProperty('--y',`${Math.sin(i*Math.PI/11)* (45+Math.random()*70)}px`);document.body.appendChild(dot);setTimeout(()=>dot.remove(),1300);}
  }
  let toastTimer;
  function toast(message){const t=$('toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2300);}

  // Scroll progress and lightweight active navigation.
  const progress=$('progressBar');
  function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';}
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting) document.querySelectorAll('#chapterNav a').forEach(a => a.style.color = a.hash === '#'+entry.target.id ? 'var(--gold)' : '');
  }),{threshold:.45});
  document.querySelectorAll('main section').forEach(s=>observer.observe(s));
  addEventListener('pagehide',()=>{clearInterval(countdownTimer);if(audioCtx)audioCtx.close();});
})();