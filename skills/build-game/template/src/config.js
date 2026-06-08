// =============================================================
// GAME CONFIG / TUNING  ——  EDIT POINT #3 (tuning)
// All knobs a member touches to change the feel live here.
// =============================================================
window.GAME = {
  WIDTH: 480,
  HEIGHT: 800,
  TITLE: 'CCC GAME KIT',
  SUBTITLE: 'a juicy Phaser starter',
  BG_COLOR: '#0b0b14',
  ACCENT: '#e74008',      // David's brand orange
  BEST_KEY: 'ccc-kit-best',

  // ---- gameplay tuning (override per game) ----
  tuning: {
    startLives: 3,
    spawnEveryMs: 900,     // initial spawn interval
    spawnMinMs: 350,       // fastest spawn interval
    fallSpeed: 180,        // initial fall speed (px/s)
    fallSpeedMax: 620,     // max fall speed
    rampEveryMs: 6000,     // how often difficulty ramps
    playerSpeed: 520,      // keyboard move speed (px/s)
  },
};
