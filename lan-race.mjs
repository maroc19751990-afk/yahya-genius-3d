// LAN race client: lobby for 2-4 friends on the same Wi-Fi, synchronized start,
// state relay and standings. Works with lan-server.js (start-lan.cmd).

export const LAN_MAX_PLAYERS = 4;
export const LAN_LENGTHS = [4000, 8000, 16000];
export const LAN_SEND_INTERVAL_MS = 66; // ~15 updates per second

// Start-grid lateral position for each slot (meters from the road center).
export function lanSlotLateral(slot = 0) {
  return [-4.5, 4.5, -1.5, 1.5][slot] ?? 0;
}

// Predict where a remote car is now from its last state (v in m/s).
export function predictRemoteDistance(state, ageMs) {
  if (!state) return 0;
  const age = Math.min(500, Math.max(0, ageMs)) / 1000;
  return state.d + (state.v || 0) * age;
}

// Position of the local player: finishers by arrival order, then by distance; DNF last.
export function rankLanRacers(entries, finishOrder = []) {
  const order = new Map(finishOrder.map((id, index) => [id, index]));
  return [...entries].sort((a, b) => {
    const aDnf = Boolean(a.dnf), bDnf = Boolean(b.dnf);
    if (aDnf !== bDnf) return aDnf ? 1 : -1;
    const aDone = order.has(a.id) || a.finished, bDone = order.has(b.id) || b.finished;
    if (aDone && bDone) return (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99);
    if (aDone !== bDone) return aDone ? -1 : 1;
    return b.distance - a.distance;
  });
}

const STYLE = `
#lanLobby{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(3,8,15,.86);backdrop-filter:blur(4px);color:#fff;font-family:inherit}
#lanLobby[hidden]{display:none}
#lanLobby .lan-card{width:min(560px,94vw);max-height:92vh;overflow:auto;background:linear-gradient(160deg,#0f1c2e,#08111d);border:1px solid rgba(95,211,255,.35);border-radius:16px;padding:20px 22px;box-shadow:0 20px 60px rgba(0,0,0,.6)}
#lanLobby h2{margin:0 0 4px;font-size:24px}
#lanLobby .lan-sub{color:#9fb2cc;margin:0 0 14px;font-size:14px}
#lanLobby .lan-row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
#lanLobby label{display:flex;flex-direction:column;gap:4px;font-size:13px;color:#b8c6d8;flex:1;min-width:120px}
#lanLobby input,#lanLobby select{background:#0a1422;color:#fff;border:1px solid #2b3d57;border-radius:8px;padding:9px 10px;font:inherit}
#lanLobby button{border:0;border-radius:10px;padding:10px 16px;font:inherit;font-weight:700;cursor:pointer}
#lanLobby .lan-primary{background:linear-gradient(90deg,#38e1dc,#2bb3ff);color:#04121c}
#lanLobby .lan-go{background:linear-gradient(90deg,#ffd166,#ff8a3d);color:#1a0d00;font-size:17px}
#lanLobby .lan-secondary{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.25)}
#lanLobby button:disabled{opacity:.45;cursor:not-allowed}
#lanLobby .lan-status{margin:10px 0;padding:9px 12px;border-radius:8px;background:rgba(255,255,255,.06);font-size:14px;line-height:1.6}
#lanLobby .lan-status.err{background:rgba(255,60,70,.15);color:#ffb3b8}
#lanLobby ul{list-style:none;padding:0;margin:10px 0;display:grid;gap:8px}
#lanLobby li{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.05);border-radius:10px;padding:8px 10px}
#lanLobby .lan-num{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:900;color:#07111d;background:#fff;border:3px solid var(--c)}
#lanLobby .lan-host{margin-inline-start:auto;font-size:12px;color:#ffd166}
#lanLobby .lan-empty{opacity:.4;font-style:italic}
#lanCountdown{position:fixed;inset:0;z-index:35;display:grid;place-items:center;pointer-events:none;font-size:min(30vw,220px);font-weight:900;color:#fff;text-shadow:0 0 40px rgba(255,209,102,.8),0 6px 0 #000}
#lanCountdown[hidden]{display:none}
.lan-standings{margin-top:12px;text-align:start;display:grid;gap:6px}
.lan-standings div{display:flex;gap:10px;background:rgba(255,255,255,.07);border-radius:8px;padding:6px 10px}
.lan-standings .me{outline:2px solid #ffd166}
`;

function el(tag, attrs = {}, text = '') {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text) node.textContent = text;
  return node;
}

export function createLanRace(hooks) {
  const state = {
    socket: null,
    myId: null,
    room: 'YAHYA',
    hostId: null,
    phase: 'offline',
    length: 8000,
    players: [],
    remotes: new Map(),     // id -> { info, state, at, finished, dnf }
    finishOrder: [],
    racing: false,
    raceId: 0,
    mySlot: 0,
    lastSent: 0,
    countdownTimers: []
  };

  const style = el('style');
  style.textContent = STYLE;
  document.head.appendChild(style);
  const overlay = el('div', { id: 'lanLobby', hidden: '', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'lanTitle' });
  overlay.innerHTML = `
    <section class="lan-card">
      <h2 id="lanTitle">🌐 سباق الأصدقاء (LAN)</h2>
      <p class="lan-sub">2 حتى 4 لاعبين على نفس الويفي. كل واحد يحل اللعبة من العنوان اللي كيبان فنافذة start-lan.</p>
      <div class="lan-row">
        <label>سميتك<input id="lanName" maxlength="18" placeholder="مثلا: يحيى"></label>
        <label>رقم السيارة<input id="lanNumber" type="number" min="1" max="99" value="7"></label>
        <label>رمز الغرفة<input id="lanRoom" maxlength="16" value="YAHYA" dir="ltr"></label>
      </div>
      <div class="lan-row">
        <button class="lan-primary" id="lanJoin" type="button">دخول الغرفة</button>
        <button class="lan-secondary" id="lanLeave" type="button" hidden>خروج من الغرفة</button>
        <button class="lan-secondary" id="lanClose" type="button">رجوع للمرآب</button>
      </div>
      <div class="lan-status" id="lanStatus" aria-live="polite"></div>
      <ul id="lanPlayers"></ul>
      <div class="lan-row" id="lanHostRow" hidden>
        <label>طول السباق
          <select id="lanLength">${LAN_LENGTHS.map(length => `<option value="${length}">${length / 1000} كم</option>`).join('')}</select>
        </label>
        <button class="lan-go" id="lanStart" type="button" disabled>🏁 انطلاق للجميع</button>
      </div>
    </section>`;
  document.body.appendChild(overlay);
  const countdown = el('div', { id: 'lanCountdown', hidden: '', 'aria-live': 'assertive' });
  document.body.appendChild(countdown);

  const $ = id => overlay.querySelector(`#${id}`);
  const status = (text, error = false) => {
    $('lanStatus').textContent = text;
    $('lanStatus').classList.toggle('err', error);
  };

  $('lanJoin').addEventListener('click', connect);
  $('lanLeave').addEventListener('click', () => { send({ type: 'leave' }); state.socket?.close(); });
  $('lanClose').addEventListener('click', () => { overlay.hidden = true; });
  $('lanLength').addEventListener('change', event => send({ type: 'length', length: Number(event.target.value) }));
  $('lanStart').addEventListener('click', () => {
    if (state.phase === 'racing') send({ type: 'lobby' });
    else send({ type: 'start' });
  });
  overlay.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.code === 'Escape') overlay.hidden = true;
  });
  overlay.addEventListener('keyup', event => event.stopPropagation());

  function profile() {
    const base = hooks.getProfile();
    const name = $('lanName').value.trim().slice(0, 18) || base.name || 'لاعب';
    const number = Number($('lanNumber').value);
    return { ...base, name, number: Number.isInteger(number) && number >= 1 && number <= 99 ? number : base.number };
  }

  function send(payload) {
    if (state.socket?.readyState === WebSocket.OPEN) state.socket.send(JSON.stringify(payload));
  }

  function render() {
    const inRoom = Boolean(state.myId);
    $('lanJoin').hidden = inRoom;
    $('lanLeave').hidden = !inRoom;
    $('lanRoom').disabled = inRoom;
    const isHost = inRoom && state.hostId === state.myId;
    $('lanHostRow').hidden = !isHost;
    $('lanLength').value = String(state.length);
    $('lanLength').disabled = state.phase !== 'lobby';
    const stuckRace = isHost && state.phase === 'racing' && !state.racing;
    $('lanStart').textContent = stuckRace ? '⏹ رجوع الجميع للغرفة' : '🏁 انطلاق للجميع';
    $('lanStart').disabled = !isHost || (!stuckRace && (state.players.length < 2 || state.phase !== 'lobby'));
    const list = $('lanPlayers');
    list.replaceChildren();
    for (let slot = 0; slot < LAN_MAX_PLAYERS; slot++) {
      const player = state.players[slot];
      const item = el('li');
      if (!player) {
        item.className = 'lan-empty';
        item.textContent = `مكان ${slot + 1} · كيتسنّى صاحبك…`;
      } else {
        const badge = el('span', { class: 'lan-num', style: `--c:#${player.color.toString(16).padStart(6, '0')}` }, String(player.number));
        const name = el('strong', {}, player.name + (player.id === state.myId ? ' (أنت)' : ''));
        const car = el('span', { style: 'color:#9fb2cc;font-size:13px' }, hooks.carName(player.car));
        item.append(badge, name, car);
        if (player.id === state.hostId) item.append(el('span', { class: 'lan-host' }, '👑 المضيف'));
      }
      list.append(item);
    }
    if (inRoom && state.phase === 'lobby') {
      status(isHost
        ? state.players.length < 2 ? `أنت المضيف فالغرفة ${state.room}. تسنّى صاحبك يدخل بنفس الرمز.` : 'كلشي واجد؟ اختار طول السباق وبرك "انطلاق للجميع".'
        : `داخل الغرفة ${state.room}. المضيف هو اللي كيطلق السباق.`);
    } else if (inRoom && state.phase === 'racing' && !state.racing) {
      status('السباق دابا جاري… تسنّى حتى يسالي.');
    }
  }

  function connect() {
    if (state.socket && state.socket.readyState <= 1) return;
    let url;
    try {
      url = new URL('/race', location.href);
      url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    } catch {
      status('ما قدرتش نحسب عنوان السيرفر.', true);
      return;
    }
    status('كنتصل بسيرفر LAN…');
    const socket = new WebSocket(url);
    state.socket = socket;
    socket.addEventListener('open', () => {
      const me = profile();
      hooks.setProfile?.(me);
      send({ type: 'join', room: $('lanRoom').value.trim().toUpperCase() || 'YAHYA', name: me.name, number: me.number, car: me.car, color: me.color });
    });
    socket.addEventListener('message', event => {
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      handle(message);
    });
    socket.addEventListener('close', () => {
      const wasRacing = state.racing;
      Object.assign(state, { socket: null, myId: null, hostId: null, players: [], phase: 'offline' });
      render();
      if (wasRacing) hooks.message('⚠️ تقطع الاتصال بسيرفر LAN');
    });
    socket.addEventListener('error', () => {
      status('ما لقيتش سيرفر LAN. شغّل start-lan.cmd فالبيسي وحل اللعبة من العنوان اللي كيبان فيه (ماشي start-game).', true);
    });
  }

  function handle(message) {
    if (message.type === 'welcome') {
      state.myId = message.id;
      state.room = message.room;
    } else if (message.type === 'lobby') {
      state.hostId = message.hostId;
      state.phase = message.phase;
      state.length = message.length;
      state.players = message.players;
      render();
    } else if (message.type === 'error') {
      status(message.message, true);
    } else if (message.type === 'start') {
      beginRace(message);
    } else if (message.type === 'state') {
      const remote = state.remotes.get(message.id);
      if (remote) { remote.state = message.s; remote.at = performance.now(); }
    } else if (message.type === 'finish') {
      if (!state.finishOrder.includes(message.id) && !message.dnf) state.finishOrder.push(message.id);
      const remote = state.remotes.get(message.id);
      if (remote) {
        remote.finished = !message.dnf;
        remote.dnf = Boolean(message.dnf);
        if (state.racing) hooks.message(message.dnf ? `${remote.info.name} خرج من السباق` : `🏁 ${remote.info.name} وصل لخط النهاية!`);
      }
      hooks.standingsChanged?.();
    } else if (message.type === 'left') {
      const remote = state.remotes.get(message.id);
      if (remote) {
        remote.dnf = true;
        hooks.message(`${remote.info.name} خرج من الغرفة`);
        hooks.standingsChanged?.();
      }
    }
  }

  async function beginRace(message) {
    state.raceId = message.raceId;
    state.length = message.length;
    state.finishOrder = [];
    state.remotes.clear();
    for (const player of message.players) {
      if (player.id === state.myId) state.mySlot = player.slot;
      else state.remotes.set(player.id, { info: player, state: null, at: 0, finished: false, dnf: false });
    }
    overlay.hidden = true;
    for (const timer of state.countdownTimers) clearTimeout(timer);
    state.countdownTimers = [];
    const preparing = hooks.prepare?.(message).catch(() => {});
    const total = message.delayMs;
    countdown.hidden = false;
    countdown.textContent = '🏁';
    for (const n of [3, 2, 1]) {
      state.countdownTimers.push(setTimeout(() => { countdown.textContent = String(n); hooks.beep?.(n); }, total - n * 1000));
    }
    state.countdownTimers.push(setTimeout(async () => {
      await preparing;
      countdown.textContent = 'GO!';
      hooks.beep?.(0);
      state.racing = true;
      await hooks.start(message);
      setTimeout(() => { countdown.hidden = true; }, 800);
    }, total));
  }

  return {
    get myId() { return state.myId; },
    get mySlot() { return state.mySlot; },
    get racing() { return state.racing; },
    get playerCount() { return state.remotes.size + 1; },
    remotes: state.remotes,
    open() {
      const base = hooks.getProfile();
      if (!$('lanName').value) $('lanName').value = base.name || '';
      $('lanNumber').value = String(base.number || 7);
      overlay.hidden = false;
      render();
      if (!state.myId) status('دخل الغرفة بنفس الرمز مع صحابك (مثلا YAHYA).');
      if (state.myId) send({ type: 'profile', ...profile() });
    },
    close() { overlay.hidden = true; },
    sendState(s) {
      const now = performance.now();
      if (!state.racing || now - state.lastSent < LAN_SEND_INTERVAL_MS) return;
      state.lastSent = now;
      send({ type: 'state', s });
    },
    finish(time, dnf = false) {
      if (!state.racing) return;
      if (!dnf && !state.finishOrder.includes(state.myId)) state.finishOrder.push(state.myId);
      send({ type: 'finish', time, dnf });
      state.racing = false;
      hooks.standingsChanged?.();
    },
    // Position of the local player among the human racers.
    position(myDistance, iFinished) {
      const now = performance.now();
      const entries = [{ id: state.myId, distance: myDistance, finished: iFinished }];
      for (const [id, remote] of state.remotes) {
        entries.push({ id, distance: predictRemoteDistance(remote.state, now - remote.at), finished: remote.finished, dnf: remote.dnf });
      }
      return rankLanRacers(entries, state.finishOrder).findIndex(entry => entry.id === state.myId) + 1;
    },
    standings(myName, myDistance) {
      const now = performance.now();
      const entries = [{ id: state.myId, name: myName, distance: myDistance, finished: state.finishOrder.includes(state.myId), me: true }];
      for (const [id, remote] of state.remotes) {
        entries.push({ id, name: `#${remote.info.number} ${remote.info.name}`, distance: predictRemoteDistance(remote.state, now - remote.at),
          finished: remote.finished, dnf: remote.dnf });
      }
      return rankLanRacers(entries, state.finishOrder);
    },
    endRace() {
      state.racing = false;
      countdown.hidden = true;
      for (const timer of state.countdownTimers) clearTimeout(timer);
    }
  };
}
