// Focus room: a cinematic pre-race scene. A sixty-year-old former champion coaches the
// driver in English (browser speech, works offline) with clear, slow Arabic subtitles.

export const RIVAL_NUMBER = 8;
export const RIVAL_TEAM = 'VORTEX MOTORS';
export const PLAYER_TEAM = 'YAHYA GENIUS RACING';
export const COACH_TITLE_YEAR = 1989;

// Comfortable reading pace: ~11 Arabic characters per second, never under 5 s.
export function subtitleDurationMs(arabicText = '') {
  return Math.max(5000, 1600 + String(arabicText).length * 90);
}

const LATIN_NAMES = {
  'يحيى': 'Yahya', 'يحيا': 'Yahya', 'محمد': 'Mohamed', 'منير': 'Mounir', 'أحمد': 'Ahmed', 'ياسين': 'Yassine', 'آدم': 'Adam', 'عمر': 'Omar', 'علي': 'Ali', 'يوسف': 'Youssef',
  'مريم': 'Maryam', 'فاطمة': 'Fatima', 'سارة': 'Sara', 'خديجة': 'Khadija', 'ليلى': 'Leila', 'آية': 'Aya', 'هبة': 'Hiba', 'نور': 'Nour', 'زينب': 'Zineb', 'سلمى': 'Salma', 'إيمان': 'Imane', 'هاجر': 'Hajar', 'ياسمين': 'Yasmine', 'لينا': 'Lina', 'رانيا': 'Rania'
};

export const DRIVER_GENDERS = ['male', 'female'];

// English speech cannot read Arabic letters, so the coach says a Latin form (or "Champ").
export function spokenName(name = '') {
  const clean = String(name).trim();
  if (!clean) return 'Champ';
  if (/^[A-Za-z][A-Za-z .'-]*$/.test(clean)) return clean;
  return LATIN_NAMES[clean] || 'Champ';
}

// intensity 1..5 drives voice speed/pitch, music tempo and camera energy.
// gender: 'male' (متسابق) or 'female' (متسابقة) — the Arabic lines change to the matching grammatical form.
export function buildFocusDialogue({ name = '', number = 7, includeRival = true, gender = 'male' } = {}) {
  const f = gender === 'female';
  const g = (male, female) => (f ? female : male);
  const arName = String(name).trim() || g('يا بطل', 'يا بطلة');
  const enName = spokenName(name);
  const year = COACH_TITLE_YEAR;
  const lines = [
    { who: 'coach', intensity: 2, shout: true, en: `${enName}! Look at me, right now.`, fr: `${enName} ! Regarde-moi bien.`, ar: `${arName}! ${g('انظر إليّ جيدًا.', 'انظري إليّ جيدًا.')}` },
    { who: 'coach', intensity: 2, act: 'trophy', en: `I won this title in ${year}. I know exactly what you feel right now.`, fr: `J'ai gagné ce titre en ${year}. Je sais exactement ce que tu ressens.`, ar: `فزت بهذا اللقب سنة ${year}، وأعرف تمامًا ما ${g('تشعر', 'تشعرين')} به الآن.` },
    { who: 'coach', intensity: 4, shout: true, act: 'point', en: 'You remind me of my youth! The same fire in your eyes!', fr: `Tu me rappelles ma jeunesse ! Le même feu dans les yeux !`, ar: g('أنت تذكّرني بشبابي! نفس النار في عينيك!', 'أنتِ تذكّرينني بشبابي! نفس النار في عينيكِ!') },
    { who: 'coach', intensity: 3, en: 'Three years of training. Every early morning. Every crash. It was all for today.', fr: `Trois ans d'entraînement. Chaque matin à l'aube. Chaque accident. Tout ça pour aujourd'hui.`, ar: 'ثلاث سنوات من التدريب. كل صباح باكر، وكل حادث… كل ذلك كان من أجل هذا اليوم.' },
    { who: 'coach', intensity: 4, shout: true, act: 'point', en: 'This is your chance. The company chose you to be the champion!', fr: g(`C'est ta chance. L'entreprise t'a choisi pour être le champion !`, `C'est ta chance. L'entreprise t'a choisie pour être la championne !`), ar: g('هذه فرصتك. الشركة اختارتك لتكون البطل!', 'هذه فرصتكِ. الشركة اختارتكِ لتكوني البطلة!') },
    { who: 'driver', intensity: 2, act: 'glint', en: "I know, coach. I won't let you down.", fr: `Je sais, coach. Je ne te décevrai pas.`, ar: 'أعرف أيها المدرب. لن أخذلك.' },
    { who: 'coach', intensity: 4, rival: true, act: 'red', en: `Listen to me. Rival number ${RIVAL_NUMBER}. He represents the rival company.`, fr: `Écoute-moi bien. Le rival numéro ${RIVAL_NUMBER}. Il représente l'entreprise concurrente.`, ar: `${g('اسمعني', 'اسمعيني')} جيدًا. المنافس رقم ${RIVAL_NUMBER}، إنه ممثل الشركة المنافسة.` },
    { who: 'coach', intensity: 3, rival: true, act: 'red', en: "He's fast, he doesn't play fair, and he thinks this race is already his.", fr: `Il est rapide, il ne joue pas franc jeu, et il croit que cette course est déjà à lui.`, ar: 'إنه سريع، ولا يلعب بشرف، ويظن أن هذا السباق محسوم له.' },
    { who: 'coach', intensity: 4, shout: true, rival: true, act: 'point', en: `Focus on number ${RIVAL_NUMBER}. Stay on his tail, and in the last corner… you take him!`, fr: `Concentre-toi sur le numéro ${RIVAL_NUMBER}. Reste dans sa roue, et au dernier virage… tu le passes !`, ar: g(`ركّز مع رقم ${RIVAL_NUMBER}. ابقَ خلفه مباشرة، وفي آخر منعطف… تتجاوزه!`, `ركّزي مع رقم ${RIVAL_NUMBER}. ابقَي خلفه مباشرة، وفي آخر منعطف… تتجاوزينه!`) },
    { who: 'driver', intensity: 3, rival: true, act: 'mind', en: "I've already calculated his braking points. He won't see me coming.", fr: `J'ai déjà calculé ses points de freinage. Il ne me verra pas venir.`, ar: `لقد حسبت نقاط فرملته مسبقًا. لن يراني وأنا ${g('قادم', 'قادمة')}.` },
    { who: 'coach', intensity: 4, en: `Car number ${number} is ready. The whole team believes in you. The crowd is waiting!`, fr: `La voiture numéro ${number} est prête. Toute l'équipe croit en toi. Le public t'attend !`, ar: `السيارة رقم ${number} جاهزة. ${g('الفريق كله يؤمن بك، والجمهور ينتظرك!', 'الفريق كله يؤمن بكِ، والجمهور ينتظركِ!')}` },
    { who: 'coach', intensity: 5, shout: true, act: 'point', en: 'You must win this race! Do you hear me?', fr: `Tu dois gagner cette course ! Tu m'entends ?`, ar: g('يجب أن تفوز بهذا السباق! هل تسمعني؟', 'يجب أن تفوزي بهذا السباق! هل تسمعينني؟') },
    { who: 'coach', intensity: 5, shout: true, en: "Who's going to win today?", fr: `Qui va gagner aujourd'hui ?`, ar: 'من سيفوز اليوم؟' },
    { who: 'driver', intensity: 5, shout: true, act: 'fist', en: 'I am!', fr: `Moi !`, ar: 'أنا!' },
    { who: 'coach', intensity: 5, shout: true, act: 'flash', en: 'Then go out there and make history! GO!', fr: `Alors vas-y et entre dans l'histoire ! VAS-Y !`, ar: g('إذن اخرج إلى هناك واصنع التاريخ! انطلق!', 'إذن اخرجي إلى هناك واصنعي التاريخ! انطلقي!') }
  ];
  // id: the line's place in the full script, used to find its recorded Arabic audio.
  lines.forEach((line, index) => { line.id = index; });
  return includeRival ? lines : lines.filter(line => !line.rival);
}

const STYLE = `
#focusRoom{position:fixed;inset:0;z-index:40;background:#000;overflow:hidden;font-family:inherit;color:#fff;opacity:0;transition:opacity 1.2s}
#focusRoom.show{opacity:1}
#focusRoom .fr-stage{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity 1.6s}
#focusRoom.rolling .fr-stage{opacity:1}
#focusRoom .fr-shaker{position:absolute;inset:0}
#focusRoom.shake .fr-shaker{animation:frShake .18s linear infinite}
#focusRoom .fr-cam{position:absolute;inset:0;transition:transform 2.2s cubic-bezier(.45,.05,.2,1);transform:scale(1.04);transform-origin:50% 50%}
#focusRoom.fast .fr-cam{transition-duration:1.1s}
#focusRoom .fr-drift{position:absolute;inset:0;animation:frDrift 18s ease-in-out infinite alternate}
#focusRoom svg{width:100%;height:100%;display:block}
#focusRoom .fr-vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,transparent 42%,rgba(0,0,0,.8) 100%)}
#focusRoom .fr-grade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,90,120,.16),rgba(255,140,40,.12));mix-blend-mode:overlay}
#focusRoom .fr-red{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,rgba(255,30,40,.0),rgba(255,20,30,.38));opacity:0;transition:opacity .8s}
#focusRoom.red .fr-red{opacity:1;animation:frRed 1.4s ease-in-out infinite alternate}
#focusRoom .fr-flash{position:absolute;inset:0;pointer-events:none;background:#fff;opacity:0}
#focusRoom.flash .fr-flash{animation:frFlash 1.2s ease-out}
#focusRoom .fr-grain{position:absolute;inset:-50%;pointer-events:none;opacity:.09;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");animation:frGrain .5s steps(4) infinite}
#focusRoom .fr-bar{position:absolute;left:0;right:0;height:13vh;min-height:64px;background:#000;z-index:3;transition:transform 1.4s cubic-bezier(.6,0,.2,1)}
#focusRoom .fr-bar.top{top:0;transform:translateY(-100%)}
#focusRoom .fr-bar.bottom{bottom:0;transform:translateY(100%)}
#focusRoom.rolling .fr-bar{transform:none}
#focusRoom .fr-title{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;opacity:0;transition:opacity 1.2s;pointer-events:none}
#focusRoom .fr-title.on{opacity:1}
#focusRoom .fr-title small{letter-spacing:.5em;color:#ffd166;font-size:13px;direction:ltr}
#focusRoom .fr-title strong{font-size:clamp(28px,5vw,54px);margin:12px 0 6px;letter-spacing:.04em}
#focusRoom .fr-title span{color:#b8c6d8;font-size:clamp(15px,1.8vw,20px)}
#focusRoom .fr-title em{display:block;margin-top:18px;font-style:normal;color:#ff6b6b;letter-spacing:.3em;font-size:12px;direction:ltr}
#focusRoom .fr-subs{position:absolute;left:0;right:0;bottom:2.2vh;z-index:4;text-align:center;padding:0 4vw}
#focusRoom .fr-en{font-size:clamp(13px,1.3vw,16px);color:#c9d4e3;direction:ltr;margin-bottom:6px;min-height:20px;font-style:italic;transition:opacity .45s}
#focusRoom .fr-ar{display:inline-block;direction:rtl;font-size:clamp(21px,2.9vw,33px);line-height:1.55;font-weight:700;color:#fff;background:rgba(0,0,0,.55);padding:4px 20px;border-radius:6px;text-shadow:0 2px 4px #000,0 0 2px #000;transition:opacity .45s,transform .45s}
#focusRoom .fr-ar.shout{font-size:clamp(26px,3.8vw,42px);color:#fff4d6;text-shadow:0 0 14px rgba(255,180,60,.75),0 2px 4px #000;animation:frPunch .5s ease-out}
#focusRoom .fade{opacity:0!important}
#focusRoom .fr-who{color:#ffd166;margin-inline-end:8px}
#focusRoom .fr-actions{position:absolute;top:calc(13vh + 12px);right:16px;direction:rtl;z-index:6;display:flex;gap:8px;opacity:.55;transition:opacity .3s}
#focusRoom .fr-actions:hover{opacity:1}
#focusRoom .fr-actions button{background:rgba(0,0,0,.45);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:6px;padding:6px 14px;font:inherit;font-size:14px;cursor:pointer}
#focusRoom .fr-scene-tag{position:absolute;top:calc(13vh + 18px);left:18px;z-index:6;font-size:11px;letter-spacing:.3em;color:#ffd166;opacity:.7;direction:ltr}
#focusRoom .breathe{animation:frBreathe 3.8s ease-in-out infinite}
#focusRoom .head{transform-box:view-box}
#focusRoom .speaking .head{animation:frNod 2.6s ease-in-out infinite}
#focusRoom .eye{transform-box:fill-box;transform-origin:center;animation:frBlink 5.2s infinite}
#focusRoom #frDriver .eye{animation-delay:1.7s}
#focusRoom .mouth{transform-box:fill-box;transform-origin:50% 30%;transform:scaleY(.12)}
#focusRoom .speaking .mouth{animation:frTalk .19s ease-in-out infinite alternate}
#focusRoom.shout-on .speaking .mouth{animation-duration:.14s}
#focusRoom .coach-arm{transform-box:view-box;transform-origin:376px 270px;transition:transform .9s cubic-bezier(.3,.1,.2,1)}
#focusRoom .speaking .coach-arm{animation:frGesture 2.2s ease-in-out infinite}
#focusRoom.point .coach-arm{animation:none!important;transform:rotate(-78deg)}
#focusRoom .driver-arm{transform-box:view-box;transform-origin:700px 272px;transition:transform .5s cubic-bezier(.2,1.4,.4,1)}
#focusRoom.fist .driver-arm{transform:rotate(-158deg)}
#focusRoom .person{transition:opacity 1.2s}
#focusRoom .person.listening{opacity:.62}
#focusRoom .glint{opacity:0;transform-box:fill-box;transform-origin:center}
#focusRoom.glint-on .glint{animation:frGlint 1.8s ease-in-out infinite}
#focusRoom .mind{opacity:0;transition:opacity 1s}
#focusRoom.mind-on .mind{opacity:1}
#focusRoom .mind .route{stroke-dasharray:420;stroke-dashoffset:420}
#focusRoom.mind-on .mind .route{animation:frRoute 3.2s ease-out forwards}
#focusRoom .trophy-light{opacity:.25;transition:opacity 1s}
#focusRoom.trophy .trophy-light{opacity:1}
#focusRoom .zip{stroke-dasharray:130;stroke-dashoffset:130;animation:frZip 2s 2.2s ease-out forwards}
#focusRoom .bulb{animation:frBulb 2.8s ease-in-out infinite alternate}
#focusRoom .dust{animation:frDust 14s linear infinite}
#focusRoom .beam{animation:frBeam 6s ease-in-out infinite alternate}
@keyframes frDrift{from{transform:translate(0,0) scale(1)}to{transform:translate(-1.2%,-.6%) scale(1.03)}}
@keyframes frGrain{0%{transform:translate(0,0)}25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(-2%,-1%)}}
@keyframes frShake{0%{transform:translate(0,0)}25%{transform:translate(-3px,2px)}50%{transform:translate(2px,-2px)}75%{transform:translate(-2px,-1px)}}
@keyframes frBreathe{50%{transform:translateY(-2px)}}
@keyframes frNod{0%,100%{transform:rotate(0)}30%{transform:rotate(-2.5deg)}60%{transform:rotate(1.8deg)}}
@keyframes frBlink{0%,93%,100%{transform:scaleY(1)}95.5%{transform:scaleY(.08)}}
@keyframes frTalk{from{transform:scaleY(.15)}to{transform:scaleY(1)}}
@keyframes frGesture{0%,100%{transform:rotate(0)}35%{transform:rotate(-26deg)}65%{transform:rotate(-12deg)}}
@keyframes frGlint{0%,100%{opacity:0;transform:scale(.3) rotate(0)}45%{opacity:1;transform:scale(1.1) rotate(45deg)}}
@keyframes frRoute{to{stroke-dashoffset:0}}
@keyframes frZip{to{stroke-dashoffset:0}}
@keyframes frBulb{to{opacity:.55}}
@keyframes frDust{from{transform:translateY(0)}to{transform:translateY(-420px)}}
@keyframes frBeam{to{opacity:.55}}
@keyframes frRed{to{opacity:.55}}
@keyframes frFlash{0%{opacity:0}12%{opacity:.85}100%{opacity:0}}
@keyframes frPunch{0%{transform:scale(1.35)}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){#focusRoom *{animation:none!important;transition:none!important}}
`;

function escapeXml(text) {
  return String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// One realistic face. cx/cy = point between the eyes.
function face({ id, cx, cy, skin, skinLight, skinDark, lip, iris, brow, kind }) {
  const old = kind === 'coach';
  const female = kind === 'driverF';
  const eyes = [-1, 1].map(side => {
    const ex = cx + side * 13.5;
    // the driver's lids sit lower: a focused, calculating look
    const lidDrop = old ? 0.4 : 1.6;
    const browLift = !old && side === 1 ? -2.2 : 0;
    return `
      <path d="M${ex - 10} ${cy - 1} q${10 * side > 0 ? 10 : 10} -4 20 0" stroke="${skinDark}" stroke-opacity=".35" stroke-width="5" fill="none"/>
      <g class="eye">
        <path d="M${ex - 8.5} ${cy} C${ex - 5} ${cy - 5.2} ${ex + 5} ${cy - 5.2} ${ex + 8.5} ${cy} C${ex + 5} ${cy + 4.2} ${ex - 5} ${cy + 4.2} ${ex - 8.5} ${cy} Z" fill="#f3eee6"/>
        <circle cx="${ex + side * 0.6}" cy="${cy - 0.2}" r="3.9" fill="${iris}"/>
        <circle cx="${ex + side * 0.6}" cy="${cy - 0.2}" r="3.9" fill="none" stroke="#000" stroke-opacity=".45" stroke-width=".8"/>
        ${old ? '' : `<circle cx="${ex + side * 0.6}" cy="${cy - 0.2}" r="2.7" fill="none" stroke="#e0a440" stroke-opacity=".55" stroke-width=".9"/>`}
        <circle cx="${ex + side * 0.6}" cy="${cy - 0.2}" r="1.8" fill="#070707"/>
        <circle cx="${ex - 0.8}" cy="${cy - 1.6}" r="1.15" fill="#fff"/>
        <circle cx="${ex + 1.8}" cy="${cy + 1}" r=".5" fill="#fff" opacity=".8"/>
        <path d="M${ex - 9} ${cy + 0.2} C${ex - 5} ${cy - 5.6 + lidDrop} ${ex + 5} ${cy - 5.6 + lidDrop} ${ex + 9} ${cy + 0.2} L${ex + 9} ${cy - 7} L${ex - 9} ${cy - 7} Z" fill="${skin}"/>
        <path d="M${ex - 9} ${cy + 0.2} C${ex - 5} ${cy - 5.6 + lidDrop} ${ex + 5} ${cy - 5.6 + lidDrop} ${ex + 9} ${cy + 0.2}" stroke="#24150e" stroke-width="${female ? 2.4 : 2}" fill="none" stroke-linecap="round"/>
        ${female ? `<path d="M${ex + side * 8.6} ${cy - 0.6} l${side * 3.4} -3 M${ex + side * 6} ${cy - 3} l${side * 2.6} -3.4 M${ex + side * 3} ${cy - 4.2} l${side * 1.4} -3.4" stroke="#120a06" stroke-width="1.3" stroke-linecap="round"/>` : ''}
      </g>
      <path d="M${ex - 6} ${cy + 5} q6 ${old ? 4 : 2.5} 12 0" stroke="${skinDark}" stroke-opacity="${old ? '.7' : '.35'}" stroke-width="1.1" fill="none"/>
      ${old ? `<path d="M${ex + side * 10} ${cy - 1} l${side * 5} -3 M${ex + side * 10} ${cy + 1.5} l${side * 6} 0 M${ex + side * 10} ${cy + 4} l${side * 5} 3" stroke="${skinDark}" stroke-opacity=".6" stroke-width=".9"/>` : ''}
      <path d="M${ex - side * 9} ${cy - 9 + browLift * 0.3} Q${ex} ${cy - (old ? 13 : 14.5) + browLift} ${ex + side * 10} ${cy - (old ? 9 : 11.5) + browLift}" stroke="${brow}" stroke-width="${old ? 4.4 : female ? 2.5 : 3.6}" fill="none" stroke-linecap="round"/>
      ${old ? `<path d="M${ex - side * 6} ${cy - 11} l${side * 3} -2 M${ex + side * 1} ${cy - 13} l${side * 3} -1" stroke="${brow}" stroke-width="1.2"/>` : ''}`;
  }).join('');
  const wrinkles = old ? `
      <path d="M${cx - 18} ${cy - 24} q18 -5 36 0 M${cx - 15} ${cy - 30} q15 -4 30 0 M${cx - 11} ${cy - 35.5} q11 -3 22 0" stroke="${skinDark}" stroke-opacity=".55" stroke-width="1.1" fill="none"/>
      <path d="M${cx - 2.5} ${cy - 10} l1 7 M${cx + 2.5} ${cy - 10} l-1 7" stroke="${skinDark}" stroke-opacity=".5" stroke-width="1"/>
      <path d="M${cx - 12} ${cy + 14} q-6 10 -4 20 M${cx + 12} ${cy + 14} q6 10 4 20" stroke="${skinDark}" stroke-opacity=".6" stroke-width="1.4" fill="none"/>` : `
      <path d="M${cx - 13} ${cy + 15} q-3 8 -1 14 M${cx + 13} ${cy + 15} q3 8 1 14" stroke="${skinDark}" stroke-opacity=".22" stroke-width="1.2" fill="none"/>`;
  const hair = female ? `
      <path d="M${cx - 35} ${cy - 4} C${cx - 40} ${cy - 40} ${cx - 18} ${cy - 60} ${cx + 4} ${cy - 58} C${cx + 30} ${cy - 58} ${cx + 42} ${cy - 36} ${cx + 35} ${cy - 6} C${cx + 33} ${cy - 22} ${cx + 28} ${cy - 30} ${cx + 20} ${cy - 34} C${cx + 6} ${cy - 30} ${cx - 10} ${cy - 34} ${cx - 22} ${cy - 30} C${cx - 28} ${cy - 24} ${cx - 32} ${cy - 16} ${cx - 35} ${cy - 4} Z" fill="url(#frHair${id})"/>
      <path d="M${cx - 31} ${cy - 30} C${cx - 20} ${cy - 50} ${cx + 12} ${cy - 52} ${cx + 31} ${cy - 34} C${cx + 14} ${cy - 40} ${cx - 2} ${cy - 32} ${cx - 16} ${cy - 13} C${cx - 23} ${cy - 17} ${cx - 28} ${cy - 23} ${cx - 31} ${cy - 30} Z" fill="#2a1b13"/>
      <path d="M${cx - 22} ${cy - 40} q18 -9 40 -2 M${cx - 18} ${cy - 30} q12 -10 30 -8" stroke="#6b4c38" stroke-width="1.1" fill="none" opacity=".8"/>` : old ? `
      <path d="M${cx - 35} ${cy - 2} C${cx - 38} ${cy - 30} ${cx - 30} ${cy - 46} ${cx - 16} ${cy - 50} C${cx - 20} ${cy - 40} ${cx - 26} ${cy - 30} ${cx - 30} ${cy - 2} Z" fill="#d9d9d6"/>
      <path d="M${cx + 35} ${cy - 2} C${cx + 38} ${cy - 30} ${cx + 30} ${cy - 46} ${cx + 16} ${cy - 50} C${cx + 20} ${cy - 40} ${cx + 26} ${cy - 30} ${cx + 30} ${cy - 2} Z" fill="#cfcfcc"/>
      <path d="M${cx - 18} ${cy - 50} C${cx - 6} ${cy - 57} ${cx + 8} ${cy - 57} ${cx + 18} ${cy - 50} C${cx + 8} ${cy - 53} ${cx - 8} ${cy - 53} ${cx - 18} ${cy - 50} Z" fill="#e6e6e2" opacity=".85"/>
      <path d="M${cx - 33} ${cy - 14} l4 -8 M${cx - 31} ${cy - 24} l5 -7 M${cx + 33} ${cy - 14} l-4 -8 M${cx + 31} ${cy - 24} l-5 -7" stroke="#9c9c98" stroke-width="1"/>
      <!-- white beard + moustache -->
      <path d="M${cx - 31} ${cy + 6} C${cx - 30} ${cy + 34} ${cx - 16} ${cy + 52} ${cx} ${cy + 54} C${cx + 16} ${cy + 52} ${cx + 30} ${cy + 34} ${cx + 31} ${cy + 6} C${cx + 27} ${cy + 26} ${cx + 16} ${cy + 26} ${cx + 10} ${cy + 24} C${cx + 4} ${cy + 27} ${cx - 4} ${cy + 27} ${cx - 10} ${cy + 24} C${cx - 16} ${cy + 26} ${cx - 27} ${cy + 26} ${cx - 31} ${cy + 6} Z" fill="#e4e3df"/>
      <path d="M${cx - 31} ${cy + 6} C${cx - 30} ${cy + 34} ${cx - 16} ${cy + 52} ${cx} ${cy + 54} C${cx + 16} ${cy + 52} ${cx + 30} ${cy + 34} ${cx + 31} ${cy + 6}" stroke="#a9a8a2" stroke-width="1" fill="none" opacity=".6"/>
      <path d="M${cx - 15} ${cy + 26} C${cx - 8} ${cy + 18} ${cx - 2} ${cy + 20} ${cx} ${cy + 22} C${cx + 2} ${cy + 20} ${cx + 8} ${cy + 18} ${cx + 15} ${cy + 26} C${cx + 8} ${cy + 24} ${cx + 3} ${cy + 25} ${cx} ${cy + 26} C${cx - 3} ${cy + 25} ${cx - 8} ${cy + 24} ${cx - 15} ${cy + 26} Z" fill="#f0efeb"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${cx - 22 + i * 5.5} ${cy + 36 + (i % 2) * 3} l${i < 4 ? -1 : 1} 6" stroke="#b9b8b2" stroke-width=".8"/>`).join('')}` : `
      <path d="M${cx - 35} ${cy - 4} C${cx - 40} ${cy - 40} ${cx - 18} ${cy - 58} ${cx + 4} ${cy - 56} C${cx + 30} ${cy - 56} ${cx + 42} ${cy - 36} ${cx + 35} ${cy - 6} C${cx + 32} ${cy - 22} ${cx + 26} ${cy - 30} ${cx + 18} ${cy - 34} C${cx + 6} ${cy - 30} ${cx - 10} ${cy - 34} ${cx - 22} ${cy - 30} C${cx - 28} ${cy - 24} ${cx - 32} ${cy - 16} ${cx - 35} ${cy - 4} Z" fill="url(#frHair${id})"/>
      <path d="M${cx - 24} ${cy - 30} C${cx - 10} ${cy - 50} ${cx + 18} ${cy - 52} ${cx + 30} ${cy - 30} C${cx + 18} ${cy - 44} ${cx} ${cy - 44} ${cx - 24} ${cy - 30} Z" fill="#3a2a20" opacity=".9"/>
      <path d="M${cx - 18} ${cy - 46} q14 -6 30 -2 M${cx - 12} ${cy - 40} q16 -8 34 0 M${cx + 22} ${cy - 46} q8 6 10 16" stroke="#5b4334" stroke-width="1.1" fill="none" opacity=".8"/>
      <path d="M${cx - 30} ${cy + 8} C${cx - 28} ${cy + 30} ${cx - 14} ${cy + 46} ${cx} ${cy + 47} C${cx + 14} ${cy + 46} ${cx + 28} ${cy + 30} ${cx + 30} ${cy + 8}" stroke="#1c120c" stroke-opacity=".18" stroke-width="7" fill="none"/>`;
  // Long hair falling behind the head and over the shoulders (female driver).
  const backHair = female ? `
      <path d="M${cx - 34} ${cy - 22} C${cx - 48} ${cy + 18} ${cx - 52} ${cy + 62} ${cx - 44} ${cy + 92} C${cx - 36} ${cy + 96} ${cx - 26} ${cy + 92} ${cx - 20} ${cy + 86} C${cx - 26} ${cy + 52} ${cx - 27} ${cy + 18} ${cx - 25} ${cy - 2} Z" fill="url(#frHair${id})"/>
      <path d="M${cx + 34} ${cy - 22} C${cx + 48} ${cy + 18} ${cx + 52} ${cy + 62} ${cx + 44} ${cy + 92} C${cx + 36} ${cy + 96} ${cx + 26} ${cy + 92} ${cx + 20} ${cy + 86} C${cx + 26} ${cy + 52} ${cx + 27} ${cy + 18} ${cx + 25} ${cy - 2} Z" fill="url(#frHair${id})"/>
      <path d="M${cx - 40} ${cy + 20} q-4 30 0 60 M${cx + 40} ${cy + 20} q4 30 0 60" stroke="#5b4334" stroke-width="1" fill="none" opacity=".7"/>` : '';
  return `
    <g class="head" style="transform-origin:${cx}px ${cy + 56}px">
      ${backHair}
      <ellipse cx="${cx - 34}" cy="${cy + 4}" rx="7" ry="12" fill="${skinDark}"/><ellipse cx="${cx + 34}" cy="${cy + 4}" rx="7" ry="12" fill="${skinDark}"/>
      <path d="M${cx - 35} ${cy + 1} q2 -6 5 0 q-2 6 -5 0 M${cx + 35} ${cy + 1} q-2 -6 -5 0 q2 6 5 0" fill="${skin}" opacity=".6"/>
      <path d="M${cx - 33} ${cy - 16} C${cx - 35} ${cy + 18} ${cx - 25} ${cy + 42} ${cx} ${cy + 48} C${cx + 25} ${cy + 42} ${cx + 35} ${cy + 18} ${cx + 33} ${cy - 16} C${cx + 31} ${cy - 50} ${cx - 31} ${cy - 50} ${cx - 33} ${cy - 16} Z" fill="url(#frSkin${id})"/>
      <path d="M${cx + 6} ${cy - 46} C${cx + 30} ${cy - 42} ${cx + 36} ${cy - 10} ${cx + 33} ${cy + 14} C${cx + 29} ${cy + 34} ${cx + 16} ${cy + 46} ${cx} ${cy + 48} C${cx + 18} ${cy + 30} ${cx + 22} ${cy + 2} ${cx + 6} ${cy - 46} Z" fill="${skinDark}" opacity=".32"/>
      <ellipse cx="${cx - 17}" cy="${cy + 14}" rx="8" ry="5" fill="#d8605a" opacity="${old ? '.12' : '.1'}"/><ellipse cx="${cx + 17}" cy="${cy + 14}" rx="8" ry="5" fill="#d8605a" opacity=".1"/>
      <ellipse cx="${cx - 10}" cy="${cy - 26}" rx="10" ry="6" fill="${skinLight}" opacity=".5"/>
      ${wrinkles}
      ${eyes}
      <path d="M${cx - 2} ${cy + 2} C${cx - 3} ${cy + 10} ${cx - 6} ${cy + 15} ${cx - 7} ${cy + 18}" stroke="${skinDark}" stroke-opacity=".55" stroke-width="1.4" fill="none"/>
      <path d="M${cx + 3} ${cy + 1} C${cx + 4} ${cy + 9} ${cx + 4} ${cy + 14} ${cx + 4} ${cy + 16}" stroke="${skinLight}" stroke-opacity=".7" stroke-width="2" fill="none"/>
      <path d="M${cx - 8} ${cy + 18} C${cx - 6} ${cy + 22} ${cx - 2} ${cy + 21} ${cx} ${cy + 22} C${cx + 2} ${cy + 21} ${cx + 6} ${cy + 22} ${cx + 8} ${cy + 18}" stroke="${skinDark}" stroke-width="1.6" fill="none"/>
      <ellipse cx="${cx - 4}" cy="${cy + 19.5}" rx="2" ry="1.1" fill="#3a2016" opacity=".6"/><ellipse cx="${cx + 4}" cy="${cy + 19.5}" rx="2" ry="1.1" fill="#3a2016" opacity=".6"/>
      ${old ? '' : `
      <path d="M${cx - 10} ${cy + 30} Q${cx - 4} ${cy + 27.5} ${cx} ${cy + 29} Q${cx + 4} ${cy + 27} ${cx + 11} ${cy + 28.6} Q${cx} ${cy + 31.5} ${cx - 10} ${cy + 30} Z" fill="${lip}" opacity=".95"/>
      <path d="M${cx - 9} ${cy + 30.5} Q${cx} ${cy + 36} ${cx + 10} ${cy + 29.5} Q${cx} ${cy + 32.5} ${cx - 9} ${cy + 30.5} Z" fill="${lip}" opacity=".75"/>
      <path d="M${cx + 9} ${cy + 29} q3 -1.5 4 -3.5" stroke="${skinDark}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`}
      <g class="mouth"><ellipse cx="${cx}" cy="${cy + (old ? 31 : 31)}" rx="${old ? 8 : 7.5}" ry="4.6" fill="#2a0c0d"/><rect x="${cx - 5.5}" y="${cy + 27.2}" width="11" height="2.4" rx="1" fill="#f1ece4"/></g>
      ${hair}
      ${old ? '' : `<g class="glint"><path d="M${cx + 19} ${cy - 3} l1.4 -5 l1.4 5 l5 1.4 l-5 1.4 l-1.4 5 l-1.4 -5 l-5 -1.4 z" fill="#fff6c8"/></g>`}
    </g>`;
}

function sceneSvg({ name, number, suitColor, gender = 'male' }) {
  const female = gender === 'female';
  const bulbs = Array.from({ length: 7 }, (_, i) =>
    `<circle class="bulb" style="animation-delay:${i * 0.3}s" cx="${748 + i * 30}" cy="92" r="6" fill="#ffe7a3"/>`).join('');
  const lockers = Array.from({ length: 4 }, (_, i) => `
    <rect x="${40 + i * 62}" y="120" width="56" height="300" rx="4" fill="#1a2639" stroke="#24344d"/>
    <rect x="${50 + i * 62}" y="140" width="36" height="5" fill="#2c3e5a"/><rect x="${50 + i * 62}" y="152" width="36" height="5" fill="#2c3e5a"/>
    <circle cx="${84 + i * 62}" cy="270" r="3" fill="#7f8ca3"/>`).join('');
  const dust = Array.from({ length: 14 }, (_, i) =>
    `<circle class="dust" style="animation-delay:-${(i * 1.7).toFixed(1)}s" cx="${120 + (i * 97) % 860}" cy="${480 + (i * 53) % 80}" r="${(1 + (i % 3) * 0.6).toFixed(1)}" fill="#fff" opacity=".35"/>`).join('');
  const coachFace = face({ id: 'C', cx: 330, cy: 196, skin: '#c48b66', skinLight: '#e2b08c', skinDark: '#8a5a3e', lip: '#a4645a', iris: '#5b6f7c', brow: '#e8e7e3', kind: 'coach' });
  const driverFace = face({ id: 'D', cx: 640, cy: 194, skin: '#d6a17c', skinLight: '#f0c7a6', skinDark: '#9b6648', lip: female ? '#c25468' : '#b26a62', iris: '#4a2c17', brow: '#1d140f', kind: female ? 'driverF' : 'driver' });
  return `
<svg viewBox="0 0 1000 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="غرفة التركيز: المدرب البطل السابق يتحدث مع ${female ? 'السائقة' : 'السائق'}">
  <defs>
    <linearGradient id="frWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#162236"/><stop offset="1" stop-color="#0d1524"/></linearGradient>
    <linearGradient id="frFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2433"/><stop offset="1" stop-color="#090d15"/></linearGradient>
    <radialGradient id="frSpot" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fff3c4" stop-opacity=".22"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
    <linearGradient id="frBeamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c0" stop-opacity=".28"/><stop offset="1" stop-color="#fff2c0" stop-opacity="0"/></linearGradient>
    <radialGradient id="frSkinC" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#dba57f"/><stop offset=".7" stop-color="#c48b66"/><stop offset="1" stop-color="#a26e4e"/></radialGradient>
    <radialGradient id="frSkinD" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#ecbd98"/><stop offset=".7" stop-color="#d6a17c"/><stop offset="1" stop-color="#b47e5c"/></radialGradient>
    <linearGradient id="frHairD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2c1f17"/><stop offset="1" stop-color="#0f0a07"/></linearGradient>
    <linearGradient id="frSuit" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".55" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
    <linearGradient id="frJacket" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b1626"/><stop offset=".5" stop-color="#1a2f4d"/><stop offset="1" stop-color="#08111e"/></linearGradient>
    <linearGradient id="frNeckShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <filter id="frBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"/></filter>
    <filter id="frSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>
  <rect width="1000" height="430" fill="url(#frWall)"/>
  <rect y="430" width="1000" height="130" fill="url(#frFloor)"/>
  <rect y="426" width="1000" height="6" fill="#0a0f18"/>
  ${lockers}
  <rect x="330" y="30" width="340" height="56" rx="8" fill="#0a1220" stroke="#ffd166" stroke-opacity=".5"/>
  <text x="500" y="56" text-anchor="middle" fill="#ffd166" font-size="20" font-weight="700" letter-spacing="3">${PLAYER_TEAM}</text>
  <text x="500" y="76" text-anchor="middle" fill="#9fb2cc" font-size="12" letter-spacing="5">FOCUS ROOM</text>
  <!-- the coach's championship frame + trophy -->
  <g>
    <ellipse class="trophy-light" cx="425" cy="150" rx="70" ry="60" fill="#ffd166" opacity=".25" filter="url(#frSoft)"/>
    <rect x="388" y="104" width="74" height="92" rx="3" fill="#2a1d0e" stroke="#c9a14a" stroke-width="3"/>
    <rect x="395" y="111" width="60" height="62" fill="#3b4f66"/>
    <path d="M410 160 q15 -30 30 0 z" fill="#c8102e"/><circle cx="425" cy="136" r="9" fill="#e8c9a8"/>
    <path d="M412 130 h26 l-4 -10 h-18z" fill="#ffd166"/>
    <text x="425" y="186" text-anchor="middle" fill="#ffd166" font-size="8" font-weight="700">CHAMPION ${COACH_TITLE_YEAR}</text>
    <g transform="translate(-62 0)">
    <path d="M520 400 h34 l-4 -8 h-26z" fill="#a9822e"/><rect x="530" y="370" width="14" height="22" fill="#c9a14a"/>
    <path d="M520 330 h34 q0 34 -17 40 q-17 -6 -17 -40z" fill="#e2bb52"/><path d="M520 338 q-12 0 -12 12 q0 10 12 12 M554 338 q12 0 12 12 q0 10 -12 12" stroke="#e2bb52" stroke-width="4" fill="none"/>
    <path d="M528 336 q4 22 9 28" stroke="#fff6c8" stroke-width="3" fill="none" opacity=".7"/>
    <rect x="505" y="400" width="64" height="30" fill="#1b2638"/><text x="537" y="420" text-anchor="middle" fill="#c9a14a" font-size="8">GRAND PRIX ${COACH_TITLE_YEAR}</text></g>
  </g>
  <rect x="738" y="80" width="220" height="200" rx="10" fill="#0f1a2b" stroke="#3a4a66" stroke-width="3"/>
  <rect x="752" y="106" width="192" height="160" rx="6" fill="#203149" opacity=".8"/>
  ${bulbs}
  <path d="M760 120 L800 250 M840 115 L880 255" stroke="#fff" stroke-opacity=".06" stroke-width="18"/>
  <rect x="0" y="0" width="1000" height="560" fill="url(#frSpot)"/>
  <path class="beam" d="M455 0 h90 l170 560 h-430 z" fill="url(#frBeamG)"/>
  <g>${dust}</g>
  <rect x="780" y="430" width="190" height="20" rx="4" fill="#2a3a52"/><rect x="795" y="450" width="10" height="50" fill="#1b2638"/><rect x="945" y="450" width="10" height="50" fill="#1b2638"/>
  <ellipse cx="330" cy="520" rx="95" ry="12" fill="#000" opacity=".45"/>
  <ellipse cx="640" cy="520" rx="95" ry="12" fill="#000" opacity=".45"/>

  <!-- COACH: former champion in his sixties -->
  <g id="frCoach" class="person">
    <g class="breathe">
      <path d="M292 392 h36 l-2 118 h-32z M334 392 h36 l-2 118 h-32z" fill="#2f3440"/>
      <path d="M310 400 v104 M352 400 v104" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
      <path d="M286 506 h44 q4 0 4 8 v4 h-52 v-6 q0 -6 4 -6z M330 506 h44 q4 0 4 8 v4 h-52 v-6 q0 -6 4 -6z" fill="#141414"/>
      <!-- jacket -->
      <path d="M262 278 C278 260 304 254 330 254 C356 254 382 260 398 278 L404 400 L256 400 Z" fill="url(#frJacket)"/>
      <path d="M314 254 l16 38 l16 -38 z" fill="#e9eef5"/><path d="M322 258 l8 18 l8 -18" fill="#c8d2de"/>
      <path d="M330 292 V398" stroke="#7d8ca1" stroke-width="2"/>
      <path d="M262 278 C270 300 272 340 268 398 M398 278 C390 300 388 340 392 398" stroke="#000" stroke-opacity=".35" stroke-width="6" fill="none"/>
      <path d="M298 262 l-10 42 l18 -8z M362 262 l10 42 l-18 -8z" fill="#132439"/>
      <rect x="262" y="318" width="136" height="5" fill="#ffd166" opacity=".75"/>
      <!-- champion patch with laurel -->
      <circle cx="362" cy="346" r="15" fill="#0a1220" stroke="#ffd166" stroke-width="1.5"/>
      <path d="M352 350 q-4 -10 2 -16 M372 350 q4 -10 -2 -16" stroke="#ffd166" stroke-width="2" fill="none"/>
      <text x="362" y="350" text-anchor="middle" fill="#ffd166" font-size="8" font-weight="900" direction="ltr" unicode-bidi="embed">${COACH_TITLE_YEAR}</text>
      <text x="300" y="350" text-anchor="middle" fill="#ffd166" font-size="13" font-weight="700">YG</text>
      <text x="330" y="386" text-anchor="middle" fill="#9fb2cc" font-size="9" letter-spacing="2">HEAD COACH</text>
      <!-- left arm with tablet -->
      <path d="M268 280 C252 312 250 346 262 378" stroke="#132439" stroke-width="27" fill="none" stroke-linecap="round"/>
      <path d="M268 280 C256 312 254 346 264 378" stroke="#000" stroke-opacity=".25" stroke-width="8" fill="none" transform="translate(-7 0)"/>
      <g transform="rotate(-8 268 386)">
        <rect x="244" y="356" width="46" height="60" rx="5" fill="#0b0f16" stroke="#6c7a90" stroke-width="2"/>
        <rect x="250" y="362" width="34" height="46" rx="3" fill="#123a63"/>
        <path d="M254 398 l7 -9 l6 5 l8 -14 l6 6" stroke="#5fd3ff" stroke-width="1.6" fill="none"/>
      </g>
      <path d="M252 372 c-6 4 -6 14 2 16 l14 2 c6 0 8 -10 2 -14 z" fill="#c48b66"/>
      <!-- right arm (gesture / point) -->
      <g class="coach-arm">
        <path d="M376 270 C394 300 404 330 400 362" stroke="#132439" stroke-width="27" fill="none" stroke-linecap="round"/>
        <path d="M393 352 c10 2 16 10 13 20 c-2 7 -12 9 -18 4 c-6 -5 -4 -22 5 -24z" fill="#c48b66"/>
        <path d="M396 374 l9 4" stroke="#8a5a3e" stroke-width="1.2"/>
        <circle cx="391" cy="366" r="3" fill="#ffd166" stroke="#a9822e"/>
      </g>
      <!-- neck -->
      <path d="M316 236 h28 v26 q-14 8 -28 0z" fill="#b8805e"/>
      <path d="M316 236 h28 v14 h-28z" fill="url(#frNeckShade)"/>
      <path d="M322 246 q8 4 16 0" stroke="#8a5a3e" stroke-width="1" fill="none"/>
      ${coachFace}
      <!-- headset -->
      <path d="M294 186 C296 140 364 140 366 186" stroke="#1d1d1f" stroke-width="5" fill="none"/>
      <rect x="287" y="182" width="12" height="22" rx="5" fill="#1d1d1f"/><rect x="361" y="182" width="12" height="22" rx="5" fill="#1d1d1f"/>
      <path d="M293 204 q4 22 26 26" stroke="#1d1d1f" stroke-width="2.4" fill="none"/><circle cx="320" cy="230" r="3.5" fill="#1d1d1f"/>
    </g>
  </g>

  <!-- DRIVER: Yahya — the genius look -->
  <g id="frDriver" class="person">
    <g class="breathe" style="animation-delay:.8s">
      <path d="M602 388 h34 l-2 120 h-32z M644 388 h34 l-2 120 h-32z" fill="${suitColor}"/>
      <path d="M602 388 h34 l-2 120 h-32z M644 388 h34 l-2 120 h-32z" fill="url(#frSuit)"/>
      <rect x="616" y="388" width="6" height="118" fill="#fff" opacity=".85"/><rect x="658" y="388" width="6" height="118" fill="#fff" opacity=".85"/>
      <path d="M598 503 h44 q6 0 6 9 v6 h-52 v-8 q0 -7 2 -7z M640 503 h44 q6 0 6 9 v6 h-52 v-8 q0 -7 2 -7z" fill="#0d0d0d"/>
      <path d="M574 278 C590 260 614 254 640 254 C666 254 690 260 706 278 L712 398 L568 398 Z" fill="${suitColor}"/>
      <path d="M574 278 C590 260 614 254 640 254 C666 254 690 260 706 278 L712 398 L568 398 Z" fill="url(#frSuit)"/>
      <path d="M582 300 l-4 96 h10 l4 -96z M698 300 l4 96 h-10 l-4 -96z" fill="#fff" opacity=".85"/>
      <path d="M600 330 q20 10 18 50 M680 330 q-20 10 -18 50" stroke="#000" stroke-opacity=".18" stroke-width="3" fill="none"/>
      <rect x="570" y="374" width="140" height="16" rx="4" fill="#0f1724"/><rect x="632" y="374" width="16" height="16" rx="2" fill="#c0c7d2"/>
      <path class="zip" d="M640 256 L640 374" stroke="#e9eef5" stroke-width="3"/>
      <path d="M614 246 q26 16 52 0 l-3 16 q-23 9 -46 0z" fill="#0f1724"/>
      <circle cx="674" cy="312" r="21" fill="#fff"/><circle cx="674" cy="312" r="21" fill="none" stroke="#0f1724" stroke-width="2"/>
      <text x="674" y="320" text-anchor="middle" fill="#07111d" font-size="22" font-weight="900">${escapeXml(number)}</text>
      <rect x="588" y="298" width="42" height="18" rx="3" fill="#0f1724"/><text x="609" y="311" text-anchor="middle" fill="#ffd166" font-size="11" font-weight="700">YG</text>
      <rect x="588" y="326" width="42" height="20" rx="3" fill="#0f1724" opacity=".75"/><text x="609" y="341" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${escapeXml(name)}</text>
      <text x="640" y="364" text-anchor="middle" fill="#fff" font-size="8" letter-spacing="2" opacity=".85">GENIUS OIL · YG TECH</text>
      <!-- right arm (fist pump) -->
      <g class="driver-arm">
        <path d="M700 272 C716 304 720 340 712 376" stroke="${suitColor}" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M700 272 C716 304 720 340 712 376" stroke="url(#frSuit)" stroke-width="28" fill="none" stroke-linecap="round"/>
        <path d="M702 368 c12 -2 22 6 20 18 c-2 10 -14 14 -22 8 c-8 -6 -8 -24 2 -26z" fill="#121212"/>
        <path d="M704 378 h14 M704 384 h14" stroke="#333" stroke-width="1.2"/>
      </g>
      <!-- left arm holding the helmet -->
      <path d="M580 272 C562 304 558 336 560 360" stroke="${suitColor}" stroke-width="28" fill="none" stroke-linecap="round"/>
      <path d="M580 272 C562 304 558 336 560 360" stroke="url(#frSuit)" stroke-width="28" fill="none" stroke-linecap="round"/>
      <g transform="translate(546 376)">
        <ellipse cx="0" cy="0" rx="42" ry="40" fill="#eef1f5"/>
        <path d="M-42 4 a42 40 0 0 0 84 0 z" fill="${suitColor}"/>
        <path d="M-30 -14 q30 -16 62 2 l-4 18 q-28 -10 -56 0 z" fill="#0b121c"/>
        <path d="M-24 -12 q14 -6 26 -4" stroke="#6fd3ff" stroke-width="3" fill="none" opacity=".7"/>
        <rect x="-42" y="2" width="84" height="5" fill="#fff" opacity=".8"/>
        <ellipse cx="-14" cy="-26" rx="14" ry="6" fill="#fff" opacity=".45"/>
      </g>
      <path d="M560 380 c10 -6 22 0 22 10 c0 8 -12 12 -20 8 c-6 -4 -8 -14 -2 -18z" fill="#121212"/>
      <!-- neck + fireproof collar -->
      <path d="M627 234 h26 v24 q-13 7 -26 0z" fill="#c48f6a"/>
      <path d="M627 234 h26 v14 h-26z" fill="url(#frNeckShade)"/>
      <path d="M622 250 q18 10 36 0 v8 q-18 8 -36 0z" fill="#e9eef5"/>
      ${driverFace}
      <!-- "genius" mind visual: the racing line he has already calculated -->
      <g class="mind">
        <rect x="712" y="120" width="170" height="110" rx="8" fill="#06233a" fill-opacity=".55" stroke="#5fd3ff" stroke-opacity=".7"/>
        <path d="M724 210 C750 140 790 210 812 150 C826 116 860 130 870 170" stroke="#5fd3ff" stroke-opacity=".35" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path class="route" d="M724 210 C750 140 790 210 812 150 C826 116 860 130 870 170" stroke="#ffd166" stroke-width="2.5" fill="none"/>
        <circle cx="812" cy="150" r="4" fill="#ff4d5a"/><text x="818" y="146" fill="#ff8a93" font-size="9" font-weight="700">#${RIVAL_NUMBER} BRAKE</text>
        <text x="722" y="134" fill="#9fdcff" font-size="9" letter-spacing="1">APEX +0.42s · DRS 87%</text>
      </g>
    </g>
  </g>
</svg>`;
}

const MALE_VOICE = /\bmale\b|david|george|daniel|guy|mark|james|ryan|alex|fred|thomas|arthur|paul|claude|henri|guillaume|jerome|remy|stefan|hamid|hamed|naayf|shakir|jamal|omar|moaz|taim|bassel|rami|hamdan|fahed|saleh|laith|ismael|abdullah|hedi|ali\b/i;
const FEMALE_VOICE = /female|zira|hazel|susan|jenny|aria|hortense|julie|denise|eloise|vivienne|brigitte|samantha|karen|moira|tessa|libby|sonia|emma|michelle|fiona|victoria|ava|natasha|zariyah|hoda|salma|mouna|amany|aysha|fatima|iman|laila|layla|noura|rana|sana|amina|reem|zainab|lana|reem/i;

// lang 'ar': the coach speaks the Arabic line (needs an Arabic voice); 'en': the English line.
// Picks a male voice for the coach, and a male or female voice for the driver.
export function chooseFocusVoices(voices = [], { gender = 'male', lang = 'en' } = {}) {
  const pool = voices.filter(voice => new RegExp(`^${lang}(-|_|$)`, 'i').test(voice.lang || ''));
  if (pool.length === 0) return { coach: null, driver: null, lang: null };
  const natural = voice => /natural|neural|online/i.test(voice.name) ? 1 : 0;
  const sorted = [...pool].sort((a, b) => natural(b) - natural(a));
  const male = sorted.filter(voice => MALE_VOICE.test(voice.name) && !FEMALE_VOICE.test(voice.name));
  const female = sorted.filter(voice => FEMALE_VOICE.test(voice.name));
  const coach = (lang === 'en' ? male.find(v => /GB|george|daniel|arthur/i.test(v.lang + v.name)) : null) || male[0] || sorted[0];
  const driver = gender === 'female'
    ? (female[0] || sorted.find(v => v !== coach) || coach)
    : (male.find(v => v !== coach) || sorted.find(v => v !== coach && !FEMALE_VOICE.test(v.name)) || coach);
  return { coach, driver, lang };
}

// 'male' | 'female' | null (unknown). "Female" contains "male", so test female first.
// Google's default voices (e.g. "Google العربية", "Google US English") are female.
export function voiceGender(voice) {
  const name = String(voice?.name || '');
  if (/female/i.test(name)) return 'female';
  if (MALE_VOICE.test(name)) return 'male';
  if (FEMALE_VOICE.test(name)) return 'female';
  if (/^google/i.test(name)) return 'female';
  return null;
}

const SPOKEN_LANGS = ['ar', 'fr', 'en'];
const langOf = voice => (String(voice?.lang || '').toLowerCase().match(/^[a-z]+/) || [''])[0];

// One voice per speaker, always of the right gender when the device has one:
// 1) preferred language, 2) English, 3) any language (speaks the English line).
// Only if no voice of that gender exists anywhere: an unknown/other voice with a pitch change.
export function chooseSpeakers(voices = [], { gender = 'male', lang = 'ar', preferredVoice = '' } = {}) {
  const natural = voice => (/natural|neural|online/i.test(voice.name) ? 1 : 0);
  const sorted = [...voices].sort((a, b) => natural(b) - natural(a));
  // The voice the player picked in Settings speaks for the coach, in its own language.
  const preferred = preferredVoice ? voices.find(voice => voice.name === preferredVoice) : null;
  if (preferred && SPOKEN_LANGS.includes(langOf(preferred))) lang = langOf(preferred);
  // Chosen language first, then any language the game has lines for, then anything.
  const langs = [...new Set([lang, 'en', 'fr', 'ar'])].concat([null]);
  const pick = (wanted, avoid) => {
    // Language first: a voice that speaks the chosen language beats a voice of the right gender in another one.
    for (const l of langs) {
      const inLang = v => l === null || langOf(v) === l;
      const own = sorted.find(v => v !== avoid && voiceGender(v) === wanted && inLang(v));
      if (own) return { voice: own, matched: true };
      // Only one voice of this gender in this language: share it (the pitch still tells coach and driver apart).
      // (Only in the chosen language: elsewhere two different voices are better than a shared one.)
      const shared = l === langs[0] && sorted.find(v => voiceGender(v) === wanted && inLang(v));
      if (shared) return { voice: shared, matched: true };
      // Phones (Android) name voices like "ar-xa-x-ard-local": gender unknown, pitch change instead.
      const unknown = sorted.find(v => v !== avoid && voiceGender(v) === null && inLang(v))
        || sorted.find(v => voiceGender(v) === null && inLang(v));
      if (unknown) return { voice: unknown, matched: false };
    }
    // Never give a voice of the other gender while one of the right gender exists anywhere.
    for (const l of langs) {
      const shared = sorted.find(v => voiceGender(v) === wanted && (l === null || langOf(v) === l));
      if (shared) return { voice: shared, matched: true };
    }
    const any = sorted.find(v => v !== avoid) || sorted[0] || null;
    return { voice: any, matched: any ? voiceGender(any) === wanted : false };
  };
  const coachPick = preferred ? { voice: preferred, matched: voiceGender(preferred) !== 'female' } : pick('male', null);
  const driverPick = pick(gender === 'female' ? 'female' : 'male', coachPick.voice);
  const speaker = (choice, role) => {
    // Speak the line in the voice's own language (Arabic, French or English), never another language's text.
    const voiceLang = langOf(choice.voice);
    const textLang = SPOKEN_LANGS.includes(voiceLang) ? voiceLang : 'en';
    // Pitch: natural when the gender matches; otherwise push it toward the right gender.
    const pitchShift = choice.matched ? 0 : role === 'coach' ? -0.3 : gender === 'female' ? 0.4 : -0.1;
    return { voice: choice.voice, lang: choice.voice ? textLang : lang, pitchShift };
  };
  return { coach: speaker(coachPick, 'coach'), driver: speaker(driverPick, 'driver') };
}

function pickVoices(gender = 'male', lang = 'en', preferredVoice = '') {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  if (!synth) return { coach: { voice: null, lang, pitchShift: 0 }, driver: { voice: null, lang, pitchShift: 0 } };
  return chooseSpeakers(synth.getVoices(), { gender, lang, preferredVoice });
}

async function waitForVoices() {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  if (!synth || synth.getVoices().length) return;
  await new Promise(resolve => {
    const timer = setTimeout(resolve, 900);
    synth.addEventListener('voiceschanged', () => { clearTimeout(timer); resolve(); }, { once: true });
  });
}

function speak(line, speaker = {}) {
  const voice = speaker.voice || null;
  const lang = speaker.lang || 'en';
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return Promise.resolve();
  return new Promise(resolve => {
    const arabic = lang === 'ar';
    const text = arabic ? line.ar.replace(/…/g, '، ') : (line[lang] || line.en);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice?.lang || ({ ar: 'ar-SA', fr: 'fr-FR' }[lang] || 'en-US');
    if (voice) utterance.voice = voice;
    const level = line.intensity || 1;
    utterance.rate = arabic
      ? Math.min(1.05, 0.84 + level * 0.035 + (line.shout ? 0.03 : 0))
      : Math.min(1.12, 0.86 + level * 0.045 + (line.shout ? 0.04 : 0));
    const basePitch = line.who === 'coach' ? 0.72 + level * 0.04 : 0.98 + level * (line.female ? 0.03 : 0.05);
    utterance.pitch = Math.min(2, Math.max(0.1, basePitch + (speaker.pitchShift || 0)));
    utterance.volume = 1;
    const safety = setTimeout(resolve, 14000);
    utterance.onend = utterance.onerror = () => { clearTimeout(safety); resolve(); };
    synth.speak(utterance);
  });
}

// Recorded Arabic line (shipped with the game). The playback speed also moves the pitch:
// lower for the old coach, higher for the young driver.
function playRecordedLine(url, rate = 1) {
  if (typeof Audio === 'undefined') return Promise.resolve();
  return new Promise(resolve => {
    const audio = new Audio(url);
    audio.preservesPitch = false;
    audio.mozPreservesPitch = false;
    audio.webkitPreservesPitch = false;
    audio.playbackRate = rate;
    const safety = setTimeout(resolve, 14000);
    audio.onended = audio.onerror = () => { clearTimeout(safety); resolve(); };
    currentRecorded = audio;
    audio.play().catch(() => { clearTimeout(safety); resolve(); });
  });
}
let currentRecorded = null;

// Cinematic score: drone + heartbeat that speed up with the intensity, drums and a crowd roar at the climax.
function startScore() {
  const AudioCtx = typeof window !== 'undefined' ? (window.AudioContext || window.webkitAudioContext) : null;
  if (!AudioCtx) return { setIntensity() {}, roar() {}, stop() {} };
  const context = new AudioCtx();
  const master = context.createGain();
  master.gain.value = 0;
  master.gain.linearRampToValueAtTime(0.07, context.currentTime + 3);
  master.connect(context.destination);
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 380;
  filter.connect(master);
  const oscillators = [55, 82.4, 110.2].map((frequency, index) => {
    const oscillator = context.createOscillator();
    oscillator.type = index === 2 ? 'triangle' : 'sawtooth';
    oscillator.frequency.value = frequency;
    oscillator.detune.value = index * 4;
    const gain = context.createGain();
    gain.gain.value = index === 2 ? 0.25 : 0.4;
    oscillator.connect(gain).connect(filter);
    oscillator.start();
    return oscillator;
  });
  const noise = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  let intensity = 1;
  let timer = null;
  const thump = (time, level) => {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.frequency.setValueAtTime(72, time);
    osc.frequency.exponentialRampToValueAtTime(38, time + 0.18);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(level, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);
    osc.connect(gain).connect(master);
    osc.start(time);
    osc.stop(time + 0.26);
  };
  const snare = time => {
    const source = context.createBufferSource();
    source.buffer = noise;
    const band = context.createBiquadFilter();
    band.type = 'highpass';
    band.frequency.value = 1500;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.35, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
    source.connect(band).connect(gain).connect(master);
    source.start(time, Math.random());
    source.stop(time + 0.18);
  };
  const beat = () => {
    const now = context.currentTime;
    thump(now, 0.8);
    thump(now + 0.24, 0.5);
    if (intensity >= 4) snare(now + 0.12);
    if (intensity >= 5) { thump(now + 0.36, 0.7); snare(now + 0.48); }
    timer = setTimeout(beat, Math.max(380, 1350 - intensity * 190));
  };
  beat();
  return {
    setIntensity(level) {
      intensity = level;
      filter.frequency.linearRampToValueAtTime(320 + level * 260, context.currentTime + 1.5);
      master.gain.linearRampToValueAtTime(0.05 + level * 0.018, context.currentTime + 1.5);
    },
    roar() {
      const source = context.createBufferSource();
      source.buffer = noise;
      source.loop = true;
      const band = context.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = 900;
      band.Q.value = 0.6;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.9, context.currentTime + 0.9);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 3.6);
      source.connect(band).connect(gain).connect(master);
      source.start();
      source.stop(context.currentTime + 3.7);
    },
    stop() {
      clearTimeout(timer);
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setValueAtTime(master.gain.value, context.currentTime);
      master.gain.linearRampToValueAtTime(0, context.currentTime + 1);
      setTimeout(() => { oscillators.forEach(o => o.stop()); context.close(); }, 1100);
    }
  };
}

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const ACT_CLASSES = ['point', 'fist', 'red', 'glint-on', 'mind-on', 'trophy', 'shout-on', 'shake', 'fast'];

// Plays the scene; resolves when it ends or the player skips it.
// speechLang: 'ar' = the coach and driver speak Arabic (falls back to English without an Arabic voice); 'en' = English.
export async function playFocusRoom({ name = '', number = 7, suitColor = '#18b9ce', includeRival = true, gender = 'male', speechLang = 'ar', preferredVoice = '', recordedArabic = null, brief = false } = {}) {
  if (typeof document === 'undefined') return;
  const female = gender === 'female';
  // brief: the player already heard the full talk; only the last, shortest exchange before the race.
  const lines = buildFocusDialogue({ name, number, includeRival, gender })
    .filter(line => !brief || line.id >= 11)
    .map(line => ({ ...line, female }));
  document.getElementById('focusRoomStyle')?.remove();
  const style = document.createElement('style');
  style.id = 'focusRoomStyle';
  style.textContent = STYLE;
  document.head.appendChild(style);
  const shownName = String(name).trim() || 'DRIVER';
  const root = document.createElement('div');
  root.id = 'focusRoom';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'غرفة التركيز');
  root.innerHTML = `
    <div class="fr-stage"><div class="fr-shaker"><div class="fr-cam"><div class="fr-drift">${sceneSvg({ name: shownName, number, suitColor, gender })}</div></div></div>
      <div class="fr-grade"></div><div class="fr-red"></div><div class="fr-vignette"></div><div class="fr-grain"></div><div class="fr-flash"></div></div>
    <div class="fr-bar top"></div><div class="fr-bar bottom"></div>
    <div class="fr-title"><small>YAHYA GRAND PRIX</small><strong>غرفة التركيز</strong>
      <span>${female ? 'السائقة' : 'السائق'} ${escapeXml(shownName)} · السيارة رقم ${escapeXml(number)}</span><em>T-MINUS 3:00</em></div>
    <div class="fr-scene-tag">SCENE 1 · FOCUS ROOM</div>
    <div class="fr-subs" aria-live="polite">
      <div class="fr-en fade"></div>
      <div class="fr-ar fade"><span class="fr-who"></span><span class="fr-text"></span></div>
    </div>
    <div class="fr-actions"><button type="button" data-act="next">التالي ⏭</button><button type="button" data-act="skip">تخطي ✕</button></div>`;
  document.body.appendChild(root);

  const title = root.querySelector('.fr-title');
  const cam = root.querySelector('.fr-cam');
  const enLine = root.querySelector('.fr-en');
  const arBox = root.querySelector('.fr-ar');
  const whoEl = root.querySelector('.fr-who');
  const textEl = root.querySelector('.fr-text');
  const coach = root.querySelector('#frCoach');
  const driver = root.querySelector('#frDriver');

  let skipped = false;
  let advance = null;
  const interrupt = () => { window.speechSynthesis?.cancel(); currentRecorded?.pause(); advance?.(); };
  const skip = () => { skipped = true; interrupt(); };
  root.querySelector('[data-act="next"]').addEventListener('click', interrupt);
  root.querySelector('[data-act="skip"]').addEventListener('click', skip);
  const keys = new AbortController();
  window.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.code === 'Escape') { event.preventDefault(); skip(); }
    if (event.code === 'Enter' || event.code === 'Space') { event.preventDefault(); interrupt(); }
  }, { capture: true, signal: keys.signal });
  window.addEventListener('keyup', event => event.stopPropagation(), { capture: true, signal: keys.signal });
  const pause = ms => Promise.race([wait(ms), new Promise(resolve => { advance = resolve; })]).then(() => { advance = null; });

  const score = startScore();
  requestAnimationFrame(() => root.classList.add('show'));
  const voicesReady = waitForVoices();

  // Opening title card on black, then the bars close in and the room fades up.
  await wait(500);
  title.classList.add('on');
  if (!skipped) await pause(brief ? 1400 : 3200);
  title.classList.remove('on');
  await wait(skipped ? 0 : 900);
  root.classList.add('rolling');
  cam.style.transform = 'scale(1.0)';
  await voicesReady;
  const voices = pickVoices(gender, speechLang, preferredVoice);
  if (!skipped) await pause(brief ? 1200 : 3000); // establishing shot + zip-up

  for (let index = 0; index < lines.length && !skipped; index++) {
    const line = lines[index];
    const level = line.intensity || 1;
    const speaker = line.who === 'coach' ? coach : driver;
    const listener = line.who === 'coach' ? driver : coach;
    score.setIntensity(level);
    root.classList.remove(...ACT_CLASSES);
    if (level >= 4) root.classList.add('fast');
    if (line.shout) root.classList.add('shout-on');
    if (line.shout && level >= 5) root.classList.add('shake');
    if (line.act === 'red') root.classList.add('red');
    // Cut / push-in on whoever speaks; the other one drops out of focus.
    listener.classList.remove('speaking');
    listener.classList.add('listening');
    listener.setAttribute('filter', 'url(#frBlur)');
    speaker.classList.remove('listening');
    speaker.removeAttribute('filter');
    const push = 1.2 + Math.min(4, level) * 0.06;
    cam.style.transform = line.act === 'trophy'
      ? 'scale(1.3) translate(-2%, 12%)'
      : line.act === 'mind'
        ? 'scale(1.25) translate(-14%, 8%)'
        : line.who === 'coach'
          ? `scale(${push}) translate(10%, 4%)`
          : `scale(${push}) translate(-9%, 4%)`;
    arBox.classList.add('fade');
    enLine.classList.add('fade');
    await wait(500);
    const heardLang = recordedArabic ? 'ar' : (line.who === 'coach' ? voices.coach : voices.driver).lang;
    enLine.textContent = `${line.who === 'coach' ? 'COACH' : (spokenName(name) === 'Champ' ? 'DRIVER' : spokenName(name).toUpperCase())}: ${heardLang === 'fr' && line.fr ? line.fr : line.en}`;
    whoEl.textContent = line.who === 'coach' ? 'المدرب:' : (female ? 'السائقة:' : 'السائق:');
    textEl.textContent = line.ar;
    arBox.classList.toggle('shout', Boolean(line.shout));
    arBox.classList.remove('fade');
    enLine.classList.remove('fade');
    speaker.classList.add('speaking');
    if (line.act === 'point') root.classList.add('point');
    if (line.act === 'trophy') root.classList.add('trophy');
    if (line.act === 'glint') root.classList.add('glint-on');
    if (line.act === 'mind') root.classList.add('mind-on', 'glint-on');
    if (line.act === 'fist') { root.classList.add('fist', 'glint-on', 'shake'); score.roar(); }
    if (line.act === 'flash') {
      root.classList.remove('flash');
      void root.offsetWidth;
      root.classList.add('flash', 'shake', 'point');
      score.roar();
    }
    const minTime = wait(subtitleDurationMs(line.ar));
    const recordedUrl = recordedArabic ? recordedArabic(gender, line.id) : null;
    const spoken = (recordedUrl
      ? playRecordedLine(recordedUrl, line.who === 'coach' ? 0.9 : (female ? 1.16 : 1.05))
      : speak(line, line.who === 'coach' ? voices.coach : voices.driver))
      .then(() => speaker.classList.remove('speaking'));
    await Promise.race([
      Promise.all([minTime, spoken.then(() => wait(800))]),
      new Promise(resolve => { advance = resolve; })
    ]);
    advance = null;
    speaker.classList.remove('speaking');
  }

  // Closing: wide shot, then fade to black.
  window.speechSynthesis?.cancel();
  currentRecorded?.pause();
  root.classList.remove(...ACT_CLASSES);
  for (const person of [coach, driver]) {
    person.removeAttribute('filter');
    person.classList.remove('listening');
  }
  arBox.classList.add('fade');
  enLine.classList.add('fade');
  cam.style.transform = 'scale(1.0)';
  if (!skipped) await wait(1600);
  score.stop();
  keys.abort();
  root.classList.remove('show');
  await wait(1200);
  root.remove();
}
