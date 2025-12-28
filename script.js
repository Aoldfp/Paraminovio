(() => {
  const revealBtn = document.getElementById('revealBtn');
  const surprise = document.getElementById('surprise');
  const messagesEl = document.getElementById('messages');
  const nextMsg = document.getElementById('nextMsg');
  const photosBtn = document.getElementById('photosBtn');
  const musicBtn = document.getElementById('musicBtn');
  const audioPlayer = document.getElementById('audioPlayer');

  const confettiCanvas = document.getElementById('confetti');
  confettiCanvas.id = 'confetti';
  const ctx = confettiCanvas.getContext && confettiCanvas.getContext('2d');
  let confettiParticles = [];

  // El mensaje de sorpresa se establece al pulsar el botón 'Ver sorpresa'.
  // Inicialmente no mostramos mensajes predefinidos aquí.
  messagesEl.textContent = '';

  revealBtn.addEventListener('click', ()=>{
    const text = `Holiii amooooor hermosooooo ❤️🥺🥺 hoy es nuestro aniversario hoy cumplimos 2 años desde que llegaste a mi vida 🥺❤️❤️❤️✨ se que hemos pasado por mucho ❤️🥺🥺 pero hemos salido adelante los dos juntos ❤️🥺🥺 y creeme que asi va a ser por siempre mi chico precioso 🥺❤️❤️✨ ti amooooo mi corazoncito, quiero decirte que te amooo y que jamas olvidare el dia en que mi hombre estuvo conmigo y me beso ❤️🥺🥺 cuando te abrace y senti que fue lo mas bonito del mundoooo ❤️❤️ en ese punto sabia que yo ya me habia enamorado de ti ❤️🥺🥺✨ yo ya sabia de quien era la corona que iba a reinar en mi corazon ❤️🥺🥺, yo ya sabia que ibas a ser tu quien le daria todo mi amor y mi cariño ❤️❤️❤️✨ yo ya sabia que tu eras el chico pero no cualquier chico si no el principe con el que se ❤️🥺🥺 se firmemente que me voy a casar ❤️🥺🥺 con el que voy a formar uba familia ❤️❤️🥺✨ con el que quiero despertar todos los dias de mi exisitir 🥺🥺❤️❤️✨ te amooooo Cris ❤️🥺🥺✨ y estoy seguro amor de que todo lo que queremos se nos va a cumplir 🥺❤️❤️❤️✨ solo falta nunca nunca nunca separarnos ❤️🥺🥺 jamas mi niñito precioso ❤️🥺🥺🥺✨ te amoooo mi Cris ❤️❤️🥺🥺✨ tu eres el chico que yo amoooo de verdad verdad ❤️❤️❤️✨🥺`;
    // show the surprise card with styled content and animation
    surprise.classList.remove('hidden');
    surprise.classList.add('show-surprise');
    // insert HTML with styled wrapper and make emojis/bold stand out
    messagesEl.innerHTML = '<div class="surprise-text">' + text.replace(/\n/g,'<br>') + '</div>';
    // ensure the surprise section is visible on screen
    surprise.scrollIntoView({behavior:'smooth'});
    runConfetti(4);
    // remove show class after animation to allow re-trigger later
    setTimeout(()=> surprise.classList.remove('show-surprise'), 1200);
  });

  // Filenames (las imágenes que subiste)
  const images = [
    '1 (1).jpeg','1 (2).jpeg','1 (3).jpeg','1 (4).jpeg','1 (5).jpeg','1 (6).jpeg','1 (7).jpeg',
    '2 (1).jpg','2 (2).jpg','2 (3).jpg','2 (4).jpg','2 (5).jpg','2 (6).jpg','2 (7).jpg','2 (8).jpg','2 (9).jpg','2 (10).jpg','2 (11).jpg',
    'Adolfo.gif','Cris.gif'
  ];

  // Cuando se pulsa 'Galería', ir al slideshow en la página (sin modal)
  photosBtn.addEventListener('click', ()=>{
    const slideSection = document.getElementById('slideshow');
    if(slideSection) slideSection.scrollIntoView({behavior:'smooth'});
  });

  // Slideshow
  const slideEl = document.getElementById('slide');
  const captionEl = document.getElementById('slideCaption');
  const slidePrev = document.getElementById('slidePrev');
  const slideNext = document.getElementById('slideNext');
  let slideIndex = 0;
  const captions = [
    'Juegos y risas', 'Cenas compartidas', 'Abrazos y cariño', 'Paseos tomados de la mano', 'Nuestros planes de hogar', 'Momentos en casa', 'Recuerdos divertidos', 'Tú y yo'
  ];

  function showSlide(i){
    slideIndex = (i + images.length) % images.length;
    slideEl.innerHTML = '';
    const img = document.createElement('img');
    img.src = images[slideIndex];
    img.alt = images[slideIndex];
    slideEl.appendChild(img);
    captionEl.textContent = captions[slideIndex % captions.length] || '';
  }

  slidePrev.addEventListener('click', ()=> showSlide(slideIndex-1));
  slideNext.addEventListener('click', ()=> showSlide(slideIndex+1));
  showSlide(0);

  // Option: autoplay slideshow
  let slideAutoplay = setInterval(()=> showSlide(slideIndex+1), 4500);
  // pause on hover
  slideEl.addEventListener('mouseenter', ()=> clearInterval(slideAutoplay));
  slideEl.addEventListener('mouseleave', ()=> slideAutoplay = setInterval(()=> showSlide(slideIndex+1), 4500));

  // Music playback (usa la canción incluida)
  musicBtn.addEventListener('click', ()=>{
    try{
      if(audioPlayer.paused){ audioPlayer.play(); musicBtn.textContent = 'Pausar canción'; }
      else{ audioPlayer.pause(); musicBtn.textContent = 'Reproducir canción'; }
    }catch(e){ console.warn('No se pudo reproducir automáticamente, el navegador puede bloquear autoplay.'); }
  });

  // Confetti (canvas)
  function resizeCanvas(){ confettiCanvas.width = window.innerWidth; confettiCanvas.height = window.innerHeight; }
  window.addEventListener('resize', resizeCanvas); resizeCanvas();

  function runConfetti(seconds=2){
    const end = Date.now() + seconds*1000;
    confettiParticles = [];
    for(let i=0;i<120;i++) confettiParticles.push(makeParticle());
    (function animate(){
      if(!ctx) return;
      ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
      confettiParticles.forEach(p=>{
        p.y += p.vy; p.x += p.vx; p.rotation += p.vr;
        ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rotation);
        ctx.fillStyle = p.color; ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size);
        ctx.restore();
      });
      confettiParticles = confettiParticles.filter(p=>p.y < confettiCanvas.height + 50);
      if(Date.now() < end){ requestAnimationFrame(animate); }
    })();
  }

  function makeParticle(){
    return {
      x: Math.random()*confettiCanvas.width,
      y: -20 - Math.random()*confettiCanvas.height*0.2,
      vx: (Math.random()-0.5)*2,
      vy: 1+Math.random()*4,
      vr: (Math.random()-0.5)*0.2,
      rotation: Math.random()*6,
      size: 6 + Math.random()*12,
      color: ['#ff6b9a','#ffd166','#6bf0c4','#6b8bff','#b86bff'][Math.floor(Math.random()*5)]
    };
  }

  // Replace legacy hint with a running counter since 28/12/2023 12:00
  (function dateCounter(){
    const subtitle = document.getElementById('subtitle');
    const start = new Date(2023,11,28,12,0,0);
    function getDuration(from,to){
      let years = to.getFullYear() - from.getFullYear();
      let months = to.getMonth() - from.getMonth();
      if(months < 0){ years -= 1; months += 12; }
      const temp = new Date(from.getTime());
      temp.setFullYear(temp.getFullYear()+years);
      temp.setMonth(temp.getMonth()+months);
      if(temp > to){ months -= 1; temp.setMonth(temp.getMonth()-1); }
      let diffMs = to - temp;
      const days = Math.floor(diffMs / (24*3600*1000)); diffMs -= days*24*3600*1000;
      const hours = Math.floor(diffMs / (3600*1000)); diffMs -= hours*3600*1000;
      const minutes = Math.floor(diffMs / (60*1000)); diffMs -= minutes*60*1000;
      const seconds = Math.floor(diffMs / 1000);
      return {years,months,days,hours,minutes,seconds};
    }
    function pad(n){ return String(n).padStart(2,'0'); }
    function update(){ const now = new Date(); const d = getDuration(start,now); if(subtitle) subtitle.textContent = `Juntos: ${d.years} años ${d.months} meses ${d.days} días ${pad(d.hours)}:${pad(d.minutes)}:${pad(d.seconds)}`; }
    update(); setInterval(update,1000);
  })();

  // ---------- Intro flow, character selection and simple 2D game ----------
  const introOverlay = document.getElementById('introOverlay');
  const q1 = document.getElementById('q1');
  const q2 = document.getElementById('q2');
  const chooseChar = document.getElementById('chooseChar');
  const pickCris = document.getElementById('pickCris');
  const pickAdolfo = document.getElementById('pickAdolfo');
  const gameArea = document.getElementById('gameArea');
  const gameCanvas = document.getElementById('gameCanvas');
  const heartsEl = document.getElementById('hearts');
  const gameMsg = document.getElementById('gameMsg');

  // respond to first question
  introOverlay && introOverlay.addEventListener('click', (e)=>{});
  document.querySelectorAll('#q1 .opt').forEach(btn=> btn.addEventListener('click', (e)=>{
    const a = e.currentTarget.dataset.answer;
    if(a === 'yes'){
      q1.classList.add('hidden'); q2.classList.remove('hidden');
    } else { // no -> hide overlay and do nothing
      introOverlay.classList.add('hidden');
    }
  }));
  // second question
  document.querySelectorAll('#q2 .opt').forEach(btn=> btn.addEventListener('click', (e)=>{
    const a = e.currentTarget.dataset.answer;
    if(a === 'yes2'){
      q2.classList.add('hidden'); chooseChar.classList.remove('hidden');
    } else { introOverlay.classList.add('hidden'); }
  }));

  // Start game with chosen character
  pickCris.addEventListener('click', ()=> startGame('Cris'));
  pickAdolfo.addEventListener('click', ()=> startGame('Adolfo'));

  // Game implementation
  function startGame(choice){
    introOverlay.classList.add('hidden');
    gameArea.classList.remove('hidden');
    // fullscreen canvas
    gameCanvas.width = window.innerWidth; gameCanvas.height = window.innerHeight;
    const gctx = gameCanvas.getContext('2d');

    // world size (más largo y ancho que la pantalla)
    const world = { w: Math.max(1600, gameCanvas.width * 2.2), h: Math.max(1200, gameCanvas.height * 2.0) };

    // Load images
    const imgs = {};
    const loadImage = (name, src)=>{ const im = new Image(); im.src = src; imgs[name]=im; };
    loadImage('Cris','Cris.gif');
    loadImage('Adolfo','Adolfo.gif');
    loadImage('malo','malo.gif');
    loadImage('malo2','malo 2.gif');
    loadImage('malo3','Malo 3.gif');
    loadImage('arma','arma.gif');
    loadImage('trofeo','trofeo.gif');
    loadImage('corazones','corazones.gif');

    // Entities (positions in world coords)
    const player = { x: 100, y: 100, speed:2.6, spriteName: choice, maxHp:6, hp:6 };
    const otherName = choice === 'Cris' ? 'Adolfo' : 'Cris';
    const other = { x: world.w - 140, y: world.h - 140, spriteName: otherName };

    // trofeo placed randomly in world but not too close to start
    let trofeo = { x: Math.random()*(world.w-200)+100, y: Math.random()*(world.h-200)+100, found:false };

    // more enemies
    const enemies = [];
    const enemyCount = 12;
    for(let i=0;i<enemyCount;i++){
      enemies.push({ x: Math.random()*(world.w-200)+100, y: Math.random()*(world.h-200)+100, hp: 2+Math.floor(Math.random()*4), spriteName: ['malo','malo2','malo3'][i%3] });
    }

    // controls
    const keys = {};
    window.addEventListener('keydown', e=>{ keys[e.key.toLowerCase()]=true; if(e.key==='f' || e.key==='F') throwBoomerang(); });
    window.addEventListener('keyup', e=>{ keys[e.key.toLowerCase()]=false; });

    // boomerang (array)
    let boomerangs = [];
    function throwBoomerang(){
      // velocity towards mouse if available or forward
      boomerangs.push({ x: player.x, y: player.y, vx: (Math.random()-0.5)*6 + (Math.random()>0.5?3:-3), vy: (Math.random()-0.5)*6, life:160 });
    }

    // camera
    let cam = { x: 0, y: 0 };
    function updateCamera(){
      cam.x = Math.max(0, Math.min(world.w - gameCanvas.width, player.x - gameCanvas.width/2));
      cam.y = Math.max(0, Math.min(world.h - gameCanvas.height, player.y - gameCanvas.height/2));
    }

    // minimap
    const mini = document.getElementById('miniMap');
    const mctx = mini.getContext('2d');

    // game state
    let foundOther = false;
    let gameOver = false;

    function update(){
      if(gameOver) return;
      // move player in world
      let dx=0, dy=0;
      if(keys['arrowup']||keys['w']) dy -= player.speed;
      if(keys['arrowdown']||keys['s']) dy += player.speed;
      if(keys['arrowleft']||keys['a']) dx -= player.speed;
      if(keys['arrowright']||keys['d']) dx += player.speed;
      player.x = Math.max(24, Math.min(world.w-24, player.x+dx));
      player.y = Math.max(24, Math.min(world.h-24, player.y+dy));

      // update enemies: simple AI towards player
      enemies.forEach(e=>{
        const ang = Math.atan2(player.y - e.y, player.x - e.x);
        e.x += Math.cos(ang)*0.9; e.y += Math.sin(ang)*0.9;
        // collide with player
        const dist = Math.hypot(e.x-player.x, e.y-player.y);
        if(dist < 28){ player.hp -= 0.5; e.x += (Math.random()-0.5)*40; e.y += (Math.random()-0.5)*40; }
      });

        // boomerangs movement and collision in world coords (with return behavior)
        boomerangs.forEach(b=>{
          b.age = (b.age||0) + 1;
          if(b.state === 'out'){
            b.x += b.vx; b.y += b.vy;
            if(b.age > 40) b.state = 'return';
          } else if(b.state === 'return'){
            // home to player
            const ang = Math.atan2(player.y - b.y, player.x - b.x);
            const speed = 5;
            b.vx = Math.cos(ang)*speed; b.vy = Math.sin(ang)*speed;
            b.x += b.vx; b.y += b.vy;
          }
          // collisions
          enemies.forEach(en=>{ if(Math.hypot(en.x-b.x,en.y-b.y)<28 && !b.hit){ en.hp -= 2; b.hit = true; playSfx('hit'); } });
        });
        for(let i=boomerangs.length-1;i>=0;i--){ const b=boomerangs[i]; if(b.state==='return' && Math.hypot(b.x-player.x,b.y-player.y)<22) boomerangs.splice(i,1); }

      // remove dead enemies
      for(let i=enemies.length-1;i>=0;i--) if(enemies[i].hp <= 0) enemies.splice(i,1);

      // player death
      if(player.hp <= 0){ gameOver = true; showGameMessage('Perdimos... pero siempre te amo ❤️'); }

      // check found other
      if(!foundOther && Math.hypot(player.x-other.x, player.y-other.y) < 36){ foundOther = true; showGameMessage('¡Te encontré! Ahora busca el trofeo.'); }

      // check trofeo
      if(foundOther && !trofeo.found){ const d = Math.hypot(player.x-trofeo.x, player.y-trofeo.y); if(d<28){ trofeo.found = true; endGameSuccess(); } }

      updateCamera();
    }

    function draw(){
      if(!gctx) return;
      // clear full screen
      gctx.clearRect(0,0,gameCanvas.width,gameCanvas.height);

      // draw world background (simple dark forest look)
      // translate by camera
      gctx.save();
      gctx.translate(-cam.x, -cam.y);
      // base
      gctx.fillStyle = '#081215'; gctx.fillRect(0,0,world.w,world.h);
      // scattered "trees"
      for(let i=0;i<80;i++){
        const tx = (i*371) % world.w; const ty = (i*199) % world.h;
        gctx.fillStyle = 'rgba(6,20,10,0.6)'; gctx.beginPath(); gctx.ellipse(tx, ty, 30, 48, 0, 0, Math.PI*2); gctx.fill();
      }

      // draw trofeo if available
      if(foundOther && imgs['trofeo'] && imgs['trofeo'].complete && !trofeo.found) gctx.drawImage(imgs['trofeo'], trofeo.x-20, trofeo.y-20, 40,40);

      // draw enemies
      enemies.forEach(en=>{
        const spr = imgs[en.spriteName];
        if(spr && spr.complete) gctx.drawImage(spr, en.x-20, en.y-20, 40,40);
        else { gctx.fillStyle='darkred'; gctx.fillRect(en.x-6,en.y-6,12,12); }
      });

      // draw boomerangs
      boomerangs.forEach(b=>{ const ar = imgs['arma']; if(ar && ar.complete) gctx.drawImage(ar,b.x-12,b.y-12,24,24); else { gctx.fillStyle='gold'; gctx.fillRect(b.x-4,b.y-4,8,8);} });

      // draw other character dim
      const otherSpr = imgs[other.spriteName]; if(otherSpr && otherSpr.complete) gctx.globalAlpha = 0.85, gctx.drawImage(otherSpr, other.x-28, other.y-28, 56,56), gctx.globalAlpha = 1;

      // draw player (full bright)
      const playerSpr = imgs[player.spriteName]; if(playerSpr && playerSpr.complete) gctx.drawImage(playerSpr, player.x-28, player.y-28, 56,56);

      gctx.restore();

      // Light: dark overlay then reveal around player (screen coords)
      const screenX = player.x - cam.x; const screenY = player.y - cam.y;
      gctx.fillStyle = 'rgba(0,0,0,0.95)'; gctx.fillRect(0,0,gameCanvas.width,gameCanvas.height);
      const grad = gctx.createRadialGradient(screenX, screenY, 10, screenX, screenY, 220);
      grad.addColorStop(0, 'rgba(255,255,255,0.25)'); grad.addColorStop(0.25, 'rgba(255,255,255,0.08)'); grad.addColorStop(0.4, 'rgba(0,0,0,0)'); grad.addColorStop(1, 'rgba(0,0,0,0.95)');
      gctx.globalCompositeOperation = 'destination-out'; gctx.fillStyle = grad; gctx.beginPath(); gctx.arc(screenX, screenY, 220, 0, Math.PI*2); gctx.fill(); gctx.globalCompositeOperation = 'source-over';
      // add subtle white glow on top
      const glow = gctx.createRadialGradient(screenX, screenY, 10, screenX, screenY, 140);
      glow.addColorStop(0, 'rgba(255,255,255,0.18)'); glow.addColorStop(1, 'rgba(255,255,255,0)');
      gctx.globalCompositeOperation = 'lighter'; gctx.fillStyle = glow; gctx.beginPath(); gctx.arc(screenX, screenY, 140, 0, Math.PI*2); gctx.fill(); gctx.globalCompositeOperation = 'source-over';

      // draw HUD hearts
      renderHearts();

      // draw minimap (includes camera rect)
      renderMinimap(mctx, mini, world, player, other, enemies, trofeo, cam);
    }

    function renderMinimap(mctx, mini, world, player, other, enemies, trofeo, cam){
      const mw = mini.width, mh = mini.height; mctx.clearRect(0,0,mw,mh);
      // background
      mctx.fillStyle = 'rgba(0,0,0,0.5)'; mctx.fillRect(0,0,mw,mh);
      const scale = Math.min(mw/world.w, mh/world.h);
      // draw trofeo
      if(trofeo && !trofeo.found){ mctx.fillStyle='gold'; mctx.fillRect(trofeo.x*scale-3, trofeo.y*scale-3,6,6); }
      // enemies red
      enemies.forEach(en=>{ mctx.fillStyle='crimson'; mctx.fillRect(en.x*scale-2, en.y*scale-2,4,4); });
      // other
      mctx.fillStyle='lime'; mctx.fillRect(other.x*scale-3, other.y*scale-3,6,6);
      // player
      mctx.fillStyle='deepskyblue'; mctx.fillRect(player.x*scale-3, player.y*scale-3,6,6);
      // camera rect
      if(cam){ mctx.strokeStyle='rgba(255,255,255,0.18)'; mctx.lineWidth=1; mctx.strokeRect(cam.x*scale, cam.y*scale, gameCanvas.width*scale, gameCanvas.height*scale); }
      // border
      mctx.strokeStyle='rgba(255,255,255,0.08)'; mctx.strokeRect(0,0,mw,mh);
    }

    function renderHearts(){
      // Use corazones.gif for each full heart; show half-heart as reduced opacity image
      const full = Math.floor(player.hp/2);
      const half = (player.hp % 2) ? 1 : 0;
      heartsEl.innerHTML = '';
      for(let i=0;i<full;i++){
        const im = document.createElement('img');
        im.src = (imgs['corazones'] && imgs['corazones'].src) ? imgs['corazones'].src : 'corazones.gif';
        heartsEl.appendChild(im);
      }
      if(half){ const im = document.createElement('img'); im.src = (imgs['corazones'] && imgs['corazones'].src) ? imgs['corazones'].src : 'corazones.gif'; im.style.opacity = '0.5'; heartsEl.appendChild(im); }
    }

    function showGameMessage(text){ gameMsg.textContent = text; gameMsg.classList.remove('hidden'); setTimeout(()=> gameMsg.classList.add('hidden'), 3000); }

    function endGameSuccess(){
      gameOver = true;
      // show final message overlay
      const final = document.createElement('div'); final.className = 'overlay';
      final.innerHTML = `<div class="overlay-content"><h2>Ves como siempre lograremos estar juntos tú y yo, siempre juntos llegaremos hasta el final mi amor❤️❤️</h2><div style="margin-top:12px"><button id=\"teamoBtn\">Te amo</button></div></div>`;
      document.body.appendChild(final);
      document.getElementById('teamoBtn').addEventListener('click', ()=>{ final.remove(); gameArea.classList.add('hidden'); window.scrollTo({top:0,behavior:'smooth'}); });
    }

    // game loop
    function loop(){ update(); draw(); if(!gameOver) requestAnimationFrame(loop); }
    loop();
  }

  }

})();
