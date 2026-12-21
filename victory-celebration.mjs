// Victory celebration at the end of a race: podium with gold/silver/bronze medals,
// a trophy for the winner, confetti and fireworks, and a synthesized victory fanfare.

export const MEDALS = [
  { rank: 1, label: 'ذهبية', definite: 'الذهبية', color: '#ffd23f', dark: '#b8860b', emoji: '🥇' },
  { rank: 2, label: 'فضية', definite: 'الفضية', color: '#e3e8ef', dark: '#8d99a8', emoji: '🥈' },
  { rank: 3, label: 'نحاسية', definite: 'النحاسية', color: '#e39a5b', dark: '#9a5a2a', emoji: '🥉' }
];

// standings: ordered racers [{ name, number, isPlayer }]. Returns the top three with medals.
export function buildPodium(standings = []) {
  return standings.slice(0, 3).map((racer, index) => ({ ...racer, medal: MEDALS[index] }));
}

// Headline for the celebration screen.
export function celebrationTitle(podium, playerPosition) {
  const winner = podium[0];
  if (!winner) return '🏁 انتهى السباق';
  if (winner.isPlayer) return `🏆 مبروك يا بطل! ${winner.name} هو الفائز`;
  if (playerPosition >= 2 && playerPosition <= 3) {
    return `🏆 الفائز: ${winner.name} · وأنت ربحت الميدالية ${MEDALS[playerPosition - 1].definite}!`;
  }
  return `🏆 الفائز: ${winner.name}`;
}

const STYLE = `
#victoryCelebration{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;color:#fff;font-family:inherit;
  background:radial-gradient(ellipse at 50% 20%,#2a2150 0%,#0b0a1d 55%,#030308 100%);opacity:0;transition:opacity .7s}
#victoryCelebration.show{opacity:1}
#victoryCelebration canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#victoryCelebration .vc-beam{position:absolute;top:-10%;width:22vw;height:120%;background:linear-gradient(180deg,rgba(255,230,150,.28),rgba(255,230,150,0));transform-origin:50% 0;filter:blur(6px);pointer-events:none}
#victoryCelebration .vc-beam.l{left:18%;animation:vcSweepL 5s ease-in-out infinite alternate}
#victoryCelebration .vc-beam.r{right:18%;animation:vcSweepR 5s ease-in-out infinite alternate}
#victoryCelebration .vc-title{position:relative;z-index:2;font-size:clamp(22px,3.6vw,40px);font-weight:900;text-align:center;padding:0 4vw;text-shadow:0 0 18px rgba(255,200,60,.7),0 3px 0 #000;opacity:0;transform:translateY(-20px);transition:all .8s .3s}
#victoryCelebration.show .vc-title{opacity:1;transform:none}
#victoryCelebration .vc-sub{position:relative;z-index:2;color:#ffd166;letter-spacing:.35em;font-size:13px;margin-bottom:6px;direction:ltr}
#victoryCelebration .vc-trophy{position:relative;z-index:2;width:min(24vw,170px);margin:6px 0 -6px;transform:translateY(60px) scale(.6);opacity:0;transition:transform 1.4s cubic-bezier(.2,1.3,.4,1) .6s,opacity .6s .6s;filter:drop-shadow(0 0 26px rgba(255,210,63,.75))}
#victoryCelebration.show .vc-trophy{transform:none;opacity:1}
#victoryCelebration .vc-trophy .shine{animation:vcShine 2.4s ease-in-out infinite}
#victoryCelebration .vc-podium{position:relative;z-index:2;display:flex;align-items:flex-end;gap:min(2vw,14px);margin-top:10px}
#victoryCelebration .vc-place{display:flex;flex-direction:column;align-items:center;width:min(26vw,170px)}
#victoryCelebration .vc-medal{width:58px;height:84px;opacity:0;transform:translateY(-90px) rotate(-20deg)}
#victoryCelebration.show .vc-medal{animation:vcDrop .9s cubic-bezier(.3,1.5,.5,1) forwards}
#victoryCelebration .vc-name{margin:6px 0 4px;font-weight:800;font-size:clamp(14px,1.8vw,19px);text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#victoryCelebration .vc-name.me{color:#ffd166}
#victoryCelebration .vc-block{width:100%;border-radius:10px 10px 0 0;display:grid;place-items:center;font-size:clamp(30px,5vw,54px);font-weight:900;color:rgba(0,0,0,.55);
  background:linear-gradient(180deg,var(--c),var(--d));box-shadow:inset 0 3px 0 rgba(255,255,255,.45),0 10px 30px rgba(0,0,0,.5);transform:scaleY(0);transform-origin:bottom}
#victoryCelebration.show .vc-block{animation:vcRise .8s cubic-bezier(.2,1.2,.4,1) forwards}
#victoryCelebration .vc-actions{position:relative;z-index:2;margin-top:18px;display:flex;gap:10px}
#victoryCelebration .vc-actions button{border:0;border-radius:12px;padding:11px 22px;font:inherit;font-weight:800;cursor:pointer;background:linear-gradient(90deg,#ffd166,#ff8a3d);color:#1a0d00}
@keyframes vcSweepL{from{transform:rotate(18deg)}to{transform:rotate(-12deg)}}
@keyframes vcSweepR{from{transform:rotate(-18deg)}to{transform:rotate(12deg)}}
@keyframes vcShine{0%,100%{opacity:.15}50%{opacity:.75}}
@keyframes vcDrop{to{opacity:1;transform:none}}
@keyframes vcRise{to{transform:scaleY(1)}}
@media (prefers-reduced-motion:reduce){#victoryCelebration *{animation:none!important;transition:none!important;opacity:1!important;transform:none!important}}
`;

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function trophySvg() {
  return `<svg class="vc-trophy" viewBox="0 0 120 150" aria-hidden="true">
    <defs><linearGradient id="vcGold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8860b"/><stop offset=".45" stop-color="#ffe680"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#a6740a"/></linearGradient></defs>
    <path d="M26 18 h68 v20 q0 40 -34 50 q-34 -10 -34 -50z" fill="url(#vcGold)"/>
    <path d="M26 28 q-20 0 -20 18 q0 20 26 26 M94 28 q20 0 20 18 q0 20 -26 26" stroke="url(#vcGold)" stroke-width="7" fill="none"/>
    <rect x="53" y="86" width="14" height="22" fill="url(#vcGold)"/>
    <path d="M36 108 h48 l6 14 h-60z" fill="url(#vcGold)"/>
    <rect x="28" y="122" width="64" height="20" rx="3" fill="#3b2a12"/>
    <rect x="40" y="127" width="40" height="10" rx="2" fill="#ffd23f"/>
    <path class="shine" d="M40 24 q4 34 16 52" stroke="#fffbe6" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M60 36 l4 9 l10 1 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 l10 -1z" fill="#fff6c8"/>
  </svg>`;
}

function medalSvg(medal) {
  return `<svg class="vc-medal" viewBox="0 0 60 88" aria-label="ميدالية ${medal.label}">
    <path d="M14 0 h12 l8 30 h-12z" fill="#c8102e"/><path d="M34 0 h12 l-8 30 h-12z" fill="#1765d1"/>
    <circle cx="30" cy="58" r="24" fill="${medal.dark}"/>
    <circle cx="30" cy="58" r="19" fill="${medal.color}"/>
    <circle cx="30" cy="58" r="19" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>
    <text x="30" y="66" text-anchor="middle" font-size="22" font-weight="900" fill="${medal.dark}">${medal.rank}</text>
    <path d="M18 46 q6 -6 14 -6" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

// Confetti + fireworks on a canvas.
function startParticles(canvas) {
  const context = canvas.getContext('2d');
  if (!context) return () => {};
  const colors = ['#ffd23f', '#ff4d6d', '#38e1dc', '#7c5cff', '#ffffff', '#3ddc84'];
  const particles = [];
  let running = true;
  const resize = () => {
    canvas.width = canvas.clientWidth * (window.devicePixelRatio || 1);
    canvas.height = canvas.clientHeight * (window.devicePixelRatio || 1);
  };
  resize();
  window.addEventListener('resize', resize);
  const addConfetti = count => {
    for (let i = 0; i < count; i++) {
      particles.push({ kind: 'confetti', x: Math.random() * canvas.width, y: -20 - Math.random() * canvas.height * 0.3,
        vx: (Math.random() - 0.5) * 2, vy: 2 + Math.random() * 3, size: 6 + Math.random() * 8, spin: Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)], life: 1 });
    }
  };
  const firework = () => {
    const x = canvas.width * (0.15 + Math.random() * 0.7);
    const y = canvas.height * (0.12 + Math.random() * 0.3);
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * Math.PI * 2;
      const speed = 2 + Math.random() * 4;
      particles.push({ kind: 'spark', x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, color, life: 1, size: 2.5 });
    }
  };
  addConfetti(160);
  const fireworkTimer = setInterval(() => { if (running) firework(); }, 650);
  const confettiTimer = setInterval(() => { if (running) addConfetti(30); }, 900);
  let last = performance.now();
  const frame = now => {
    if (!running) return;
    const dt = Math.min(3, (now - last) / 16.7);
    last = now;
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'confetti') {
        p.spin += 0.1 * dt;
        p.vx += Math.sin(p.spin) * 0.05;
        context.save();
        context.translate(p.x, p.y);
        context.rotate(p.spin);
        context.fillStyle = p.color;
        context.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        context.restore();
        if (p.y > canvas.height + 20) particles.splice(i, 1);
      } else {
        p.vy += 0.05 * dt;
        p.life -= 0.016 * dt;
        context.globalAlpha = Math.max(0, p.life);
        context.fillStyle = p.color;
        context.beginPath();
        context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = 1;
        if (p.life <= 0) particles.splice(i, 1);
      }
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return () => {
    running = false;
    clearInterval(fireworkTimer);
    clearInterval(confettiTimer);
    window.removeEventListener('resize', resize);
  };
}

// Victory fanfare: brass-like chords + melody + drums, then a looping anthem.
// Plays through the game's music bus when given, so the game's volume/mute apply.
export const FANFARE_NOTES = [
  // [beat, midi, length in beats]
  [0, 67, 0.5], [0.5, 67, 0.5], [1, 67, 0.5], [1.5, 72, 1.5], [3, 76, 1], [4, 79, 2],
  [6, 76, 0.75], [6.75, 79, 0.25], [7, 84, 3]
];
const ANTHEM_NOTES = [[0, 72, 1], [1, 76, 1], [2, 79, 1], [3, 77, 1], [4, 76, 1], [5, 74, 1], [6, 72, 2]];
const midiToHz = midi => 440 * 2 ** ((midi - 69) / 12);

function startFanfare(context, destination) {
  if (!context || !destination) return () => {};
  if (context.state === 'suspended') context.resume().catch(() => {});
  const bus = context.createGain();
  bus.gain.value = 0.9;
  bus.connect(destination);
  const beat = 0.32;
  let stopped = false;
  const brass = (time, midi, length, volume = 0.16) => {
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, time);
    filter.frequency.linearRampToValueAtTime(2600, time + 0.08);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.04);
    gain.gain.setValueAtTime(volume * 0.8, time + length * beat * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + length * beat + 0.12);
    filter.connect(gain).connect(bus);
    for (const detune of [-7, 7]) {
      const osc = context.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = midiToHz(midi);
      osc.detune.value = detune;
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + length * beat + 0.15);
    }
  };
  const drum = (time, low = true) => {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.frequency.setValueAtTime(low ? 110 : 220, time);
    osc.frequency.exponentialRampToValueAtTime(low ? 45 : 90, time + 0.15);
    gain.gain.setValueAtTime(low ? 0.5 : 0.25, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
    osc.connect(gain).connect(bus);
    osc.start(time);
    osc.stop(time + 0.24);
  };
  const start = context.currentTime + 0.05;
  for (const [at, midi, length] of FANFARE_NOTES) {
    brass(start + at * beat, midi, length, 0.17);
    brass(start + at * beat, midi - 12, length, 0.08);
  }
  for (let i = 0; i < 10; i++) drum(start + i * beat, i % 2 === 0);
  [[3, [60, 64, 67]], [7, [60, 64, 67, 72]]].forEach(([at, chord]) => chord.forEach(note => brass(start + at * beat, note, 3, 0.07)));
  let loopStart = start + 10 * beat;
  const scheduleLoop = () => {
    if (stopped) return;
    for (const [at, midi, length] of ANTHEM_NOTES) brass(loopStart + at * beat, midi, length, 0.1);
    for (let i = 0; i < 8; i++) drum(loopStart + i * beat, i % 2 === 0);
    loopStart += 8 * beat;
    timer = setTimeout(scheduleLoop, 8 * beat * 1000 - 120);
  };
  let timer = setTimeout(scheduleLoop, Math.max(0, (loopStart - context.currentTime) * 1000 - 120));
  return () => {
    stopped = true;
    clearTimeout(timer);
    bus.gain.setTargetAtTime(0.0001, context.currentTime, 0.25);
    setTimeout(() => bus.disconnect(), 1500);
  };
}

// Shows the celebration; resolves when the player closes it (or after autoCloseMs).
export function playVictoryCelebration({
  standings = [], playerPosition = 0, subtitle = 'YAHYA GRAND PRIX', audioContext = null, musicDestination = null, autoCloseMs = 15000
} = {}) {
  if (typeof document === 'undefined') return Promise.resolve();
  document.getElementById('victoryCelebration')?.remove();
  if (!document.getElementById('victoryCelebrationStyle')) {
    const style = document.createElement('style');
    style.id = 'victoryCelebrationStyle';
    style.textContent = STYLE;
    document.head.appendChild(style);
  }
  const podium = buildPodium(standings);
  const order = [podium[1], podium[0], podium[2]];
  const heights = { 1: 150, 2: 110, 3: 80 };
  const root = document.createElement('div');
  root.id = 'victoryCelebration';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'احتفال الفائز');
  root.innerHTML = `
    <canvas></canvas><div class="vc-beam l"></div><div class="vc-beam r"></div>
    <div class="vc-sub">${escapeHtml(subtitle)}</div>
    <div class="vc-title">${escapeHtml(celebrationTitle(podium, playerPosition))}</div>
    ${trophySvg()}
    <div class="vc-podium">${order.map(place => !place ? '<div class="vc-place"></div>' : `
      <div class="vc-place">
        <div class="vc-medal-wrap" style="--delay:${place.medal.rank}">${medalSvg(place.medal)}</div>
        <div class="vc-name ${place.isPlayer ? 'me' : ''}">${place.number ? `#${escapeHtml(place.number)} ` : ''}${escapeHtml(place.name)}${place.isPlayer ? ' (أنت)' : ''}</div>
        <div class="vc-block" style="--c:${place.medal.color};--d:${place.medal.dark};height:${heights[place.medal.rank]}px;animation-delay:${0.9 + (3 - place.medal.rank) * 0.25}s">${place.medal.rank}</div>
      </div>`).join('')}</div>
    <div class="vc-actions"><button type="button">متابعة ←</button></div>`;
  root.querySelectorAll('.vc-medal').forEach((medal, index) => {
    const rank = order.filter(Boolean)[index]?.medal.rank || 1;
    medal.style.animationDelay = `${1.6 + (3 - rank) * 0.35}s`;
  });
  document.body.appendChild(root);
  const stopParticles = startParticles(root.querySelector('canvas'));
  const stopMusic = startFanfare(audioContext, musicDestination);
  requestAnimationFrame(() => root.classList.add('show'));

  return new Promise(resolve => {
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey, true);
      stopMusic();
      root.classList.remove('show');
      setTimeout(() => { stopParticles(); root.remove(); resolve(); }, 700);
    };
    const onKey = event => {
      if (['Escape', 'Enter', 'Space'].includes(event.code)) { event.preventDefault(); event.stopPropagation(); close(); }
    };
    const timer = setTimeout(close, autoCloseMs);
    window.addEventListener('keydown', onKey, true);
    root.querySelector('.vc-actions button').addEventListener('click', close);
    root.querySelector('.vc-actions button').focus();
  });
}
