/* ============================================================================
   PROYEK: SUPER WEDDING BROS - FERRY & RAHMAH (PRO EDITION)
   FILE: script.js
   DESKRIPSI:
   - Terhubung langsung ke Google Apps Script Web App (/exec).
   - Musik Latar 8-Bit Chiptune khas Super Mario (Web Audio API Sequencer) +
     Efek Suara Retro + Opsional MP3/Google Drive.
   - Offscreen Pixel-Art Sprite Engine Multi-Frame (Ferry: diam/lari/lompat
     tangan ke atas khas Mario/selebrasi, Rahmah, Goomba, Piranha Plant,
     Blok Bersayap, Beanstalk, Bukit Kapsul, & Kastil Bata Bertingkat).
   - Sinkronisasi Ukuran (Zoom) & Posisi X/Y Photo Inspector ke Halaman
     Undangan maupun Seluruh Pop-Up di Dalam Game.
   - Generator Template Excel Asli (.xlsx) & Impor File Excel (.xlsx/.xls)
     Per Kolom/Sel di Admin Studio Tab 4.
   ============================================================================ */

/**
 * URL WEB APP (/exec) GOOGLE APPS SCRIPT AKTIF:
 */
const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzfB3QLSLDCZbhokWYrrbqnLDl6KyB4FAxiGvBiFceyWDudxI65n1wAKTwq9dlPLas8/exec';
const LOCAL_STORAGE_KEY = 'super_wedding_bros_pro_config_v4';

/**
 * KONFIGURASI DEFAULT LENGKAP (100% DINAMIS & BISA DI-CUSTOM LEWAT ADMIN)
 */
const DEFAULT_CONFIG = {
  GAME_TITLE: 'SUPER WEDDING BROS.',
  WORLD_THEME: 'sky', // 'sky' (Classic Super Mario Sky Blue) | 'pastel' (Pastel Pink Romance)
  WORLD_CODE: 'WORLD 19-12',
  ADMIN_PIN: '191226',

  // Mempelai
  GROOM_FULL_NAME: 'Ferry Pratama, S.Kom.',
  GROOM_SHORT_NAME: 'Ferry',
  GROOM_PARENTS: 'Putra Pertama Bpk. Hendra Wijaya & Ibu Ratna Dewi',
  GROOM_IG: '@ferrypratama',
  BRIDE_FULL_NAME: 'Rahmah Aulia Putri, S.Pd.',
  BRIDE_SHORT_NAME: 'Rahmah',
  BRIDE_PARENTS: 'Putri Bungsu Bpk. Ahmad Fauzi & Ibu Siti Aminah',
  BRIDE_IG: '@rahmaahaulia',

  // Ayat & Sambutan Mempelai
  QUOTE_TEXT: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya... (QS. Ar-Rum: 21)',
  ALI_QUOTE: 'Apa yang menjadi takdirmu, akan menemukan jalannya untuk menemukanmu. — Ali Bin Abu Thalib',
  CREATOR_TITLE: 'SAMBUTAN HANGAT MEMPELAI',
  CREATOR_MESSAGE: 'Selamat datang di dunia petualangan kecil kami! Kami merancang undangan ini agar setiap langkah menuju hari bahagia kami bisa ikut kamu rasakan dengan penuh keceriaan. Kehadiran dan doa restumu adalah power-up terindah dalam perjalanan rumah tangga kami.',
  CREATOR_SIGN: '— DENGAN CINTA, FERRY & RAHMAH',

  // Tanggal, Jam, Countdown & Timeline 100% Dinamis
  HERO_DATE_TEXT: '19 - 20 DESEMBER 2026 • BANDUNG',
  COUNTDOWN_ISO: '2026-12-19T08:00:00+07:00',
  AKAD_TITLE: 'AKAD NIKAH',
  AKAD_DATE: 'Sabtu, 19 Desember 2026',
  AKAD_TIME: '08.00 WIB - Selesai',
  AKAD_PLACE: 'Grand Ballroom Taman Kencana, Bandung',
  RESEPSI_TITLE: 'RESEPSI',
  RESEPSI_DATE: 'Minggu, 20 Desember 2026',
  RESEPSI_TIME: '10.00 WIB - Selesai',
  RESEPSI_PLACE: 'Grand Ballroom Taman Kencana, Bandung',
  VENUE_ADDRESS: 'Grand Ballroom Taman Kencana, Jl. Merdeka No. 88, Bandung',
  MAPS_URL: 'https://maps.google.com/?q=Grand+Ballroom+Taman+Kencana+Bandung',

  TIMELINE_1_TIME: '19 Des • 08.00 WIB',
  TIMELINE_1_DESC: 'Prosesi Akad Nikah',
  TIMELINE_2_TIME: '19 Des • 10.00 WIB',
  TIMELINE_2_DESC: 'Sesi Foto Keluarga & Sahabat',
  TIMELINE_3_TIME: '20 Des • 10.00 WIB',
  TIMELINE_3_DESC: 'Resepsi & Jamuan Tamu',
  TIMELINE_4_TIME: 'Sabtu & Minggu',
  TIMELINE_4_DESC: 'Hiburan Pentas Live Music',

  // Kisah Cinta 3 Babak
  STORY_1_TITLE: 'Babak I: Pertemuan Tak Terduga (2022)',
  STORY_1_DESC: 'Berawal dari proyek kolaborasi yang mempertemukan dua insan berbeda karakter, obrolan ringan berubah menjadi diskusi hangat tentang mimpi dan masa depan.',
  STORY_2_TITLE: 'Babak II: Janji & Lamaran (Oktober 2025)',
  STORY_2_DESC: 'Setelah melewati jarak, kesibukan, dan saling menguatkan dalam suka maupun duka, pada Oktober 2025 Ferry meminang Rahmah di hadapan kedua keluarga.',
  STORY_3_TITLE: 'Babak III: Menuju Pelaminan (Desember 2026)',
  STORY_3_DESC: 'Dengan memohon ridho Allah SWT, kedua keluarga bersatu mengiringi langkah kami menuju ikrar suci pernikahan pada 19 - 20 Desember 2026.',

  // Amplop, Panduan & Buku Tamu
  BANK_1_NAME: 'BCA',
  BANK_1_NUMBER: '7740192834',
  BANK_1_OWNER: 'Ferry Pratama',
  BANK_2_NAME: 'MANDIRI',
  BANK_2_NUMBER: '1300084920112',
  BANK_2_OWNER: 'Rahmah Aulia Putri',
  GIFT_ADDRESS: 'Jl. Merdeka No. 88, Kec. Sumur Bandung, Kota Bandung',
  DRESS_CODE: 'Formal / Pastel & Earth Tone Elegan',
  KIDS_POLICY: 'Tamu dipersilakan membawa buah hati dengan tetap mendampingi selama prosesi akad berlangsung.',
  TURUT_MENGUNDANG: 'Keluarga Besar Bpk. Hendra Wijaya & Keluarga Besar Bpk. Ahmad Fauzi',
  RSVP_HEADING: 'BUKU TAMU & RSVP',
  RSVP_SUBTITLE: 'Kirimkan konfirmasi kehadiran dan doa restu terbaikmu untuk perjalanan rumah tangga kami.',

  // Photo Inspector (8 Slot: URL + Zoom + Pos X/Y)
  PHOTO_GROOM: 'https://lh3.googleusercontent.com/d/14UG0A83377SSCJpsuS69999OjMA0rCFN=w800',
  PHOTO_GROOM_ZOOM: '100',
  PHOTO_GROOM_X: '50',
  PHOTO_GROOM_Y: '30',

  PHOTO_BRIDE: 'https://lh3.googleusercontent.com/d/12PdzgPoT_62umBe-q9mEjeLsOQoO_0Ol=w800',
  PHOTO_BRIDE_ZOOM: '100',
  PHOTO_BRIDE_X: '50',
  PHOTO_BRIDE_Y: '30',

  GALLERY_1: 'https://lh3.googleusercontent.com/d/1T4gKx7nAWixdKkkrkZQCC4tR48UpU2Fq=w800',
  GALLERY_1_ZOOM: '100',
  GALLERY_1_X: '50',
  GALLERY_1_Y: '50',

  GALLERY_2: 'https://lh3.googleusercontent.com/d/1uQ6JB_dnqdCC4gWFtNzRx08QPYal7Agn=w800',
  GALLERY_2_ZOOM: '100',
  GALLERY_2_X: '50',
  GALLERY_2_Y: '50',

  GALLERY_3: 'https://lh3.googleusercontent.com/d/1kPgS0OubixHFyzNE10Vohqapa3aSSUeK=w800',
  GALLERY_3_ZOOM: '100',
  GALLERY_3_X: '50',
  GALLERY_3_Y: '50',

  GALLERY_4: 'https://lh3.googleusercontent.com/d/1PsTxh2CWQBhOg05xpmxOyBG2AM5TEP3n=w800',
  GALLERY_4_ZOOM: '100',
  GALLERY_4_X: '50',
  GALLERY_4_Y: '50',

  GALLERY_5: 'https://lh3.googleusercontent.com/d/14UG0A83377SSCJpsuS69999OjMA0rCFN=w800',
  GALLERY_5_ZOOM: '100',
  GALLERY_5_X: '50',
  GALLERY_5_Y: '50',

  GALLERY_6: 'https://lh3.googleusercontent.com/d/12PdzgPoT_62umBe-q9mEjeLsOQoO_0Ol=w800',
  GALLERY_6_ZOOM: '100',
  GALLERY_6_X: '50',
  GALLERY_6_Y: '50',

  // Sprite Karakter Kustom (Opsional), Audio & Multi-Twibbon
  CUSTOM_GROOM_SPRITE: '',
  CUSTOM_BRIDE_SPRITE: '',
  AUDIO_URL: '',
  TWIBBON_URL: '',
  TWIBBON_LIST_JSON: '[]'
};

// Daftar Slot untuk Photo Inspector Tab 2
const PHOTO_SLOTS = [
  { key: 'PHOTO_GROOM', domId: 'img-groom', label: 'Foto Mempelai Pria' },
  { key: 'PHOTO_BRIDE', domId: 'img-bride', label: 'Foto Mempelai Wanita' },
  { key: 'GALLERY_1', domId: 'img-gal-1', label: 'Galeri Foto 1 (Kisah Babak 1)' },
  { key: 'GALLERY_2', domId: 'img-gal-2', label: 'Galeri Foto 2 (Kisah Babak 2)' },
  { key: 'GALLERY_3', domId: 'img-gal-3', label: 'Galeri Foto 3 (Kisah Babak 3)' },
  { key: 'GALLERY_4', domId: 'img-gal-4', label: 'Galeri Foto 4' },
  { key: 'GALLERY_5', domId: 'img-gal-5', label: 'Galeri Foto 5' },
  { key: 'GALLERY_6', domId: 'img-gal-6', label: 'Galeri Foto 6' }
];

let appConfig = Object.assign({}, DEFAULT_CONFIG);
let twibbonTemplates = []; // [{ id, name, url }]
let pendingNewTwibbonDataUrl = '';
let selectedTwibbonIdx = 0;

let guestParams = {
  nama: 'Tamu Undangan',
  sesi: 'all',
  guestId: 'GUEST-0001',
  isAdminUrl: false
};

// State Ucapan, Leaderboard & Admin
let allLoadedWishes = [
  {
    timestamp: '03/12/2026 09:00:00',
    id: 'RSVP-0001',
    nama: 'Bpk. Ahmad Fauzi & Keluarga',
    kehadiran: 'Hadir',
    pax: '2',
    ucapan: 'Barakallahu lakuma wa baraka alaika wa jamaa bainakuma fii khoir. Semoga sakinah mawaddah warahmah untuk Ferry & Rahmah.'
  },
  {
    timestamp: '03/12/2026 09:15:00',
    id: 'RSVP-0002',
    nama: 'Dimas Pratama',
    kehadiran: 'Hadir',
    pax: '1',
    ucapan: 'Seru banget undangannya versi Super Mario! Selamat menempuh hidup baru Ferry & Rahmah.'
  },
  {
    timestamp: '03/12/2026 09:30:00',
    id: 'RSVP-0003',
    nama: 'Nadia & Partner',
    kehadiran: 'Hadir',
    pax: '2',
    ucapan: 'Selamat berbahagia untuk kedua mempelai! Doa terbaik kami menyertai langkah kalian.'
  }
];
let totalWishesCount = 3;
let ucapanOffset = 3;
let hasMoreUcapanFlag = false;

let leaderboardItems = [
  { nama: 'Dimas Pratama', skorCincin: 150, bonusPos: 240, totalSkor: 390 },
  { nama: 'Nadia Putri', skorCincin: 120, bonusPos: 220, totalSkor: 340 },
  { nama: 'Raka Wijaya', skorCincin: 100, bonusPos: 180, totalSkor: 280 }
];

let adminPinVerified = '';
let adminGuestsCache = [];
let checkinLogHistory = [];
let isInlineEditMode = false;
let inlineEditSnapshot = {};
let secretTapCount = 0;
let secretTapTimer = null;
let currentLightboxIdx = 0;

/* ============================================================================
   1. MUSIK LATAR 8-BIT KHAS MARIO (SEQUENCER) & EFEK SUARA RETRO
   ============================================================================ */
const MARIO_OVERWORLD_SEQ = [
  [659.25, 164.81, 1], [659.25, 0, 1], [0, 164.81, 1], [659.25, 0, 1],
  [0, 164.81, 1], [523.25, 0, 1], [659.25, 164.81, 2],
  [783.99, 196.00, 2], [0, 0, 2], [392.00, 98.00, 2], [0, 0, 2],

  [523.25, 130.81, 2], [0, 0, 1], [392.00, 98.00, 2], [0, 0, 1],
  [329.63, 82.41, 2], [0, 0, 1], [440.00, 110.00, 1], [0, 0, 1],
  [493.88, 123.47, 1], [0, 0, 1], [466.16, 116.54, 1], [440.00, 110.00, 2],

  [392.00, 98.00, 1.3], [659.25, 164.81, 1.3], [783.99, 196.00, 1.4],
  [880.00, 220.00, 2], [698.46, 174.61, 1], [783.99, 196.00, 1],
  [0, 0, 1], [659.25, 164.81, 2], [523.25, 130.81, 1], [587.33, 146.83, 1], [493.88, 123.47, 2],

  [523.25, 130.81, 2], [0, 0, 1], [392.00, 98.00, 2], [0, 0, 1],
  [329.63, 82.41, 2], [0, 0, 1], [440.00, 110.00, 1], [0, 0, 1],
  [493.88, 123.47, 1], [0, 0, 1], [466.16, 116.54, 1], [440.00, 110.00, 2],

  [392.00, 98.00, 1.3], [659.25, 164.81, 1.3], [783.99, 196.00, 1.4],
  [880.00, 220.00, 2], [698.46, 174.61, 1], [783.99, 196.00, 1],
  [0, 0, 1], [659.25, 164.81, 2], [523.25, 130.81, 1], [587.33, 146.83, 1], [493.88, 123.47, 2]
];

const SoundFX = {
  ctx: null,
  muted: false,
  bgmPlaying: false,
  bgmStep: 0,
  bgmTimer: null,

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  },

  tone(freq, type, dur, delay = 0, vol = 0.08) {
    if (this.muted || !this.ctx || freq <= 0) return;
    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch (e) {}
  },

  startMarioBgm() {
    this.init();
    if (this.bgmPlaying) return;
    this.bgmPlaying = true;
    this.bgmStep = 0;

    const tickNote = () => {
      if (!this.bgmPlaying) return;
      const [leadFreq, bassFreq, units] = MARIO_OVERWORLD_SEQ[this.bgmStep];
      const stepMs = units * 145;
      const durSec = Math.max(0.08, (stepMs / 1000) * 0.85);

      if (!this.muted) {
        if (leadFreq > 0) this.tone(leadFreq, 'square', durSec, 0, 0.042);
        if (bassFreq > 0) this.tone(bassFreq, 'triangle', durSec * 1.1, 0, 0.055);
      }

      this.bgmStep = (this.bgmStep + 1) % MARIO_OVERWORLD_SEQ.length;
      this.bgmTimer = setTimeout(tickNote, stepMs);
    };

    tickNote();
  },

  stopMarioBgm() {
    this.bgmPlaying = false;
    if (this.bgmTimer) {
      clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
  },

  jump() {
    this.tone(330, 'square', 0.11, 0, 0.07);
    this.tone(587.33, 'square', 0.15, 0.05, 0.07);
  },
  coin() {
    this.tone(987.77, 'square', 0.08, 0, 0.08);
    this.tone(1318.51, 'square', 0.24, 0.07, 0.08);
  },
  powerup() {
    const seq = [392, 523.25, 659.25, 783.99, 1046.5];
    seq.forEach((f, i) => this.tone(f, 'triangle', 0.11, i * 0.06, 0.1));
  },
  stomp() {
    this.tone(240, 'square', 0.08, 0, 0.1);
    this.tone(420, 'square', 0.12, 0.05, 0.08);
  },
  hurt() {
    this.tone(293.66, 'sawtooth', 0.14, 0, 0.11);
    this.tone(196.0, 'sawtooth', 0.24, 0.1, 0.11);
  },
  popup() {
    this.tone(523.25, 'triangle', 0.1, 0, 0.1);
    this.tone(659.25, 'triangle', 0.1, 0.07, 0.1);
    this.tone(783.99, 'triangle', 0.18, 0.14, 0.1);
  },
  stageClear() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51];
    notes.forEach((n, i) => this.tone(n, 'square', 0.16, i * 0.11, 0.09));
  },
  scanOk() {
    this.tone(880, 'sine', 0.12, 0, 0.14);
    this.tone(1174.66, 'sine', 0.22, 0.1, 0.14);
  },
  scanWarn() {
    this.tone(220, 'sawtooth', 0.18, 0, 0.14);
    this.tone(185, 'sawtooth', 0.24, 0.18, 0.14);
  }
};

function normalizeAudioUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  const driveMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch && driveMatch[1]) {
    return 'https://docs.google.com/uc?export=download&id=' + driveMatch[1];
  }
  if (trimmed.includes('dropbox.com')) {
    return trimmed.replace('www.dropbox.com', 'dl.dropboxusercontent.com').replace('?dl=0', '');
  }
  return trimmed;
}

function playMusicIfConfigured() {
  const audioEl = document.getElementById('bg-audio');
  const srcUrl = normalizeAudioUrl(appConfig.AUDIO_URL);
  const iconWrap = document.getElementById('nav-music-icon');

  if (audioEl && srcUrl) {
    SoundFX.stopMarioBgm();
    if (audioEl.src !== srcUrl) audioEl.src = srcUrl;
    audioEl.play().then(() => {
      if (iconWrap) iconWrap.classList.add('spin-disc');
    }).catch(() => {});
  } else {
    SoundFX.muted = false;
    SoundFX.startMarioBgm();
    syncSoundButtons();
    if (iconWrap) iconWrap.classList.add('spin-disc');
  }
}

function toggleMusicPlayback() {
  SoundFX.init();
  const audioEl = document.getElementById('bg-audio');
  const iconWrap = document.getElementById('nav-music-icon');
  const srcUrl = normalizeAudioUrl(appConfig.AUDIO_URL);

  if (audioEl && srcUrl) {
    if (audioEl.paused) {
      if (audioEl.src !== srcUrl) audioEl.src = srcUrl;
      audioEl.play().then(() => {
        if (iconWrap) iconWrap.classList.add('spin-disc');
        showToast('Musik latar diputar');
      }).catch(() => showToast('Sentuh layar untuk memutar audio'));
    } else {
      audioEl.pause();
      if (iconWrap) iconWrap.classList.remove('spin-disc');
      showToast('Musik latar dijeda');
    }
  } else {
    if (!SoundFX.bgmPlaying) {
      SoundFX.muted = false;
      SoundFX.startMarioBgm();
      if (iconWrap) iconWrap.classList.add('spin-disc');
      showToast('Musik latar 8-Bit Mario aktif');
    } else {
      SoundFX.muted = !SoundFX.muted;
      if (iconWrap) iconWrap.classList.toggle('spin-disc', !SoundFX.muted);
      showToast(SoundFX.muted ? 'Musik latar dimatikan' : 'Musik latar 8-Bit Mario aktif');
    }
    syncSoundButtons();
  }
}

function syncSoundButtons() {
  const onIcon = document.getElementById('icon-sound-on');
  const offIcon = document.getElementById('icon-sound-off');
  if (onIcon && offIcon) {
    onIcon.classList.toggle('hidden', SoundFX.muted);
    offIcon.classList.toggle('hidden', !SoundFX.muted);
  }
}

/* ============================================================================
   2. OFFSCREEN PIXEL-ART SPRITE MATRIX ENGINE (CHIBI MARIO-STYLE 16-BIT)
   ============================================================================ */
const PIXEL_PALETTE = {
  '.': null,
  'K': '#181412', // Crisp Dark Outline
  'H': '#451a03', // Dark Hair
  'h': '#78350f', // Hair Highlight
  'S': '#fed7aa', // Skin Tone
  's': '#fdba74', // Skin Shadow
  'P': '#fda4af', // Cheek Blush
  'W': '#ffffff', // Pure White
  'w': '#e2e8f0', // Soft White Shading
  'B': '#27272a', // Suit Charcoal
  'b': '#3f3f46', // Suit Highlight
  'R': '#e52521', // Mario Red / Bow Tie / Flower
  'r': '#991b1b', // Red Shadow
  'G': '#fbd000', // Gold
  'M': '#92400e', // Enemy Brown
  'm': '#b45309', // Enemy Light Brown
  'E': '#fef08a'  // Flower Center
};

function bakePixelSprite(rows, pixelSize = 2) {
  const h = rows.length;
  const w = rows[0].length;
  const off = document.createElement('canvas');
  off.width = w * pixelSize;
  off.height = h * pixelSize;
  const octx = off.getContext('2d');
  for (let y = 0; y < h; y++) {
    const row = rows[y];
    for (let x = 0; x < w; x++) {
      const col = PIXEL_PALETTE[row[x]];
      if (col) {
        octx.fillStyle = col;
        octx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
      }
    }
  }
  return off;
}

// Chibi Groom (Ferry) - 18x22 High-Detail Pixel Matrix (Idle, Blink, Walk1, Walk2, Jump)
const SPRITE_GROOM_IDLE = bakePixelSprite([
  '.....KKKKKKKK.....',
  '...KKHHHHHHHHKK...',
  '..KHHhhHHHHHHHKK..',
  '..KHHHHHHHHHHHHK..',
  '.KHHKKKKKKKKKHHHK.',
  '.KHKSSSSSSSSSKHHK.',
  '.KKSSSKKSSKKSSSKK.',
  '.KSSSKWKSSKWKSSSK.',
  '.KSSPPSSSSSSPPSSK.',
  '..KSSSSsRRssSSSK..',
  '...KKKKKKKKKKKK...',
  '...KBBBWRRWBBBK...',
  '..KBBbBWWWWBbBBK..',
  '..KSKBBWKKWBBKSK..',
  '..KSKBBBBBBBBKSK..',
  '...KKBBBBBBBBKK...',
  '....KBBBBBBBBK....',
  '....KBBK..KBBK....',
  '....KBBK..KBBK....',
  '....KBBK..KBBK....',
  '...KhhhK..KhhhK...',
  '...KKKKK..KKKKK...'
], 2);

const SPRITE_GROOM_BLINK = bakePixelSprite([
  '.....KKKKKKKK.....',
  '...KKHHHHHHHHKK...',
  '..KHHhhHHHHHHHKK..',
  '..KHHHHHHHHHHHHK..',
  '.KHHKKKKKKKKKHHHK.',
  '.KHKSSSSSSSSSKHHK.',
  '.KKSSSSSSSSSSSSKK.',
  '.KSSSKKKSSKKKSSSK.',
  '.KSSPPSSSSSSPPSSK.',
  '..KSSSSsRRssSSSK..',
  '...KKKKKKKKKKKK...',
  '...KBBBWRRWBBBK...',
  '..KBBbBWWWWBbBBK..',
  '..KSKBBWKKWBBKSK..',
  '..KSKBBBBBBBBKSK..',
  '...KKBBBBBBBBKK...',
  '....KBBBBBBBBK....',
  '....KBBK..KBBK....',
  '....KBBK..KBBK....',
  '....KBBK..KBBK....',
  '...KhhhK..KhhhK...',
  '...KKKKK..KKKKK...'
], 2);

const SPRITE_GROOM_WALK1 = bakePixelSprite([
  '.....KKKKKKKK.....',
  '...KKHHHHHHHHKK...',
  '..KHHhhHHHHHHHKK..',
  '..KHHHHHHHHHHHHK..',
  '.KHHKKKKKKKKKHHHK.',
  '.KHKSSSSSSSSSKHHK.',
  '.KKSSSKKSSKKSSSKK.',
  '.KSSSKWKSSKWKSSSK.',
  '.KSSPPSSSSSSPPSSK.',
  '..KSSSSsRRssSSSK..',
  '...KKKKKKKKKKKK...',
  '..KKBBBWRRWBBBKK..',
  '.KSKBBbWWWWBbBKSK.',
  '.KKKBBBBWWBBBBKKK.',
  '...KBBBBBBBBBBK...',
  '....KBBBBBBBBK....',
  '...KBBBK..KBBBK...',
  '..KBBK......KBBK..',
  '..KhhK......KhhK..',
  '.KKKKK......KKKKK.',
  '..................',
  '..................'
], 2);

const SPRITE_GROOM_WALK2 = bakePixelSprite([
  '..................',
  '.....KKKKKKKK.....',
  '...KKHHHHHHHHKK...',
  '..KHHhhHHHHHHHKK..',
  '..KHHHHHHHHHHHHK..',
  '.KHHKKKKKKKKKHHHK.',
  '.KHKSSSSSSSSSKHHK.',
  '.KKSSSKKSSKKSSSKK.',
  '.KSSSKWKSSKWKSSSK.',
  '.KSSPPSSSSSSPPSSK.',
  '..KSSSSsRRssSSSK..',
  '...KKKKKKKKKKKK...',
  '...KBBBWRRWBBBK...',
  '..KBBbBWWWWBbBBK..',
  '..KBBBBWKKWBBBBK..',
  '...KBBBBBBBBBBK...',
  '....KBBBBBBBBK....',
  '.....KBBKKBBK.....',
  '....KBBK..KBBK....',
  '....KhhK..KhhK....',
  '....KKKK..KKKK....',
  '..................'
], 2);

// Classic Mario Jump Pose (One Hand Raised Up High!)
const SPRITE_GROOM_JUMP = bakePixelSprite([
  '.............KKK..',
  '.....KKKKKKK.KSK..',
  '...KKHHHHHHKKKSK..',
  '..KHHhhHHHHHHKBK..',
  '..KHHHHHHHHHHKBK..',
  '.KHHKKKKKKKKKKBK..',
  '.KHKSSSSSSSSSKBK..',
  '.KKSSSKKSSKKSSKK..',
  '.KSSSKWKSSKWKSSK..',
  '.KSSPPSSSSSSPPKK..',
  '..KSSSSsRRssSSK...',
  '..KKKKKKKKKKKKK...',
  '.KSKBBBWRRWBBBK...',
  '.KKKBBbWWWWBBBK...',
  '...KBBBBBBBBBBK...',
  '...KBBBBBBBBBBK...',
  '..KBBBK...KBBBK...',
  '..KhhK.....KBBK...',
  '..KKKK.....KhhK...',
  '...........KKKK...',
  '..................',
  '..................'
], 2);

// Chibi Bride (Rahmah) - 18x22 High-Detail Pixel Matrix (Veil, Red Flower, White Gown)
const SPRITE_BRIDE_IDLE = bakePixelSprite([
  '....KKKKKKKKKK....',
  '..KKWWWWWWWWWWKK..',
  '.KWWKKKKKKKKKKWWK.',
  '.KWKHHHHHHHHHHRRK.',
  '.KWKHHhhHHHHHRERK.',
  '.KWKHKKKKKKKHHRRK.',
  '.KWKSSSSSSSSSSKWK.',
  '.KWSSKKSSSSKKSSWK.',
  '.KWSSPPSSSSPPSSWK.',
  '.KWWSSSsRRssSSWWK.',
  '.KWWKKKKKKKKKKWWK.',
  '.KWWKWWWWWWWWKWWK.',
  '.KWWKWWPPPPWWKWWK.',
  '..KKKWWWWWWWWKKK..',
  '...KWWWWWWWWWWK...',
  '..KWWwWWWWWWwWWK..',
  '..KWWWWWWWWWWWWK..',
  '.KWWwWWWWWWWWwWWK.',
  '.KWWWWWWWWWWWWWWK.',
  '.KwwwwwwwwwwwwwwK.',
  '.KKKKKKKKKKKKKKKK.',
  '..................'
], 2);

// Goomba-style Patrol Enemy (16x15 Pixel Matrix, 2 Walk Frames + Squished)
const SPRITE_ENEMY_W1 = bakePixelSprite([
  '.....KKKKKK.....',
  '...KKMMMMMMKK...',
  '..KMMmMMMMmMMK..',
  '.KMMMMMMMMMMMMK.',
  '.KMMKKMMMMKKMMK.',
  'KMMMWKMMMMKWMMMK',
  'KMMMWKKMMKKWMMMK',
  'KMMMMMMMMMMMMMMK',
  '.KMMKKKKKKKKMMK.',
  '..KKSSSSSSSSKK..',
  '...KSSSSSSSSK...',
  '..KKKSSSSSSKK...',
  '.KKKKKSSSSKKKK..',
  '.KKKKK....KKKK..',
  '..KKK......KK...'
], 2);

const SPRITE_ENEMY_W2 = bakePixelSprite([
  '.....KKKKKK.....',
  '...KKMMMMMMKK...',
  '..KMMmMMMMmMMK..',
  '.KMMMMMMMMMMMMK.',
  '.KMMKKMMMMKKMMK.',
  'KMMMWKMMMMKWMMMK',
  'KMMMWKKMMKKWMMMK',
  'KMMMMMMMMMMMMMMK',
  '.KMMKKKKKKKKMMK.',
  '..KKSSSSSSSSKK..',
  '...KSSSSSSSSK...',
  '...KKSSSSSSKKK..',
  '...KKKKSSKKKKK..',
  '...KKKK..KKKKK..',
  '....KK....KKK...'
], 2);

const SPRITE_ENEMY_SQUISH = bakePixelSprite([
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '................',
  '..KKKKKKKKKKKK..',
  '.KMMMMMMMMMMMMK.',
  'KMMKKMMMMMMKKMMK',
  'KMMWWMMMMMMWWMMK',
  'KMMMMMMMMMMMMMMK',
  '.KKKKKKKKKKKKKK.',
  '................',
  '................'
], 2);

// Optional Custom PNG Character Images (Uploaded via Admin)
let customGroomImg = null;
let customBrideImg = null;

function preloadCustomCharacterSprites() {
  const gUrl = normalizeDriveImageUrl(appConfig.CUSTOM_GROOM_SPRITE || '');
  const bUrl = normalizeDriveImageUrl(appConfig.CUSTOM_BRIDE_SPRITE || '');

  if (gUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => { customGroomImg = img; };
    img.onerror = () => { customGroomImg = null; };
    img.src = gUrl;
  } else {
    customGroomImg = null;
  }

  if (bUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => { customBrideImg = img; };
    img.onerror = () => { customBrideImg = null; };
    img.src = bUrl;
  } else {
    customBrideImg = null;
  }
}

/* ============================================================================
   3. MESIN GAME PLATFORMER 16-BIT (FISIKA, RINTANGAN, BLOK BERSAYAP & KASTIL)
   ============================================================================ */
const canvas = document.getElementById('game-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;

const WORLD_HEIGHT = 380;
const GROUND_Y = 312;
const WORLD_END_X = 3720;
let worldLogicalWidth = 640;

const gameState = {
  active: false,
  paused: false,
  over: false,
  cleared: false,
  flagSliding: false,
  flagSlideY: GROUND_Y - 152,
  hearts: 5,
  maxHearts: 5,
  ringScore: 0,
  bonusScore: 0,
  starTimer: 0,
  invulnTimer: 0,
  cameraX: 0,
  unlockedStoryStep: 0,
  fireworkTick: 0,
  visitedPos: { profil: false, story1: false, story2: false, story3: false, acara: false, hadiah: false }
};

const player = {
  x: 68,
  y: GROUND_Y - 44,
  w: 32,
  h: 44,
  vx: 0,
  vy: 0,
  speed: 4.0,
  jumpPower: -11.5,
  grounded: true,
  facing: 1,
  walkTick: 0,
  squashX: 1,
  squashY: 1,
  blinkTimer: 0
};

const inputKeys = { left: false, right: false, up: false, down: false };

let pits = [];
let platforms = [];
let mysteryBlocks = [];
let enemies = [];
let warpPipes = [];
let goldRings = [];
let powerupStars = [];
let particles = [];
let floatingTexts = [];
let beanstalks = [];

function initLevelEntities() {
  gameState.hearts = 5;
  gameState.ringScore = 0;
  gameState.bonusScore = 0;
  gameState.starTimer = 0;
  gameState.invulnTimer = 0;
  gameState.over = false;
  gameState.cleared = false;
  gameState.flagSliding = false;
  gameState.flagSlideY = GROUND_Y - 152;
  gameState.cameraX = 0;
  gameState.unlockedStoryStep = 0;
  gameState.fireworkTick = 0;
  gameState.visitedPos = { profil: false, story1: false, story2: false, story3: false, acara: false, hadiah: false };

  player.x = 68;
  player.y = GROUND_Y - player.h;
  player.vx = 0;
  player.vy = 0;
  player.grounded = true;
  player.facing = 1;
  player.squashX = 1;
  player.squashY = 1;

  pits = [
    { x: 560, w: 84 },
    { x: 1120, w: 92 },
    { x: 1680, w: 96 },
    { x: 2260, w: 92 },
    { x: 2820, w: 100 }
  ];

  // Dekorasi Tanaman Merambat (Beanstalk ala Super Mario World)
  beanstalks = [
    { x: 830, topY: 130 },
    { x: 1985, topY: 115 },
    { x: 3060, topY: 140 }
  ];

  platforms = [
    { x: 530, y: 238, w: 140, h: 20, style: 'brick' },
    { x: 1090, y: 234, w: 150, h: 20, style: 'brick' },
    { x: 1650, y: 230, w: 150, h: 20, style: 'brick' },
    { x: 2230, y: 232, w: 150, h: 20, style: 'brick' },
    { x: 2790, y: 230, w: 155, h: 20, style: 'brick' },
    // Tangga Blok Batu Menuju Tiang Bendera Finis
    { x: 3140, y: GROUND_Y - 32, w: 32, h: 32, style: 'stone' },
    { x: 3172, y: GROUND_Y - 64, w: 32, h: 64, style: 'stone' },
    { x: 3204, y: GROUND_Y - 96, w: 32, h: 96, style: 'stone' },
    { x: 3236, y: GROUND_Y - 128, w: 32, h: 128, style: 'stone' }
  ];

  mysteryBlocks = [
    { id: 'profil', x: 220, y: 204, w: 34, h: 34, label: '?', hit: false, bounce: 0, action: 'profil', winged: false },
    { id: 'star', x: 315, y: 194, baseY: 194, w: 34, h: 34, label: '★', hit: false, bounce: 0, action: 'star', winged: true },
    { id: 'story1', x: 760, y: 202, w: 34, h: 34, label: '1', hit: false, bounce: 0, action: 'story1', stepReq: 0, winged: false },
    { id: 'story2', x: 1340, y: 202, w: 34, h: 34, label: '2', hit: false, bounce: 0, action: 'story2', stepReq: 1, winged: false },
    { id: 'story3', x: 1920, y: 202, w: 34, h: 34, label: '3', hit: false, bounce: 0, action: 'story3', stepReq: 2, winged: false },
    { id: 'acara', x: 2470, y: 202, w: 34, h: 34, label: 'IV', hit: false, bounce: 0, action: 'acara', winged: false },
    { id: 'hadiah', x: 2990, y: 202, w: 34, h: 34, label: 'V', hit: false, bounce: 0, action: 'hadiah', winged: false }
  ];

  enemies = [
    { x: 430, y: GROUND_Y - 30, w: 32, h: 30, minX: 350, maxX: 520, vx: -1.1, alive: true, squishTimer: 0 },
    { x: 930, y: GROUND_Y - 30, w: 32, h: 30, minX: 830, maxX: 960, vx: 1.25, alive: true, squishTimer: 0 },
    { x: 1510, y: GROUND_Y - 30, w: 32, h: 30, minX: 1410, maxX: 1640, vx: -1.35, alive: true, squishTimer: 0 },
    { x: 2080, y: GROUND_Y - 30, w: 32, h: 30, minX: 1990, maxX: 2220, vx: 1.4, alive: true, squishTimer: 0 },
    { x: 2640, y: GROUND_Y - 30, w: 32, h: 30, minX: 2540, maxX: 2780, vx: -1.5, alive: true, squishTimer: 0 }
  ];

  warpPipes = [
    { x: 990, y: GROUND_Y - 54, w: 54, h: 54, label: 'GALERI', action: 'galeri', hasPiranha: false },
    { x: 1570, y: GROUND_Y - 58, w: 52, h: 58, label: '', action: '', hasPiranha: true, phase: 0 },
    { x: 2150, y: GROUND_Y - 58, w: 52, h: 58, label: '', action: '', hasPiranha: true, phase: 2.2 },
    { x: 2560, y: GROUND_Y - 54, w: 54, h: 54, label: 'MAPS', action: 'maps', hasPiranha: false }
  ];

  goldRings = [
    { x: 150, y: 258, got: false },
    { x: 185, y: 258, got: false },
    { x: 575, y: 196, got: false },
    { x: 615, y: 196, got: false },
    { x: 860, y: 258, got: false },
    { x: 1140, y: 192, got: false },
    { x: 1180, y: 192, got: false },
    { x: 1440, y: 258, got: false },
    { x: 1700, y: 188, got: false },
    { x: 1740, y: 188, got: false },
    { x: 2280, y: 190, got: false },
    { x: 2320, y: 190, got: false },
    { x: 2850, y: 188, got: false },
    { x: 3060, y: 258, got: false }
  ];

  powerupStars = [];
  particles = [];
  floatingTexts = [];
  updateHudDisplay();
}

function resizeGameCanvas() {
  if (!canvas || !ctx) return;
  const container = document.getElementById('canvas-container');
  if (!container) return;
  const rect = container.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  const scale = rect.height / WORLD_HEIGHT;
  worldLogicalWidth = rect.width / scale;
  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
}

window.addEventListener('resize', resizeGameCanvas);

function spawnParticles(x, y, color, count = 8) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const speed = 1.5 + Math.random() * 3.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      size: 3 + Math.random() * 3.5,
      color,
      life: 28 + Math.random() * 16
    });
  }
}

function spawnFloatingText(x, y, text, color = '#fbd000') {
  floatingTexts.push({ x, y, text, color, life: 44 });
}

function isOverPit(px, pw) {
  const center = px + pw * 0.5;
  return pits.some(pit => center > pit.x + 8 && center < pit.x + pit.w - 8);
}

function takePlayerDamage() {
  if (gameState.invulnTimer > 0 || gameState.starTimer > 0 || gameState.cleared) return;
  gameState.hearts = Math.max(0, gameState.hearts - 1);
  gameState.invulnTimer = 85;
  player.vy = -7.6;
  player.squashX = 1.3;
  player.squashY = 0.74;
  SoundFX.hurt();
  spawnParticles(player.x + 16, player.y + 20, '#e52521', 12);
  updateHudDisplay();

  if (gameState.hearts <= 0) {
    gameState.over = true;
    const ov = document.getElementById('game-over-overlay');
    if (ov) {
      ov.classList.remove('hidden');
      ov.classList.add('flex');
    }
  }
}

function getPiranhaEmergence(pipe) {
  if (!pipe.hasPiranha) return 0;
  const wave = Math.sin(Date.now() / 680 + (pipe.phase || 0));
  return Math.max(0, wave);
}

function updateGameTick() {
  if (!gameState.active || gameState.paused || gameState.over) return;

  player.squashX += (1 - player.squashX) * 0.18;
  player.squashY += (1 - player.squashY) * 0.18;
  player.blinkTimer = (player.blinkTimer + 1) % 210;

  // Animasi naik-turun blok bersayap
  mysteryBlocks.forEach(blk => {
    if (blk.winged && !blk.hit) {
      blk.y = blk.baseY + Math.sin(Date.now() / 240) * 6;
    }
  });

  if (gameState.invulnTimer > 0) gameState.invulnTimer--;
  if (gameState.starTimer > 0) {
    gameState.starTimer--;
    if (gameState.starTimer % 6 === 0) {
      spawnParticles(player.x + 16, player.y + 22, '#fbd000', 2);
    }
    if (gameState.starTimer === 0) {
      const sb = document.getElementById('hud-star-badge');
      if (sb) sb.classList.add('hidden');
    }
  }

  // Animasi Selesai Level (Turun Tiang Bendera -> Berjalan ke Rahmah -> Kembang Api 8-Bit)
  if (gameState.flagSliding) {
    if (gameState.flagSlideY < GROUND_Y - 38) {
      gameState.flagSlideY += 3.2;
      player.y = Math.min(GROUND_Y - player.h, player.y + 3.2);
    } else if (player.x < 3425) {
      player.x += 2.4;
      player.walkTick += 0.25;
      player.grounded = true;
    } else if (!gameState.cleared) {
      gameState.cleared = true;
      SoundFX.stageClear();
      spawnParticles(3455, GROUND_Y - 95, '#fbd000', 24);
      spawnParticles(3520, GROUND_Y - 125, '#e52521', 24);
      spawnParticles(3410, GROUND_Y - 115, '#38bdf8', 22);
      setTimeout(() => openGameModal('stage_clear'), 900);
    } else {
      gameState.fireworkTick++;
      if (gameState.fireworkTick % 35 === 0) {
        const fx = 3380 + Math.random() * 220;
        const fy = 60 + Math.random() * 90;
        const colors = ['#fbd000', '#e52521', '#43b047', '#38bdf8'];
        spawnParticles(fx, fy, colors[Math.floor(Math.random() * colors.length)], 16);
      }
    }
    updateParticlesAndText();
    return;
  }

  const moveSpeed = gameState.starTimer > 0 ? player.speed * 1.28 : player.speed;

  if (inputKeys.left) {
    player.vx = -moveSpeed;
    player.facing = -1;
    player.walkTick += 0.24;
  } else if (inputKeys.right) {
    player.vx = moveSpeed;
    player.facing = 1;
    player.walkTick += 0.24;
  } else {
    player.vx = 0;
    player.walkTick = 0;
  }

  if (inputKeys.up && player.grounded) {
    player.vy = player.jumpPower;
    player.grounded = false;
    player.squashX = 0.8;
    player.squashY = 1.22;
    SoundFX.jump();
    spawnParticles(player.x + 16, player.y + player.h, '#ffffff', 5);
  }

  player.vy += 0.54;
  player.x += player.vx;
  player.y += player.vy;

  if (player.x < 18) player.x = 18;
  if (player.x > WORLD_END_X - 60) player.x = WORLD_END_X - 60;

  if (!isOverPit(player.x, player.w) && player.y + player.h >= GROUND_Y && player.y + player.h - player.vy <= GROUND_Y + 14) {
    if (!player.grounded && player.vy > 3) {
      player.squashX = 1.22;
      player.squashY = 0.8;
    }
    player.y = GROUND_Y - player.h;
    player.vy = 0;
    player.grounded = true;
  }

  if (player.y > WORLD_HEIGHT + 30) {
    player.x = Math.max(40, player.x - 130);
    player.y = GROUND_Y - player.h - 40;
    player.vy = 0;
    takePlayerDamage();
  }

  platforms.forEach(plat => {
    if (
      player.x + player.w > plat.x &&
      player.x < plat.x + plat.w &&
      player.y + player.h > plat.y &&
      player.y < plat.y + plat.h
    ) {
      if (player.vy >= 0 && player.y + player.h - player.vy <= plat.y + 10) {
        player.y = plat.y - player.h;
        player.vy = 0;
        player.grounded = true;
      } else if (player.vx > 0 && player.x + player.w - player.vx <= plat.x + 6) {
        player.x = plat.x - player.w;
      } else if (player.vx < 0 && player.x - player.vx >= plat.x + plat.w - 6) {
        player.x = plat.x + plat.w;
      }
    }
  });

  // Pipa Hijau & Piranha Plant
  warpPipes.forEach(pipe => {
    if (pipe.hasPiranha) {
      const emerge = getPiranhaEmergence(pipe);
      if (emerge > 0.25) {
        const plantH = emerge * 36;
        const px = pipe.x + 12;
        const py = pipe.y - plantH;
        const pw = pipe.w - 24;
        if (
          player.x + player.w > px &&
          player.x < px + pw &&
          player.y + player.h > py &&
          player.y < pipe.y
        ) {
          takePlayerDamage();
        }
      }
    }

    if (
      player.x + player.w > pipe.x &&
      player.x < pipe.x + pipe.w &&
      player.y + player.h > pipe.y &&
      player.y < pipe.y + pipe.h
    ) {
      if (player.vy >= 0 && player.y + player.h - player.vy <= pipe.y + 10) {
        player.y = pipe.y - player.h;
        player.vy = 0;
        player.grounded = true;

        if (inputKeys.down && pipe.action) {
          inputKeys.down = false;
          SoundFX.popup();
          if (pipe.action === 'galeri') {
            openGameModal('galeri');
          } else if (pipe.action === 'maps') {
            window.open(appConfig.MAPS_URL, '_blank');
            showToast('Membuka titik lokasi di Google Maps...');
          }
        }
      } else if (player.vx > 0) {
        player.x = pipe.x - player.w;
      } else if (player.vx < 0) {
        player.x = pipe.x + pipe.w;
      }
    }
  });

  // Blok Misteri & Kisah Berurutan [1] -> [2] -> [3]
  mysteryBlocks.forEach(blk => {
    if (blk.bounce > 0) blk.bounce -= 1;

    if (
      player.x + player.w > blk.x &&
      player.x < blk.x + blk.w &&
      player.y + player.h > blk.y &&
      player.y < blk.y + blk.h
    ) {
      if (player.vy < 0 && player.y - player.vy >= blk.y + blk.h - 14) {
        player.y = blk.y + blk.h;
        player.vy = 2.4;
        blk.bounce = 9;

        if (typeof blk.stepReq === 'number' && gameState.unlockedStoryStep < blk.stepReq) {
          SoundFX.hurt();
          showToast('Buka Balok Kisah [' + (gameState.unlockedStoryStep + 1) + '] terlebih dahulu!');
          return;
        }

        if (!blk.hit) {
          blk.hit = true;
          gameState.bonusScore += 50;
          spawnParticles(blk.x + 17, blk.y, '#fbd000', 10);
          spawnFloatingText(blk.x + 17, blk.y - 8, '+50');
        }

        if (blk.action === 'star') {
          SoundFX.powerup();
          powerupStars.push({
            x: blk.x + 4,
            y: blk.y - 26,
            w: 24,
            h: 24,
            vx: 2.1,
            vy: -4.6
          });
          showToast('Bintang Cinta muncul! Ambil untuk mode kebal!');
        } else {
          SoundFX.popup();
          if (blk.action === 'story1' && gameState.unlockedStoryStep === 0) gameState.unlockedStoryStep = 1;
          if (blk.action === 'story2' && gameState.unlockedStoryStep === 1) gameState.unlockedStoryStep = 2;
          if (blk.action === 'story3' && gameState.unlockedStoryStep === 2) gameState.unlockedStoryStep = 3;
          gameState.visitedPos[blk.action] = true;
          updateHudDisplay();
          openGameModal(blk.action);
        }
      } else if (player.vy >= 0 && player.y + player.h - player.vy <= blk.y + 10) {
        player.y = blk.y - player.h;
        player.vy = 0;
        player.grounded = true;
      }
    }
  });

  // Power-Up Bintang Cinta
  for (let i = powerupStars.length - 1; i >= 0; i--) {
    const st = powerupStars[i];
    st.vy += 0.35;
    st.x += st.vx;
    st.y += st.vy;
    if (st.y + st.h >= GROUND_Y && !isOverPit(st.x, st.w)) {
      st.y = GROUND_Y - st.h;
      st.vy = -6.2;
    }
    if (
      player.x + player.w > st.x &&
      player.x < st.x + st.w &&
      player.y + player.h > st.y &&
      player.y < st.y + st.h
    ) {
      powerupStars.splice(i, 1);
      gameState.starTimer = 420;
      gameState.bonusScore += 100;
      SoundFX.powerup();
      spawnParticles(player.x + 16, player.y + 20, '#fbd000', 16);
      spawnFloatingText(player.x + 16, player.y - 12, 'SUPER LOVE +100!');
      const sb = document.getElementById('hud-star-badge');
      if (sb) sb.classList.remove('hidden');
      updateHudDisplay();
    }
  }

  // Koin Bintang Emas
  goldRings.forEach(ring => {
    if (!ring.got) {
      const dist = Math.hypot((player.x + 16) - ring.x, (player.y + 22) - ring.y);
      if (dist < 28) {
        ring.got = true;
        gameState.ringScore += 15;
        SoundFX.coin();
        spawnParticles(ring.x, ring.y, '#fbd000', 7);
        spawnFloatingText(ring.x, ring.y - 10, '+15');
        updateHudDisplay();
      }
    }
  });

  // Musuh Patroli (Goomba Pixel Sprite)
  enemies.forEach(en => {
    if (!en.alive) {
      if (en.squishTimer > 0) en.squishTimer--;
      return;
    }
    en.x += en.vx;
    if (en.x <= en.minX || en.x >= en.maxX) en.vx *= -1;

    if (
      player.x + player.w > en.x + 4 &&
      player.x < en.x + en.w - 4 &&
      player.y + player.h > en.y + 4 &&
      player.y < en.y + en.h
    ) {
      if (gameState.starTimer > 0 || (player.vy > 0 && player.y + player.h - player.vy <= en.y + 14)) {
        en.alive = false;
        en.squishTimer = 26;
        if (gameState.starTimer <= 0) player.vy = -8.4;
        gameState.bonusScore += 30;
        SoundFX.stomp();
        spawnParticles(en.x + 16, en.y + 14, '#fb923c', 10);
        spawnFloatingText(en.x + 16, en.y - 8, '+30');
        updateHudDisplay();
      } else {
        takePlayerDamage();
      }
    }
  });

  if (!gameState.flagSliding && player.x + player.w >= 3340) {
    gameState.flagSliding = true;
    player.vx = 0;
    player.x = 3328;
    gameState.bonusScore += 150;
    updateHudDisplay();
  }

  updateParticlesAndText();

  const desiredCam = player.x - worldLogicalWidth * 0.34;
  gameState.cameraX = Math.max(0, Math.min(desiredCam, WORLD_END_X - worldLogicalWidth));
  const pct = Math.min(100, Math.max(3, Math.round((player.x / 3350) * 100)));
  const fillEl = document.getElementById('world-progress-fill');
  if (fillEl) fillEl.style.width = pct + '%';
}

function updateParticlesAndText() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.18;
    p.life--;
    if (p.life <= 0) particles.splice(i, 1);
  }
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.y -= 0.75;
    ft.life--;
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }
}

function updateHudDisplay() {
  const total = gameState.ringScore + gameState.bonusScore;
  const formatted = String(total).padStart(3, '0');
  const hudScore = document.getElementById('hud-score');
  const invScore = document.getElementById('inv-score-display');
  if (hudScore) hudScore.innerText = formatted;
  if (invScore) invScore.innerText = formatted;

  const heartsEl = document.getElementById('hud-hearts');
  if (heartsEl) {
    let hHtml = '';
    for (let i = 0; i < gameState.maxHearts; i++) {
      const active = i < gameState.hearts;
      hHtml += '<svg class="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 16 16" shape-rendering="crispEdges">' +
        '<path d="M2 2h4v2h4V2h4v6h-2v2h-2v2H9v2H7v-2H6v-2H4V8H2V2z" fill="' + (active ? '#e52521' : '#3f3f46') + '"/>' +
        (active ? '<rect x="3" y="3" width="2" height="2" fill="#fda4af"/>' : '') +
        '</svg>';
    }
    heartsEl.innerHTML = hHtml;
  }

  const p2Txt = document.getElementById('mprog-2-txt');
  if (p2Txt) p2Txt.innerText = 'Kisah (' + gameState.unlockedStoryStep + '/3)';

  const highlight = (id, done) => {
    const el = document.getElementById(id);
    if (el) el.className = done ? 'text-emerald-400 flex items-center gap-1' : 'flex items-center gap-1';
  };
  highlight('mprog-1', gameState.visitedPos.profil);
  highlight('mprog-2', gameState.unlockedStoryStep === 3);
  highlight('mprog-3', gameState.visitedPos.acara);
  highlight('mprog-4', gameState.visitedPos.hadiah);
  highlight('mprog-5', gameState.cleared);
}

/* ============================================================================
   4. RENDERER DUNIA 16-BIT (TILESET SUPER MARIO WORLD + PIXEL SPRITES)
   ============================================================================ */
function renderGameFrame() {
  if (!ctx || !gameState.active) return;

  const isPastel = (appConfig.WORLD_THEME || 'sky') === 'pastel';

  // 1. Sky Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  if (isPastel) {
    skyGrad.addColorStop(0, '#fde4ec');
    skyGrad.addColorStop(0.55, '#fce7f3');
    skyGrad.addColorStop(1, '#fff5f8');
  } else {
    skyGrad.addColorStop(0, '#1d9bf0');
    skyGrad.addColorStop(0.65, '#38bdf8');
    skyGrad.addColorStop(1, '#bae6fd');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, worldLogicalWidth, WORLD_HEIGHT);

  // 2. Twinkling Sky Sparkles
  ctx.fillStyle = '#ffffff';
  for (let s = 0; s < 18; s++) {
    const sx = ((s * 197 - gameState.cameraX * 0.15) % (worldLogicalWidth + 120) + (worldLogicalWidth + 120)) % (worldLogicalWidth + 120) - 40;
    const sy = 26 + (s * 43) % 180;
    const pulse = (Math.sin(Date.now() / 360 + s) + 1) * 0.5;
    if (pulse > 0.35) {
      ctx.fillRect(sx - 3, sy, 7, 1.5);
      ctx.fillRect(sx, sy - 3, 1.5, 7);
    }
  }

  // 3. Soft Cloud-Mountain Horizon (Parallax 0.22)
  ctx.fillStyle = isPastel ? 'rgba(255, 255, 255, 0.72)' : 'rgba(224, 242, 254, 0.55)';
  for (let i = 0; i < 16; i++) {
    const hx = i * 240 - (gameState.cameraX * 0.22) % 240 - 40;
    ctx.beginPath();
    ctx.arc(hx + 60, GROUND_Y, 68, Math.PI, 0);
    ctx.arc(hx + 150, GROUND_Y, 54, Math.PI, 0);
    ctx.fill();
  }

  // 4. Oval-Eyed Outlined Clouds (Parallax 0.38)
  for (let i = 0; i < 16; i++) {
    const cx = i * 270 - (gameState.cameraX * 0.38) % 270 + 25;
    const cy = 34 + (i % 3) * 28;
    drawOvalEyedCloud(cx, cy, isPastel);
  }

  // 5. Tall Capsule Hills (Striped Lime + Wavy Gold + Mario Spotted Hill) (Parallax 0.6)
  for (let i = 0; i < 16; i++) {
    const baseH = i * 340 - (gameState.cameraX * 0.6) % 340 + 20;
    if (i % 3 === 0) {
      drawStripedLimeCapsuleHill(baseH, GROUND_Y, 66, 114);
    } else if (i % 3 === 1) {
      drawWavyGoldCapsuleHill(baseH, GROUND_Y, 64, 126);
    } else {
      drawMarioSpottedHill(baseH, GROUND_Y, 84, 92);
    }
  }

  ctx.save();
  ctx.translate(-gameState.cameraX, 0);

  // 6. Beanstalk Vines
  beanstalks.forEach(bs => drawBeanstalk(bs.x, bs.topY, GROUND_Y));

  // 7. Outlined Bushes on Ground
  for (let bx = 135; bx < 3280; bx += 280) {
    if (!isOverPit(bx, 64)) {
      drawOutlinedBush(bx, GROUND_Y);
    }
  }

  // 8. Scalloped Lime-Green Grass & Pixel-Speckled Warm Tan Ground
  const startTile = Math.floor(gameState.cameraX / 32) * 32;
  const endTile = gameState.cameraX + worldLogicalWidth + 64;
  for (let tx = startTile; tx < endTile; tx += 32) {
    if (isOverPit(tx, 32)) continue;

    ctx.fillStyle = '#d98a4e';
    ctx.fillRect(tx, GROUND_Y + 8, 32, WORLD_HEIGHT - GROUND_Y - 8);

    ctx.fillStyle = '#b86b35';
    ctx.fillRect(tx + 4, GROUND_Y + 18, 6, 6);
    ctx.fillRect(tx + 18, GROUND_Y + 26, 8, 8);
    ctx.fillRect(tx + 8, GROUND_Y + 42, 7, 7);
    ctx.fillStyle = '#eab07c';
    ctx.fillRect(tx + 20, GROUND_Y + 15, 5, 5);
    ctx.fillRect(tx + 3, GROUND_Y + 32, 6, 6);

    ctx.fillStyle = '#43b047';
    ctx.fillRect(tx, GROUND_Y, 32, 10);
    ctx.fillStyle = '#86efac';
    ctx.fillRect(tx + 2, GROUND_Y + 2, 12, 3);

    ctx.strokeStyle = '#181412';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(tx, GROUND_Y);
    ctx.lineTo(tx + 32, GROUND_Y);
    ctx.stroke();

    for (let lobe = 0; lobe < 2; lobe++) {
      const lx = tx + lobe * 16 + 8;
      ctx.fillStyle = '#43b047';
      ctx.beginPath();
      ctx.arc(lx, GROUND_Y + 10, 8, 0, Math.PI);
      ctx.fill();
      ctx.stroke();
    }
  }

  // 9. 3D Beveled Brick Platforms & Stone Staircase
  platforms.forEach(plat => {
    if (plat.style === 'stone') {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(plat.x + 2, plat.y + 2, plat.w - 4, 4);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(plat.x + 2, plat.y + plat.h - 5, plat.w - 4, 3);
      ctx.strokeStyle = '#181412';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
    } else {
      ctx.fillStyle = '#d96b27';
      ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(plat.x + 2, plat.y + 2, plat.w - 4, 3);
      ctx.strokeStyle = '#181412';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
      ctx.beginPath();
      ctx.moveTo(plat.x, plat.y + plat.h * 0.5);
      ctx.lineTo(plat.x + plat.w, plat.y + plat.h * 0.5);
      for (let bx = plat.x + 24; bx < plat.x + plat.w; bx += 24) {
        ctx.moveTo(bx, plat.y);
        ctx.lineTo(bx, plat.y + plat.h * 0.5);
        ctx.moveTo(bx - 12, plat.y + plat.h * 0.5);
        ctx.lineTo(bx - 12, plat.y + plat.h);
      }
      ctx.stroke();
    }
  });

  // 10. Piranha Plants + Glossy Green Pipes
  warpPipes.forEach(pipe => {
    if (pipe.hasPiranha) {
      const emerge = getPiranhaEmergence(pipe);
      if (emerge > 0.05) {
        drawPiranhaPlant(pipe.x + pipe.w * 0.5, pipe.y, emerge);
      }
    }

    ctx.fillStyle = '#22c55e';
    ctx.fillRect(pipe.x + 5, pipe.y + 14, pipe.w - 10, pipe.h - 14);
    ctx.fillStyle = '#86efac';
    ctx.fillRect(pipe.x + 10, pipe.y + 14, 7, pipe.h - 14);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(pipe.x + pipe.w - 13, pipe.y + 14, 7, pipe.h - 14);
    ctx.strokeStyle = '#181412';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pipe.x + 5, pipe.y + 14, pipe.w - 10, pipe.h - 14);

    ctx.fillStyle = '#4ade80';
    ctx.fillRect(pipe.x, pipe.y, pipe.w, 14);
    ctx.fillStyle = '#bbf7d0';
    ctx.fillRect(pipe.x + 6, pipe.y + 2, 9, 10);
    ctx.strokeRect(pipe.x, pipe.y, pipe.w, 14);

    if (pipe.label) {
      ctx.fillStyle = '#181412';
      ctx.fillRect(pipe.x - 4, pipe.y - 24, pipe.w + 8, 16);
      ctx.fillStyle = '#fbd000';
      ctx.font = 'bold 8px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(pipe.label, pipe.x + pipe.w / 2, pipe.y - 12);
    }
  });

  // 11. Mystery, Story & Winged Blocks
  mysteryBlocks.forEach(blk => {
    const by = blk.y - blk.bounce;
    const locked = typeof blk.stepReq === 'number' && gameState.unlockedStoryStep < blk.stepReq;

    if (blk.winged && !blk.hit) {
      const flap = Math.sin(Date.now() / 110) * 6;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#181412';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(blk.x, by + 16);
      ctx.lineTo(blk.x - 16, by + 4 + flap);
      ctx.lineTo(blk.x - 12, by + 22 + flap * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(blk.x + blk.w, by + 16);
      ctx.lineTo(blk.x + blk.w + 16, by + 4 + flap);
      ctx.lineTo(blk.x + blk.w + 12, by + 22 + flap * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    const shimmer = !blk.hit && !locked && Math.floor(Date.now() / 220) % 2 === 0;
    ctx.fillStyle = blk.hit
      ? '#a8a29e'
      : locked
      ? '#64748b'
      : blk.action === 'star'
      ? '#e52521'
      : shimmer
      ? '#fde047'
      : '#fbd000';
    ctx.fillRect(blk.x, by, blk.w, blk.h);

    if (!blk.hit) {
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.fillRect(blk.x + 3, by + 3, blk.w - 6, 4);
    }

    ctx.strokeStyle = '#181412';
    ctx.lineWidth = 3;
    ctx.strokeRect(blk.x, by, blk.w, blk.h);

    ctx.fillStyle = '#181412';
    ctx.fillRect(blk.x + 4, by + 4, 3, 3);
    ctx.fillRect(blk.x + blk.w - 7, by + 4, 3, 3);
    ctx.fillRect(blk.x + 4, by + blk.h - 7, 3, 3);
    ctx.fillRect(blk.x + blk.w - 7, by + blk.h - 7, 3, 3);

    ctx.fillStyle = blk.hit ? '#ffffff' : blk.action === 'star' ? '#fbd000' : '#181412';
    ctx.font = 'bold 12px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(blk.label, blk.x + blk.w / 2, by + 23);
  });

  // 12. Spinning Star Coins
  const spinScale = Math.abs(Math.cos(Date.now() / 180));
  goldRings.forEach(ring => {
    if (ring.got) return;
    ctx.save();
    ctx.translate(ring.x, ring.y + Math.sin(Date.now() / 200) * 2.5);
    ctx.scale(Math.max(0.32, spinScale), 1);

    ctx.fillStyle = '#fbd000';
    ctx.strokeStyle = '#181412';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    drawMiniStarShape(0, 0, 6);
    ctx.restore();
  });

  // 13. Power-Up Stars
  powerupStars.forEach(st => {
    drawPixelStar(st.x + 12, st.y + 12, 12);
  });

  // 14. Patrol Enemies
  enemies.forEach(en => {
    if (!en.alive && en.squishTimer <= 0) return;
    const spr = !en.alive
      ? SPRITE_ENEMY_SQUISH
      : Math.floor(Date.now() / 160) % 2 === 0
      ? SPRITE_ENEMY_W1
      : SPRITE_ENEMY_W2;
    ctx.drawImage(spr, en.x, en.y, en.w, en.h);
  });

  // 15. Finish Flagpole, Detailed Multi-Tier Brick Castle & Bride Sprite
  drawDetailedCastleAndBride();

  // 16. Groom Sprite
  if (gameState.invulnTimer === 0 || Math.floor(gameState.invulnTimer / 4) % 2 === 0) {
    drawFerryPixelSprite();
  }

  // 17. Celebratory Heart Between Ferry & Rahmah When Stage Clear
  if (gameState.cleared) {
    const heartBob = Math.sin(Date.now() / 160) * 4;
    drawFloatingPixelHeart(3448, GROUND_Y - 62 + heartBob);
  }

  // 18. Particles & Floating Score Text
  particles.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
  });
  floatingTexts.forEach(ft => {
    ctx.font = 'bold 9px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#181412';
    ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
  });

  ctx.restore();
}

function drawOvalEyedCloud(x, y, isPastel) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x + 14, y + 10, 11, Math.PI * 0.5, Math.PI * 1.5);
  ctx.arc(x + 28, y + 3, 14, Math.PI, 0);
  ctx.arc(x + 42, y + 10, 11, Math.PI * 1.5, Math.PI * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isPastel ? '#fce7f3' : '#bae6fd';
  ctx.fillRect(x + 12, y + 15, 32, 4);

  ctx.fillStyle = '#181412';
  ctx.fillRect(x + 24, y + 6, 3, 7);
  ctx.fillRect(x + 31, y + 6, 3, 7);
  ctx.restore();
}

function drawStripedLimeCapsuleHill(x, gy, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, gy);
  ctx.lineTo(x, gy - h + w * 0.5);
  ctx.arc(x + w * 0.5, gy - h + w * 0.5, w * 0.5, Math.PI, 0);
  ctx.lineTo(x + w, gy);
  ctx.closePath();
  ctx.fillStyle = '#84cc16';
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#bef264';
  for (let sy = gy - h - 20; sy < gy + 40; sy += 24) {
    ctx.beginPath();
    ctx.moveTo(x - 10, sy);
    ctx.lineTo(x + w + 10, sy - 22);
    ctx.lineTo(x + w + 10, sy - 10);
    ctx.lineTo(x - 10, sy + 12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

function drawWavyGoldCapsuleHill(x, gy, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, gy);
  ctx.lineTo(x, gy - h + w * 0.5);
  ctx.arc(x + w * 0.5, gy - h + w * 0.5, w * 0.5, Math.PI, 0);
  ctx.lineTo(x + w, gy);
  ctx.closePath();
  ctx.fillStyle = '#fbd000';
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 2.5;
  for (let wy = gy - h + 18; wy < gy; wy += 14) {
    ctx.beginPath();
    for (let wx = x; wx <= x + w; wx += 8) {
      const offset = ((wx - x) / 8) % 2 === 0 ? -2.5 : 2.5;
      if (wx === x) ctx.moveTo(wx, wy + offset);
      else ctx.lineTo(wx, wy + offset);
    }
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

function drawMarioSpottedHill(x, gy, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, gy);
  ctx.quadraticCurveTo(x + w * 0.5, gy - h * 1.45, x + w, gy);
  ctx.closePath();
  ctx.fillStyle = '#22c55e';
  ctx.fill();
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.ellipse(x + w * 0.38, gy - h * 0.55, 6, 9, 0.2, 0, Math.PI * 2);
  ctx.ellipse(x + w * 0.62, gy - h * 0.35, 5, 7, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBeanstalk(x, topY, groundY) {
  ctx.save();
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2;
  for (let y = groundY - 12; y > topY; y -= 14) {
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(x - 3, y, 6, 14);
    ctx.strokeRect(x - 3, y, 6, 14);
    const side = Math.floor(y / 14) % 2 === 0 ? 1 : -1;
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.ellipse(x + side * 9, y + 6, 7, 4, side * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawOutlinedBush(x, gy) {
  ctx.save();
  ctx.fillStyle = '#4ade80';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x + 14, gy - 10, 12, Math.PI * 0.8, Math.PI * 2.1);
  ctx.arc(x + 32, gy - 15, 15, Math.PI, 0);
  ctx.arc(x + 50, gy - 10, 12, Math.PI * 0.9, Math.PI * 2.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPiranhaPlant(cx, pipeTopY, emerge) {
  const height = emerge * 36;
  const headY = pipeTopY - height + 10;
  ctx.save();
  ctx.fillStyle = '#22c55e';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2;
  ctx.fillRect(cx - 3, headY, 6, height);
  ctx.strokeRect(cx - 3, headY, 6, height);

  ctx.fillStyle = '#e52521';
  ctx.beginPath();
  ctx.arc(cx, headY, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx - 7, headY + 2, 2.5, 0, Math.PI * 2);
  ctx.arc(cx + 7, headY + 2, 2.5, 0, Math.PI * 2);
  ctx.arc(cx - 5, headY + 8, 2, 0, Math.PI * 2);
  ctx.arc(cx + 5, headY + 8, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(cx - 7, headY - 11);
  ctx.lineTo(cx, headY - 1);
  ctx.lineTo(cx + 7, headY - 11);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawMiniStarShape(cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    ctx.lineTo(Math.cos(((18 + i * 72) * Math.PI) / 180) * r, -Math.sin(((18 + i * 72) * Math.PI) / 180) * r);
    ctx.lineTo(Math.cos(((54 + i * 72) * Math.PI) / 180) * (r * 0.45), -Math.sin(((54 + i * 72) * Math.PI) / 180) * (r * 0.45));
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawPixelStar(cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Date.now() / 220);
  ctx.fillStyle = '#fbd000';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2;
  drawMiniStarShape(0, 0, r);
  ctx.restore();
}

function drawFloatingPixelHeart(cx, cy) {
  ctx.save();
  ctx.fillStyle = '#e52521';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy + 7);
  ctx.bezierCurveTo(cx - 12, cy - 2, cx - 10, cy - 13, cx, cy - 5);
  ctx.bezierCurveTo(cx + 10, cy - 13, cx + 12, cy - 2, cx, cy + 7);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawFerryPixelSprite() {
  ctx.save();
  const breath = player.grounded && player.vx === 0 ? Math.sin(Date.now() / 320) * 0.8 : 0;
  ctx.translate(player.x + player.w * 0.5, player.y + player.h);
  ctx.scale(player.facing * player.squashX, player.squashY);

  if (gameState.starTimer > 0) {
    ctx.fillStyle = Math.floor(Date.now() / 70) % 2 === 0 ? 'rgba(251, 208, 0, 0.38)' : 'rgba(229, 37, 33, 0.32)';
    ctx.beginPath();
    ctx.arc(0, -24, 24, 0, Math.PI * 2);
    ctx.fill();
  }

  if (customGroomImg) {
    ctx.drawImage(customGroomImg, -20, -48 + breath, 40, 48);
  } else {
    let spr = SPRITE_GROOM_IDLE;
    if (!player.grounded) {
      spr = SPRITE_GROOM_JUMP;
    } else if (Math.abs(player.vx) > 0.2) {
      spr = Math.floor(player.walkTick * 1.4) % 2 === 0 ? SPRITE_GROOM_WALK1 : SPRITE_GROOM_WALK2;
    } else if (player.blinkTimer > 202) {
      spr = SPRITE_GROOM_BLINK;
    }
    ctx.drawImage(spr, -18, -44 + breath, 36, 44);
  }

  ctx.restore();
}

function drawDetailedCastleAndBride() {
  ctx.fillStyle = '#181412';
  ctx.fillRect(3338, GROUND_Y - 160, 8, 160);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(3340, GROUND_Y - 158, 4, 158);
  ctx.fillStyle = '#fbd000';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(3342, GROUND_Y - 162, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const fy = gameState.flagSlideY;
  ctx.fillStyle = '#e52521';
  ctx.fillRect(3344, fy, 38, 24);
  ctx.strokeRect(3344, fy, 38, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(3359, fy + 8, 8, 8);

  const cx = 3500;
  ctx.fillStyle = '#d96b27';
  ctx.fillRect(cx, GROUND_Y - 110, 148, 110);
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 3;
  ctx.strokeRect(cx, GROUND_Y - 110, 148, 110);

  ctx.lineWidth = 1.5;
  for (let by = GROUND_Y - 92; by < GROUND_Y; by += 18) {
    ctx.beginPath();
    ctx.moveTo(cx, by);
    ctx.lineTo(cx + 148, by);
    ctx.stroke();
  }

  ctx.lineWidth = 2.5;
  for (let b = 0; b < 5; b++) {
    const bx = cx + b * 31;
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(bx, GROUND_Y - 126, 22, 16);
    ctx.strokeRect(bx, GROUND_Y - 126, 22, 16);
  }

  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(cx + 30, GROUND_Y - 178, 88, 68);
  ctx.strokeRect(cx + 30, GROUND_Y - 178, 88, 68);

  for (let b = 0; b < 3; b++) {
    const bx = cx + 32 + b * 30;
    ctx.fillStyle = '#fbd000';
    ctx.fillRect(bx, GROUND_Y - 192, 22, 14);
    ctx.strokeRect(bx, GROUND_Y - 192, 22, 14);
  }

  ctx.fillStyle = '#181412';
  ctx.fillRect(cx + 46, GROUND_Y - 160, 14, 22);
  ctx.fillRect(cx + 88, GROUND_Y - 160, 14, 22);

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(cx + 74, GROUND_Y - 40, 26, Math.PI, 0);
  ctx.lineTo(cx + 100, GROUND_Y);
  ctx.lineTo(cx + 48, GROUND_Y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#181412';
  ctx.fillRect(cx + 22, GROUND_Y - 134, 104, 18);
  ctx.fillStyle = '#fbd000';
  ctx.font = 'bold 8px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('PELAMINAN', cx + 74, GROUND_Y - 121);

  const bx = 3458;
  const by = GROUND_Y - 44;
  const brideBob = Math.sin(Date.now() / 300) * 1;
  if (customBrideImg) {
    ctx.drawImage(customBrideImg, bx - 20, by - 4 + brideBob, 40, 48);
  } else {
    ctx.drawImage(SPRITE_BRIDE_IDLE, bx - 18, by + brideBob, 36, 44);
  }
}

function mainGameLoop() {
  updateGameTick();
  renderGameFrame();
  requestAnimationFrame(mainGameLoop);
}

/* ============================================================================
   5. MODAL DIALOG POS GAME (TERHUBUNG PENUH KE PHOTO INSPECTOR ZOOM & X/Y)
   ============================================================================ */
function getPhotoSlotInlineStyle(slotKey) {
  const px = appConfig[slotKey + '_X'] || '50';
  const py = appConfig[slotKey + '_Y'] || '50';
  const zoom = (Number(appConfig[slotKey + '_ZOOM']) || 100) / 100;
  return 'object-position:' + px + '% ' + py + '%; transform:scale(' + zoom + '); transform-origin:center center;';
}

function openGameModal(type) {
  gameState.paused = true;
  inputKeys.left = false;
  inputKeys.right = false;
  inputKeys.up = false;

  const modal = document.getElementById('game-modal');
  const titleEl = document.getElementById('gmodal-title');
  const bodyEl = document.getElementById('gmodal-body');
  const footerEl = document.getElementById('gmodal-footer');

  footerEl.innerHTML =
    '<button type="button" onclick="closeGameModal()" class="pixel-btn w-full py-3 rounded-xl bg-[#43b047] text-white font-pixel text-[10px] flex items-center justify-center gap-2">' +
    '<span>LANJUT PETUALANGAN</span>' +
    '<svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2l10 6-10 6V2z"/></svg>' +
    '</button>';

  if (type === 'profil') {
    titleEl.innerText = 'POS I: PROFIL MEMPELAI';
    bodyEl.innerHTML =
      '<div class="bg-amber-50 border-2 border-amber-300 p-3 rounded-xl text-xs italic text-stone-700 text-center">"' + escapeHtml(appConfig.QUOTE_TEXT) + '"</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
        '<div class="bg-sky-50 border-2 border-[#181412] p-3 rounded-xl text-center">' +
          '<div class="w-20 h-20 rounded-full mx-auto overflow-hidden border-2 border-stone-900 mb-2 bg-stone-900">' +
            '<img src="' + normalizeDriveImageUrl(appConfig.PHOTO_GROOM) + '" style="' + getPhotoSlotInlineStyle('PHOTO_GROOM') + '" class="w-full h-full object-cover" onerror="handleDriveImgError(this, \'Mempelai Pria\')">' +
          '</div>' +
          '<div class="font-extrabold text-stone-950 text-sm">' + escapeHtml(appConfig.GROOM_FULL_NAME) + '</div>' +
          '<div class="text-[11px] text-stone-600 mt-1">' + escapeHtml(appConfig.GROOM_PARENTS) + '</div>' +
        '</div>' +
        '<div class="bg-rose-50 border-2 border-[#181412] p-3 rounded-xl text-center">' +
          '<div class="w-20 h-20 rounded-full mx-auto overflow-hidden border-2 border-stone-900 mb-2 bg-stone-900">' +
            '<img src="' + normalizeDriveImageUrl(appConfig.PHOTO_BRIDE) + '" style="' + getPhotoSlotInlineStyle('PHOTO_BRIDE') + '" class="w-full h-full object-cover" onerror="handleDriveImgError(this, \'Mempelai Wanita\')">' +
          '</div>' +
          '<div class="font-extrabold text-stone-950 text-sm">' + escapeHtml(appConfig.BRIDE_FULL_NAME) + '</div>' +
          '<div class="text-[11px] text-stone-600 mt-1">' + escapeHtml(appConfig.BRIDE_PARENTS) + '</div>' +
        '</div>' +
      '</div>';
  } else if (type === 'story1' || type === 'story2' || type === 'story3') {
    const idx = type === 'story1' ? '1' : type === 'story2' ? '2' : '3';
    titleEl.innerText = 'POS II: KISAH CINTA (' + idx + '/3)';
    const stTitle = appConfig['STORY_' + idx + '_TITLE'];
    const stDesc = appConfig['STORY_' + idx + '_DESC'];
    const slotKey = 'GALLERY_' + idx;
    const galImg = normalizeDriveImageUrl(appConfig[slotKey]);
    bodyEl.innerHTML =
      '<div class="rounded-xl overflow-hidden border-2 border-[#181412] aspect-video bg-stone-900">' +
        '<img src="' + galImg + '" style="' + getPhotoSlotInlineStyle(slotKey) + '" class="w-full h-full object-cover" onerror="handleDriveImgError(this, \'Kisah ' + idx + '\')">' +
      '</div>' +
      '<div class="bg-amber-50 border-l-4 border-[#e52521] p-3.5 rounded-r-xl">' +
        '<div class="font-extrabold text-[#e52521] text-sm">' + escapeHtml(stTitle) + '</div>' +
        '<p class="text-xs text-stone-700 mt-1.5 leading-relaxed">' + escapeHtml(stDesc) + '</p>' +
      '</div>';
  } else if (type === 'galeri') {
    titleEl.innerText = 'BONUS ROOM: GALERI MEMPELAI';
    bodyEl.innerHTML =
      '<div class="grid grid-cols-2 gap-2">' +
        [1, 2, 3, 4].map(n => {
          const gKey = 'GALLERY_' + n;
          return (
            '<div class="aspect-square rounded-xl overflow-hidden border-2 border-[#181412] bg-stone-900">' +
              '<img src="' + normalizeDriveImageUrl(appConfig[gKey]) + '" style="' + getPhotoSlotInlineStyle(gKey) + '" class="w-full h-full object-cover" onerror="handleDriveImgError(this, \'Foto ' + n + '\')">' +
            '</div>'
          );
        }).join('') +
      '</div>';
  } else if (type === 'acara') {
    titleEl.innerText = 'POS IV: JADWAL & LOKASI ACARA';
    bodyEl.innerHTML =
      '<div class="space-y-2.5">' +
        '<div class="bg-sky-50 border-2 border-[#181412] p-3 rounded-xl">' +
          '<div class="font-extrabold text-[#049cd8] text-xs">' + escapeHtml(appConfig.AKAD_TITLE) + '</div>' +
          '<div class="text-xs font-bold text-stone-900 mt-0.5">' + escapeHtml(appConfig.AKAD_DATE) + ' (' + escapeHtml(appConfig.AKAD_TIME) + ')</div>' +
        '</div>' +
        '<div class="bg-amber-50 border-2 border-[#181412] p-3 rounded-xl">' +
          '<div class="font-extrabold text-[#e52521] text-xs">' + escapeHtml(appConfig.RESEPSI_TITLE) + '</div>' +
          '<div class="text-xs font-bold text-stone-900 mt-0.5">' + escapeHtml(appConfig.RESEPSI_DATE) + ' (' + escapeHtml(appConfig.RESEPSI_TIME) + ')</div>' +
        '</div>' +
        '<div class="text-xs text-stone-700 bg-stone-100 p-2.5 rounded-xl">' + escapeHtml(appConfig.VENUE_ADDRESS) + '</div>' +
        '<a href="' + appConfig.MAPS_URL + '" target="_blank" class="pixel-btn block w-full py-2.5 rounded-xl bg-[#fbd000] text-stone-950 font-extrabold text-center text-xs">Buka Google Maps</a>' +
      '</div>';
  } else if (type === 'hadiah') {
    titleEl.innerText = 'POS V: AMPLOP DIGITAL';
    bodyEl.innerHTML =
      '<div class="space-y-2.5">' +
        '<div class="bg-sky-50 border-2 border-[#181412] p-3 rounded-xl flex items-center justify-between">' +
          '<div><div class="text-[10px] font-extrabold text-[#049cd8]">BANK ' + escapeHtml(appConfig.BANK_1_NAME) + '</div><div class="text-sm font-extrabold">' + escapeHtml(appConfig.BANK_1_NUMBER) + '</div><div class="text-xs text-stone-600">a.n. ' + escapeHtml(appConfig.BANK_1_OWNER) + '</div></div>' +
          '<button type="button" onclick="copyRawText(\'' + escapeHtml(appConfig.BANK_1_NUMBER) + '\', \'Rekening Bank 1\')" class="pixel-btn bg-[#fbd000] px-3 py-1.5 rounded-lg text-xs font-extrabold">Salin</button>' +
        '</div>' +
        '<div class="bg-sky-50 border-2 border-[#181412] p-3 rounded-xl flex items-center justify-between">' +
          '<div><div class="text-[10px] font-extrabold text-[#049cd8]">BANK ' + escapeHtml(appConfig.BANK_2_NAME) + '</div><div class="text-sm font-extrabold">' + escapeHtml(appConfig.BANK_2_NUMBER) + '</div><div class="text-xs text-stone-600">a.n. ' + escapeHtml(appConfig.BANK_2_OWNER) + '</div></div>' +
          '<button type="button" onclick="copyRawText(\'' + escapeHtml(appConfig.BANK_2_NUMBER) + '\', \'Rekening Bank 2\')" class="pixel-btn bg-[#fbd000] px-3 py-1.5 rounded-lg text-xs font-extrabold">Salin</button>' +
        '</div>' +
      '</div>';
  } else if (type === 'stage_clear') {
    const totalScore = gameState.ringScore + gameState.bonusScore;
    titleEl.innerText = 'STAGE CLEAR! SAMPAI DI PELAMINAN';
    bodyEl.innerHTML =
      '<div class="bg-emerald-100 border-2 border-emerald-600 p-4 rounded-xl text-center space-y-1.5">' +
        '<div class="font-pixel text-xs text-emerald-900">SELAMAT ' + escapeHtml(guestParams.nama.toUpperCase()) + '!</div>' +
        '<div class="text-xs text-stone-800">' + escapeHtml(appConfig.GROOM_SHORT_NAME) + ' berhasil menemui ' + escapeHtml(appConfig.BRIDE_SHORT_NAME) + ' di Kastil Pelaminan!</div>' +
        '<div class="font-pixel text-sm text-[#e52521] pt-1">TOTAL SKOR: ' + totalScore + '</div>' +
      '</div>' +
      '<p class="text-xs text-stone-600 text-center">Silakan lanjut ke halaman undangan untuk mengisi <strong>RSVP, Doa Restu</strong>, dan mencatatkan skormu ke <strong>Hall of Fame</strong>!</p>';
    footerEl.innerHTML =
      '<button type="button" onclick="finishGameAndOpenRsvp()" class="pixel-btn w-full py-3 rounded-xl bg-[#e52521] text-white font-pixel text-[10px]">' +
      'ISI RSVP &amp; SIMPAN SKOR' +
      '</button>';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeGameModal() {
  const modal = document.getElementById('game-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  gameState.paused = false;
}

function finishGameAndOpenRsvp() {
  closeGameModal();
  submitLeaderboardScoreAuto();
  switchToFastMode('section-ucapan');
}

/* ============================================================================
   6. NAVIGASI MODE GAME <-> MODE BACA CEPAT
   ============================================================================ */
function startGameMode() {
  SoundFX.init();
  SoundFX.coin();
  playMusicIfConfigured();

  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('underground-invitation').classList.add('hidden');
  document.getElementById('game-arena').classList.remove('hidden');
  document.body.classList.add('mode-game-locked');

  gameState.active = true;
  gameState.paused = true;
  initLevelEntities();
  resizeGameCanvas();

  const briefing = document.getElementById('mission-briefing-overlay');
  if (briefing) {
    briefing.classList.remove('hidden');
    briefing.classList.add('flex');
  }
}

function startMissionPlay() {
  SoundFX.init();
  SoundFX.coin();
  const briefing = document.getElementById('mission-briefing-overlay');
  if (briefing) {
    briefing.classList.add('hidden');
    briefing.classList.remove('flex');
  }
  gameState.paused = false;
  resizeGameCanvas();
}

function restartGameLevel() {
  SoundFX.init();
  SoundFX.coin();
  const ov = document.getElementById('game-over-overlay');
  if (ov) {
    ov.classList.add('hidden');
    ov.classList.remove('flex');
  }
  initLevelEntities();
  gameState.paused = false;
}

function switchToFastMode(targetSectionId) {
  SoundFX.init();
  playMusicIfConfigured();

  gameState.active = false;
  document.body.classList.remove('mode-game-locked');
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('game-arena').classList.add('hidden');
  document.getElementById('underground-invitation').classList.remove('hidden');

  if (targetSectionId) {
    setTimeout(() => {
      const target = document.getElementById(targetSectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }
}

function enterDirectUndangan(sectionId) {
  switchToFastMode(sectionId);
}

function returnToGameArena() {
  SoundFX.init();
  document.getElementById('underground-invitation').classList.add('hidden');
  document.getElementById('game-arena').classList.remove('hidden');
  document.body.classList.add('mode-game-locked');
  gameState.active = true;
  gameState.paused = false;
  resizeGameCanvas();
}

/* ============================================================================
   7. CONFIG PERSISTENCE (LOCALSTORAGE + GAS API), COUNTDOWN & KALENDER .ICS
   ============================================================================ */
function loadLocalConfigCache() {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        appConfig = Object.assign({}, DEFAULT_CONFIG, parsed);
      }
    }
  } catch (e) {}
  hydrateTwibbonTemplates();
}

function saveLocalConfigCache() {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(appConfig));
  } catch (e) {}
}

function hydrateTwibbonTemplates() {
  let list = [];
  try {
    const parsed = JSON.parse(appConfig.TWIBBON_LIST_JSON || '[]');
    if (Array.isArray(parsed)) list = parsed;
  } catch (e) {
    list = [];
  }
  if (list.length === 0 && appConfig.TWIBBON_URL) {
    list.push({ id: 'twib-default', name: 'Template Utama', url: appConfig.TWIBBON_URL });
  }
  twibbonTemplates = list;
  selectedTwibbonIdx = 0;
}

function parseUrlParameters() {
  const params = new URLSearchParams(window.location.search);
  const toVal = params.get('to');
  const sesiVal = params.get('sesi') || params.get('cat') || 'all';
  const guestVal = params.get('guest') || 'GUEST-0001';
  const adminVal = params.get('admin');

  if (toVal) {
    guestParams.nama = decodeURIComponent(toVal.replace(/\+/g, ' '));
  }
  guestParams.sesi = sesiVal;
  guestParams.guestId = guestVal;
  guestParams.isAdminUrl = adminVal === '1';

  const coverName = document.getElementById('cover-guest-name');
  const vipName = document.getElementById('vip-guest-name');
  const vipId = document.getElementById('vip-guest-id');
  const vipQr = document.getElementById('vip-qr-img');
  const rsvpName = document.getElementById('rsvp-input-name');

  if (coverName) coverName.innerText = guestParams.nama;
  if (vipName) vipName.innerText = guestParams.nama;
  if (vipId) vipId.innerText = 'ID: ' + guestParams.guestId;
  if (vipQr) vipQr.src = 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' + encodeURIComponent(guestParams.guestId);
  if (rsvpName && guestParams.nama !== 'Tamu Undangan') rsvpName.value = guestParams.nama;

  const badge = document.getElementById('cover-session-badge');
  const cardAkad = document.getElementById('card-akad');
  const cardResepsi = document.getElementById('card-resepsi');
  if (sesiVal === '1') {
    if (cardResepsi) cardResepsi.classList.add('hidden');
    if (badge) {
      badge.innerText = 'Khusus Sesi 1: ' + appConfig.AKAD_TITLE;
      badge.classList.remove('hidden');
    }
  } else if (sesiVal === '2') {
    if (cardAkad) cardAkad.classList.add('hidden');
    if (badge) {
      badge.innerText = 'Khusus Sesi 2: ' + appConfig.RESEPSI_TITLE;
      badge.classList.remove('hidden');
    }
  }
}

async function fetchInitialFromGas() {
  loadLocalConfigCache();
  if (!GAS_WEB_APP_URL || GAS_WEB_APP_URL.includes('PASTE_URL')) {
    applyConfigToDom();
    renderWishesList();
    renderLeaderboardList();
    return;
  }
  try {
    const res = await fetch(GAS_WEB_APP_URL + '?action=init');
    const data = await res.json();
    if (data && data.success) {
      if (data.config) {
        appConfig = Object.assign({}, appConfig, data.config);
        hydrateTwibbonTemplates();
      }
      if (Array.isArray(data.ucapan) && data.ucapan.length > 0) {
        allLoadedWishes = data.ucapan;
        totalWishesCount = data.totalUcapan || data.ucapan.length;
        ucapanOffset = data.ucapan.length;
        hasMoreUcapanFlag = Boolean(data.hasMoreUcapan);
      }
      if (Array.isArray(data.leaderboard) && data.leaderboard.length > 0) {
        leaderboardItems = data.leaderboard;
      }
    }
  } catch (err) {
    console.warn('Menggunakan konfigurasi lokal:', err);
  }
  applyConfigToDom();
  renderWishesList();
  renderLeaderboardList();
}

function normalizeDriveImageUrl(rawUrl) {
  if (!rawUrl) return '';
  const trimmed = String(rawUrl).trim();
  if (trimmed.startsWith('data:image/')) return trimmed;
  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch && fileMatch[1]) {
    return 'https://lh3.googleusercontent.com/d/' + fileMatch[1] + '=w800';
  }
  const openMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (trimmed.includes('drive.google.com') && openMatch && openMatch[1]) {
    return 'https://lh3.googleusercontent.com/d/' + openMatch[1] + '=w800';
  }
  return trimmed;
}

function applyWorldThemeToElements(themeName) {
  const isPastel = (themeName || 'sky') === 'pastel';
  const startScreen = document.getElementById('start-screen');
  const heroBanner = document.getElementById('inv-hero-banner');
  const gameArena = document.getElementById('game-arena');

  if (startScreen) {
    startScreen.classList.toggle('cover-theme-pastel', isPastel);
    startScreen.classList.toggle('cover-theme-sky', !isPastel);
  }
  if (heroBanner) {
    heroBanner.classList.toggle('cover-theme-pastel', isPastel);
    heroBanner.classList.toggle('cover-theme-sky', !isPastel);
  }
  if (gameArena) {
    gameArena.style.backgroundColor = isPastel ? '#fde4ec' : '#38bdf8';
  }
}

function applyConfigToDom() {
  applyWorldThemeToElements(appConfig.WORLD_THEME);
  preloadCustomCharacterSprites();

  const setText = (id, key) => {
    const el = document.getElementById(id);
    if (el && appConfig[key] !== undefined) el.innerText = appConfig[key];
  };

  setText('cover-world-code', 'WORLD_CODE');
  setText('cover-date-badge', 'HERO_DATE_TEXT');
  setText('txt-hero-date', 'HERO_DATE_TEXT');

  const cdDateObj = new Date(appConfig.COUNTDOWN_ISO || '2026-12-19T08:00:00+07:00');
  const yearEl = document.getElementById('cover-world-year');
  if (yearEl && !isNaN(cdDateObj.getTime())) {
    yearEl.innerText = String(cdDateObj.getFullYear());
  }

  const coupleShortDisplay = appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME;
  const coupleTitle = coupleShortDisplay.toUpperCase();
  const coverTitle = document.getElementById('cover-couple-title');
  const footerTrigger = document.getElementById('secret-admin-trigger');
  const aurumPinnedCouple = document.getElementById('aurum-wish-couple');
  if (coverTitle) coverTitle.innerText = coupleTitle;
  if (footerTrigger) footerTrigger.innerText = coupleTitle;
  if (aurumPinnedCouple) aurumPinnedCouple.innerText = coupleShortDisplay;

  setText('txt-groom-short', 'GROOM_SHORT_NAME');
  setText('txt-bride-short', 'BRIDE_SHORT_NAME');
  setText('txt-groom-full', 'GROOM_FULL_NAME');
  setText('txt-groom-parents', 'GROOM_PARENTS');
  setText('txt-groom-ig', 'GROOM_IG');
  setText('txt-bride-full', 'BRIDE_FULL_NAME');
  setText('txt-bride-parents', 'BRIDE_PARENTS');
  setText('txt-bride-ig', 'BRIDE_IG');

  const gIgLink = document.getElementById('link-groom-ig');
  const bIgLink = document.getElementById('link-bride-ig');
  if (gIgLink && appConfig.GROOM_IG) gIgLink.href = 'https://instagram.com/' + appConfig.GROOM_IG.replace(/^@/, '');
  if (bIgLink && appConfig.BRIDE_IG) bIgLink.href = 'https://instagram.com/' + appConfig.BRIDE_IG.replace(/^@/, '');

  setText('txt-quote', 'QUOTE_TEXT');
  setText('txt-ali-quote', 'ALI_QUOTE');
  setText('txt-creator-title', 'CREATOR_TITLE');
  setText('txt-creator-message', 'CREATOR_MESSAGE');
  setText('txt-creator-sign', 'CREATOR_SIGN');
  setText('txt-rsvp-heading', 'RSVP_HEADING');
  setText('txt-rsvp-subtitle', 'RSVP_SUBTITLE');

  setText('txt-venue-address', 'VENUE_ADDRESS');
  setText('txt-akad-title', 'AKAD_TITLE');
  setText('txt-akad-date', 'AKAD_DATE');
  setText('txt-akad-time', 'AKAD_TIME');
  setText('txt-akad-place', 'AKAD_PLACE');
  setText('txt-resepsi-title', 'RESEPSI_TITLE');
  setText('txt-resepsi-date', 'RESEPSI_DATE');
  setText('txt-resepsi-time', 'RESEPSI_TIME');
  setText('txt-resepsi-place', 'RESEPSI_PLACE');

  for (let t = 1; t <= 4; t++) {
    setText('txt-tl' + t + '-time', 'TIMELINE_' + t + '_TIME');
    setText('txt-tl' + t + '-desc', 'TIMELINE_' + t + '_DESC');
  }

  setText('txt-dresscode', 'DRESS_CODE');
  setText('txt-kids-policy', 'KIDS_POLICY');
  setText('txt-story1-title', 'STORY_1_TITLE');
  setText('txt-story1-desc', 'STORY_1_DESC');
  setText('txt-story2-title', 'STORY_2_TITLE');
  setText('txt-story2-desc', 'STORY_2_DESC');
  setText('txt-story3-title', 'STORY_3_TITLE');
  setText('txt-story3-desc', 'STORY_3_DESC');

  setText('txt-bank1-num', 'BANK_1_NUMBER');
  setText('txt-bank2-num', 'BANK_2_NUMBER');
  setText('txt-gift-address', 'GIFT_ADDRESS');
  setText('txt-turut-mengundang', 'TURUT_MENGUNDANG');

  const b1Name = document.getElementById('txt-bank1-name');
  const b1Owner = document.getElementById('txt-bank1-owner');
  if (b1Name) b1Name.innerText = 'BANK ' + appConfig.BANK_1_NAME;
  if (b1Owner) b1Owner.innerText = 'a.n. ' + appConfig.BANK_1_OWNER;

  const b2Name = document.getElementById('txt-bank2-name');
  const b2Owner = document.getElementById('txt-bank2-owner');
  if (b2Name) b2Name.innerText = 'BANK ' + appConfig.BANK_2_NAME;
  if (b2Owner) b2Owner.innerText = 'a.n. ' + appConfig.BANK_2_OWNER;

  const mapsBtn = document.getElementById('btn-google-maps');
  if (mapsBtn && appConfig.MAPS_URL) mapsBtn.href = appConfig.MAPS_URL;

  const gCalBtn = document.getElementById('btn-google-cal');
  if (gCalBtn) {
    gCalBtn.href =
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
      encodeURIComponent('The Wedding of ' + appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME) +
      '&location=' +
      encodeURIComponent(appConfig.VENUE_ADDRESS);
  }

  // Terapkan seluruh 8 Foto + Zoom + Posisi X/Y dari Photo Inspector ke DOM Undangan
  PHOTO_SLOTS.forEach(slot => {
    const imgEl = document.getElementById(slot.domId);
    if (!imgEl) return;
    const rawUrl = appConfig[slot.key];
    if (rawUrl) {
      imgEl.src = normalizeDriveImageUrl(rawUrl);
    }
    const px = appConfig[slot.key + '_X'] || '50';
    const py = appConfig[slot.key + '_Y'] || '50';
    const zoom = (Number(appConfig[slot.key + '_ZOOM']) || 100) / 100;
    imgEl.style.objectPosition = px + '% ' + py + '%';
    imgEl.style.transform = 'scale(' + zoom + ')';
  });
}

function handleDriveImgError(imgEl, label) {
  const driveId = imgEl.getAttribute('data-drive-id');
  const step = Number(imgEl.getAttribute('data-fallback-step') || '0');
  if (driveId && step === 0) {
    imgEl.setAttribute('data-fallback-step', '1');
    imgEl.src = 'https://drive.google.com/thumbnail?id=' + driveId + '&sz=w1000';
    return;
  }
  if (driveId && step === 1) {
    imgEl.setAttribute('data-fallback-step', '2');
    imgEl.src = 'https://drive.google.com/uc?export=view&id=' + driveId;
    return;
  }
  const svgFallback =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">' +
        '<rect width="400" height="400" fill="#172554"/>' +
        '<rect x="16" y="16" width="368" height="368" fill="none" stroke="#fbd000" stroke-width="4"/>' +
        '<text x="200" y="205" fill="#fbd000" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle">' +
        escapeHtml(label || 'Ferry & Rahmah') +
        '</text>' +
      '</svg>'
    );
  imgEl.src = svgFallback;
}

function startCountdownTimer() {
  function tick() {
    const target = new Date(appConfig.COUNTDOWN_ISO || '2026-12-19T08:00:00+07:00').getTime();
    const diff = Math.max(0, (isNaN(target) ? Date.now() : target) - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const setPad = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.innerText = String(val).padStart(2, '0');
    };
    setPad('cd-day', d);
    setPad('cd-hour', h);
    setPad('cd-min', m);
    setPad('cd-sec', s);
  }
  tick();
  setInterval(tick, 1000);
}

function downloadIcsCalendar() {
  const dt = new Date(appConfig.COUNTDOWN_ISO || '2026-12-19T08:00:00+07:00');
  const pad2 = n => String(n).padStart(2, '0');
  const fmtUtc = d =>
    d.getUTCFullYear() +
    pad2(d.getUTCMonth() + 1) +
    pad2(d.getUTCDate()) +
    'T' +
    pad2(d.getUTCHours()) +
    pad2(d.getUTCMinutes()) +
    '00Z';

  const startStr = isNaN(dt.getTime()) ? '20261219T010000Z' : fmtUtc(dt);
  const endDt = isNaN(dt.getTime()) ? new Date('2026-12-20T08:00:00Z') : new Date(dt.getTime() + 4 * 3600000);
  const endStr = fmtUtc(endDt);

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Super Wedding Bros//Aurum Project//ID',
    'BEGIN:VEVENT',
    'UID:wedding-' + Date.now() + '@aurumproject',
    'DTSTAMP:' + fmtUtc(new Date()),
    'DTSTART:' + startStr,
    'DTEND:' + endStr,
    'SUMMARY:The Wedding of ' + appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME,
    'DESCRIPTION:Pernikahan ' + appConfig.GROOM_FULL_NAME + ' & ' + appConfig.BRIDE_FULL_NAME,
    'LOCATION:' + appConfig.VENUE_ADDRESS,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'Wedding-' + appConfig.GROOM_SHORT_NAME + '-' + appConfig.BRIDE_SHORT_NAME + '.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('File kalender (.ics) berhasil diunduh!');
}

/* ============================================================================
   8. PIXEL DIALOGUE GUESTBOOK & HALL OF FAME LEADERBOARD
   ============================================================================ */
const AVATAR_COLORS = ['#e52521', '#049cd8', '#43b047', '#d97706', '#4f46e5'];

function renderWishesList() {
  const container = document.getElementById('ucapan-list-container');
  const countEl = document.getElementById('ucapan-total-count');
  const pillBadge = document.getElementById('pill-badge-ucapan');
  const loadMoreBtn = document.getElementById('btn-load-more-ucapan');

  const query = (document.getElementById('wish-search-input')?.value || '').toLowerCase().trim();
  const statusFilter = document.getElementById('wish-filter-status')?.value || 'all';

  if (countEl) countEl.innerText = totalWishesCount;
  if (pillBadge) pillBadge.innerText = totalWishesCount;
  if (loadMoreBtn) loadMoreBtn.classList.toggle('hidden', !hasMoreUcapanFlag);

  const filtered = allLoadedWishes.filter(item => {
    const matchStatus = statusFilter === 'all' || item.kehadiran === statusFilter;
    const matchText =
      !query ||
      String(item.nama).toLowerCase().includes(query) ||
      String(item.ucapan).toLowerCase().includes(query);
    return matchStatus && matchText;
  });

  if (container) {
    if (filtered.length === 0) {
      container.innerHTML = '<div class="text-center text-xs text-stone-500 py-5 font-semibold">Belum ada ucapan yang sesuai pencarian.</div>';
    } else {
      container.innerHTML = filtered
        .map((w, idx) => {
          const initial = (String(w.nama || 'T').trim().charAt(0) || 'T').toUpperCase();
          const avatarBg = AVATAR_COLORS[idx % AVATAR_COLORS.length];
          const isHadir = w.kehadiran === 'Hadir';
          const badgeCls = isHadir
            ? 'bg-emerald-100 text-emerald-800 border-emerald-500'
            : 'bg-rose-100 text-rose-800 border-rose-500';
          return (
            '<div class="wish-dialogue-card">' +
              '<div class="flex items-start gap-3">' +
                '<div class="wish-avatar-badge" style="background-color:' + avatarBg + ';">' + escapeHtml(initial) + '</div>' +
                '<div class="flex-1 min-w-0">' +
                  '<div class="flex flex-wrap items-center justify-between gap-1.5">' +
                    '<span class="font-extrabold text-xs text-stone-950 truncate">' + escapeHtml(w.nama) + '</span>' +
                    '<span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ' + badgeCls + '">' +
                      escapeHtml(w.kehadiran) + (w.pax && isHadir ? ' (' + escapeHtml(w.pax) + ' Pax)' : '') +
                    '</span>' +
                  '</div>' +
                  '<p class="text-xs text-stone-700 mt-1.5 leading-relaxed bg-amber-50/70 border border-amber-200 rounded-lg p-2.5">' +
                    escapeHtml(w.ucapan) +
                  '</p>' +
                  '<div class="text-[10px] text-stone-400 font-semibold mt-1.5">' + escapeHtml(w.timestamp || 'Baru saja') + '</div>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  renderAdminWishesModeration();
}

function filterPublicWishes() {
  renderWishesList();
}

async function loadMoreUcapan() {
  if (!GAS_WEB_APP_URL || GAS_WEB_APP_URL.includes('PASTE_URL')) return;
  try {
    const res = await fetch(GAS_WEB_APP_URL + '?action=ucapan&offset=' + ucapanOffset + '&limit=15');
    const data = await res.json();
    if (data && data.success && Array.isArray(data.items)) {
      allLoadedWishes = allLoadedWishes.concat(data.items);
      ucapanOffset += data.items.length;
      hasMoreUcapanFlag = Boolean(data.hasMore);
      renderWishesList();
    }
  } catch (e) {
    showToast('Gagal memuat ucapan tambahan');
  }
}

async function handleRsvpSubmit(e) {
  e.preventDefault();
  const nama = document.getElementById('rsvp-input-name').value.trim();
  const kehadiran = document.getElementById('rsvp-input-status').value;
  const pax = document.getElementById('rsvp-input-pax').value;
  const ucapan = document.getElementById('rsvp-input-wish').value.trim();
  if (!nama || !ucapan) return;

  const totalSkor = gameState.ringScore + gameState.bonusScore;

  allLoadedWishes.unshift({
    timestamp: 'Baru saja',
    id: 'RSVP-' + String(Date.now()).slice(-4),
    nama,
    kehadiran,
    pax,
    ucapan
  });
  totalWishesCount++;
  renderWishesList();
  document.getElementById('rsvp-input-wish').value = '';
  SoundFX.coin();
  showToast('Terima kasih! RSVP & doa restu telah terkirim.');

  if (totalSkor > 0) {
    upsertLocalLeaderboard(nama, gameState.ringScore, gameState.bonusScore, totalSkor);
  }

  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        body: JSON.stringify({
          action: 'submitRsvp',
          nama,
          kehadiran,
          pax,
          ucapan,
          skorCincin: gameState.ringScore,
          bonusPos: gameState.bonusScore,
          totalSkor
        })
      });
    } catch (err) {
      console.warn('Sinkronisasi background RSVP tertunda:', err);
    }
  }
}

function upsertLocalLeaderboard(nama, ring, bonus, total) {
  const idx = leaderboardItems.findIndex(x => x.nama.toLowerCase() === nama.toLowerCase());
  if (idx >= 0) {
    if (total > leaderboardItems[idx].totalSkor) {
      leaderboardItems[idx] = { nama, skorCincin: ring, bonusPos: bonus, totalSkor: total };
    }
  } else {
    leaderboardItems.push({ nama, skorCincin: ring, bonusPos: bonus, totalSkor: total });
  }
  leaderboardItems.sort((a, b) => b.totalSkor - a.totalSkor);
  renderLeaderboardList();
}

async function submitLeaderboardScoreAuto() {
  const total = gameState.ringScore + gameState.bonusScore;
  if (total <= 0) return;
  upsertLocalLeaderboard(guestParams.nama, gameState.ringScore, gameState.bonusScore, total);
  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
    try {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        body: JSON.stringify({
          action: 'submitScore',
          nama: guestParams.nama,
          skorCincin: gameState.ringScore,
          bonusPos: gameState.bonusScore,
          totalSkor: total
        })
      });
      const data = await res.json();
      if (data && data.leaderboard) {
        leaderboardItems = data.leaderboard;
        renderLeaderboardList();
      }
    } catch (e) {}
  }
}

async function refreshLeaderboard() {
  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
    try {
      const res = await fetch(GAS_WEB_APP_URL + '?action=leaderboard');
      const data = await res.json();
      if (data && data.items) leaderboardItems = data.items;
    } catch (e) {}
  }
  renderLeaderboardList();
  showToast('Hall of Fame diperbarui!');
}

function renderLeaderboardList() {
  const listEl = document.getElementById('leaderboard-list');
  const pillSkor = document.getElementById('pill-badge-skor');
  if (pillSkor && leaderboardItems.length > 0) {
    pillSkor.innerText = leaderboardItems[0].totalSkor;
  }
  if (!listEl) return;
  if (leaderboardItems.length === 0) {
    listEl.innerHTML = '<div class="text-center text-stone-500 py-3">Belum ada skor tercatat. Jadilah juara pertama!</div>';
    return;
  }
  listEl.innerHTML = leaderboardItems
    .slice(0, 8)
    .map((item, idx) => {
      const rankBg =
        idx === 0
          ? 'bg-[#fbd000] text-stone-950'
          : idx === 1
          ? 'bg-slate-300 text-stone-950'
          : idx === 2
          ? 'bg-amber-600 text-white'
          : 'bg-[#1e3a8a] text-white';
      return (
        '<div class="bg-sky-50 border-2 border-[#181412] rounded-xl px-3 py-2 flex items-center justify-between">' +
          '<div class="flex items-center gap-2.5">' +
            '<span class="w-6 h-6 rounded-lg border-2 border-[#181412] font-pixel text-[9px] flex items-center justify-center ' + rankBg + '">' + (idx + 1) + '</span>' +
            '<span class="font-extrabold text-stone-950">' + escapeHtml(item.nama) + '</span>' +
          '</div>' +
          '<span class="font-pixel text-[10px] text-[#e52521]">' + item.totalSkor + ' PTS</span>' +
        '</div>'
      );
    })
    .join('');
}

/* ============================================================================
   9. LIGHTBOX GALERI, SHARE LINK & CLIPBOARD HELPER
   ============================================================================ */
function openPhotoLightbox(idx) {
  currentLightboxIdx = idx;
  updateLightboxImage();
  const lb = document.getElementById('photo-lightbox');
  if (lb) {
    lb.classList.remove('hidden');
    lb.classList.add('flex');
  }
}

function closePhotoLightbox() {
  const lb = document.getElementById('photo-lightbox');
  if (lb) {
    lb.classList.add('hidden');
    lb.classList.remove('flex');
  }
}

function stepPhotoLightbox(delta) {
  currentLightboxIdx = (currentLightboxIdx + delta + 6) % 6;
  updateLightboxImage();
}

function updateLightboxImage() {
  const img = document.getElementById('lightbox-img');
  const cnt = document.getElementById('lightbox-counter');
  const srcEl = document.getElementById('img-gal-' + (currentLightboxIdx + 1));
  if (img && srcEl) img.src = srcEl.src;
  if (cnt) cnt.innerText = currentLightboxIdx + 1 + ' / 6';
}

function copyTextFromEl(elId, label) {
  const el = document.getElementById(elId);
  if (el) copyRawText(el.innerText.trim(), label);
}

function copyRawText(text, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(label + ' berhasil disalin!'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(label + ' berhasil disalin!');
  }
  SoundFX.coin();
}

function shareInvitationLink() {
  const url = window.location.href;
  if (navigator.share) {
    navigator
      .share({
        title: 'The Wedding of ' + appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME,
        text: 'Undangan Pernikahan Digital Interaktif ' + appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME,
        url
      })
      .catch(() => {});
  } else {
    copyRawText(url, 'Tautan undangan');
  }
}

function scrollToRsvpForm() {
  const el = document.getElementById('section-ucapan');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================================
   10. PHOTO BOOTH TWIBBON 9:16 (MULTI-TEMPLATE + KAMERA DEPAN/BELAKANG + LIVE OVERLAY)
   ============================================================================ */
let twibbonStream = null;
let twibbonFacing = 'user';
let twibbonPhotoImg = null;
let twibbonFrameImg = null;
let twibbonAnimId = null;

function openTwibbonModal() {
  const modal = document.getElementById('twibbon-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
  renderTwibbonGuestSelector();
  selectGuestTwibbonTemplate(selectedTwibbonIdx);
  renderTwibbonLoop();
}

function closeTwibbonModal() {
  stopTwibbonCamera();
  if (twibbonAnimId) cancelAnimationFrame(twibbonAnimId);
  const modal = document.getElementById('twibbon-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function renderTwibbonGuestSelector() {
  const wrap = document.getElementById('twibbon-template-selector');
  if (!wrap) return;
  if (twibbonTemplates.length === 0) {
    wrap.innerHTML = '<div class="text-[11px] text-amber-200/80 w-full text-center">Bingkai Super Mario Gold aktif (Tambahkan PNG kustom di Admin Tab 3)</div>';
    return;
  }
  wrap.innerHTML = twibbonTemplates
    .map((tpl, idx) => {
      const activeCls = idx === selectedTwibbonIdx
        ? 'bg-[#fbd000] text-stone-950 border-white'
        : 'bg-slate-800 text-slate-200 border-slate-600';
      return (
        '<button type="button" onclick="selectGuestTwibbonTemplate(' + idx + ')" class="shrink-0 px-3 py-1.5 rounded-lg border-2 text-[11px] font-extrabold ' + activeCls + '">' +
          escapeHtml(tpl.name) +
        '</button>'
      );
    })
    .join('');
}

function selectGuestTwibbonTemplate(idx) {
  selectedTwibbonIdx = idx;
  renderTwibbonGuestSelector();

  const overlayEl = document.getElementById('twibbon-live-overlay');
  const tpl = twibbonTemplates[idx];
  const url = tpl ? normalizeDriveImageUrl(tpl.url) : normalizeDriveImageUrl(appConfig.TWIBBON_URL || '');

  if (!url) {
    twibbonFrameImg = null;
    if (overlayEl) overlayEl.classList.add('hidden');
    return;
  }

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    twibbonFrameImg = img;
    if (overlayEl) {
      overlayEl.src = url;
      overlayEl.classList.remove('hidden');
    }
  };
  img.onerror = () => {
    twibbonFrameImg = null;
    if (overlayEl) overlayEl.classList.add('hidden');
  };
  img.src = url;
}

async function startTwibbonCamera() {
  stopTwibbonCamera();
  try {
    twibbonPhotoImg = null;
    twibbonStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: twibbonFacing, width: { ideal: 720 }, height: { ideal: 1280 } },
      audio: false
    });
    const video = document.getElementById('twibbon-video');
    if (video) {
      video.srcObject = twibbonStream;
      await video.play();
    }
    showToast(twibbonFacing === 'user' ? 'Kamera depan aktif' : 'Kamera belakang aktif');
  } catch (err) {
    showToast('Izin kamera tidak tersedia. Gunakan Pilih Galeri.');
  }
}

function stopTwibbonCamera() {
  if (twibbonStream) {
    twibbonStream.getTracks().forEach(t => t.stop());
    twibbonStream = null;
  }
}

function switchTwibbonCamera() {
  twibbonFacing = twibbonFacing === 'user' ? 'environment' : 'user';
  startTwibbonCamera();
}

function updateTwibbonTransform() {
  const zoomVal = document.getElementById('twib-zoom')?.value || 100;
  const rotVal = document.getElementById('twib-rot')?.value || 0;
  const zLbl = document.getElementById('twib-zoom-val');
  const rLbl = document.getElementById('twib-rot-val');
  if (zLbl) zLbl.innerText = zoomVal + '%';
  if (rLbl) rLbl.innerText = rotVal + ' deg';
}

function captureTwibbonPhoto() {
  const video = document.getElementById('twibbon-video');
  if (!video || !twibbonStream) {
    showToast('Nyalakan kamera terlebih dahulu');
    return;
  }
  const snapCanvas = document.createElement('canvas');
  snapCanvas.width = video.videoWidth || 720;
  snapCanvas.height = video.videoHeight || 1280;
  const sctx = snapCanvas.getContext('2d');

  if (twibbonFacing === 'user') {
    sctx.translate(snapCanvas.width, 0);
    sctx.scale(-1, 1);
  }
  sctx.drawImage(video, 0, 0, snapCanvas.width, snapCanvas.height);

  const img = new Image();
  img.onload = () => {
    twibbonPhotoImg = img;
    stopTwibbonCamera();
    SoundFX.coin();
    showToast('Foto berhasil dijepret! Atur posisi atau unduh.');
  };
  img.src = snapCanvas.toDataURL('image/png');
}

function handleTwibbonUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  stopTwibbonCamera();
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      twibbonPhotoImg = img;
      showToast('Foto galeri dimuat ke Twibbon');
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function renderTwibbonLoop() {
  const modal = document.getElementById('twibbon-modal');
  if (!modal || modal.classList.contains('hidden')) return;

  const tCanvas = document.getElementById('twibbon-canvas');
  const tCtx = tCanvas.getContext('2d');
  const W = tCanvas.width;
  const H = tCanvas.height;

  tCtx.clearRect(0, 0, W, H);
  tCtx.fillStyle = '#0f172a';
  tCtx.fillRect(0, 0, W, H);

  const zoom = (Number(document.getElementById('twib-zoom')?.value) || 100) / 100;
  const rotDeg = Number(document.getElementById('twib-rot')?.value) || 0;
  const offX = Number(document.getElementById('twib-x')?.value) || 0;
  const offY = Number(document.getElementById('twib-y')?.value) || 0;

  const video = document.getElementById('twibbon-video');

  tCtx.save();
  tCtx.translate(W / 2 + offX, H / 2 + offY);
  tCtx.rotate((rotDeg * Math.PI) / 180);
  tCtx.scale(zoom, zoom);

  if (twibbonPhotoImg) {
    const ratio = Math.max(W / twibbonPhotoImg.width, H / twibbonPhotoImg.height);
    const dw = twibbonPhotoImg.width * ratio;
    const dh = twibbonPhotoImg.height * ratio;
    tCtx.drawImage(twibbonPhotoImg, -dw / 2, -dh / 2, dw, dh);
  } else if (twibbonStream && video && video.readyState >= 2) {
    if (twibbonFacing === 'user') tCtx.scale(-1, 1);
    const ratio = Math.max(W / video.videoWidth, H / video.videoHeight);
    const dw = video.videoWidth * ratio;
    const dh = video.videoHeight * ratio;
    tCtx.drawImage(video, -dw / 2, -dh / 2, dw, dh);
  } else {
    tCtx.fillStyle = '#fbd000';
    tCtx.font = 'bold 20px sans-serif';
    tCtx.textAlign = 'center';
    tCtx.fillText('Nyalakan Kamera / Pilih Foto', 0, 0);
  }
  tCtx.restore();

  if (twibbonFrameImg) {
    tCtx.drawImage(twibbonFrameImg, 0, 0, W, H);
  } else if (twibbonTemplates.length === 0) {
    tCtx.strokeStyle = '#fbd000';
    tCtx.lineWidth = 14;
    tCtx.strokeRect(14, 14, W - 28, H - 28);
    tCtx.fillStyle = 'rgba(23, 37, 84, 0.9)';
    tCtx.fillRect(14, H - 126, W - 28, 112);
    tCtx.fillStyle = '#fbd000';
    tCtx.font = 'bold 24px Cinzel, serif';
    tCtx.textAlign = 'center';
    tCtx.fillText('THE WEDDING OF ' + appConfig.GROOM_SHORT_NAME.toUpperCase() + ' & ' + appConfig.BRIDE_SHORT_NAME.toUpperCase(), W / 2, H - 72);
    tCtx.fillStyle = '#ffffff';
    tCtx.font = '18px sans-serif';
    tCtx.fillText(appConfig.HERO_DATE_TEXT, W / 2, H - 36);
  }

  twibbonAnimId = requestAnimationFrame(renderTwibbonLoop);
}

function downloadTwibbonResult() {
  const tCanvas = document.getElementById('twibbon-canvas');
  if (!tCanvas) return;
  const link = document.createElement('a');
  link.download = 'Twibbon-' + appConfig.GROOM_SHORT_NAME + '-' + appConfig.BRIDE_SHORT_NAME + '.png';
  link.href = tCanvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  SoundFX.coin();
  showToast('Foto Twibbon berhasil diunduh!');
}

/* ============================================================================
   11. EXECUTIVE WEDDING STUDIO ADMIN (6 TAB LENGKAP)
   ============================================================================ */
function handleSecretFooterTap() {
  secretTapCount++;
  clearTimeout(secretTapTimer);
  secretTapTimer = setTimeout(() => {
    secretTapCount = 0;
  }, 1500);
  if (secretTapCount >= 3) {
    secretTapCount = 0;
    openAdminGate();
  }
}

function openAdminGate() {
  const modal = document.getElementById('admin-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');

  if (adminPinVerified) {
    showAdminDashboard();
  } else {
    document.getElementById('admin-pin-screen').classList.remove('hidden');
    document.getElementById('admin-dashboard').classList.add('hidden');
  }
}

function closeAdminModal() {
  stopQrScanner();
  const modal = document.getElementById('admin-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

async function verifyAdminLogin() {
  const input = document.getElementById('admin-pin-input').value.trim();
  if (!input) {
    showToast('Masukkan PIN terlebih dahulu');
    return;
  }

  if (!GAS_WEB_APP_URL || GAS_WEB_APP_URL.includes('PASTE_URL')) {
    if (input === (appConfig.ADMIN_PIN || '191226') || input === '191226') {
      adminPinVerified = input;
      showAdminDashboard();
    } else {
      showToast('PIN salah (default lokal: 191226)');
    }
    return;
  }

  try {
    const res = await fetch(GAS_WEB_APP_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'verifyPin', pin: input })
    });
    const data = await res.json();
    if (data && data.success) {
      adminPinVerified = input;
      showAdminDashboard();
    } else {
      showToast(data.message || 'PIN Admin salah');
    }
  } catch (e) {
    if (input === (appConfig.ADMIN_PIN || '191226') || input === '191226') {
      adminPinVerified = input;
      showAdminDashboard();
    } else {
      showToast('Gagal memverifikasi PIN');
    }
  }
}

function showAdminDashboard() {
  document.getElementById('admin-pin-screen').classList.add('hidden');
  const dash = document.getElementById('admin-dashboard');
  dash.classList.remove('hidden');
  dash.classList.add('flex');

  populateAdminConfigFields();
  renderPhotoInspectorCards();
  renderAdminTwibbonList();
  fetchAdminGuests();
  renderAdminWishesModeration();
  updateAdminStatsSummary();
}

function switchAdminTab(tabName) {
  const tabs = ['cms', 'media', 'twibbon', 'guests', 'scanner', 'data'];
  tabs.forEach(t => {
    const btn = document.getElementById('atab-' + t);
    const panel = document.getElementById('apanel-' + t);
    if (btn) btn.classList.toggle('active', t === tabName);
    if (panel) panel.classList.toggle('hidden', t !== tabName);
  });
  if (tabName !== 'scanner') stopQrScanner();
  if (tabName === 'media') renderPhotoInspectorCards();
  if (tabName === 'twibbon') renderAdminTwibbonList();
  if (tabName === 'scanner') renderAdminWishesModeration();
  if (tabName === 'data') updateAdminStatsSummary();
}

function populateAdminConfigFields() {
  Object.keys(DEFAULT_CONFIG).forEach(key => {
    const el = document.getElementById('cfg-' + key);
    if (el && appConfig[key] !== undefined) {
      el.value = appConfig[key];
    }
  });

  const picker = document.getElementById('cfg-COUNTDOWN_PICKER');
  if (picker && appConfig.COUNTDOWN_ISO) {
    const m = String(appConfig.COUNTDOWN_ISO).match(/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})/);
    if (m) picker.value = m[1];
  }
}

function syncCountdownFromPicker() {
  const picker = document.getElementById('cfg-COUNTDOWN_PICKER');
  const isoInput = document.getElementById('cfg-COUNTDOWN_ISO');
  if (picker && picker.value) {
    const isoVal = picker.value + ':00+07:00';
    if (isoInput) isoInput.value = isoVal;
    appConfig.COUNTDOWN_ISO = isoVal;
    applyConfigToDom();
  }
}

function applyWorldThemePreview() {
  const sel = document.getElementById('cfg-WORLD_THEME');
  if (!sel) return;
  appConfig.WORLD_THEME = sel.value;
  applyWorldThemeToElements(sel.value);
}

/* --- TAB 2: PHOTO INSPECTOR (UPLOAD FILE MANUAL + KOMPRESI + ZOOM + X/Y) --- */
function compressImageFile(file, maxDim, preservePng, callback) {
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
      }
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const cctx = c.getContext('2d');
      cctx.drawImage(img, 0, 0, w, h);
      const dataUrl = preservePng ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.78);
      callback(dataUrl);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function renderPhotoInspectorCards() {
  const container = document.getElementById('photo-inspector-container');
  if (!container) return;

  container.innerHTML = PHOTO_SLOTS.map(slot => {
    const curUrl = appConfig[slot.key] || '';
    const curZoom = appConfig[slot.key + '_ZOOM'] || '100';
    const curX = appConfig[slot.key + '_X'] || '50';
    const curY = appConfig[slot.key + '_Y'] || '50';
    const previewSrc = normalizeDriveImageUrl(curUrl);
    const scaleVal = (Number(curZoom) || 100) / 100;

    return (
      '<div class="bg-slate-900 border border-slate-700 rounded-2xl p-3.5 space-y-3">' +
        '<div class="flex items-start gap-3">' +
          '<div class="photo-inspector-frame">' +
            '<img id="pi-prev-' + slot.key + '" src="' + previewSrc + '" style="object-position:' + curX + '% ' + curY + '%; transform:scale(' + scaleVal + ');" onerror="handleDriveImgError(this, \'' + slot.label + '\')">' +
          '</div>' +
          '<div class="flex-1 min-w-0 space-y-2">' +
            '<div class="text-xs font-extrabold text-white">' + slot.label + '</div>' +
            '<div class="flex flex-wrap gap-1.5">' +
              '<label class="admin-btn admin-btn-primary py-1.5 px-2.5 text-[11px] cursor-pointer">' +
                '<span>Upload Foto</span>' +
                '<input type="file" accept="image/*" onchange="handlePhotoInspectorUpload(event, \'' + slot.key + '\')" class="hidden">' +
              '</label>' +
              '<button type="button" onclick="resetPhotoSlotTransform(\'' + slot.key + '\')" class="admin-btn admin-btn-ghost py-1.5 px-2.5 text-[11px]">Reset Ukuran</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div>' +
          '<label class="admin-label">URL Foto / Link Google Drive</label>' +
          '<input type="text" id="pi-url-' + slot.key + '" value="' + escapeHtml(curUrl) + '" oninput="handlePhotoInspectorUrlChange(\'' + slot.key + '\')" placeholder="Tempel link Google Drive atau Upload Foto di atas" class="admin-input">' +
        '</div>' +

        '<div class="grid grid-cols-3 gap-2 text-[10px]">' +
          '<div>' +
            '<label class="block text-sky-300 font-bold mb-0.5">Ukuran: <span id="pi-zval-' + slot.key + '">' + curZoom + '%</span></label>' +
            '<input type="range" id="pi-zoom-' + slot.key + '" min="80" max="220" value="' + curZoom + '" oninput="handlePhotoInspectorTransform(\'' + slot.key + '\')" class="w-full accent-sky-400">' +
          '</div>' +
          '<div>' +
            '<label class="block text-sky-300 font-bold mb-0.5">Posisi X: <span id="pi-xval-' + slot.key + '">' + curX + '%</span></label>' +
            '<input type="range" id="pi-x-' + slot.key + '" min="0" max="100" value="' + curX + '" oninput="handlePhotoInspectorTransform(\'' + slot.key + '\')" class="w-full accent-sky-400">' +
          '</div>' +
          '<div>' +
            '<label class="block text-sky-300 font-bold mb-0.5">Posisi Y: <span id="pi-yval-' + slot.key + '">' + curY + '%</span></label>' +
            '<input type="range" id="pi-y-' + slot.key + '" min="0" max="100" value="' + curY + '" oninput="handlePhotoInspectorTransform(\'' + slot.key + '\')" class="w-full accent-sky-400">' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }).join('');
}

function handlePhotoInspectorUpload(e, key) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  showToast('Mengompresi & memuat foto...');
  compressImageFile(file, 720, false, dataUrl => {
    appConfig[key] = dataUrl;
    const urlInp = document.getElementById('pi-url-' + key);
    const prevImg = document.getElementById('pi-prev-' + key);
    if (urlInp) urlInp.value = dataUrl;
    if (prevImg) prevImg.src = dataUrl;
    applyConfigToDom();
    saveLocalConfigCache();
    showToast('Foto berhasil diganti! Berlaku di Game & Undangan.');
  });
}

function handlePhotoInspectorUrlChange(key) {
  const inp = document.getElementById('pi-url-' + key);
  if (!inp) return;
  const converted = normalizeDriveImageUrl(inp.value);
  if (converted !== inp.value && converted.startsWith('https://lh3.googleusercontent.com/d/')) {
    inp.value = converted;
  }
  appConfig[key] = inp.value;
  const prevImg = document.getElementById('pi-prev-' + key);
  if (prevImg) prevImg.src = normalizeDriveImageUrl(inp.value);
  applyConfigToDom();
}

function handlePhotoInspectorTransform(key) {
  const z = document.getElementById('pi-zoom-' + key)?.value || '100';
  const x = document.getElementById('pi-x-' + key)?.value || '50';
  const y = document.getElementById('pi-y-' + key)?.value || '50';

  appConfig[key + '_ZOOM'] = z;
  appConfig[key + '_X'] = x;
  appConfig[key + '_Y'] = y;

  const zv = document.getElementById('pi-zval-' + key);
  const xv = document.getElementById('pi-xval-' + key);
  const yv = document.getElementById('pi-yval-' + key);
  if (zv) zv.innerText = z + '%';
  if (xv) xv.innerText = x + '%';
  if (yv) yv.innerText = y + '%';

  const prevImg = document.getElementById('pi-prev-' + key);
  if (prevImg) {
    prevImg.style.objectPosition = x + '% ' + y + '%';
    prevImg.style.transform = 'scale(' + Number(z) / 100 + ')';
  }
  applyConfigToDom();
}

function resetPhotoSlotTransform(key) {
  appConfig[key + '_ZOOM'] = '100';
  appConfig[key + '_X'] = '50';
  appConfig[key + '_Y'] = '50';
  renderPhotoInspectorCards();
  applyConfigToDom();
  showToast('Ukuran & posisi foto direset ke normal');
}

function handleSingleFileToConfig(e, key, maxDim) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  compressImageFile(file, maxDim || 180, true, dataUrl => {
    appConfig[key] = dataUrl;
    const inp = document.getElementById('cfg-' + key);
    if (inp) inp.value = dataUrl;
    preloadCustomCharacterSprites();
    saveLocalConfigCache();
    showToast('Sprite karakter PNG berhasil dimuat!');
  });
}

/* --- TAB 3: MANAJEMEN MULTI-TWIBBON --- */
function handleNewTwibbonFileSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const lbl = document.getElementById('new-twibbon-file-label');
  if (lbl) lbl.innerText = 'Memproses ' + file.name + '...';
  compressImageFile(file, 960, true, dataUrl => {
    pendingNewTwibbonDataUrl = dataUrl;
    const urlInp = document.getElementById('new-twibbon-url');
    if (urlInp) urlInp.value = '[File PNG Siap Ditambahkan: ' + file.name + ']';
    if (lbl) lbl.innerText = 'Siap: ' + file.name;
    showToast('File PNG Twibbon siap ditambahkan! Klik + Tambahkan Template.');
  });
}

function addNewTwibbonTemplate() {
  const nameInp = document.getElementById('new-twibbon-name');
  const urlInp = document.getElementById('new-twibbon-url');
  const name = (nameInp?.value || '').trim() || 'Twibbon #' + (twibbonTemplates.length + 1);
  let url = pendingNewTwibbonDataUrl || (urlInp?.value || '').trim();

  if (!url || url.startsWith('[File PNG')) {
    showToast('Pilih file PNG atau tempel URL Twibbon terlebih dahulu');
    return;
  }

  url = normalizeDriveImageUrl(url);
  twibbonTemplates.unshift({
    id: 'twib-' + Date.now(),
    name,
    url
  });

  syncTwibbonListToConfig();
  pendingNewTwibbonDataUrl = '';
  if (nameInp) nameInp.value = '';
  if (urlInp) urlInp.value = '';
  const lbl = document.getElementById('new-twibbon-file-label');
  if (lbl) lbl.innerText = 'Pilih File PNG dari Perangkat';

  renderAdminTwibbonList();
  saveAdminConfig();
  showToast('Template Twibbon "' + name + '" ditambahkan sebagai bingkai utama!');
}

function setDefaultTwibbonTemplate(idx) {
  if (idx <= 0 || idx >= twibbonTemplates.length) return;
  const chosen = twibbonTemplates.splice(idx, 1)[0];
  twibbonTemplates.unshift(chosen);
  syncTwibbonListToConfig();
  renderAdminTwibbonList();
  saveAdminConfig();
  showToast('"' + chosen.name + '" dijadikan template Twibbon utama!');
}

function deleteTwibbonTemplate(idx) {
  if (idx < 0 || idx >= twibbonTemplates.length) return;
  const removed = twibbonTemplates.splice(idx, 1)[0];
  syncTwibbonListToConfig();
  renderAdminTwibbonList();
  saveAdminConfig();
  showToast('Template "' + removed.name + '" dihapus.');
}

function syncTwibbonListToConfig() {
  appConfig.TWIBBON_LIST_JSON = JSON.stringify(twibbonTemplates);
  appConfig.TWIBBON_URL = twibbonTemplates.length > 0 ? twibbonTemplates[0].url : '';
  selectedTwibbonIdx = 0;
  saveLocalConfigCache();
}

function renderAdminTwibbonList() {
  const listEl = document.getElementById('admin-twibbon-list');
  if (!listEl) return;
  if (twibbonTemplates.length === 0) {
    listEl.innerHTML = '<div class="text-xs text-slate-400 text-center py-4 bg-slate-900 rounded-xl border border-slate-700">Belum ada template Twibbon PNG kustom. Tambahkan di atas!</div>';
    return;
  }
  listEl.innerHTML = twibbonTemplates
    .map((tpl, idx) => {
      const isDef = idx === 0;
      return (
        '<div class="twibbon-tpl-card ' + (isDef ? 'is-default' : '') + '">' +
          '<div class="flex items-center gap-3 min-w-0">' +
            '<div class="twibbon-mini-thumb"><img src="' + normalizeDriveImageUrl(tpl.url) + '" alt="Twibbon"></div>' +
            '<div class="min-w-0">' +
              '<div class="text-xs font-extrabold text-white truncate">' + escapeHtml(tpl.name) + '</div>' +
              '<div class="text-[10px] ' + (isDef ? 'text-emerald-400 font-bold' : 'text-slate-400') + '">' +
                (isDef ? 'Template Utama (Aktif Pertama Kali)' : 'Template Pilihan #' + (idx + 1)) +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="flex items-center gap-1.5 shrink-0">' +
            (!isDef ? '<button type="button" onclick="setDefaultTwibbonTemplate(' + idx + ')" class="admin-btn admin-btn-primary py-1.5 px-2.5 text-[11px]">Jadikan Utama</button>' : '') +
            '<button type="button" onclick="deleteTwibbonTemplate(' + idx + ')" class="admin-btn admin-btn-danger py-1.5 px-2.5 text-[11px]">Hapus</button>' +
          '</div>' +
        '</div>'
      );
    })
    .join('');
}

/* --- SIMPAN SELURUH PENGATURAN ADMIN (LOCAL + GOOGLE SHEETS) --- */
async function saveAdminConfig() {
  const updates = {};
  Object.keys(DEFAULT_CONFIG).forEach(key => {
    const el = document.getElementById('cfg-' + key);
    if (el) {
      appConfig[key] = el.value;
    }
    updates[key] = appConfig[key];
  });

  saveLocalConfigCache();
  applyConfigToDom();
  showToast('Menyimpan seluruh pengaturan...');

  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
    try {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'saveConfig', pin: adminPinVerified, updates })
      });
      const data = await res.json();
      if (data && data.success) {
        showToast('Seluruh perubahan tersimpan permanen di Google Sheets!');
      } else {
        showToast(data.message || 'Tersimpan di browser lokal');
      }
    } catch (e) {
      showToast('Tersimpan di browser lokal');
    }
  } else {
    showToast('Pengaturan berhasil diperbarui & tersimpan!');
  }
}

/* --- LIVE INLINE VISUAL EDITOR + FLOATING TOOLBAR --- */
function toggleInlineVisualEditor() {
  isInlineEditMode = true;
  inlineEditSnapshot = Object.assign({}, appConfig);

  const editables = document.querySelectorAll('[data-editable-key]');
  const toolbar = document.getElementById('inline-edit-toolbar');

  document.body.classList.add('inline-edit-active');
  closeAdminModal();
  switchToFastMode('underground-invitation');

  editables.forEach(el => {
    el.setAttribute('contenteditable', 'true');
  });

  if (toolbar) toolbar.classList.remove('hidden');
  showToast('Ketuk teks bergaris kuning untuk mengubah langsung');
}

function cancelInlineVisualEditor() {
  isInlineEditMode = false;
  appConfig = Object.assign({}, inlineEditSnapshot);
  applyConfigToDom();

  document.querySelectorAll('[data-editable-key]').forEach(el => {
    el.removeAttribute('contenteditable');
  });
  document.body.classList.remove('inline-edit-active');
  const toolbar = document.getElementById('inline-edit-toolbar');
  if (toolbar) toolbar.classList.add('hidden');

  openAdminGate();
  showToast('Perubahan visual dibatalkan');
}

async function saveAndExitInlineEditor() {
  isInlineEditMode = false;
  document.querySelectorAll('[data-editable-key]').forEach(el => {
    el.removeAttribute('contenteditable');
    const key = el.getAttribute('data-editable-key');
    if (key) {
      appConfig[key] = el.innerText.trim();
      const cfgInp = document.getElementById('cfg-' + key);
      if (cfgInp) cfgInp.value = appConfig[key];
    }
  });

  document.body.classList.remove('inline-edit-active');
  const toolbar = document.getElementById('inline-edit-toolbar');
  if (toolbar) toolbar.classList.add('hidden');

  await saveAdminConfig();
  openAdminGate();
}

/* --- TAB 4: TAMU SATUAN, TEMPLATE EXCEL (.XLSX) & IMPOR PER SEL --- */
async function fetchAdminGuests() {
  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
    try {
      const res = await fetch(GAS_WEB_APP_URL + '?action=guests');
      const data = await res.json();
      if (data && data.guests) {
        adminGuestsCache = data.guests;
        renderAdminGuestsList();
        return;
      }
    } catch (e) {}
  }
  if (adminGuestsCache.length === 0) {
    adminGuestsCache = [
      { id: 'GUEST-0001', nama: 'Tamu Kehormatan', wa: '6281234567890', sesi: 'all', status: 'Belum Hadir', waktu: '-' },
      { id: 'GUEST-0002', nama: 'Budi Santoso', wa: '6281298765432', sesi: '1', status: 'Belum Hadir', waktu: '-' }
    ];
  }
  renderAdminGuestsList();
}

async function addSingleGuest() {
  const nama = (document.getElementById('single-guest-name')?.value || '').trim();
  const wa = (document.getElementById('single-guest-wa')?.value || '').replace(/[^0-9]/g, '');
  const sesi = document.getElementById('single-guest-sesi')?.value || 'all';
  if (!nama) {
    showToast('Nama tamu wajib diisi');
    return;
  }

  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
    try {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'importGuests', pin: adminPinVerified, guests: [{ nama, wa, sesi }] })
      });
      const data = await res.json();
      if (data && data.success) {
        adminGuestsCache = data.guests || adminGuestsCache;
        document.getElementById('single-guest-name').value = '';
        document.getElementById('single-guest-wa').value = '';
        renderAdminGuestsList();
        showToast('Tamu "' + nama + '" ditambahkan!');
        return;
      }
    } catch (e) {}
  }

  const id = 'GUEST-' + String(adminGuestsCache.length + 1).padStart(4, '0');
  adminGuestsCache.push({ id, nama, wa, sesi, status: 'Belum Hadir', waktu: '-' });
  document.getElementById('single-guest-name').value = '';
  document.getElementById('single-guest-wa').value = '';
  renderAdminGuestsList();
  showToast('Tamu "' + nama + '" ditambahkan!');
}

function downloadGuestExcelTemplate() {
  if (typeof XLSX === 'undefined') {
    showToast('Pustaka Excel sedang dimuat, coba sesaat lagi...');
    return;
  }

  const wb = XLSX.utils.book_new();

  // Sheet 1: Daftar_Tamu (Tiap data beda kolom/sel tanpa koma)
  const templateRows = [
    ['Nama_Tamu', 'No_WA', 'Sesi_Undangan'],
    ['Budi Santoso', '6281234567890', 'all'],
    ['Siti Aminah & Partner', '6281298765432', '1'],
    ['Keluarga Besar Bpk. Ahmad', '6281311223344', '2']
  ];
  const wsTamu = XLSX.utils.aoa_to_sheet(templateRows);
  wsTamu['!cols'] = [{ wch: 32 }, { wch: 20 }, { wch: 18 }];
  XLSX.utils.book_append_sheet(wb, wsTamu, 'Daftar_Tamu');

  // Sheet 2: Panduan_Pengisian
  const guideRows = [
    ['Kolom', 'Keterangan Pengisian', 'Contoh Nilai'],
    ['Nama_Tamu (Kolom A)', 'Nama lengkap atau panggilan tamu undangan (Wajib diisi)', 'Budi Santoso'],
    ['No_WA (Kolom B)', 'Nomor WhatsApp tamu diawali kode negara 62 (Boleh kosong)', '6281234567890'],
    ['Sesi_Undangan (Kolom C)', 'Isi: all (Semua Sesi), 1 (Sesi 1 Akad), atau 2 (Sesi 2 Resepsi)', 'all']
  ];
  const wsGuide = XLSX.utils.aoa_to_sheet(guideRows);
  wsGuide['!cols'] = [{ wch: 26 }, { wch: 56 }, { wch: 22 }];
  XLSX.utils.book_append_sheet(wb, wsGuide, 'Panduan_Pengisian');

  XLSX.writeFile(wb, 'Template_Import_Tamu_Aurum.xlsx');
  SoundFX.coin();
  showToast('Template Excel (.xlsx) berhasil diunduh!');
}

function handleGuestExcelImport(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  if (typeof XLSX === 'undefined') {
    showToast('Pustaka Excel belum siap, coba muat ulang halaman');
    event.target.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onload = async function(ev) {
    try {
      const dataArr = new Uint8Array(ev.target.result);
      const workbook = XLSX.read(dataArr, { type: 'array' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const rows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

      if (!rows || rows.length === 0) {
        showToast('File Excel kosong atau format baris tidak terbaca');
        event.target.value = '';
        return;
      }

      const parsedGuests = [];
      rows.forEach(row => {
        const keys = Object.keys(row);
        const namaVal = String(
          row.Nama_Tamu || row['Nama Tamu'] || row.Nama || row.nama || (keys[0] ? row[keys[0]] : '')
        ).trim();
        const waRaw = String(
          row.No_WA || row['No WA'] || row.WhatsApp || row.WA || row.wa || (keys[1] ? row[keys[1]] : '')
        ).trim();
        const sesiRaw = String(
          row.Sesi_Undangan || row['Sesi Undangan'] || row.Sesi || row.sesi || (keys[2] ? row[keys[2]] : 'all')
        ).trim().toLowerCase();

        if (!namaVal || namaVal.toLowerCase() === 'nama_tamu') return;

        let cleanWa = waRaw.replace(/[^0-9]/g, '');
        if (cleanWa.startsWith('08')) {
          cleanWa = '62' + cleanWa.slice(1);
        }
        const cleanSesi = sesiRaw === '1' || sesiRaw === '2' ? sesiRaw : 'all';

        parsedGuests.push({
          nama: namaVal,
          wa: cleanWa,
          sesi: cleanSesi
        });
      });

      if (parsedGuests.length === 0) {
        showToast('Tidak ditemukan data tamu valid di dalam file Excel');
        event.target.value = '';
        return;
      }

      showToast('Mengimpor ' + parsedGuests.length + ' tamu dari Excel...');

      if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
        try {
          const res = await fetch(GAS_WEB_APP_URL, {
            method: 'POST',
            body: JSON.stringify({ action: 'importGuests', pin: adminPinVerified, guests: parsedGuests })
          });
          const resData = await res.json();
          if (resData && resData.success) {
            adminGuestsCache = resData.guests || adminGuestsCache;
            renderAdminGuestsList();
            updateAdminStatsSummary();
            SoundFX.coin();
            showToast(resData.message || parsedGuests.length + ' tamu berhasil diimpor!');
            event.target.value = '';
            return;
          }
        } catch (err) {}
      }

      parsedGuests.forEach(p => {
        const id = 'GUEST-' + String(adminGuestsCache.length + 1).padStart(4, '0');
        adminGuestsCache.push({ id, nama: p.nama, wa: p.wa, sesi: p.sesi, status: 'Belum Hadir', waktu: '-' });
      });
      renderAdminGuestsList();
      updateAdminStatsSummary();
      SoundFX.coin();
      showToast(parsedGuests.length + ' tamu dari Excel berhasil ditambahkan!');
    } catch (err) {
      showToast('Gagal membaca file Excel: pastikan format .xlsx atau .xls valid');
    }
    event.target.value = '';
  };

  reader.readAsArrayBuffer(file);
}

function buildGuestInviteUrl(g) {
  const baseUrl = window.location.origin + window.location.pathname;
  return (
    baseUrl +
    '?to=' +
    encodeURIComponent(g.nama) +
    '&guest=' +
    encodeURIComponent(g.id) +
    '&sesi=' +
    encodeURIComponent(g.sesi || 'all')
  );
}

function renderAdminGuestsList() {
  const listEl = document.getElementById('admin-guests-list');
  if (!listEl) return;
  const q = (document.getElementById('admin-guest-search')?.value || '').toLowerCase().trim();
  const filtered = adminGuestsCache
    .map((g, realIdx) => ({ g, realIdx }))
    .filter(({ g }) => !q || g.nama.toLowerCase().includes(q) || g.id.toLowerCase().includes(q) || String(g.wa).includes(q));

  if (filtered.length === 0) {
    listEl.innerHTML = '<div class="text-xs text-slate-400 text-center py-4">Belum ada data tamu.</div>';
    return;
  }

  listEl.innerHTML = filtered
    .map(({ g, realIdx }) => {
      const statusBadge =
        g.status === 'Hadir'
          ? '<span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">Hadir (' + escapeHtml(g.waktu) + ')</span>'
          : '<span class="px-2 py-0.5 rounded bg-slate-700 text-slate-300 text-[10px]">Belum Hadir</span>';
      return (
        '<div class="bg-slate-900 border border-slate-700 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">' +
          '<div class="min-w-0">' +
            '<div class="font-bold text-white text-xs">' + escapeHtml(g.nama) + ' <span class="text-[10px] text-sky-400">(' + escapeHtml(g.id) + ' • Sesi: ' + escapeHtml(g.sesi) + ')</span></div>' +
            '<div class="text-[11px] text-slate-400 mt-0.5">WA: ' + escapeHtml(g.wa || '-') + ' • ' + statusBadge + '</div>' +
          '</div>' +
          '<div class="flex items-center gap-1.5">' +
            '<button type="button" onclick="copyGuestInviteLink(' + realIdx + ')" class="admin-btn admin-btn-ghost py-1.5 px-2.5 text-[11px]">Salin Link</button>' +
            '<button type="button" onclick="sendWaInvite(' + realIdx + ')" class="admin-btn admin-btn-success py-1.5 px-3 text-[11px]">Kirim WA</button>' +
          '</div>' +
        '</div>'
      );
    })
    .join('');
}

function copyGuestInviteLink(idx) {
  const g = adminGuestsCache[idx];
  if (!g) return;
  copyRawText(buildGuestInviteUrl(g), 'Link undangan ' + g.nama);
}

function filterAdminGuests() {
  renderAdminGuestsList();
}

function detectDuplicateWa() {
  const seen = {};
  const dups = [];
  adminGuestsCache.forEach(g => {
    if (!g.wa) return;
    if (seen[g.wa]) dups.push(g.nama + ' (' + g.wa + ')');
    else seen[g.wa] = true;
  });
  if (dups.length === 0) {
    showToast('Aman! Tidak ditemukan nomor WA ganda.');
  } else {
    showToast('Nomor WA ganda terdeteksi: ' + dups.join(', '));
  }
}

function sendWaInvite(idx) {
  const g = adminGuestsCache[idx];
  if (!g) return;
  const inviteLink = buildGuestInviteUrl(g);
  const tpl = document.getElementById('wa-template-text')?.value || 'Undangan untuk {nama_tamu}: {link_undangan}';
  const msg = tpl.replace(/\{nama_tamu\}/g, g.nama).replace(/\{link_undangan\}/g, inviteLink);
  const waNumber = (g.wa || '').replace(/[^0-9]/g, '');
  const waUrl = waNumber
    ? 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(msg)
    : 'https://wa.me/?text=' + encodeURIComponent(msg);
  window.open(waUrl, '_blank');
}

/* --- TAB 5: QR SCANNER RESEPSIONIS + UNDO & MODERASI UCAPAN --- */
let qrScannerStream = null;
let qrScannerTimer = null;

async function startQrScanner() {
  stopQrScanner();
  try {
    qrScannerStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
      audio: false
    });
    const video = document.getElementById('qr-scanner-video');
    video.srcObject = qrScannerStream;
    await video.play();

    const scanCanvas = document.getElementById('qr-scanner-canvas');
    const sctx = scanCanvas.getContext('2d');

    qrScannerTimer = setInterval(() => {
      if (video.readyState === video.HAVE_ENOUGH_DATA && typeof jsQR === 'function') {
        scanCanvas.width = video.videoWidth;
        scanCanvas.height = video.videoHeight;
        sctx.drawImage(video, 0, 0, scanCanvas.width, scanCanvas.height);
        const imgData = sctx.getImageData(0, 0, scanCanvas.width, scanCanvas.height);
        const code = jsQR(imgData.data, imgData.width, imgData.height);
        if (code && code.data) {
          stopQrScanner();
          processGuestCheckIn(code.data);
        }
      }
    }, 300);
    showToast('Kamera QR Scanner aktif');
  } catch (e) {
    showToast('Kamera tidak tersedia, gunakan input ID manual');
  }
}

function stopQrScanner() {
  if (qrScannerTimer) {
    clearInterval(qrScannerTimer);
    qrScannerTimer = null;
  }
  if (qrScannerStream) {
    qrScannerStream.getTracks().forEach(t => t.stop());
    qrScannerStream = null;
  }
}

async function processGuestCheckIn(rawId) {
  const guestId = String(rawId || '').trim().toUpperCase();
  if (!guestId) return;
  const resBox = document.getElementById('qr-scan-result');
  if (resBox) {
    resBox.classList.remove('hidden');
    resBox.innerText = 'Memproses check-in ' + guestId + '...';
  }

  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
    try {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'checkInGuest', guestId, petugas: 'Resepsionis' })
      });
      const data = await res.json();
      if (resBox) resBox.innerText = data.message || 'Selesai';
      if (data.success && !data.alreadyCheckedIn) {
        SoundFX.scanOk();
        checkinLogHistory.unshift({ id: guestId, nama: data.nama, waktu: data.waktu });
      } else {
        SoundFX.scanWarn();
      }
      renderCheckinLiveLog();
      fetchAdminGuests();
      return;
    } catch (e) {}
  }

  const found = adminGuestsCache.find(g => g.id.toUpperCase() === guestId);
  if (!found) {
    SoundFX.scanWarn();
    if (resBox) resBox.innerText = 'ID Tamu ' + guestId + ' tidak ditemukan.';
    return;
  }
  if (found.status === 'Hadir') {
    SoundFX.scanWarn();
    if (resBox) resBox.innerText = 'PERINGATAN: ' + found.nama + ' sudah check-in!';
    return;
  }
  found.status = 'Hadir';
  found.waktu = new Date().toLocaleTimeString('id-ID');
  SoundFX.scanOk();
  if (resBox) resBox.innerText = 'Check-in berhasil: ' + found.nama;
  checkinLogHistory.unshift({ id: guestId, nama: found.nama, waktu: found.waktu });
  renderCheckinLiveLog();
  renderAdminGuestsList();
}

function renderCheckinLiveLog() {
  const logEl = document.getElementById('checkin-live-log');
  if (!logEl) return;
  logEl.innerHTML = checkinLogHistory
    .map(
      item =>
        '<div class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 flex items-center justify-between text-[11px]">' +
          '<span><strong class="text-white">' + escapeHtml(item.nama) + '</strong> (' + escapeHtml(item.id) + ') - ' + escapeHtml(item.waktu) + '</span>' +
          '<button type="button" onclick="undoGuestCheckIn(\'' + escapeHtml(item.id) + '\')" class="text-rose-400 underline font-bold">Undo</button>' +
        '</div>'
    )
    .join('');
}

async function undoGuestCheckIn(guestId) {
  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
    try {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'undoCheckIn', pin: adminPinVerified, guestId })
      });
      const data = await res.json();
      showToast(data.message || 'Check-in dibatalkan');
    } catch (e) {}
  }
  const found = adminGuestsCache.find(g => g.id.toUpperCase() === guestId.toUpperCase());
  if (found) {
    found.status = 'Belum Hadir';
    found.waktu = '-';
  }
  checkinLogHistory = checkinLogHistory.filter(x => x.id.toUpperCase() !== guestId.toUpperCase());
  renderCheckinLiveLog();
  renderAdminGuestsList();
  showToast('Status check-in ' + guestId + ' dibatalkan');
}

function renderAdminWishesModeration() {
  const wrap = document.getElementById('admin-wishes-list');
  if (!wrap) return;
  if (allLoadedWishes.length === 0) {
    wrap.innerHTML = '<div class="text-xs text-slate-400 text-center py-4">Belum ada ucapan masuk.</div>';
    return;
  }
  wrap.innerHTML = allLoadedWishes
    .map(
      (w, idx) =>
        '<div class="bg-slate-900 border border-slate-700 rounded-xl p-3 flex items-start justify-between gap-2 text-xs">' +
          '<div class="min-w-0">' +
            '<div class="font-bold text-white">' + escapeHtml(w.nama) + ' <span class="text-[10px] text-emerald-400">(' + escapeHtml(w.kehadiran) + ')</span></div>' +
            '<p class="text-slate-300 mt-1">' + escapeHtml(w.ucapan) + '</p>' +
          '</div>' +
          '<button type="button" onclick="deleteWishModeration(' + idx + ', \'' + escapeHtml(w.id) + '\')" class="admin-btn admin-btn-danger py-1 px-2.5 text-[11px] shrink-0">Hapus</button>' +
        '</div>'
    )
    .join('');
}

async function deleteWishModeration(idx, wishId) {
  allLoadedWishes.splice(idx, 1);
  totalWishesCount = Math.max(0, totalWishesCount - 1);
  renderWishesList();
  showToast('Ucapan dihapus.');

  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL') && wishId) {
    try {
      await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'deleteWish', pin: adminPinVerified, wishId })
      });
    } catch (e) {}
  }
}

/* --- TAB 6: LAPORAN EXCEL (.XLSX) & PDF, HAPUS DEMO & RESET DATABASE --- */
function updateAdminStatsSummary() {
  const totalGuests = adminGuestsCache.length;
  const rsvpHadir = allLoadedWishes.filter(w => w.kehadiran === 'Hadir').length;
  const checkedIn = adminGuestsCache.filter(g => g.status === 'Hadir').length;
  const topScore = leaderboardItems.length > 0 ? leaderboardItems[0].totalSkor : 0;

  const setStat = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.innerText = val;
  };
  setStat('stat-total-guests', totalGuests);
  setStat('stat-rsvp-hadir', rsvpHadir);
  setStat('stat-checked-in', checkedIn);
  setStat('stat-top-score', topScore);
}

function exportReportExcel() {
  if (typeof XLSX !== 'undefined') {
    const wb = XLSX.utils.book_new();
    const guestRows = [['ID_Tamu', 'Nama_Tamu', 'No_WA', 'Sesi', 'Status_CheckIn', 'Waktu_CheckIn']];
    adminGuestsCache.forEach(g => {
      guestRows.push([g.id, g.nama, g.wa || '-', g.sesi, g.status, g.waktu]);
    });
    const wsGuests = XLSX.utils.aoa_to_sheet(guestRows);
    wsGuests['!cols'] = [{ wch: 14 }, { wch: 28 }, { wch: 18 }, { wch: 10 }, { wch: 16 }, { wch: 20 }];
    XLSX.utils.book_append_sheet(wb, wsGuests, 'Daftar_Tamu');

    const rsvpRows = [['Timestamp', 'ID_Ucapan', 'Nama_Tamu', 'Kehadiran', 'Pax', 'Ucapan_Doa']];
    allLoadedWishes.forEach(w => {
      rsvpRows.push([w.timestamp, w.id, w.nama, w.kehadiran, w.pax, w.ucapan]);
    });
    const wsRsvp = XLSX.utils.aoa_to_sheet(rsvpRows);
    wsRsvp['!cols'] = [{ wch: 20 }, { wch: 14 }, { wch: 26 }, { wch: 14 }, { wch: 8 }, { wch: 48 }];
    XLSX.utils.book_append_sheet(wb, wsRsvp, 'RSVP_Ucapan');

    XLSX.writeFile(wb, 'Laporan-Pernikahan-' + appConfig.GROOM_SHORT_NAME + '-' + appConfig.BRIDE_SHORT_NAME + '.xlsx');
    showToast('Laporan Excel (.xlsx) berhasil diunduh!');
    return;
  }

  let tableHtml =
    '<table border="1"><thead><tr><th>ID Tamu</th><th>Nama Tamu</th><th>No WA</th><th>Sesi</th><th>Status Check-In</th><th>Waktu</th></tr></thead><tbody>';
  adminGuestsCache.forEach(g => {
    tableHtml +=
      '<tr><td>' +
      escapeHtml(g.id) +
      '</td><td>' +
      escapeHtml(g.nama) +
      '</td><td>' +
      escapeHtml(g.wa) +
      '</td><td>' +
      escapeHtml(g.sesi) +
      '</td><td>' +
      escapeHtml(g.status) +
      '</td><td>' +
      escapeHtml(g.waktu) +
      '</td></tr>';
  });
  tableHtml += '</tbody></table>';

  const blob = new Blob([tableHtml], { type: 'application/vnd.ms-excel' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'Laporan-Tamu-' + appConfig.GROOM_SHORT_NAME + '-' + appConfig.BRIDE_SHORT_NAME + '.xls';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Laporan Excel berhasil diunduh!');
}

function exportReportPdf() {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showToast('Pustaka PDF sedang dimuat, coba sesaat lagi');
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'landscape' });
  doc.setFontSize(14);
  doc.text('Laporan Kehadiran & RSVP - ' + appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME, 14, 16);

  const rows = adminGuestsCache.map(g => [g.id, g.nama, g.wa || '-', g.sesi, g.status, g.waktu]);
  if (typeof doc.autoTable === 'function') {
    doc.autoTable({
      startY: 22,
      head: [['ID Tamu', 'Nama Tamu', 'No WA', 'Sesi', 'Status Check-In', 'Waktu']],
      body: rows
    });
  }
  doc.save('Laporan-Tamu-' + appConfig.GROOM_SHORT_NAME + '-' + appConfig.BRIDE_SHORT_NAME + '.pdf');
  showToast('Laporan PDF Landscape berhasil diunduh!');
}

async function clearDemoRows() {
  if (!GAS_WEB_APP_URL || GAS_WEB_APP_URL.includes('PASTE_URL')) {
    allLoadedWishes = allLoadedWishes.filter(w => !String(w.id).startsWith('RSVP-000'));
    totalWishesCount = allLoadedWishes.length;
    renderWishesList();
    updateAdminStatsSummary();
    showToast('Data contoh lokal dibersihkan!');
    return;
  }
  try {
    const res = await fetch(GAS_WEB_APP_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'clearDemoData', pin: adminPinVerified })
    });
    const data = await res.json();
    showToast(data.message || 'Data demo dibersihkan');
    fetchInitialFromGas();
    fetchAdminGuests();
  } catch (e) {
    showToast('Gagal membersihkan data demo');
  }
}

async function executeFullDatabaseReset() {
  const inp = document.getElementById('reset-confirm-input');
  const val = (inp?.value || '').trim().toUpperCase();
  if (val !== 'HAPUS') {
    showToast('Ketik kata HAPUS dengan benar untuk konfirmasi reset');
    return;
  }

  allLoadedWishes = [];
  totalWishesCount = 0;
  leaderboardItems = [];
  adminGuestsCache = [];
  checkinLogHistory = [];
  if (inp) inp.value = '';

  renderWishesList();
  renderLeaderboardList();
  renderAdminGuestsList();
  renderCheckinLiveLog();
  updateAdminStatsSummary();

  if (GAS_WEB_APP_URL && !GAS_WEB_APP_URL.includes('PASTE_URL')) {
    try {
      const res = await fetch(GAS_WEB_APP_URL, {
        method: 'POST',
        body: JSON.stringify({ action: 'resetDatabase', pin: adminPinVerified })
      });
      const data = await res.json();
      showToast(data.message || 'Database berhasil direset total!');
      return;
    } catch (e) {}
  }

  showToast('Seluruh data RSVP, Tamu & Leaderboard lokal telah direset!');
}

/* ============================================================================
   12. UTILITAS UMUM & BINDING KONTROL SENTUH + KEYBOARD
   ============================================================================ */
function showToast(msg) {
  const toast = document.getElementById('toast-banner');
  if (!toast) return;
  toast.innerText = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add('hidden'), 2800);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function bindTouchAndMouseControl(btnId, keyProp) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  const onPress = e => {
    e.preventDefault();
    SoundFX.init();
    inputKeys[keyProp] = true;
    btn.classList.add('pressed');
  };
  const onRelease = e => {
    e.preventDefault();
    inputKeys[keyProp] = false;
    btn.classList.remove('pressed');
  };
  btn.addEventListener('touchstart', onPress, { passive: false });
  btn.addEventListener('touchend', onRelease, { passive: false });
  btn.addEventListener('touchcancel', onRelease, { passive: false });
  btn.addEventListener('mousedown', onPress);
  btn.addEventListener('mouseup', onRelease);
  btn.addEventListener('mouseleave', onRelease);
}

window.addEventListener('keydown', e => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable)) {
    return;
  }
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') inputKeys.left = true;
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') inputKeys.right = true;
  if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') inputKeys.up = true;
  if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') inputKeys.down = true;
});

window.addEventListener('keyup', e => {
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') inputKeys.left = false;
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') inputKeys.right = false;
  if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') inputKeys.up = false;
  if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') inputKeys.down = false;
});

document.addEventListener('DOMContentLoaded', () => {
  parseUrlParameters();
  startCountdownTimer();
  fetchInitialFromGas();

  const startBtn = document.getElementById('btn-press-start');
  const fastBtn = document.getElementById('btn-fast-mode');
  const soundBtn = document.getElementById('btn-game-sound');
  const pauseBtn = document.getElementById('btn-game-pause');

  if (startBtn) startBtn.addEventListener('click', startGameMode);
  if (fastBtn) fastBtn.addEventListener('click', () => switchToFastMode('underground-invitation'));
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      toggleMusicPlayback();
    });
  }
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      gameState.paused = true;
      const briefing = document.getElementById('mission-briefing-overlay');
      if (briefing) {
        briefing.classList.remove('hidden');
        briefing.classList.add('flex');
      }
    });
  }

  bindTouchAndMouseControl('btn-left', 'left');
  bindTouchAndMouseControl('btn-down', 'down');
  bindTouchAndMouseControl('btn-right', 'right');
  bindTouchAndMouseControl('btn-jump', 'up');

  if (guestParams.isAdminUrl) {
    openAdminGate();
  }

  mainGameLoop();
});
