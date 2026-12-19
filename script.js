const song=document.getElementById('birthdaySong');const musicToggle=document.getElementById('musicToggle');const musicLabel=document.getElementById('musicLabel');
musicToggle.addEventListener('click',async()=>{if(song.paused){try{await song.play();musicLabel.textContent='Pause our song';musicToggle.setAttribute('aria-label','Pause music')}catch(e){musicLabel.textContent='Add your song first'}}else{song.pause();musicLabel.textContent='Play our song';musicToggle.setAttribute('aria-label','Play music')}});
document.querySelectorAll('.reason-card').forEach(card=>card.addEventListener('click',()=>card.classList.toggle('open')));
// A bigger birthday finale: confetti, sparkles, hearts and a glowing wish reveal.
const wishBtn = document.getElementById('wishBtn');
const wishMessage = document.getElementById('wishMessage');
const celebrationLayer = document.querySelector('.petals');
let celebrationTimer;

wishBtn.addEventListener('click', () => {
  sendBirthdayVisitor();
  wishMessage.classList.remove('show');
  void wishMessage.offsetWidth;
  wishMessage.classList.add('show', 'wish-reveal');
  wishBtn.classList.remove('wish-pop');
  void wishBtn.offsetWidth;
  wishBtn.classList.add('wish-pop');

  const symbols = ['♡', '✧', '✦', '✿', '♥', '✨'];
  const colors = ['#c77d89', '#e7b8a9', '#f1d28a', '#b7a5c9', '#fff8f3', '#d99aa7'];
  const count = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 18 : 88;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    const isConfetti = i < count * .62;
    piece.className = isConfetti ? 'celebration-piece confetti' : 'celebration-piece sky-spark';
    piece.textContent = isConfetti ? '' : symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = (Math.random() * 100) + 'vw';
    piece.style.setProperty('--drift', ((Math.random() - .5) * 240) + 'px');
    piece.style.setProperty('--spin', ((Math.random() * 900) - 450) + 'deg');
    piece.style.setProperty('--delay', (Math.random() * .7) + 's');
    piece.style.setProperty('--duration', (3.2 + Math.random() * 3.5) + 's');
    piece.style.setProperty('--piece-color', colors[Math.floor(Math.random() * colors.length)]);
    piece.style.setProperty('--piece-size', (10 + Math.random() * 19) + 'px');
    celebrationLayer.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove(), {once:true});
  }

  const burst = document.createElement('div');
  burst.className = 'wish-rings';
  burst.setAttribute('aria-hidden', 'true');
  wishBtn.insertAdjacentElement('afterend', burst);
  setTimeout(() => burst.remove(), 1500);

  clearTimeout(celebrationTimer);
  celebrationTimer = setTimeout(() => wishMessage.classList.remove('wish-reveal'), 2600);
});

// Open the sealed birthday note.
const envelopeBtn = document.getElementById('envelopeBtn');
const envelopeMessage = document.getElementById('envelopeMessage');
envelopeBtn.addEventListener('click', () => {
  const isOpen = envelopeMessage.classList.toggle('open');
  envelopeBtn.setAttribute('aria-expanded', String(isOpen));
  envelopeBtn.querySelector('.envelope-hint').textContent = isOpen ? 'your note is open ♡' : 'tap to open';
  if (isOpen) envelopeMessage.scrollIntoView({behavior:'smooth', block:'center'});
});

// Countdown to Nikitha's birthday in the visitor's local time.
function updateBirthdayCountdown() {
  const now = new Date();
  const target = new Date(2026, 11, 20, 0, 0, 0);
  const diff = target - now;
  const message = document.getElementById('countdownMessage');
  if (diff <= 0) {
    ['days','hours','minutes','seconds'].forEach(id => document.getElementById(id).textContent = '00');
    message.textContent = "It's your day, Nikitha! Happy birthday, beautiful. ♡";
    return;
  }
  const total = Math.floor(diff / 1000);
  document.getElementById('days').textContent = String(Math.floor(total / 86400)).padStart(2,'0');
  document.getElementById('hours').textContent = String(Math.floor((total % 86400) / 3600)).padStart(2,'0');
  document.getElementById('minutes').textContent = String(Math.floor((total % 3600) / 60)).padStart(2,'0');
  document.getElementById('seconds').textContent = String(total % 60).padStart(2,'0');
}
updateBirthdayCountdown();
setInterval(updateBirthdayCountdown, 1000);


// A little romantic curtain-reveal when moving from the cover to the letter.
const pageOneSurprise = document.getElementById('pageOneSurprise');
if (pageOneSurprise) {
  pageOneSurprise.addEventListener('click', (event) => {
    event.preventDefault();
    const overlay = document.createElement('div');
    overlay.className = 'page-transition';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = '<div class="transition-wording">just for you, Nikitha<span>a little something from my heart ♡</span></div>';
    document.body.appendChild(overlay);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      const heartMarks = ['♡', '♥', '✧', '✿'];
      for (let i = 0; i < 18; i++) {
        const heart = document.createElement('span');
        heart.className = 'transition-heart';
        heart.textContent = heartMarks[i % heartMarks.length];
        heart.style.setProperty('--heart-x', ((Math.random() - .5) * 85) + 'vw');
        heart.style.setProperty('--heart-y', ((Math.random() - .5) * 75) + 'vh');
        heart.style.setProperty('--heart-delay', (Math.random() * .22) + 's');
        heart.style.setProperty('--heart-size', (14 + Math.random() * 20) + 'px');
        overlay.appendChild(heart);
      }
    }

    requestAnimationFrame(() => overlay.classList.add('active'));
    setTimeout(() => {
      document.getElementById('letter').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }, reduced ? 30 : 620);
    setTimeout(() => overlay.remove(), reduced ? 100 : 1550);
  });
}


// Tiny birthday visitor cameo: pauses the song for the greeting and resumes it afterward.
let visitorRunning = false;
function sendBirthdayVisitor() {
  if (visitorRunning) return;
  visitorRunning = true;

  const wasPlaying = song && !song.paused;
  if (wasPlaying) song.pause();

  const visitor = document.createElement('div');
  visitor.className = 'birthday-visitor';
  visitor.setAttribute('role', 'status');
  visitor.setAttribute('aria-label', 'A little birthday visitor says happy birthday to Nikitha');
  visitor.innerHTML = `
    <div class="visitor-speech">HAPPY BIRTHDAY,<br>NIKITHA! <span>♡</span></div>
    <svg class="visitor-body" viewBox="0 0 150 190" role="img" aria-label="A cheerful little yellow birthday helper">
      <ellipse cx="75" cy="178" rx="48" ry="8" fill="rgba(76,48,48,.13)"/>
      <path d="M35 73 Q30 35 54 23 Q75 9 96 23 Q120 37 115 75 L119 143 Q117 161 100 164 L49 164 Q31 160 31 143Z" fill="#f7cf42" stroke="#d6a92d" stroke-width="3"/>
      <path d="M37 108 Q75 95 113 108 L115 151 Q112 164 99 165 L50 165 Q35 162 33 150Z" fill="#3977a8" stroke="#245578" stroke-width="3"/>
      <path d="M48 108 L48 91 L101 91 L102 108" fill="none" stroke="#245578" stroke-width="5"/>
      <path d="M49 164 L48 177 M101 164 L102 177" stroke="#d6a92d" stroke-width="9" stroke-linecap="round"/>
      <path d="M48 177 L34 180 M102 177 L116 180" stroke="#33313a" stroke-width="8" stroke-linecap="round"/>
      <path d="M32 82 Q17 86 17 108" stroke="#d6a92d" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M116 82 Q132 72 135 54" stroke="#d6a92d" stroke-width="10" stroke-linecap="round" fill="none"/>
      <circle cx="75" cy="69" r="28" fill="#d8d9d7" stroke="#777d82" stroke-width="7"/>
      <circle cx="75" cy="69" r="20" fill="#fffdf6"/>
      <circle cx="75" cy="69" r="10" fill="#6d8b9a"/>
      <circle cx="78" cy="66" r="4" fill="#fff"/>
      <path d="M63 96 Q75 107 88 95" stroke="#694c37" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M51 119 L75 135 L99 119" fill="none" stroke="#245578" stroke-width="4"/>
      <path d="M62 139 L88 139" stroke="#f1d5a4" stroke-width="2"/>
      <path d="M75 18 L75 8" stroke="#d6a92d" stroke-width="4" stroke-linecap="round"/>
    </svg>
    <div class="visitor-wave">✦ &nbsp; ✧ &nbsp; ✦</div>
  `;
  document.body.appendChild(visitor);

  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 900 : 5600;
  window.setTimeout(() => {
    visitor.remove();
    visitorRunning = false;
    if (wasPlaying && song) {
      song.play().then(() => {
        musicLabel.textContent = 'Pause our song';
        musicToggle.setAttribute('aria-label', 'Pause music');
      }).catch(() => {
        musicLabel.textContent = 'Play our song';
        musicToggle.setAttribute('aria-label', 'Play music');
      });
    }
  }, duration);
}
