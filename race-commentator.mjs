// Race commentator: spoken commentary in Arabic, French and English.
// Pure logic (lines, cooldowns, event detection, voice choice) so it can be unit-tested;
// index.html speaks the line with the browser's speech engine and shows it as a subtitle.

export const COMMENTATOR_NAME = { ar: 'المعلق يونس', fr: 'Younes', en: 'Younes' };

// Latin spelling of the AI drivers' names, so the English voice can say them.
export const DRIVER_NAMES_EN = {
  'سامي': 'Sami', 'نور': 'Nour', 'رامي': 'Rami', 'مها': 'Maha', 'فارس': 'Fares',
  'لينا': 'Lina', 'عمر': 'Omar', 'فيكتور': 'Viktor', 'ليان': 'Layan', 'زيد': 'Zaid'
};

// {pos} = player position, {field} = number of cars, {name} = another driver's name.
export const COMMENTARY_LINES = {
  ar: {
    start: [
      'انطفأت الأضواء، وانطلق السباق! يا لها من بداية!',
      'ثلاثة، اثنان، واحد… انطلقوا! الحلبة تشتعل!',
      'وبدأ السباق! انطلاقة قوية جداً!'
    ],
    gainPosition: [
      'تجاوز رائع! أنت الآن في المركز {pos}!',
      'يمر كالريح! المركز {pos}!',
      'لا ينتظر أحداً! يتقدم إلى المركز {pos}!'
    ],
    losePosition: [
      'أوه! تم تجاوزك… تراجعت إلى المركز {pos}.',
      'انتبه! أنت الآن في المركز {pos}.',
      'خسرت مركزاً، والآن المركز {pos}. لا تستسلم!'
    ],
    takeLead: [
      'إنه في الصدارة! المركز الأول!',
      'القيادة لك الآن! حافظ عليها!',
      'أنت الأول! الجماهير تقف لك!'
    ],
    loseLead: [
      'ضاعت الصدارة! عليك أن تلاحق المتصدر!',
      'خُطفت منك القيادة… ما زال هناك وقت لاستعادتها!'
    ],
    halfway: [
      'وصلنا إلى منتصف السباق! أنت في المركز {pos} من {field}.',
      'قطعنا نصف المسافة. المركز {pos}، والسباق ما زال طويلاً!'
    ],
    finalStretch: [
      'الكيلومتر الأخير! الآن أو أبداً!',
      'خط النهاية يقترب! أعطِ كل ما لديك!',
      'المرحلة الأخيرة! كل ثانية مهمة!'
    ],
    nitro: [
      'نيترو! انظروا إلى هذه السرعة!',
      'أشعل النيترو… إنه يطير!',
      'النيترو يعمل! الطريق تُطوى طياً!'
    ],
    rivalNitro: [
      'المنافس يشعل النيترو! انتبه!',
      '{name} يطلق النيترو، يريد أن يتجاوزك!'
    ],
    hit: [
      'ضربة جانبية! حافظ على سيارتك!',
      'يا له من اصطدام قوي!',
      '{name} يصطدم بك! لا تدعه يخرجك من الطريق!'
    ],
    blocked: [
      '{name} يغلق عليك الطريق! ابحث عن ثغرة!',
      'الطريق مغلق! غيّر المسار!'
    ],
    revenge: [
      '{name} غاضب! سيحاول الرد!',
      'تجاوزته، والآن يريد الانتقام!'
    ],
    flightUnlock: [
      'تم فتح الطيران! أرِهم ما تستطيع فعله!'
    ],
    takeoff: [
      'السيارة تطير! يا له من مشهد!',
      'الأجنحة تنفتح… وها هو في السماء!'
    ],
    finishWin: [
      'يصل أولاً! بطل السباق! مبروك!',
      'فوز رائع! هذا سباق الأبطال!',
      'المركز الأول! الجماهير تصفق لك!'
    ],
    finishPodium: [
      'يصل في المركز {pos}! مكان على منصة التتويج، أداء ممتاز!',
      'المركز {pos}! قريب جداً من القمة، المرة القادمة لك!'
    ],
    finishOther: [
      'يصل في المركز {pos} من {field}. حاول مرة أخرى، أنت قادر!',
      'انتهى السباق في المركز {pos}. التدريب يصنع الأبطال!'
    ]
  },
  fr: {
    start: [
      "Feux éteints, c'est parti !",
      "Trois, deux, un… ils sont partis ! Quel départ !",
      "La course est lancée ! Un départ fulgurant !"
    ],
    gainPosition: [
      "Superbe dépassement ! Tu es maintenant P{pos} !",
      "Il passe comme une fusée ! P{pos} !",
      "Il n'attend personne ! Le voilà P{pos} !"
    ],
    losePosition: [
      "Oh, il se fait dépasser… retour en P{pos}.",
      "Attention, tu as reculé en P{pos}.",
      "Une place perdue, P{pos} maintenant. Ne lâche rien !"
    ],
    takeLead: [
      "Il prend la tête ! P1 !",
      "Tu mènes la course ! Garde-la !",
      "En tête ! Le public est debout !"
    ],
    loseLead: [
      "La tête est perdue ! Va le chercher !",
      "Il a perdu la tête… il reste du temps pour la reprendre !"
    ],
    halfway: [
      "Mi-course ! Tu es P{pos} sur {field}.",
      "La moitié de la distance. P{pos}, et tout reste possible !"
    ],
    finalStretch: [
      "Dernier kilomètre ! C'est maintenant ou jamais !",
      "La ligne d'arrivée approche ! Donne tout !",
      "Dernière ligne droite ! Chaque seconde compte !"
    ],
    nitro: [
      "Nitro ! Regardez cette vitesse !",
      "Nitro enclenché… il s'envole !",
      "Nitro activé ! Il avale la route !"
    ],
    rivalNitro: [
      "Un rival enclenche le nitro ! Attention !",
      "{name} lance le nitro, il veut ta place !"
    ],
    hit: [
      "Contact latéral ! Reste sur la piste !",
      "Oh, quel choc !",
      "{name} te percute ! Ne te laisse pas pousser !"
    ],
    blocked: [
      "{name} te bloque ! Trouve une ouverture !",
      "La porte est fermée ! Change de voie !"
    ],
    revenge: [
      "{name} est furieux ! Il revient sur toi !",
      "Tu l'as dépassé, et maintenant il veut sa revanche !"
    ],
    flightUnlock: [
      "Le vol est débloqué ! Montre-leur ce que tu sais faire !"
    ],
    takeoff: [
      "La voiture décolle ! Quel spectacle !",
      "Les ailes s'ouvrent… et il est dans le ciel !"
    ],
    finishWin: [
      "Il gagne ! Champion de la course ! Félicitations !",
      "Victoire ! Une course de champion !",
      "P1 sous le drapeau ! Le public est en délire !"
    ],
    finishPodium: [
      "P{pos} à l'arrivée ! Une place sur le podium, belle course !",
      "P{pos} ! Si proche de la victoire, la prochaine fois sera la bonne !"
    ],
    finishOther: [
      "P{pos} sur {field} à l'arrivée. Recommence, tu peux le faire !",
      "Course terminée en P{pos}. C'est en s'entraînant qu'on devient champion !"
    ]
  },
  en: {
    start: [
      "Lights out, and away we go!",
      "Three, two, one… they're off! What a start!",
      "And the race is on! A blistering launch!"
    ],
    gainPosition: [
      "Brilliant overtake! You're up to P{pos}!",
      "Past him like he's standing still! P{pos}!",
      "No waiting around! Into P{pos}!"
    ],
    losePosition: [
      "Oh, he's been passed… down to P{pos}.",
      "Careful now, you've dropped to P{pos}.",
      "Lost a place, P{pos} now. Don't give up!"
    ],
    takeLead: [
      "He takes the lead! P1!",
      "You're leading this race! Hold it!",
      "Out in front! The crowd is on its feet!"
    ],
    loseLead: [
      "The lead is gone! Chase him down!",
      "He's lost the lead… still time to take it back!"
    ],
    halfway: [
      "Halfway there! You're P{pos} of {field}.",
      "Half the distance done. P{pos}, and plenty still to play for!"
    ],
    finalStretch: [
      "Final kilometre! Now or never!",
      "The finish line is in sight! Give it everything!",
      "Last stretch! Every second counts!"
    ],
    nitro: [
      "Nitro! Look at that speed!",
      "Nitro fired… he's flying!",
      "Nitro on! Eating up the road!"
    ],
    rivalNitro: [
      "A rival hits the nitro! Watch out!",
      "{name} goes for the nitro, he wants that place!"
    ],
    hit: [
      "Side contact! Keep it on the road!",
      "Ooh, big hit there!",
      "{name} slams into you! Don't let him push you off!"
    ],
    blocked: [
      "{name} is blocking you! Find a gap!",
      "The door is shut! Switch lanes!"
    ],
    revenge: [
      "{name} is furious! He's coming back at you!",
      "You passed him, and now he wants revenge!"
    ],
    flightUnlock: [
      "Flight unlocked! Show them what you've got!"
    ],
    takeoff: [
      "The car is airborne! What a sight!",
      "Wings out… and he's in the sky!"
    ],
    finishWin: [
      "He wins it! Race champion! Congratulations!",
      "Victory! That was a champion's drive!",
      "P1 at the flag! The crowd goes wild!"
    ],
    finishPodium: [
      "P{pos} at the finish! A podium place, great drive!",
      "P{pos}! So close to the top, next time it's yours!"
    ],
    finishOther: [
      "P{pos} of {field} at the line. Go again, you can do it!",
      "Race over in P{pos}. Practice makes champions!"
    ]
  }
};

// Lines for a female driver (متسابقة): same events, feminine grammar / "she".
// Only events whose wording changes are listed; the others use COMMENTARY_LINES as they are.
export const FEMALE_LINES = {
  ar: {
    gainPosition: [
      'تجاوز رائع! أنتِ الآن في المركز {pos}!',
      'تمرّ كالريح! المركز {pos}!',
      'لا تنتظر أحداً! تتقدم إلى المركز {pos}!'
    ],
    losePosition: [
      'أوه! تم تجاوزكِ… تراجعتِ إلى المركز {pos}.',
      'انتبهي! أنتِ الآن في المركز {pos}.',
      'خسرتِ مركزاً، والآن المركز {pos}. لا تستسلمي!'
    ],
    takeLead: [
      'إنها في الصدارة! المركز الأول!',
      'القيادة لكِ الآن! حافظي عليها!',
      'أنتِ الأولى! الجماهير تقف لكِ!'
    ],
    loseLead: [
      'ضاعت الصدارة! عليكِ أن تلاحقي المتصدر!',
      'خُطفت منكِ القيادة… ما زال هناك وقت لاستعادتها!'
    ],
    halfway: [
      'وصلنا إلى منتصف السباق! أنتِ في المركز {pos} من {field}.',
      'قطعنا نصف المسافة. المركز {pos}، والسباق ما زال طويلاً!'
    ],
    finalStretch: [
      'الكيلومتر الأخير! الآن أو أبداً!',
      'خط النهاية يقترب! أعطي كل ما لديكِ!',
      'المرحلة الأخيرة! كل ثانية مهمة!'
    ],
    nitro: [
      'نيترو! انظروا إلى هذه السرعة!',
      'أشعلت النيترو… إنها تطير!',
      'النيترو يعمل! الطريق تُطوى طياً!'
    ],
    rivalNitro: [
      'المنافس يشعل النيترو! انتبهي!',
      '{name} يطلق النيترو، يريد أن يتجاوزكِ!'
    ],
    hit: [
      'ضربة جانبية! حافظي على سيارتكِ!',
      'يا له من اصطدام قوي!',
      '{name} يصطدم بكِ! لا تدعيه يخرجكِ من الطريق!'
    ],
    blocked: [
      '{name} يغلق عليكِ الطريق! ابحثي عن ثغرة!',
      'الطريق مغلق! غيّري المسار!'
    ],
    revenge: [
      '{name} غاضب! سيحاول الرد!',
      'تجاوزتِه، والآن يريد الانتقام!'
    ],
    flightUnlock: [
      'تم فتح الطيران! أريهم ما تستطيعين فعله!'
    ],
    takeoff: [
      'السيارة تطير! يا له من مشهد!',
      'الأجنحة تنفتح… وها هي في السماء!'
    ],
    finishWin: [
      'تصل أولاً! بطلة السباق! مبروك!',
      'فوز رائع! هذا سباق البطلات!',
      'المركز الأول! الجماهير تصفق لكِ!'
    ],
    finishPodium: [
      'تصل في المركز {pos}! مكان على منصة التتويج، أداء ممتاز!',
      'المركز {pos}! قريبة جداً من القمة، المرة القادمة لكِ!'
    ],
    finishOther: [
      'تصل في المركز {pos} من {field}. حاولي مرة أخرى، أنتِ قادرة!',
      'انتهى السباق في المركز {pos}. التدريب يصنع البطلات!'
    ]
  },
  fr: {
    gainPosition: [
      "Superbe dépassement ! Tu es maintenant P{pos} !",
      "Elle passe comme une fusée ! P{pos} !",
      "Elle n'attend personne ! La voilà P{pos} !"
    ],
    losePosition: [
      "Oh, elle se fait dépasser… retour en P{pos}.",
      "Attention, tu as reculé en P{pos}.",
      "Une place perdue, P{pos} maintenant. Ne lâche rien !"
    ],
    takeLead: [
      "Elle prend la tête ! P1 !",
      "Tu mènes la course ! Garde-la !",
      "En tête ! Le public est debout !"
    ],
    loseLead: [
      "La tête est perdue ! Va le chercher !",
      "Elle a perdu la tête… il reste du temps pour la reprendre !"
    ],
    nitro: [
      "Nitro ! Regardez cette vitesse !",
      "Nitro enclenché… elle s'envole !",
      "Nitro activé ! Elle avale la route !"
    ],
    takeoff: [
      "La voiture décolle ! Quel spectacle !",
      "Les ailes s'ouvrent… et elle est dans le ciel !"
    ],
    finishWin: [
      "Elle gagne ! Championne de la course ! Félicitations !",
      "Victoire ! Une course de championne !",
      "P1 sous le drapeau ! Le public est en délire !"
    ]
  },
  en: {
    losePosition: [
      "Oh, she's been passed… down to P{pos}.",
      "Careful now, you've dropped to P{pos}.",
      "Lost a place, P{pos} now. Don't give up!"
    ],
    takeLead: [
      "She takes the lead! P1!",
      "You're leading this race! Hold it!",
      "Out in front! The crowd is on its feet!"
    ],
    loseLead: [
      "The lead is gone! Chase him down!",
      "She's lost the lead… still time to take it back!"
    ],
    nitro: [
      "Nitro! Look at that speed!",
      "Nitro fired… she's flying!",
      "Nitro on! Eating up the road!"
    ],
    takeoff: [
      "The car is airborne! What a sight!",
      "Wings out… and she's in the sky!"
    ],
    finishWin: [
      "She wins it! Race champion! Congratulations!",
      "Victory! That was a champion's drive!",
      "P1 at the flag! The crowd goes wild!"
    ]
  }
};

export const COMMENTARY_MODES = ['off', 'ar', 'fr', 'en', 'mix'];
export const COMMENTARY_LANGS = ['ar', 'fr', 'en'];

// Events that may cut in even if the commentator just spoke.
const PRIORITY = { start: 3, finishWin: 3, finishPodium: 3, finishOther: 3, takeLead: 2, loseLead: 2, finalStretch: 2, flightUnlock: 2, halfway: 1 };

// Seconds before the same kind of event can be commented again.
const EVENT_COOLDOWN = {
  gainPosition: 5, losePosition: 6, takeLead: 8, loseLead: 8, nitro: 12, rivalNitro: 14,
  hit: 7, blocked: 10, revenge: 12, takeoff: 15,
  halfway: 9999, finalStretch: 9999, start: 9999, flightUnlock: 9999,
  finishWin: 9999, finishPodium: 9999, finishOther: 9999
};

const MIN_GAP_SECONDS = 3.2;

export function fillLine(template, data = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) => (data[key] ?? '').toString()).replace(/\s{2,}/g, ' ').trim();
}

// random: () => 0..1 (passed in for tests).
export function createCommentator({ random = Math.random } = {}) {
  let lastSpokenAt = -Infinity;
  let mixTurn = 0;
  const lastByEvent = new Map();
  const lastLine = new Map();

  function pickTemplate(lang, type, data, gender = 'male') {
    let lines = (gender === 'female' && FEMALE_LINES[lang]?.[type]) || COMMENTARY_LINES[lang]?.[type];
    if (!lines || lines.length === 0) return null;
    if (!data.name) lines = lines.filter(line => !line.includes('{name}'));
    if (lines.length === 0) return null;
    let index = Math.floor(random() * lines.length) % lines.length;
    const key = `${lang}:${gender}:${type}`;
    if (lines.length > 1 && lines[index] === lastLine.get(key)) index = (index + 1) % lines.length;
    lastLine.set(key, lines[index]);
    return lines[index];
  }

  return {
    // mode: 'ar' | 'fr' | 'en' | 'mix' | 'off'. Returns { type, lang, text, priority } or null (stay quiet).
    // gender: 'male' (متسابق) or 'female' (متسابقة).
    say(type, data = {}, timeSeconds = 0, mode = 'ar', gender = 'male') {
      if (mode === 'off' || !COMMENTARY_LINES.ar[type]) return null;
      const priority = PRIORITY[type] || 0;
      if (timeSeconds - (lastByEvent.get(type) ?? -Infinity) < (EVENT_COOLDOWN[type] ?? 6)) return null;
      if (priority < 2 && timeSeconds - lastSpokenAt < MIN_GAP_SECONDS) return null;
      const lang = mode === 'mix' ? (mixTurn++ % 2 === 0 ? 'ar' : 'en') : (['en', 'fr'].includes(mode) ? mode : 'ar');
      const template = pickTemplate(lang, type, data, gender);
      if (!template) return null;
      lastByEvent.set(type, timeSeconds);
      lastSpokenAt = timeSeconds;
      const englishData = data.name ? { ...data, name: DRIVER_NAMES_EN[data.name] || data.name } : data;
      const text = fillLine(template, lang === 'en' ? englishData : data);
      // The same line in the other languages, used when the device has no voice for the chosen one.
      const texts = { [lang]: text };
      for (const other of ['ar', 'fr', 'en']) {
        if (other === lang) continue;
        const otherData = other === 'ar' ? data : englishData;
        const otherTemplate = pickTemplate(other, type, otherData, gender);
        if (otherTemplate) texts[other] = fillLine(otherTemplate, otherData);
      }
      const englishText = lang === 'ar' ? (texts.en || null) : null;
      return { type, lang, text, englishText, texts, priority };
    },
    reset() {
      lastSpokenAt = -Infinity;
      mixTurn = 0;
      lastByEvent.clear();
      lastLine.clear();
    }
  };
}

// Watches the race every frame and turns changes into events.
// A position change is reported only once it holds for `stableSeconds` (no chatter when cars run side by side).
export function createRaceWatcher({ stableSeconds = 0.9 } = {}) {
  let announced = null;
  let candidate = null;
  let candidateSince = 0;
  let halfwayDone = false;
  let finalDone = false;

  return {
    // { time, position, field, progress (0..1), remainingMeters (number or Infinity) }
    update({ time, position, field, progress = 0, remainingMeters = Infinity }) {
      const events = [];
      if (field > 1 && Number.isFinite(position)) {
        if (announced === null) {
          announced = position;
        } else if (position === announced) {
          candidate = null;
        } else if (candidate !== position) {
          candidate = position;
          candidateSince = time;
        } else if (time - candidateSince >= stableSeconds) {
          const previous = announced;
          announced = position;
          candidate = null;
          if (position === 1) events.push({ type: 'takeLead', data: { pos: 1, field } });
          else if (previous === 1) events.push({ type: 'loseLead', data: { pos: position, field } });
          else if (position < previous) events.push({ type: 'gainPosition', data: { pos: position, field } });
          else events.push({ type: 'losePosition', data: { pos: position, field } });
        }
      }
      if (!finalDone && Number.isFinite(remainingMeters) && remainingMeters > 0 && remainingMeters <= 1000) {
        finalDone = true;
        halfwayDone = true;
        events.push({ type: 'finalStretch', data: { pos: position, field } });
      } else if (!halfwayDone && progress >= 0.5 && progress < 0.9) {
        halfwayDone = true;
        events.push({ type: 'halfway', data: { pos: position, field } });
      }
      return events;
    },
    reset() {
      announced = null;
      candidate = null;
      halfwayDone = false;
      finalDone = false;
    }
  };
}

export function finishEventType(position, won) {
  if (won) return 'finishWin';
  if (position <= 3) return 'finishPodium';
  return 'finishOther';
}

// Picks the best installed voice for a language: natural/online voices first, then male commentator-style voices.
// voices: [{ name, lang, localService }]
export function pickVoice(voices = [], lang = 'ar') {
  const matching = voices.filter(voice => (voice.lang || '').toLowerCase().replace('_', '-').startsWith(lang));
  if (matching.length === 0) return null;
  const score = voice => {
    const name = voice.name || '';
    let points = 0;
    if (/natural|neural|online/i.test(name)) points += 6;
    if (/google/i.test(name)) points += 3;
    if (/hamed|naayf|shakir|omar|moaz|jamal|ali|guy|ryan|davis|andrew|christopher|david|mark|uk english male|paul|henri|remy|thomas|gerard|yves|antoine/i.test(name)) points += 2;
    if (lang === 'ar' && /ar-(sa|ma|eg|ae)/i.test(voice.lang)) points += 1;
    if (lang === 'en' && /en-(gb|us)/i.test(voice.lang)) points += 1;
    return points;
  };
  return [...matching].sort((a, b) => score(b) - score(a))[0];
}
