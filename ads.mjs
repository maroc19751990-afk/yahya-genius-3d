// Ads (Google H5 Games Ads / Ad Placement API). OFF until AdSense approves the game.
//
// To turn ads on after approval:
//   1) put your AdSense publisher ID in ADS_CONFIG.adClient (ca-pub-...)
//   2) set ADS_CONFIG.enabled = true
//   3) update privacy.html (ads collect data) before publishing
//
// Test the flow without real ads: open the game with ?ads=test (a fake 3-second ad).

export const ADS_CONFIG = {
  enabled: false,
  adClient: '',              // e.g. 'ca-pub-1234567890123456'
  interstitialEveryRaces: 3  // at most one ad between races every N races
};

export function adsMode({ config = ADS_CONFIG, search = '' } = {}) {
  if (/[?&]ads=test\b/.test(search)) return 'test';
  if (config.enabled && /^ca-pub-\d{10,20}$/.test(config.adClient)) return 'live';
  return 'off';
}

// Between races: only every N finished races, never twice in a row.
export function shouldShowInterstitial(racesSinceLastAd, everyRaces = ADS_CONFIG.interstitialEveryRaces) {
  return Number.isInteger(everyRaces) && everyRaces > 0 && racesSinceLastAd >= everyRaces;
}

const TEST_STYLE = `
#fakeAd{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:rgba(0,0,0,.92);color:#fff;font-family:inherit;text-align:center}
#fakeAd div{border:2px dashed #ffd166;border-radius:14px;padding:30px 40px}
#fakeAd strong{display:block;font-size:26px;margin-bottom:8px}
#fakeAd span{color:#9fb2cc}
`;

function fakeAd(label) {
  return new Promise(resolve => {
    if (!document.getElementById('fakeAdStyle')) {
      const style = document.createElement('style');
      style.id = 'fakeAdStyle';
      style.textContent = TEST_STYLE;
      document.head.appendChild(style);
    }
    const box = document.createElement('div');
    box.id = 'fakeAd';
    box.innerHTML = `<div><strong>🎬 إشهار تجريبي</strong><span>${label} · 3 ثواني</span></div>`;
    document.body.appendChild(box);
    setTimeout(() => { box.remove(); resolve(); }, 3000);
  });
}

// hooks: { mute(), unmute() } so the game is silent while an ad plays.
export function createAds({ mode = adsMode({ search: typeof location !== 'undefined' ? location.search : '' }), hooks = {} } = {}) {
  let ready = mode === 'test';
  if (mode === 'live' && typeof document !== 'undefined') {
    window.adsbygoogle = window.adsbygoogle || [];
    window.adBreak = window.adConfig = function adPush(options) { window.adsbygoogle.push(options); };
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADS_CONFIG.adClient)}`;
    script.crossOrigin = 'anonymous';
    script.dataset.adFrequencyHint = '120s';
    script.addEventListener('load', () => { ready = true; });
    document.head.appendChild(script);
    window.adConfig({ preloadAdBreaks: 'on', sound: 'on', onReady: () => { ready = true; } });
  }

  return {
    mode,
    get available() { return mode !== 'off' && ready; },

    // Resolves true only if the player watched the whole ad (then give the reward).
    async rewarded(name = 'reward') {
      if (mode === 'off') return false;
      if (mode === 'test') {
        hooks.mute?.();
        await fakeAd('مكافأة');
        hooks.unmute?.();
        return true;
      }
      return new Promise(resolve => {
        let rewarded = false;
        window.adBreak({
          type: 'reward',
          name,
          beforeAd: () => hooks.mute?.(),
          afterAd: () => hooks.unmute?.(),
          beforeReward: showAdFn => showAdFn(),
          adViewed: () => { rewarded = true; },
          adDismissed: () => { rewarded = false; },
          adBreakDone: () => resolve(rewarded)
        });
      });
    },

    // Full-screen ad at a natural break (between races). Resolves when it is over or skipped.
    async interstitial(name = 'between-races') {
      if (mode === 'off') return;
      if (mode === 'test') {
        hooks.mute?.();
        await fakeAd('بين السباقات');
        hooks.unmute?.();
        return;
      }
      await new Promise(resolve => {
        window.adBreak({
          type: 'next',
          name,
          beforeAd: () => hooks.mute?.(),
          afterAd: () => hooks.unmute?.(),
          adBreakDone: () => resolve()
        });
      });
    }
  };
}
