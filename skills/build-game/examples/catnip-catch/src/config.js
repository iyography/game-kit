// =============================================================
// CATNIP CATCH — config / tuning
// A cozy night-kitchen game: the cat catches falling fish and
// dodges falling bombs. +1 per fish, lose a life per bomb hit
// or missed fish, 3 lives, escalating fall speed.
// =============================================================
window.GAME = {
  WIDTH: 480,
  HEIGHT: 800,
  TITLE: 'CATNIP CATCH',
  SUBTITLE: 'catch the fish, dodge the bombs',
  BG_COLOR: '#13101f',
  ACCENT: '#e74008',      // David's brand orange
  BEST_KEY: 'catnip-catch-best',

  tuning: {
    startLives: 3,
    spawnEveryMs: 850,
    spawnMinMs: 340,
    fallSpeed: 190,
    fallSpeedMax: 640,
    rampEveryMs: 5500,
    playerSpeed: 540,
  },
};
