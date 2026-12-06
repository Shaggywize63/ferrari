/* HP Matchday · settings that can change without touching the app code. */
window.MD_CONFIG = {
  // Official club crest, as supplied by the client. Set to '' to hide it.
  // It is shown in the header and on the card only; never on the jersey.
  crest: 'assets/crest.png',

  // Game length in seconds, and how many games one player may play (their best score counts).
  gameSeconds: 60,
  maxGames: 2,

  // Seconds without a touch or key press before a station returns to its first screen.
  idleSeconds: 150,

  // Sounds, as supplied by the client. Remove a line to silence that sound; `sounds: {}` silences everything.
  //   music  background track on every screen except the game (loops)
  //   game   background track during the penalty game (loops, restarts with each game)
  //   cheer  applause when the player scores, or makes a save as goalkeeper
  // Other moments can be given a file the same way: kick, save, miss, conceded, whistle, shutter.
  sounds: {
    music: 'assets/audio/background.mp3',
    game: 'assets/audio/match.mp3',
    cheer: 'assets/audio/applause.mp3'
  },
  volume: { music: .35, game: .45, cheer: .9 },

  // What each station shows off, on its closing screen (copy from the client's deck
  // "HP x Real Madrid Experience Zone": OmniBook 5, OmniBook X, HyperX OMEN + HyperX headset).
  products: {
    1: {
      head: 'How do you like your player picture?', prod: 'HP OmniBook 5', icon: 'cam',
      heroTitle: '5MP IR CAMERA WITH AUTO-SWITCH HDR',
      heroText: 'Look great in every shot! Enjoy effortless, secure face unlock with Windows.',
      moreLabel: 'There’s more to discover',
      feat: [['UP TO 2K OLED DISPLAY', 'Rich, accurate colours with 100% DCI-P3.'],
             ['ULTRA-LIGHT DESIGN', 'Under 1.5 kg and just 1.5 cm thin.'],
             ['LONG-LASTING BATTERY', '20+ hours of battery life. Get 50% charge in just 30 minutes.']],
      nextHead: 'Ready to design your jersey?', nextCta: 'Head to Station 02'
    },
    2: {
      head: 'Did you get your player jersey?', prod: 'HP OmniBook X', icon: 'screen',
      heroTitle: 'UP TO 3K OLED DISPLAY',
      heroText: 'Experience your creation come alive with 100% DCI-P3 and 500 nits brightness.',
      moreLabel: 'There’s more to discover',
      feat: [['UP TO 20 HOURS BATTERY', 'Shoot, edit and create without searching for a plug.'],
             ['SEAMLESS CONNECTIVITY', 'USB-A, HDMI and dual-sided USB-C.'],
             ['PREMIUM METAL DESIGN', '3-piece metal body with dual-anodised finish.']],
      nextHead: 'Ready for the match day?', nextCta: 'Head to Station 03'
    },
    3: {
      head: 'Did you match your way to victory?', prod: 'HyperX OMEN + HyperX headset', icon: 'keys',
      heroTitle: '8K POLLING RATE KEYBOARD + DETACHABLE NOISE-CANCELLING MICROPHONE',
      heroText: 'Experience up to 4x faster keyboard response and clearer in-game communication with reduced background noise.',
      moreLabel: 'More reasons to love HyperX OMEN',
      feat: [['180Hz DISPLAY', '91% screen-to-body ratio and 500 nits brightness.'],
             ['OMEN TEMPEST COOLING', 'Self-cleaning fans for consistent cooling.'],
             ['170W TPP + UNLEASHED MODE', 'Built to unleash peak performance.']],
      nextHead: 'Print your HP Player Card and take home a memory!', nextCta: 'Head to Station 04'
    }
  },
  // Station 04 prints the card; named on the closing screen with the laptops.
  printer: 'HP Smart Tank printer'
};
