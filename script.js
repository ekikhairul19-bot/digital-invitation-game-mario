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
   - Sinkronisasi Penuh Foto, Ukuran (Zoom) & Posisi X/Y Photo Inspector ke
     Halaman Undangan maupun Seluruh Pop-Up di Dalam Game.
   - Photo Booth Twibbon Presisi 9:16 + Smart Portrait Fit + Identitas Aurum.
   - Generator Template Excel Asli (.xlsx) & Impor File Excel (.xlsx/.xls)
     Per Kolom/Sel di Admin Studio Tab 4 + Format Pesan WA Formal.
   ============================================================================ */

/**
 * URL WEB APP (/exec) GOOGLE APPS SCRIPT AKTIF:
 */
const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzfB3QLSLDCZbhokWYrrbqnLDl6KyB4FAxiGvBiFceyWDudxI65n1wAKTwq9dlPLas8/exec';
const LOCAL_STORAGE_KEY = 'super_wedding_bros_pro_config_v6';

/**
 * TEMPLATE PESAN UNDANGAN WHATSAPP FORMAL & RAPI
 */
const DEFAULT_WA_TEMPLATE = `Assalamu'alaikum Warahmatullahi Wabarakatuh.

Kepada Yth. Bapak/Ibu/Saudara/i:
*{nama_tamu}*

Dengan memohon rahmat dan ridho Allah SWT, tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada acara pernikahan kami:

*{nama_mempelai}*

Informasi lengkap mengenai waktu, lokasi acara, serta akses undangan digital interaktif dapat dibuka melalui tautan berikut:
{link_undangan}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.

Wassalamu'alaikum Warahmatullahi Wabarakatuh.
Hormat kami,
*{nama_mempelai} beserta Keluarga*`;

/**
 * KONFIGURASI DEFAULT LENGKAP (100% DINAMIS & BISA DI-CUSTOM LEWAT ADMIN)
 */
const DEFAULT_CONFIG = {
  GAME_TITLE: 'SUPER WEDDING BROS.',
  WORLD_THEME: 'sky',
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
  PHOTO_GROOM_Y: '25',

  PHOTO_BRIDE: 'https://lh3.googleusercontent.com/d/12PdzgPoT_62umBe-q9mEjeLsOQoO_0Ol=w800',
  PHOTO_BRIDE_ZOOM: '100',
  PHOTO_BRIDE_X: '50',
  PHOTO_BRIDE_Y: '25',

  GALLERY_1: 'https://lh3.googleusercontent.com/d/1T4gKx7nAWixdKkkrkZQCC4tR48UpU2Fq=w800',
  GALLERY_1_ZOOM: '100',
  GALLERY_1_X: '50',
  GALLERY_1_Y: '30',

  GALLERY_2: 'https://lh3.googleusercontent.com/d/1uQ6JB_dnqdCC4gWFtNzRx08QPYal7Agn=w800',
  GALLERY_2_ZOOM: '100',
  GALLERY_2_X: '50',
  GALLERY_2_Y: '30',

  GALLERY_3: 'https://lh3.googleusercontent.com/d/1kPgS0OubixHFyzNE10Vohqapa3aSSUeK=w800',
  GALLERY_3_ZOOM: '100',
  GALLERY_3_X: '50',
  GALLERY_3_Y: '30',

  GALLERY_4: 'https://lh3.googleusercontent.com/d/1PsTxh2CWQBhOg05xpmxOyBG2AM5TEP3n=w800',
  GALLERY_4_ZOOM: '100',
  GALLERY_4_X: '50',
  GALLERY_4_Y: '35',

  GALLERY_5: 'https://lh3.googleusercontent.com/d/14UG0A83377SSCJpsuS69999OjMA0rCFN=w800',
  GALLERY_5_ZOOM: '100',
  GALLERY_5_X: '50',
  GALLERY_5_Y: '35',

  GALLERY_6: 'https://lh3.googleusercontent.com/d/12PdzgPoT_62umBe-q9mEjeLsOQoO_0Ol=w800',
  GALLERY_6_ZOOM: '100',
  GALLERY_6_X: '50',
  GALLERY_6_Y: '35',

  // Sprite Karakter Kustom (Opsional), Audio & Multi-Twibbon
  CUSTOM_GROOM_SPRITE: '',
  CUSTOM_BRIDE_SPRITE: '',
  AUDIO_URL: '',
  TWIBBON_URL: '',
  TWIBBON_LIST_JSON: '[]'
};

// Daftar Slot untuk Photo Inspector Tab 2 (Sinkron dengan Halaman & Pop-Up Game)
const PHOTO_SLOTS = [
  { key: 'PHOTO_GROOM', domId: 'img-groom', label: 'Foto Mempelai Pria (Cover & Game)', previewShape: 'circle' },
  { key: 'PHOTO_BRIDE', domId: 'img-bride', label: 'Foto Mempelai Wanita (Cover & Game)', previewShape: 'circle' },
  { key: 'GALLERY_1', domId: 'img-gal-1', label: 'Galeri 1 / Kisah Babak 1 di Game', previewShape: 'wide' },
  { key: 'GALLERY_2', domId: 'img-gal-2', label: 'Galeri 2 / Kisah Babak 2 di Game', previewShape: 'wide' },
  { key: 'GALLERY_3', domId: 'img-gal-3', label: 'Galeri 3 / Kisah Babak 3 di Game', previewShape: 'wide' },
  { key: 'GALLERY_4', domId: 'img-gal-4', label: 'Galeri 4 (Bonus Pipa Game)', previewShape: 'square' },
  { key: 'GALLERY_5', domId: 'img-gal-5', label: 'Galeri Foto 5', previewShape: 'square' },
  { key: 'GALLERY_6', domId: 'img-gal-6', label: 'Galeri Foto 6', previewShape: 'square' }
];

let appConfig = Object.assign({}, DEFAULT_CONFIG);
let twibbonTemplates = [];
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
  'K': '#181412',
  'H': '#451a03',
  'h': '#78350f',
  'S': '#fed7aa',
  's': '#fdba74',
  'P': '#fda4af',
  'W': '#ffffff',
  'w': '#e2e8f0',
  'B': '#27272a',
  'b': '#3f3f46',
  'R': '#e52521',
  'r': '#991b1b',
  'G': '#fbd000',
  'M': '#92400e',
  'm': '#b45309',
  'E': '#fef08a'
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
          if (blk.action === 'story1') gameState.unlockedStoryStep = Math.max(gameState.unlockedStoryStep, 1);
          if (blk.action === 'story2') gameState.unlockedStoryStep = Math.max(gameState.unlockedStoryStep, 2);
          if (blk.action === 'story3') gameState.unlockedStoryStep = Math.max(gameState.unlockedStoryStep, 3);
          updateHudDisplay();
        }

        if (blk.action === 'star') {
          SoundFX.powerup();
          powerupStars.push({ x: blk.x + 4, y: blk.y - 26, vx: 1.8, vy: -4.2, got: false });
        } else {
          SoundFX.popup();
          openGameModal(blk.action);
        }
      } else if (player.vy >= 0 && player.y + player.h - player.vy <= blk.y + 10) {
        player.y = blk.y - player.h;
        player.vy = 0;
        player.grounded = true;
      }
    }
  });

  powerupStars.forEach(star => {
    if (star.got) return;
    star.vy += 0.35;
    star.x += star.vx;
    star.y += star.vy;
    if (star.y + 24 >= GROUND_Y) {
      star.y = GROUND_Y - 24;
      star.vy = -5.5;
    }
    if (Math.hypot((player.x + 16) - (star.x + 12), (player.y + 22) - (star.y + 12)) < 28) {
      star.got = true;
      gameState.starTimer = 540;
      gameState.bonusScore += 100;
      SoundFX.powerup();
      spawnParticles(star.x + 12, star.y + 12, '#fbd000', 14);
      spawnFloatingText(star.x + 12, star.y - 8, 'SUPER LOVE!');
      const sb = document.getElementById('hud-star-badge');
      if (sb) sb.classList.remove('hidden');
      updateHudDisplay();
    }
  });

  enemies.forEach(en => {
    if (!en.alive) {
      if (en.squishTimer > 0) en.squishTimer--;
      return;
    }
    en.x += en.vx;
    if (en.x <= en.minX || en.x + en.w >= en.maxX) en.vx *= -1;

    if (
      player.x + player.w - 4 > en.x &&
      player.x + 4 < en.x + en.w &&
      player.y + player.h > en.y &&
      player.y < en.y + en.h
    ) {
      if (gameState.starTimer > 0 || (player.vy > 0 && player.y + player.h - player.vy <= en.y + 14)) {
        en.alive = false;
        en.squishTimer = 26;
        player.vy = -8.2;
        gameState.bonusScore += 30;
        SoundFX.stomp();
        spawnParticles(en.x + 16, en.y + 12, '#d97706', 10);
        spawnFloatingText(en.x + 16, en.y - 6, '+30');
        updateHudDisplay();
      } else {
        takePlayerDamage();
      }
    }
  });

  goldRings.forEach(ring => {
    if (ring.got) return;
    if (Math.hypot((player.x + 16) - ring.x, (player.y + 22) - ring.y) < 26) {
      ring.got = true;
      gameState.ringScore += 10;
      SoundFX.coin();
      spawnParticles(ring.x, ring.y, '#fbd000', 7);
      spawnFloatingText(ring.x, ring.y - 10, '+10');
      updateHudDisplay();
    }
  });

  if (!gameState.flagSliding && player.x + player.w >= 3340) {
    gameState.flagSliding = true;
    gameState.bonusScore += 150;
    player.x = 3334;
    player.vx = 0;
    player.vy = 0;
    SoundFX.coin();
    spawnFloatingText(3340, GROUND_Y - 120, 'FINISH +150!');
    updateHudDisplay();
  }

  updateParticlesAndText();

  const targetCam = player.x - worldLogicalWidth * 0.34;
  gameState.cameraX = Math.max(0, Math.min(targetCam, WORLD_END_X - worldLogicalWidth));
  updateHudDisplay();
}

function updateParticlesAndText() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.16;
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
  const heartsEl = document.getElementById('hud-hearts');
  if (heartsEl) {
    let html = '';
    for (let i = 0; i < gameState.maxHearts; i++) {
      const fill = i < gameState.hearts ? '#f43f5e' : '#334155';
      const shine = i < gameState.hearts ? '#fda4af' : '#475569';
      html += `<svg class="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="M2 2h4v2h4V2h4v6h-2v2h-2v2H9v2H7v-2H6v-2H4V8H2V2z" fill="${fill}"/><rect x="3" y="3" width="2" height="2" fill="${shine}"/></svg>`;
    }
    heartsEl.innerHTML = html;
  }

  const totalScore = gameState.ringScore + gameState.bonusScore;
  const scoreStr = String(totalScore).padStart(3, '0');
  const hudScore = document.getElementById('hud-score');
  const invScore = document.getElementById('inv-score-display');
  if (hudScore) hudScore.innerText = scoreStr;
  if (invScore) invScore.innerText = scoreStr;

  const pct = Math.min(100, Math.max(3, Math.round((player.x / 3450) * 100)));
  const fillEl = document.getElementById('world-progress-fill');
  if (fillEl) fillEl.style.width = pct + '%';

  const m2 = document.getElementById('mprog-2-txt');
  if (m2) m2.innerText = 'Kisah (' + gameState.unlockedStoryStep + '/3)';

  const highlight = (id, active) => {
    const el = document.getElementById(id);
    if (el) el.className = active ? 'text-amber-300 flex items-center gap-1' : 'flex items-center gap-1';
  };
  highlight('mprog-1', gameState.visitedPos.profil);
  highlight('mprog-2', gameState.unlockedStoryStep > 0);
  highlight('mprog-3', gameState.visitedPos.acara);
  highlight('mprog-4', gameState.visitedPos.hadiah);
  highlight('mprog-5', gameState.cleared);
}

/* ============================================================================
   4. RENDERING VISUAL DUNIA 16-BIT (SUPER MARIO WORLD & PASTEL ROMANCE)
   ============================================================================ */
function renderGameCanvas() {
  if (!ctx) return;
  const isPastel = appConfig.WORLD_THEME === 'pastel';

  const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  if (isPastel) {
    skyGrad.addColorStop(0, '#fce7f3');
    skyGrad.addColorStop(0.6, '#fbcfe8');
    skyGrad.addColorStop(1, '#fff5f8');
  } else {
    skyGrad.addColorStop(0, '#1d9bf0');
    skyGrad.addColorStop(0.65, '#38bdf8');
    skyGrad.addColorStop(1, '#bae6fd');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, worldLogicalWidth, WORLD_HEIGHT);

  const sparkleStep = Math.floor(Date.now() / 450);
  for (let s = 0; s < 16; s++) {
    const sx = ((s * 260 - gameState.cameraX * 0.18) % 3800 + 3800) % 3800;
    const sy = 26 + ((s * 43) % 155);
    const size = ((s + sparkleStep) % 2 === 0) ? 4 : 2;
    ctx.fillStyle = isPastel ? '#ffffff' : 'rgba(255,255,255,0.85)';
    ctx.fillRect(sx - size, sy, size * 2 + 1, 1.5);
    ctx.fillRect(sx, sy - size, 1.5, size * 2 + 1);
  }

  for (let i = 0; i < 14; i++) {
    const cx = ((i * 310 - gameState.cameraX * 0.25) % 4100 + 4100) % 4100 - 60;
    const cy = 34 + (i % 3) * 32;
    drawEyedCloud(cx, cy);
  }

  for (let i = 0; i < 12; i++) {
    const hx = i * 340 - gameState.cameraX * 0.48;
    const isYellow = i % 2 === 1;
    const hW = isYellow ? 66 : 82;
    const hH = isYellow ? 115 : 95;
    drawCapsuleHill(hx, GROUND_Y, hW, hH, isYellow);
  }

  for (let i = 0; i < 14; i++) {
    const bx = i * 290 + 135 - gameState.cameraX * 0.65;
    drawWhiteBush(bx, GROUND_Y);
  }

  ctx.save();
  ctx.translate(-gameState.cameraX, 0);

  beanstalks.forEach(bs => drawBeanstalk(bs.x, bs.topY, GROUND_Y));

  const tileStart = Math.floor(gameState.cameraX / 32) * 32;
  const tileEnd = gameState.cameraX + worldLogicalWidth + 64;
  for (let tx = tileStart; tx < tileEnd; tx += 32) {
    if (isOverPit(tx, 32)) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(tx, GROUND_Y, 32, WORLD_HEIGHT - GROUND_Y);
      continue;
    }

    ctx.fillStyle = '#d98a4e';
    ctx.fillRect(tx, GROUND_Y + 12, 32, WORLD_HEIGHT - GROUND_Y - 12);

    ctx.fillStyle = '#b45c24';
    ctx.fillRect(tx + 4, GROUND_Y + 18, 6, 6);
    ctx.fillRect(tx + 20, GROUND_Y + 26, 6, 6);
    ctx.fillRect(tx + 10, GROUND_Y + 42, 8, 6);
    ctx.fillStyle = '#f0a868';
    ctx.fillRect(tx + 16, GROUND_Y + 16, 4, 4);
    ctx.fillRect(tx + 4, GROUND_Y + 36, 4, 4);

    ctx.strokeStyle = '#9a4412';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(tx + 0.5, GROUND_Y + 12.5, 31, 26);

    ctx.fillStyle = '#4ade80';
    ctx.fillRect(tx, GROUND_Y, 32, 11);
    ctx.fillStyle = '#181412';
    ctx.fillRect(tx, GROUND_Y, 32, 2.5);

    for (let sc = 0; sc < 32; sc += 8) {
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(tx + sc + 4, GROUND_Y + 11, 4, 0, Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#181412';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
  }

  platforms.forEach(plat => {
    if (plat.style === 'brick') {
      drawBrickRow(plat.x, plat.y, plat.w, plat.h);
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
      ctx.strokeStyle = '#181412';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(plat.x + 3, plat.y + 3, plat.w - 6, 4);
    }
  });

  warpPipes.forEach(pipe => {
    if (pipe.hasPiranha) {
      const emerge = getPiranhaEmergence(pipe);
      if (emerge > 0.04) {
        drawPiranhaPlant(pipe.x + pipe.w / 2, pipe.y, emerge);
      }
    }

    ctx.fillStyle = '#43b047';
    ctx.fillRect(pipe.x + 5, pipe.y + 15, pipe.w - 10, pipe.h - 15);
    ctx.fillStyle = '#86efac';
    ctx.fillRect(pipe.x + 10, pipe.y + 15, 6, pipe.h - 15);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(pipe.x + pipe.w - 13, pipe.y + 15, 8, pipe.h - 15);
    ctx.strokeStyle = '#181412';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pipe.x + 5, pipe.y + 15, pipe.w - 10, pipe.h - 15);

    ctx.fillStyle = '#43b047';
    ctx.fillRect(pipe.x, pipe.y, pipe.w, 15);
    ctx.fillStyle = '#86efac';
    ctx.fillRect(pipe.x + 6, pipe.y + 2, 7, 11);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(pipe.x + pipe.w - 10, pipe.y + 2, 8, 11);
    ctx.strokeRect(pipe.x, pipe.y, pipe.w, 15);

    if (pipe.label) {
      ctx.fillStyle = '#181412';
      ctx.fillRect(pipe.x + pipe.w / 2 - 25, pipe.y - 20, 50, 14);
      ctx.fillStyle = '#fbd000';
      ctx.font = 'bold 7px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(pipe.label, pipe.x + pipe.w / 2, pipe.y - 10);
    }
  });

  mysteryBlocks.forEach(blk => {
    const by = blk.y - blk.bounce;
    const locked = typeof blk.stepReq === 'number' && gameState.unlockedStoryStep < blk.stepReq;

    if (blk.winged && !blk.hit) {
      drawBlockWings(blk.x, by, blk.w);
    }

    ctx.fillStyle = blk.hit ? '#a8a29e' : (locked ? '#94a3b8' : '#fbd000');
    ctx.fillRect(blk.x, by, blk.w, blk.h);

    if (!blk.hit && !locked) {
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(blk.x + 3, by + 3, blk.w - 6, 4);
    }

    ctx.strokeStyle = '#181412';
    ctx.lineWidth = 2.8;
    ctx.strokeRect(blk.x, by, blk.w, blk.h);

    ctx.fillStyle = '#78350f';
    ctx.fillRect(blk.x + 3, by + 3, 2.5, 2.5);
    ctx.fillRect(blk.x + blk.w - 5.5, by + 3, 2.5, 2.5);
    ctx.fillRect(blk.x + 3, by + blk.h - 5.5, 2.5, 2.5);
    ctx.fillRect(blk.x + blk.w - 5.5, by + blk.h - 5.5, 2.5, 2.5);

    ctx.fillStyle = blk.hit ? '#44403c' : '#181412';
    ctx.font = 'bold 12px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(blk.label, blk.x + blk.w / 2 + 1, by + 23);
  });

  const coinBob = Math.sin(Date.now() / 190) * 2.5;
  goldRings.forEach(ring => {
    if (ring.got) return;
    drawStarCoin(ring.x, ring.y + coinBob);
  });

  powerupStars.forEach(star => {
    if (star.got) return;
    drawPixelStarItem(star.x, star.y);
  });

  enemies.forEach(en => {
    if (!en.alive && en.squishTimer <= 0) return;
    if (!en.alive) {
      ctx.drawImage(SPRITE_ENEMY_SQUISH, en.x, en.y + 4, 32, 30);
    } else {
      const frame = Math.floor(Date.now() / 180) % 2 === 0 ? SPRITE_ENEMY_W1 : SPRITE_ENEMY_W2;
      ctx.drawImage(frame, en.x, en.y, 32, 30);
    }
  });

  drawCastleGoal();

  const blinkHide = gameState.invulnTimer > 0 && Math.floor(gameState.invulnTimer / 4) % 2 === 0;
  if (!blinkHide) {
    drawGroomCharacter(player.x, player.y, player.facing, player.walkTick, player.grounded);
  }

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

function drawEyedCloud(x, y) {
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, y, 13, 0, Math.PI * 2);
  ctx.arc(x + 16, y - 6, 17, 0, Math.PI * 2);
  ctx.arc(x + 34, y, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 2, y - 5, 38, 16);
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 12);
  ctx.lineTo(x + 44, y + 12);
  ctx.stroke();

  ctx.fillStyle = '#181412';
  ctx.fillRect(x + 12, y - 6, 2.5, 7);
  ctx.fillRect(x + 20, y - 6, 2.5, 7);
}

function drawCapsuleHill(x, groundY, w, h, isYellow) {
  const r = w / 2;
  const topY = groundY - h;

  ctx.save();
  ctx.beginPath();
  ctx.arc(x + r, topY + r, r, Math.PI, 0);
  ctx.lineTo(x + w, groundY);
  ctx.lineTo(x, groundY);
  ctx.closePath();

  ctx.fillStyle = isYellow ? '#facc15' : '#a3e635';
  ctx.fill();
  ctx.clip();

  if (isYellow) {
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 3;
    for (let wy = topY + 16; wy < groundY; wy += 16) {
      ctx.beginPath();
      for (let wx = x; wx <= x + w; wx += 10) {
        const offset = ((wx - x) / 10) % 2 === 0 ? -3 : 3;
        if (wx === x) ctx.moveTo(wx, wy + offset);
        else ctx.lineTo(wx, wy + offset);
      }
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#bef264';
    for (let sy = topY - w; sy < groundY + w; sy += 24) {
      ctx.beginPath();
      ctx.moveTo(x - 10, sy);
      ctx.lineTo(x + w + 10, sy - 38);
      ctx.lineTo(x + w + 10, sy - 24);
      ctx.lineTo(x - 10, sy + 14);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();

  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x + r, topY + r, r, Math.PI, 0);
  ctx.lineTo(x + w, groundY);
  ctx.moveTo(x, groundY);
  ctx.lineTo(x, topY + r);
  ctx.stroke();
}

function drawWhiteBush(x, groundY) {
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(x, groundY - 8, 12, Math.PI * 0.8, Math.PI * 2.1);
  ctx.arc(x + 16, groundY - 14, 15, Math.PI * 0.9, Math.PI * 2.1);
  ctx.arc(x + 32, groundY - 8, 12, Math.PI * 0.9, Math.PI * 2.2);
  ctx.fill();
  ctx.stroke();
}

function drawBrickRow(x, y, w, h) {
  ctx.fillStyle = '#e07a35';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(x, y, w, 3);
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x, y, w, h);

  ctx.beginPath();
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  for (let bx = x + 22; bx < x + w; bx += 22) {
    ctx.moveTo(bx, y);
    ctx.lineTo(bx, y + h / 2);
  }
  for (let bx = x + 11; bx < x + w; bx += 22) {
    ctx.moveTo(bx, y + h / 2);
    ctx.lineTo(bx, y + h);
  }
  ctx.stroke();
}

function drawBlockWings(x, y, w) {
  const flap = Math.sin(Date.now() / 120) * 4;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(x, y + 14);
  ctx.lineTo(x - 14, y + 4 + flap);
  ctx.lineTo(x - 10, y + 18 + flap);
  ctx.lineTo(x, y + 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x + w, y + 14);
  ctx.lineTo(x + w + 14, y + 4 + flap);
  ctx.lineTo(x + w + 10, y + 18 + flap);
  ctx.lineTo(x + w, y + 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawBeanstalk(x, topY, groundY) {
  ctx.fillStyle = '#22c55e';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2;
  ctx.fillRect(x - 4, topY, 8, groundY - topY);
  ctx.strokeRect(x - 4, topY, 8, groundY - topY);

  for (let ly = topY + 12; ly < groundY - 16; ly += 28) {
    const dir = ((ly - topY) / 28) % 2 === 0 ? 1 : -1;
    ctx.beginPath();
    ctx.ellipse(x + dir * 13, ly, 10, 6, dir * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

function drawPiranhaPlant(cx, pipeTopY, emerge) {
  const maxH = 38;
  const h = emerge * maxH;
  const headY = pipeTopY - h;

  ctx.fillStyle = '#16a34a';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2;
  ctx.fillRect(cx - 3, headY + 14, 6, h - 10);
  ctx.strokeRect(cx - 3, headY + 14, 6, h - 10);

  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(cx, headY + 12, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(cx, headY + 12);
  ctx.lineTo(cx - 7, headY);
  ctx.lineTo(cx + 7, headY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillRect(cx - 8, headY + 10, 3, 3);
  ctx.fillRect(cx + 5, headY + 10, 3, 3);
  ctx.fillRect(cx - 2, headY + 17, 3, 3);
}

function drawStarCoin(x, y) {
  ctx.fillStyle = '#fbd000';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outerA = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const innerA = outerA + Math.PI / 5;
    const ox = x + Math.cos(outerA) * 5.5;
    const oy = y + Math.sin(outerA) * 5.5;
    const ix = x + Math.cos(innerA) * 2.5;
    const iy = y + Math.sin(innerA) * 2.5;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
}

function drawPixelStarItem(x, y) {
  ctx.fillStyle = '#fbd000';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outerA = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const innerA = outerA + Math.PI / 5;
    const ox = x + 12 + Math.cos(outerA) * 12;
    const oy = y + 12 + Math.sin(outerA) * 12;
    const ix = x + 12 + Math.cos(innerA) * 5;
    const iy = y + 12 + Math.sin(innerA) * 5;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawGroomCharacter(x, y, facing, walkTick, grounded) {
  ctx.save();
  ctx.translate(x + 16, y + 44);
  ctx.scale(facing * player.squashX, player.squashY);

  if (customGroomImg && customGroomImg.complete && customGroomImg.naturalWidth > 0) {
    ctx.drawImage(customGroomImg, -18, -46, 36, 46);
    ctx.restore();
    return;
  }

  let sprite = SPRITE_GROOM_IDLE;
  if (!grounded) {
    sprite = SPRITE_GROOM_JUMP;
  } else if (walkTick > 0) {
    sprite = Math.floor(walkTick * 2) % 2 === 0 ? SPRITE_GROOM_WALK1 : SPRITE_GROOM_WALK2;
  } else if (player.blinkTimer > 198) {
    sprite = SPRITE_GROOM_BLINK;
  }

  ctx.drawImage(sprite, -18, -44, 36, 44);
  ctx.restore();
}

function drawBrideCharacter(x, y) {
  ctx.save();
  if (customBrideImg && customBrideImg.complete && customBrideImg.naturalWidth > 0) {
    ctx.drawImage(customBrideImg, x - 2, y - 2, 36, 46);
    ctx.restore();
    return;
  }
  ctx.drawImage(SPRITE_BRIDE_IDLE, x - 2, y, 36, 44);
  ctx.restore();
}

function drawCastleGoal() {
  const fx = 3340;
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2;
  ctx.fillRect(fx, GROUND_Y - 165, 6, 165);
  ctx.strokeRect(fx, GROUND_Y - 165, 6, 165);

  ctx.fillStyle = '#fbd000';
  ctx.beginPath();
  ctx.arc(fx + 3, GROUND_Y - 170, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e52521';
  ctx.fillRect(fx + 6, gameState.flagSlideY, 38, 24);
  ctx.strokeRect(fx + 6, gameState.flagSlideY, 38, 24);

  const cx = 3485;
  ctx.fillStyle = '#e07a35';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 2.8;
  ctx.fillRect(cx, GROUND_Y - 115, 136, 115);
  ctx.strokeRect(cx, GROUND_Y - 115, 136, 115);

  ctx.fillStyle = '#d96b27';
  ctx.fillRect(cx + 28, GROUND_Y - 162, 80, 47);
  ctx.strokeRect(cx + 28, GROUND_Y - 162, 80, 47);

  for (let b = 0; b < 5; b++) {
    ctx.fillStyle = '#fbd000';
    ctx.fillRect(cx + 26 + b * 17, GROUND_Y - 173, 12, 11);
    ctx.strokeRect(cx + 26 + b * 17, GROUND_Y - 173, 12, 11);
  }
  for (let b = 0; b < 8; b++) {
    ctx.fillStyle = '#fbd000';
    ctx.fillRect(cx + b * 17.2, GROUND_Y - 125, 13, 10);
    ctx.strokeRect(cx + b * 17.2, GROUND_Y - 125, 13, 10);
  }

  ctx.fillStyle = '#181412';
  ctx.beginPath();
  ctx.arc(cx + 68, GROUND_Y - 38, 22, Math.PI, 0);
  ctx.lineTo(cx + 90, GROUND_Y);
  ctx.lineTo(cx + 46, GROUND_Y);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(cx + 44, GROUND_Y - 148, 12, 18);
  ctx.strokeRect(cx + 44, GROUND_Y - 148, 12, 18);
  ctx.fillRect(cx + 80, GROUND_Y - 148, 12, 18);
  ctx.strokeRect(cx + 80, GROUND_Y - 148, 12, 18);

  ctx.fillStyle = '#181412';
  ctx.fillRect(cx + 18, GROUND_Y - 94, 100, 16);
  ctx.fillStyle = '#fbd000';
  ctx.font = 'bold 7px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('PELAMINAN', cx + 68, GROUND_Y - 83);

  drawBrideCharacter(3448, GROUND_Y - 44);

  if (gameState.cleared) {
    const bob = Math.sin(Date.now() / 160) * 4;
    ctx.fillStyle = '#f43f5e';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('♥', 3444, GROUND_Y - 58 + bob);
  }
}

function mainGameLoop() {
  updateGameTick();
  renderGameCanvas();
  requestAnimationFrame(mainGameLoop);
}

/* ============================================================================
   5. HELPER FOTO (SINKRON ZOOM & POSISI X/Y DI UNDANGAN MAUPUN POP-UP GAME)
   ============================================================================ */
function getPhotoStyleString(key) {
  const zoom = Number(appConfig[key + '_ZOOM']) || 100;
  const posX = Number(appConfig[key + '_X']) || 50;
  const posY = Number(appConfig[key + '_Y']) || 50;
  return `object-fit: cover; object-position: ${posX}% ${posY}%; transform: scale(${zoom / 100}); transform-origin: ${posX}% ${posY}%;`;
}

function buildGamePhotoHtml(key, altText, wrapperClass) {
  const src = normalizeDriveImageUrl(appConfig[key] || '');
  const styleStr = getPhotoStyleString(key);
  return `<div class="${wrapperClass} overflow-hidden relative">
    <img src="${escapeHtml(src)}" alt="${escapeHtml(altText)}" style="${styleStr}" class="w-full h-full block" onerror="handleDriveImgError(this, '${escapeHtml(altText)}')">
  </div>`;
}

/* ============================================================================
   6. MODAL DIALOG POS GAME (SINKRON FOTO & POSISI + STAGE CLEAR)
   ============================================================================ */
function openGameModal(type) {
  gameState.paused = true;
  inputKeys.left = false;
  inputKeys.right = false;
  inputKeys.up = false;
  inputKeys.down = false;

  const modal = document.getElementById('game-modal');
  const titleEl = document.getElementById('gmodal-title');
  const bodyEl = document.getElementById('gmodal-body');

  if (type === 'profil') {
    gameState.visitedPos.profil = true;
    titleEl.innerText = 'POS I • PROFIL MEMPELAI';
    bodyEl.innerHTML = `
      <div class="bg-amber-50 border-2 border-amber-300 p-3 rounded-xl text-xs italic text-stone-700 text-center">
        "${escapeHtml(appConfig.QUOTE_TEXT)}"
      </div>
      <div class="grid grid-cols-2 gap-3 text-center">
        <div class="bg-sky-50 border-2 border-[#181412] p-3 rounded-xl flex flex-col items-center">
          ${buildGamePhotoHtml('PHOTO_GROOM', appConfig.GROOM_SHORT_NAME, 'w-20 h-20 rounded-full border-3 border-[#181412] bg-white mb-2 shadow')}
          <div class="font-extrabold text-[#049cd8] text-xs sm:text-sm">${escapeHtml(appConfig.GROOM_FULL_NAME)}</div>
          <div class="text-[11px] text-stone-600 mt-1">${escapeHtml(appConfig.GROOM_PARENTS)}</div>
        </div>
        <div class="bg-rose-50 border-2 border-[#181412] p-3 rounded-xl flex flex-col items-center">
          ${buildGamePhotoHtml('PHOTO_BRIDE', appConfig.BRIDE_SHORT_NAME, 'w-20 h-20 rounded-full border-3 border-[#181412] bg-white mb-2 shadow')}
          <div class="font-extrabold text-[#e52521] text-xs sm:text-sm">${escapeHtml(appConfig.BRIDE_FULL_NAME)}</div>
          <div class="text-[11px] text-stone-600 mt-1">${escapeHtml(appConfig.BRIDE_PARENTS)}</div>
        </div>
      </div>
    `;
  } else if (type === 'story1' || type === 'story2' || type === 'story3') {
    const idx = type === 'story1' ? 1 : type === 'story2' ? 2 : 3;
    const galKey = 'GALLERY_' + idx;
    titleEl.innerText = 'KISAH CINTA • BABAK ' + idx + ' / 3';
    bodyEl.innerHTML = `
      ${buildGamePhotoHtml(galKey, 'Kisah Cinta Babak ' + idx, 'w-full aspect-video rounded-xl border-3 border-[#181412] bg-stone-900 shadow')}
      <div class="bg-amber-50 border-l-4 border-[#e52521] p-3.5 rounded-r-xl">
        <div class="font-extrabold text-[#e52521] text-sm">${escapeHtml(appConfig['STORY_' + idx + '_TITLE'])}</div>
        <p class="text-xs text-stone-700 mt-1 leading-relaxed">${escapeHtml(appConfig['STORY_' + idx + '_DESC'])}</p>
      </div>
    `;
  } else if (type === 'galeri') {
    titleEl.innerText = 'BONUS ROOM • GALERI MEMPELAI';
    bodyEl.innerHTML = `
      <div class="text-center font-extrabold text-xs text-[#15803d] mb-2">Selamat! Kamu menemukan Pipa Rahasia Galeri Prewedding!</div>
      <div class="grid grid-cols-2 gap-2.5">
        ${buildGamePhotoHtml('GALLERY_1', 'Galeri 1', 'aspect-square rounded-xl border-2 border-[#181412] bg-stone-900')}
        ${buildGamePhotoHtml('GALLERY_2', 'Galeri 2', 'aspect-square rounded-xl border-2 border-[#181412] bg-stone-900')}
        ${buildGamePhotoHtml('GALLERY_3', 'Galeri 3', 'aspect-square rounded-xl border-2 border-[#181412] bg-stone-900')}
        ${buildGamePhotoHtml('GALLERY_4', 'Galeri 4', 'aspect-square rounded-xl border-2 border-[#181412] bg-stone-900')}
      </div>
    `;
  } else if (type === 'acara') {
    gameState.visitedPos.acara = true;
    titleEl.innerText = 'POS IV • JADWAL & LOKASI ACARA';
    bodyEl.innerHTML = `
      <div class="space-y-2.5">
        <div class="bg-sky-50 border-2 border-[#181412] p-3 rounded-xl">
          <div class="font-extrabold text-[#049cd8] text-xs">${escapeHtml(appConfig.AKAD_TITLE)}</div>
          <div class="text-xs font-bold text-stone-950 mt-0.5">${escapeHtml(appConfig.AKAD_DATE)} (${escapeHtml(appConfig.AKAD_TIME)})</div>
          <div class="text-[11px] text-stone-600 mt-1">${escapeHtml(appConfig.AKAD_PLACE)}</div>
        </div>
        <div class="bg-amber-50 border-2 border-[#181412] p-3 rounded-xl">
          <div class="font-extrabold text-[#e52521] text-xs">${escapeHtml(appConfig.RESEPSI_TITLE)}</div>
          <div class="text-xs font-bold text-stone-950 mt-0.5">${escapeHtml(appConfig.RESEPSI_DATE)} (${escapeHtml(appConfig.RESEPSI_TIME)})</div>
          <div class="text-[11px] text-stone-600 mt-1">${escapeHtml(appConfig.RESEPSI_PLACE)}</div>
        </div>
        <a href="${escapeHtml(appConfig.MAPS_URL)}" target="_blank" class="pixel-btn block w-full py-2.5 rounded-xl bg-[#43b047] text-white font-extrabold text-center text-xs">
          Buka Titik Lokasi di Google Maps
        </a>
      </div>
    `;
  } else if (type === 'hadiah') {
    gameState.visitedPos.hadiah = true;
    titleEl.innerText = 'POS V • AMPLOP DIGITAL';
    bodyEl.innerHTML = `
      <p class="text-xs text-stone-600 text-center">Tanda kasih untuk kedua mempelai:</p>
      <div class="bg-sky-50 border-2 border-[#181412] p-3 rounded-xl flex items-center justify-between gap-2">
        <div>
          <div class="text-[10px] font-extrabold text-[#049cd8]">BANK ${escapeHtml(appConfig.BANK_1_NAME)}</div>
          <div class="text-sm font-extrabold text-stone-950">${escapeHtml(appConfig.BANK_1_NUMBER)}</div>
          <div class="text-[11px] text-stone-600">a.n. ${escapeHtml(appConfig.BANK_1_OWNER)}</div>
        </div>
        <button type="button" onclick="copyPlainText('${escapeHtml(appConfig.BANK_1_NUMBER)}', 'Rekening Bank 1')" class="pixel-btn bg-[#fbd000] text-stone-950 px-3 py-1.5 rounded-lg text-xs font-extrabold">Salin</button>
      </div>
      <div class="bg-sky-50 border-2 border-[#181412] p-3 rounded-xl flex items-center justify-between gap-2">
        <div>
          <div class="text-[10px] font-extrabold text-[#049cd8]">BANK ${escapeHtml(appConfig.BANK_2_NAME)}</div>
          <div class="text-sm font-extrabold text-stone-950">${escapeHtml(appConfig.BANK_2_NUMBER)}</div>
          <div class="text-[11px] text-stone-600">a.n. ${escapeHtml(appConfig.BANK_2_OWNER)}</div>
        </div>
        <button type="button" onclick="copyPlainText('${escapeHtml(appConfig.BANK_2_NUMBER)}', 'Rekening Bank 2')" class="pixel-btn bg-[#fbd000] text-stone-950 px-3 py-1.5 rounded-lg text-xs font-extrabold">Salin</button>
      </div>
    `;
  } else if (type === 'stage_clear') {
    const totalScore = gameState.ringScore + gameState.bonusScore;
    titleEl.innerText = 'STAGE CLEAR • PELAMINAN!';
    bodyEl.innerHTML = `
      <div class="bg-emerald-100 border-2 border-[#15803d] p-4 rounded-xl text-center space-y-2">
        <div class="font-pixel text-xs text-[#15803d]">SELAMAT ${escapeHtml(guestParams.nama.toUpperCase())}!</div>
        <p class="text-xs text-stone-800">Kamu berhasil mendampingi <strong>${escapeHtml(appConfig.GROOM_SHORT_NAME)} &amp; ${escapeHtml(appConfig.BRIDE_SHORT_NAME)}</strong> menuju pelaminan!</p>
        <div class="bg-stone-950 text-[#fbd000] font-pixel text-sm py-2 rounded-lg">
          TOTAL SKOR: ${totalScore}
        </div>
      </div>
      <div class="space-y-2 pt-1">
        <button type="button" onclick="closeGameModal(); switchToFastMode('section-ucapan')" class="glossy-pill w-full py-3 bg-[#e52521] text-white font-pixel text-[10px]">
          ISI RSVP &amp; SIMPAN SKOR
        </button>
        <button type="button" onclick="closeGameModal(); openTwibbonModal()" class="glossy-pill w-full py-2.5 bg-[#fbd000] text-stone-950 font-extrabold text-xs">
          Foto di Photo Booth Twibbon 9:16
        </button>
      </div>
    `;
  }

  updateHudDisplay();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeGameModal() {
  const modal = document.getElementById('game-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  gameState.paused = false;
}

/* ============================================================================
   7. NAVIGASI MODE (START SCREEN <-> GAME ARENA <-> MODE BACA CEPAT)
   ============================================================================ */
function enterGameArena() {
  SoundFX.init();
  SoundFX.coin();
  playMusicIfConfigured();

  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('underground-invitation').classList.add('hidden');

  const arena = document.getElementById('game-arena');
  arena.classList.remove('hidden');
  document.body.classList.add('mode-game-locked');

  const brief = document.getElementById('mission-briefing-overlay');
  if (brief) {
    brief.classList.remove('hidden');
    brief.classList.add('flex');
  }
  gameState.active = true;
  gameState.paused = true;
  resizeGameCanvas();
}

function startMissionPlay() {
  SoundFX.init();
  SoundFX.coin();
  playMusicIfConfigured();

  const brief = document.getElementById('mission-briefing-overlay');
  if (brief) {
    brief.classList.add('hidden');
    brief.classList.remove('flex');
  }
  gameState.active = true;
  gameState.paused = false;
  resizeGameCanvas();
}

function restartGameLevel() {
  SoundFX.init();
  SoundFX.coin();
  playMusicIfConfigured();

  const ov = document.getElementById('game-over-overlay');
  if (ov) {
    ov.classList.add('hidden');
    ov.classList.remove('flex');
  }
  initLevelEntities();
  gameState.active = true;
  gameState.paused = false;
  resizeGameCanvas();
}

function switchToFastMode(targetId) {
  gameState.active = false;
  gameState.paused = true;
  document.body.classList.remove('mode-game-locked');
  document.getElementById('start-screen').classList.add('hidden');
  document.getElementById('game-arena').classList.add('hidden');

  const inv = document.getElementById('underground-invitation');
  inv.classList.remove('hidden');
  updateHudDisplay();

  if (targetId) {
    setTimeout(() => {
      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  }
}

function enterDirectUndangan(sectionId) {
  SoundFX.init();
  SoundFX.coin();
  playMusicIfConfigured();
  switchToFastMode(sectionId);
}

function returnToGameArena() {
  SoundFX.init();
  SoundFX.coin();
  playMusicIfConfigured();

  document.getElementById('underground-invitation').classList.add('hidden');
  const arena = document.getElementById('game-arena');
  arena.classList.remove('hidden');
  document.body.classList.add('mode-game-locked');
  gameState.active = true;
  gameState.paused = false;
  resizeGameCanvas();
}

function scrollToRsvpForm() {
  const el = document.getElementById('rsvp-form');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================================
   8. LIGHTBOX FOTO GALERI
   ============================================================================ */
function getGalleryUrls() {
  return [1, 2, 3, 4, 5, 6].map(i => normalizeDriveImageUrl(appConfig['GALLERY_' + i] || ''));
}

function openPhotoLightbox(idx) {
  const urls = getGalleryUrls();
  currentLightboxIdx = Math.max(0, Math.min(idx, urls.length - 1));
  const lb = document.getElementById('photo-lightbox');
  const img = document.getElementById('lightbox-img');
  const cnt = document.getElementById('lightbox-counter');
  img.src = urls[currentLightboxIdx];
  cnt.innerText = (currentLightboxIdx + 1) + ' / ' + urls.length;
  lb.classList.remove('hidden');
  lb.classList.add('flex');
}

function stepPhotoLightbox(delta) {
  const urls = getGalleryUrls();
  currentLightboxIdx = (currentLightboxIdx + delta + urls.length) % urls.length;
  document.getElementById('lightbox-img').src = urls[currentLightboxIdx];
  document.getElementById('lightbox-counter').innerText = (currentLightboxIdx + 1) + ' / ' + urls.length;
}

function closePhotoLightbox() {
  const lb = document.getElementById('photo-lightbox');
  lb.classList.add('hidden');
  lb.classList.remove('flex');
}

/* ============================================================================
   9. SINKRONISASI BACKEND (GOOGLE APPS SCRIPT) & LOCAL STORAGE
   ============================================================================ */
async function apiGet(action, extraQuery = '') {
  if (!GAS_WEB_APP_URL) return null;
  try {
    const url = GAS_WEB_APP_URL + '?action=' + encodeURIComponent(action) + extraQuery;
    const res = await fetch(url, { method: 'GET' });
    return await res.json();
  } catch (err) {
    console.warn('API GET fallback offline:', err);
    return null;
  }
}

async function apiPost(payload) {
  if (!GAS_WEB_APP_URL) return null;
  try {
    const res = await fetch(GAS_WEB_APP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    console.warn('API POST fallback offline:', err);
    return null;
  }
}

function loadLocalCachedConfig() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      Object.assign(appConfig, parsed);
    }
  } catch (e) {}
}

function saveLocalCachedConfig() {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(appConfig));
  } catch (e) {}
}

function parseTwibbonTemplatesFromConfig() {
  let list = [];
  if (appConfig.TWIBBON_LIST_JSON) {
    try {
      const parsed = JSON.parse(appConfig.TWIBBON_LIST_JSON);
      if (Array.isArray(parsed)) list = parsed;
    } catch (e) {}
  }
  if (list.length === 0 && appConfig.TWIBBON_URL) {
    list = [{ id: 'twib-1', name: 'Template Utama', url: appConfig.TWIBBON_URL }];
  }
  twibbonTemplates = list;
  if (selectedTwibbonIdx >= twibbonTemplates.length) selectedTwibbonIdx = 0;
}

async function loadInitialAppData() {
  loadLocalCachedConfig();
  parseTwibbonTemplatesFromConfig();
  applyConfigToDOM();

  const data = await apiGet('init');
  if (data && data.success) {
    if (data.config) {
      Object.assign(appConfig, data.config);
      saveLocalCachedConfig();
      parseTwibbonTemplatesFromConfig();
      applyConfigToDOM();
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
  renderPublicWishesList();
  renderLeaderboardList();
}

function normalizeDriveImageUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (trimmed.startsWith('data:image/')) return trimmed;
  const idMatch = trimmed.match(/\/d\/([a-zA-Z0-9_-]{15,})/) || trimmed.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
  if (idMatch && idMatch[1]) {
    return 'https://lh3.googleusercontent.com/d/' + idMatch[1] + '=w800';
  }
  return trimmed;
}

function handleDriveImgError(imgEl, labelText) {
  if (imgEl.dataset.fallbackStep !== '1' && imgEl.dataset.driveId) {
    imgEl.dataset.fallbackStep = '1';
    imgEl.src = 'https://drive.google.com/thumbnail?id=' + imgEl.dataset.driveId + '&sz=w800';
    return;
  }
  imgEl.onerror = null;
  const safeLabel = encodeURIComponent(labelText || 'Foto');
  imgEl.src = 'https://placehold.co/400x400/1e3a8a/fbd000?text=' + safeLabel;
}

function applyWorldThemeClass(themeName) {
  const isPastel = themeName === 'pastel';
  ['start-screen', 'inv-hero-banner'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('cover-theme-sky', 'cover-theme-pastel');
    el.classList.add(isPastel ? 'cover-theme-pastel' : 'cover-theme-sky');
  });
}

function applyConfigToDOM() {
  applyWorldThemeClass(appConfig.WORLD_THEME || 'sky');
  preloadCustomCharacterSprites();

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined && val !== null) el.innerText = val;
  };

  const groomShort = (appConfig.GROOM_SHORT_NAME || 'Ferry').toUpperCase();
  const brideShort = (appConfig.BRIDE_SHORT_NAME || 'Rahmah').toUpperCase();
  const coupleShortLabel = (appConfig.GROOM_SHORT_NAME || 'Ferry') + ' & ' + (appConfig.BRIDE_SHORT_NAME || 'Rahmah');

  setText('cover-world-code', appConfig.WORLD_CODE || 'WORLD 19-12');
  setText('cover-couple-title', groomShort + ' & ' + brideShort);
  setText('cover-date-badge', appConfig.HERO_DATE_TEXT);
  setText('txt-hero-date', appConfig.HERO_DATE_TEXT);
  setText('secret-admin-trigger', groomShort + ' & ' + brideShort);
  setText('aurum-wish-couple', coupleShortLabel);

  setText('txt-groom-short', groomShort);
  setText('txt-bride-short', brideShort);
  setText('txt-groom-full', appConfig.GROOM_FULL_NAME);
  setText('txt-groom-parents', appConfig.GROOM_PARENTS);
  setText('txt-groom-ig', appConfig.GROOM_IG);
  setText('txt-bride-full', appConfig.BRIDE_FULL_NAME);
  setText('txt-bride-parents', appConfig.BRIDE_PARENTS);
  setText('txt-bride-ig', appConfig.BRIDE_IG);

  const igGroomLink = document.getElementById('link-groom-ig');
  if (igGroomLink) igGroomLink.href = 'https://instagram.com/' + String(appConfig.GROOM_IG || '').replace('@', '');
  const igBrideLink = document.getElementById('link-bride-ig');
  if (igBrideLink) igBrideLink.href = 'https://instagram.com/' + String(appConfig.BRIDE_IG || '').replace('@', '');

  setText('txt-quote', appConfig.QUOTE_TEXT);
  setText('txt-ali-quote', appConfig.ALI_QUOTE);
  setText('txt-creator-title', appConfig.CREATOR_TITLE);
  setText('txt-creator-message', appConfig.CREATOR_MESSAGE);
  setText('txt-creator-sign', appConfig.CREATOR_SIGN);

  setText('txt-venue-address', appConfig.VENUE_ADDRESS);
  setText('txt-akad-title', appConfig.AKAD_TITLE);
  setText('txt-akad-date', appConfig.AKAD_DATE);
  setText('txt-akad-time', appConfig.AKAD_TIME);
  setText('txt-akad-place', appConfig.AKAD_PLACE);

  setText('txt-resepsi-title', appConfig.RESEPSI_TITLE);
  setText('txt-resepsi-date', appConfig.RESEPSI_DATE);
  setText('txt-resepsi-time', appConfig.RESEPSI_TIME);
  setText('txt-resepsi-place', appConfig.RESEPSI_PLACE);

  setText('txt-tl1-time', appConfig.TIMELINE_1_TIME);
  setText('txt-tl1-desc', appConfig.TIMELINE_1_DESC);
  setText('txt-tl2-time', appConfig.TIMELINE_2_TIME);
  setText('txt-tl2-desc', appConfig.TIMELINE_2_DESC);
  setText('txt-tl3-time', appConfig.TIMELINE_3_TIME);
  setText('txt-tl3-desc', appConfig.TIMELINE_3_DESC);
  setText('txt-tl4-time', appConfig.TIMELINE_4_TIME);
  setText('txt-tl4-desc', appConfig.TIMELINE_4_DESC);

  const mapsBtn = document.getElementById('btn-google-maps');
  if (mapsBtn && appConfig.MAPS_URL) mapsBtn.href = appConfig.MAPS_URL;

  setText('txt-dresscode', appConfig.DRESS_CODE);
  setText('txt-kids-policy', appConfig.KIDS_POLICY);
  setText('txt-turut-mengundang', appConfig.TURUT_MENGUNDANG);
  setText('txt-rsvp-heading', appConfig.RSVP_HEADING);
  setText('txt-rsvp-subtitle', appConfig.RSVP_SUBTITLE);

  setText('txt-story1-title', appConfig.STORY_1_TITLE);
  setText('txt-story1-desc', appConfig.STORY_1_DESC);
  setText('txt-story2-title', appConfig.STORY_2_TITLE);
  setText('txt-story2-desc', appConfig.STORY_2_DESC);
  setText('txt-story3-title', appConfig.STORY_3_TITLE);
  setText('txt-story3-desc', appConfig.STORY_3_DESC);

  setText('txt-bank1-name', 'BANK ' + (appConfig.BANK_1_NAME || 'BCA'));
  setText('txt-bank1-num', appConfig.BANK_1_NUMBER);
  setText('txt-bank1-owner', 'a.n. ' + (appConfig.BANK_1_OWNER || ''));
  setText('txt-bank2-name', 'BANK ' + (appConfig.BANK_2_NAME || 'MANDIRI'));
  setText('txt-bank2-num', appConfig.BANK_2_NUMBER);
  setText('txt-bank2-owner', 'a.n. ' + (appConfig.BANK_2_OWNER || ''));
  setText('txt-gift-address', appConfig.GIFT_ADDRESS);

  PHOTO_SLOTS.forEach(slot => {
    const imgEl = document.getElementById(slot.domId);
    if (!imgEl) return;
    const urlVal = normalizeDriveImageUrl(appConfig[slot.key]);
    if (urlVal) imgEl.src = urlVal;
    const zoom = Number(appConfig[slot.key + '_ZOOM']) || 100;
    const posX = Number(appConfig[slot.key + '_X']) || 50;
    const posY = Number(appConfig[slot.key + '_Y']) || 50;
    imgEl.style.objectPosition = posX + '% ' + posY + '%';
    imgEl.style.transformOrigin = posX + '% ' + posY + '%';
    imgEl.style.transform = 'scale(' + (zoom / 100) + ')';
  });
}

/* ============================================================================
   10. COUNTDOWN DINAMIS & EKSPOR KALENDER (.ICS)
   ============================================================================ */
function startCountdownTimer() {
  const update = () => {
    const targetMs = new Date(appConfig.COUNTDOWN_ISO || '2026-12-19T08:00:00+07:00').getTime();
    const diff = isNaN(targetMs) ? 0 : targetMs - Date.now();
    if (diff <= 0) {
      ['cd-day', 'cd-hour', 'cd-min', 'cd-sec'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerText = '00';
      });
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cd-day').innerText = String(d).padStart(2, '0');
    document.getElementById('cd-hour').innerText = String(h).padStart(2, '0');
    document.getElementById('cd-min').innerText = String(m).padStart(2, '0');
    document.getElementById('cd-sec').innerText = String(s).padStart(2, '0');
  };
  update();
  setInterval(update, 1000);
}

function downloadIcsCalendar() {
  const title = 'The Wedding of ' + appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME;
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Super Wedding Bros//ID',
    'BEGIN:VEVENT',
    'DTSTART:20261219T010000Z',
    'DTEND:20261220T080000Z',
    'SUMMARY:' + title,
    'LOCATION:' + (appConfig.VENUE_ADDRESS || ''),
    'DESCRIPTION:Undangan Pernikahan ' + title,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Wedding_' + appConfig.GROOM_SHORT_NAME + '_' + appConfig.BRIDE_SHORT_NAME + '.ics';
  a.click();
  showToast('File kalender (.ics) berhasil diunduh!');
}

/* ============================================================================
   11. RSVP OPTIMISTIC UI, PIXEL DIALOGUE GUESTBOOK & LEADERBOARD
   ============================================================================ */
function getAvatarColors(name) {
  const palettes = [
    { bg: '#e52521', fg: '#ffffff' },
    { bg: '#049cd8', fg: '#ffffff' },
    { bg: '#43b047', fg: '#ffffff' },
    { bg: '#d97706', fg: '#ffffff' },
    { bg: '#4f46e5', fg: '#ffffff' }
  ];
  let hash = 0;
  const str = String(name || 'Tamu');
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return palettes[Math.abs(hash) % palettes.length];
}

function getInitials(name) {
  const parts = String(name || 'TU').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function renderPublicWishesList() {
  const container = document.getElementById('ucapan-list-container');
  const query = (document.getElementById('wish-search-input')?.value || '').toLowerCase();
  const statusFilter = document.getElementById('wish-filter-status')?.value || 'all';

  const filtered = allLoadedWishes.filter(w => {
    const matchText = (w.nama || '').toLowerCase().includes(query) || (w.ucapan || '').toLowerCase().includes(query);
    const matchStatus = statusFilter === 'all' || w.kehadiran === statusFilter;
    return matchText && matchStatus;
  });

  document.getElementById('ucapan-total-count').innerText = totalWishesCount;
  document.getElementById('pill-badge-ucapan').innerText = totalWishesCount;

  if (filtered.length === 0) {
    container.innerHTML = '<div class="text-center text-xs text-stone-500 py-4 bg-white rounded-xl border-2 border-[#181412]">Belum ada ucapan tamu lainnya yang cocok.</div>';
  } else {
    container.innerHTML = filtered.map(w => {
      const isHadir = w.kehadiran === 'Hadir';
      const badgeClass = isHadir
        ? 'bg-emerald-100 text-emerald-900 border-emerald-700'
        : 'bg-rose-100 text-rose-900 border-rose-700';
      const av = getAvatarColors(w.nama);
      const ini = getInitials(w.nama);
      return `
        <div class="wish-dialogue-card">
          <div class="flex items-start gap-3">
            <div class="wish-avatar-badge" style="background-color:${av.bg}; color:${av.fg};">${escapeHtml(ini)}</div>
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center justify-between gap-1">
                <span class="font-extrabold text-xs text-stone-950 truncate">${escapeHtml(w.nama)}</span>
                <span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${badgeClass}">
                  ${escapeHtml(w.kehadiran)} (${escapeHtml(w.pax || '1')} Pax)
                </span>
              </div>
              <p class="text-xs text-stone-700 mt-1.5 leading-relaxed bg-amber-50/70 border border-amber-200/80 rounded-lg p-2">
                ${escapeHtml(w.ucapan)}
              </p>
              <div class="text-[10px] text-stone-400 font-semibold mt-1">${escapeHtml(w.timestamp || 'Baru saja')}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  const loadMoreBtn = document.getElementById('btn-load-more-ucapan');
  if (loadMoreBtn) {
    loadMoreBtn.classList.toggle('hidden', !hasMoreUcapanFlag);
  }
}

function filterPublicWishes() {
  renderPublicWishesList();
}

async function loadMoreUcapan() {
  const btn = document.getElementById('btn-load-more-ucapan');
  if (btn) btn.innerText = 'Memuat...';
  const res = await apiGet('ucapan', '&offset=' + ucapanOffset + '&limit=15');
  if (res && res.success && Array.isArray(res.items)) {
    allLoadedWishes = allLoadedWishes.concat(res.items);
    ucapanOffset += res.items.length;
    hasMoreUcapanFlag = Boolean(res.hasMore);
    renderPublicWishesList();
  }
  if (btn) btn.innerText = 'Muat Lebih Banyak Ucapan...';
}

async function handleRsvpSubmit(e) {
  e.preventDefault();
  const namaVal = document.getElementById('rsvp-input-name').value.trim();
  const statusVal = document.getElementById('rsvp-input-status').value;
  const paxVal = document.getElementById('rsvp-input-pax').value;
  const wishVal = document.getElementById('rsvp-input-wish').value.trim();
  if (!namaVal || !wishVal) return;

  const totalScore = gameState.ringScore + gameState.bonusScore;

  const newWish = {
    timestamp: 'Baru saja',
    id: 'RSVP-NEW-' + Date.now(),
    nama: namaVal,
    kehadiran: statusVal,
    pax: paxVal,
    ucapan: wishVal
  };
  allLoadedWishes.unshift(newWish);
  totalWishesCount++;
  renderPublicWishesList();
  document.getElementById('rsvp-input-wish').value = '';
  SoundFX.coin();
  showToast('Terima kasih! Konfirmasi & doa restu Anda tercatat.');

  const res = await apiPost({
    action: 'submitRsvp',
    nama: namaVal,
    kehadiran: statusVal,
    pax: paxVal,
    ucapan: wishVal,
    skorCincin: gameState.ringScore,
    bonusPos: gameState.bonusScore,
    totalSkor: totalScore
  });

  if (res && res.success && totalScore > 0) {
    refreshLeaderboard();
  }
}

function renderLeaderboardList() {
  const el = document.getElementById('leaderboard-list');
  if (!el) return;
  if (!leaderboardItems || leaderboardItems.length === 0) {
    el.innerHTML = '<div class="text-center text-stone-500 py-3">Belum ada skor tercatat. Jadilah pemain pertama!</div>';
    return;
  }

  const topScore = leaderboardItems[0]?.totalSkor || 0;
  const badgeTop = document.getElementById('pill-badge-skor');
  if (badgeTop && topScore > 0) badgeTop.innerText = topScore;

  el.innerHTML = leaderboardItems.slice(0, 7).map((item, idx) => {
    const rankBg = idx === 0
      ? 'bg-[#fbd000] text-stone-950 border-[#181412]'
      : idx === 1
        ? 'bg-slate-200 text-stone-900 border-[#181412]'
        : idx === 2
          ? 'bg-amber-200 text-amber-950 border-[#181412]'
          : 'bg-white text-stone-700 border-stone-300';
    return `
      <div class="flex items-center justify-between px-3 py-2 rounded-xl border-2 ${rankBg}">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="font-pixel text-[9px] w-6 shrink-0">#${idx + 1}</span>
          <span class="font-extrabold truncate">${escapeHtml(item.nama)}</span>
        </div>
        <span class="font-pixel text-[9px] text-[#e52521] shrink-0">${item.totalSkor} PTS</span>
      </div>
    `;
  }).join('');
}

async function refreshLeaderboard() {
  const res = await apiGet('leaderboard');
  if (res && res.success && Array.isArray(res.items)) {
    leaderboardItems = res.items;
    renderLeaderboardList();
    showToast('Papan skor diperbarui!');
  }
}

/* ============================================================================
   12. PHOTO BOOTH TWIBBON 9:16 (KAMERA PRESISI 9:16, WIDE FIT & WATERMARK AURUM)
   ============================================================================ */
let twibbonStream = null;
let twibbonFacing = 'user';
let twibbonStaticImg = null;
let twibbonAnimFrame = null;

function openTwibbonModal() {
  const modal = document.getElementById('twibbon-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderTwibbonSelectorButtons();
  updateTwibbonLiveOverlay();
  renderTwibbonCanvas();
}

function closeTwibbonModal() {
  stopTwibbonCamera();
  const modal = document.getElementById('twibbon-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderTwibbonSelectorButtons() {
  const wrap = document.getElementById('twibbon-template-selector');
  if (!wrap) return;
  if (twibbonTemplates.length === 0) {
    wrap.innerHTML = '<div class="text-[11px] text-amber-300 text-center w-full py-1">Mode Bingkai Polos + Watermark Aurum (Tambahkan PNG 9:16 di Admin Tab 3)</div>';
    return;
  }
  wrap.innerHTML = twibbonTemplates.map((tpl, idx) => {
    const activeClass = idx === selectedTwibbonIdx
      ? 'bg-[#fbd000] text-stone-950 border-white'
      : 'bg-slate-800 text-amber-200 border-amber-400/50';
    return `<button type="button" onclick="selectTwibbonTemplate(${idx})" class="px-3 py-1.5 rounded-lg border-2 text-[11px] font-extrabold whitespace-nowrap ${activeClass}">
      ${escapeHtml(tpl.name || ('Frame ' + (idx + 1)))}
    </button>`;
  }).join('');
}

function selectTwibbonTemplate(idx) {
  selectedTwibbonIdx = idx;
  renderTwibbonSelectorButtons();
  updateTwibbonLiveOverlay();
  renderTwibbonCanvas();
}

function updateTwibbonLiveOverlay() {
  const overlayImg = document.getElementById('twibbon-live-overlay');
  if (!overlayImg) return;
  const currentTpl = twibbonTemplates[selectedTwibbonIdx];
  if (currentTpl && currentTpl.url) {
    overlayImg.src = normalizeDriveImageUrl(currentTpl.url);
    overlayImg.classList.remove('hidden');
  } else {
    overlayImg.src = '';
    overlayImg.classList.add('hidden');
  }
}

async function startTwibbonCamera() {
  stopTwibbonCamera();
  twibbonStaticImg = null;
  const video = document.getElementById('twibbon-video');
  try {
    twibbonStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: twibbonFacing,
        width: { ideal: 1080 },
        height: { ideal: 1920 }
      },
      audio: false
    });
    video.srcObject = twibbonStream;
    await video.play();
    const loopDraw = () => {
      if (!twibbonStream) return;
      renderTwibbonCanvas();
      twibbonAnimFrame = requestAnimationFrame(loopDraw);
    };
    loopDraw();
    showToast(twibbonFacing === 'user' ? 'Kamera depan 9:16 aktif!' : 'Kamera belakang 9:16 aktif!');
  } catch (err) {
    showToast('Izin kamera tidak tersedia. Gunakan tombol Pilih Galeri.');
  }
}

function stopTwibbonCamera() {
  if (twibbonAnimFrame) {
    cancelAnimationFrame(twibbonAnimFrame);
    twibbonAnimFrame = null;
  }
  if (twibbonStream) {
    twibbonStream.getTracks().forEach(t => t.stop());
    twibbonStream = null;
  }
}

function switchTwibbonCamera() {
  twibbonFacing = twibbonFacing === 'user' ? 'environment' : 'user';
  startTwibbonCamera();
}

function handleTwibbonUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  stopTwibbonCamera();
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      twibbonStaticImg = img;
      renderTwibbonCanvas();
      showToast('Foto dimuat ke Twibbon 9:16');
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function updateTwibbonTransform() {
  const z = document.getElementById('twib-zoom').value;
  const r = document.getElementById('twib-rot').value;
  document.getElementById('twib-zoom-val').innerText = z + '%';
  document.getElementById('twib-rot-val').innerText = r + ' deg';
  renderTwibbonCanvas();
}

function drawAurumTwibbonBadge(tctx, cw, ch) {
  tctx.save();
  const badgeW = 196;
  const badgeH = 38;
  const bx = cw - badgeW - 22;
  const by = ch - badgeH - 22;

  tctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
  tctx.strokeStyle = '#fbd000';
  tctx.lineWidth = 2;
  tctx.beginPath();
  tctx.roundRect(bx, by, badgeW, badgeH, 19);
  tctx.fill();
  tctx.stroke();

  // Ikon Bintang Aurum
  tctx.fillStyle = '#fbd000';
  tctx.beginPath();
  const sx = bx + 22;
  const sy = by + badgeH / 2;
  for (let i = 0; i < 5; i++) {
    const oa = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const ia = oa + Math.PI / 5;
    const ox = sx + Math.cos(oa) * 9;
    const oy = sy + Math.sin(oa) * 9;
    const ix = sx + Math.cos(ia) * 4;
    const iy = sy + Math.sin(ia) * 4;
    if (i === 0) tctx.moveTo(ox, oy);
    else tctx.lineTo(ox, oy);
    tctx.lineTo(ix, iy);
  }
  tctx.closePath();
  tctx.fill();

  tctx.fillStyle = '#ffffff';
  tctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
  tctx.textAlign = 'left';
  tctx.fillText('Created by Aurum', bx + 38, by + 23);
  tctx.restore();
}

function renderTwibbonCanvas() {
  const c = document.getElementById('twibbon-canvas');
  if (!c) return;
  const tctx = c.getContext('2d');
  const cw = c.width;   // 540
  const ch = c.height;  // 960 (Presisi 9:16)

  tctx.clearRect(0, 0, cw, ch);
  tctx.fillStyle = '#0f172a';
  tctx.fillRect(0, 0, cw, ch);

  const zoom = (Number(document.getElementById('twib-zoom')?.value) || 100) / 100;
  const rot = ((Number(document.getElementById('twib-rot')?.value) || 0) * Math.PI) / 180;
  const offX = Number(document.getElementById('twib-x')?.value) || 0;
  const offY = Number(document.getElementById('twib-y')?.value) || 0;

  const video = document.getElementById('twibbon-video');
  const source = twibbonStaticImg || (twibbonStream && video.readyState >= 2 ? video : null);

  if (source) {
    const srcW = source.videoWidth || source.width || cw;
    const srcH = source.videoHeight || source.height || ch;

    // Smart Portrait Fit: Mencegah wajah ter-zoom berlebihan saat kamera landscape/4:3 masuk ke bingkai 9:16
    const isCameraLandscape = srcW > srcH;
    const baseScale = isCameraLandscape
      ? Math.max((cw * 1.15) / srcW, (ch * 0.72) / srcH)
      : Math.max(cw / srcW, ch / srcH);

    const drawW = srcW * baseScale * zoom;
    const drawH = srcH * baseScale * zoom;

    tctx.save();
    tctx.translate(cw / 2 + offX, ch / 2 + offY);
    tctx.rotate(rot);
    if (!twibbonStaticImg && twibbonFacing === 'user') {
      tctx.scale(-1, 1);
    }
    tctx.drawImage(source, -drawW / 2, -drawH / 2, drawW, drawH);
    tctx.restore();
  } else {
    tctx.fillStyle = '#e2e8f0';
    tctx.font = 'bold 20px "Plus Jakarta Sans", sans-serif';
    tctx.textAlign = 'center';
    tctx.fillText('Nyalakan Kamera 9:16', cw / 2, ch / 2 - 14);
    tctx.fillText('atau Pilih Foto Galeri', cw / 2, ch / 2 + 18);
  }

  // Gambar Identitas & Logo Aurum di Sudut Bawah
  drawAurumTwibbonBadge(tctx, cw, ch);
}

function captureTwibbonPhoto() {
  const video = document.getElementById('twibbon-video');
  if (!twibbonStream || video.readyState < 2) {
    showToast('Nyalakan kamera terlebih dahulu!');
    return;
  }
  const snap = document.createElement('canvas');
  snap.width = video.videoWidth || 1080;
  snap.height = video.videoHeight || 1920;
  const sctx = snap.getContext('2d');
  if (twibbonFacing === 'user') {
    sctx.translate(snap.width, 0);
    sctx.scale(-1, 1);
  }
  sctx.drawImage(video, 0, 0, snap.width, snap.height);

  const img = new Image();
  img.onload = () => {
    stopTwibbonCamera();
    twibbonStaticImg = img;
    renderTwibbonCanvas();
    SoundFX.coin();
    showToast('Foto dijepret! Geser zoom/posisi lalu klik Unduh.');
  };
  img.src = snap.toDataURL('image/png');
}

function downloadTwibbonResult() {
  renderTwibbonCanvas();
  const baseCanvas = document.getElementById('twibbon-canvas');
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = baseCanvas.width;
  exportCanvas.height = baseCanvas.height;
  const ectx = exportCanvas.getContext('2d');
  ectx.drawImage(baseCanvas, 0, 0);

  const triggerSave = () => {
    // Pastikan watermark Aurum tetap tajam di lapisan paling atas
    drawAurumTwibbonBadge(ectx, exportCanvas.width, exportCanvas.height);
    const link = document.createElement('a');
    link.download = 'Twibbon_Aurum_' + appConfig.GROOM_SHORT_NAME + '_' + appConfig.BRIDE_SHORT_NAME + '.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
    showToast('Foto Twibbon 9:16 berhasil diunduh!');
  };

  const currentTpl = twibbonTemplates[selectedTwibbonIdx];
  if (currentTpl && currentTpl.url) {
    const frameImg = new Image();
    frameImg.crossOrigin = 'anonymous';
    frameImg.onload = () => {
      ectx.drawImage(frameImg, 0, 0, exportCanvas.width, exportCanvas.height);
      triggerSave();
    };
    frameImg.onerror = () => triggerSave();
    frameImg.src = normalizeDriveImageUrl(currentTpl.url);
  } else {
    triggerSave();
  }
}

/* ============================================================================
   13. EXECUTIVE WEDDING STUDIO ADMIN (6 TAB LENGKAP + EXCEL ASLI .XLSX)
   ============================================================================ */
function handleSecretFooterTap() {
  secretTapCount++;
  clearTimeout(secretTapTimer);
  secretTapTimer = setTimeout(() => { secretTapCount = 0; }, 1600);
  if (secretTapCount >= 3) {
    secretTapCount = 0;
    openAdminGate();
  }
}

function openAdminGate() {
  const modal = document.getElementById('admin-modal');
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
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

async function verifyAdminLogin() {
  const pinInput = document.getElementById('admin-pin-input').value.trim();
  if (!pinInput) {
    showToast('Masukkan PIN Admin terlebih dahulu');
    return;
  }

  let ok = pinInput === String(appConfig.ADMIN_PIN || '191226');
  const res = await apiPost({ action: 'verifyPin', pin: pinInput });
  if (res && typeof res.success === 'boolean') ok = res.success;

  if (ok) {
    adminPinVerified = pinInput;
    showAdminDashboard();
    showToast('Selamat datang di Aurum Wedding Studio Admin!');
  } else {
    showToast('PIN Admin salah! Silakan periksa kembali.');
  }
}

function showAdminDashboard() {
  document.getElementById('admin-pin-screen').classList.add('hidden');
  const dash = document.getElementById('admin-dashboard');
  dash.classList.remove('hidden');
  dash.classList.add('flex');

  populateAdminCmsInputs();
  renderPhotoInspector();
  renderAdminTwibbonList();
  renderAdminWishesModeration();
  fetchAdminGuests();
  refreshAdminStats();
}

function switchAdminTab(tabName) {
  ['cms', 'media', 'twibbon', 'guests', 'scanner', 'data'].forEach(t => {
    const btn = document.getElementById('atab-' + t);
    const panel = document.getElementById('apanel-' + t);
    if (btn) btn.classList.toggle('active', t === tabName);
    if (panel) panel.classList.toggle('hidden', t !== tabName);
  });
  if (tabName === 'data') refreshAdminStats();
  if (tabName === 'scanner') renderAdminWishesModeration();
}

function applyWorldThemePreview() {
  const val = document.getElementById('cfg-WORLD_THEME')?.value || 'sky';
  appConfig.WORLD_THEME = val;
  applyWorldThemeClass(val);
}

function syncCountdownFromPicker() {
  const pickerVal = document.getElementById('cfg-COUNTDOWN_PICKER')?.value;
  if (pickerVal) {
    document.getElementById('cfg-COUNTDOWN_ISO').value = pickerVal + ':00+07:00';
  }
}

function populateAdminCmsInputs() {
  const textKeys = [
    'WORLD_THEME', 'WORLD_CODE', 'ADMIN_PIN',
    'HERO_DATE_TEXT', 'COUNTDOWN_ISO',
    'AKAD_TITLE', 'AKAD_DATE', 'AKAD_TIME', 'AKAD_PLACE',
    'RESEPSI_TITLE', 'RESEPSI_DATE', 'RESEPSI_TIME', 'RESEPSI_PLACE',
    'VENUE_ADDRESS', 'MAPS_URL',
    'TIMELINE_1_TIME', 'TIMELINE_1_DESC',
    'TIMELINE_2_TIME', 'TIMELINE_2_DESC',
    'TIMELINE_3_TIME', 'TIMELINE_3_DESC',
    'TIMELINE_4_TIME', 'TIMELINE_4_DESC',
    'GROOM_FULL_NAME', 'GROOM_SHORT_NAME', 'GROOM_PARENTS', 'GROOM_IG',
    'BRIDE_FULL_NAME', 'BRIDE_SHORT_NAME', 'BRIDE_PARENTS', 'BRIDE_IG',
    'CREATOR_TITLE', 'CREATOR_MESSAGE', 'CREATOR_SIGN',
    'RSVP_HEADING', 'RSVP_SUBTITLE', 'QUOTE_TEXT', 'ALI_QUOTE',
    'STORY_1_TITLE', 'STORY_1_DESC',
    'STORY_2_TITLE', 'STORY_2_DESC',
    'STORY_3_TITLE', 'STORY_3_DESC',
    'BANK_1_NAME', 'BANK_1_NUMBER', 'BANK_1_OWNER',
    'BANK_2_NAME', 'BANK_2_NUMBER', 'BANK_2_OWNER',
    'GIFT_ADDRESS', 'DRESS_CODE', 'KIDS_POLICY', 'TURUT_MENGUNDANG',
    'CUSTOM_GROOM_SPRITE', 'CUSTOM_BRIDE_SPRITE', 'AUDIO_URL'
  ];

  textKeys.forEach(k => {
    const el = document.getElementById('cfg-' + k);
    if (el && appConfig[k] !== undefined) el.value = appConfig[k];
  });

  const picker = document.getElementById('cfg-COUNTDOWN_PICKER');
  if (picker && appConfig.COUNTDOWN_ISO) {
    const cleanIso = String(appConfig.COUNTDOWN_ISO).slice(0, 16);
    if (cleanIso.includes('T')) picker.value = cleanIso;
  }
}

/* --- TAB 2: PHOTO INSPECTOR (KOMPRESI CERDAS UNTUK SHEETS & PRATINJAU GAME) --- */
function compressImageToSafeDataUrl(file, maxDim = 540, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('File bukan gambar valid'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const cctx = c.getContext('2d');
        cctx.drawImage(img, 0, 0, w, h);

        let dataUrl = file.type === 'image/png' && maxDim <= 360
          ? c.toDataURL('image/png')
          : c.toDataURL('image/jpeg', quality);

        // Pastikan ukuran string di bawah batas sel Google Sheets (~40.000 karakter)
        if (dataUrl.length > 38000) {
          dataUrl = c.toDataURL('image/jpeg', 0.52);
        }
        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderPhotoInspector() {
  const container = document.getElementById('photo-inspector-container');
  if (!container) return;

  container.innerHTML = PHOTO_SLOTS.map(slot => {
    const url = appConfig[slot.key] || '';
    const zoom = Number(appConfig[slot.key + '_ZOOM']) || 100;
    const posX = Number(appConfig[slot.key + '_X']) || 50;
    const posY = Number(appConfig[slot.key + '_Y']) || 50;
    const normUrl = normalizeDriveImageUrl(url);

    const frameShapeStyle = slot.previewShape === 'circle'
      ? 'border-radius: 9999px; width: 84px; height: 84px;'
      : slot.previewShape === 'wide'
        ? 'border-radius: 12px; width: 112px; height: 64px;'
        : 'border-radius: 12px; width: 84px; height: 84px;';

    return `
      <div class="bg-slate-900/90 border border-slate-700 rounded-2xl p-3.5 space-y-2.5">
        <div class="flex items-center gap-3">
          <div class="photo-inspector-frame shrink-0" style="${frameShapeStyle}">
            <img id="pi-prev-${slot.key}" src="${escapeHtml(normUrl)}" alt="${escapeHtml(slot.label)}"
                 style="object-fit: cover; object-position: ${posX}% ${posY}%; transform: scale(${zoom / 100}); transform-origin: ${posX}% ${posY}%;"
                 onerror="handleDriveImgError(this, 'Foto')">
          </div>
          <div class="flex-1 min-w-0">
            <div class="text-xs font-extrabold text-sky-300 truncate">${escapeHtml(slot.label)}</div>
            <div class="flex gap-1.5 mt-1.5">
              <label class="admin-btn admin-btn-primary py-1.5 px-2.5 text-[11px] cursor-pointer shrink-0">
                <span>Upload Foto</span>
                <input type="file" accept="image/*" onchange="handlePhotoSlotFileUpload(event, '${slot.key}')" class="hidden">
              </label>
              <input type="text" id="pi-url-${slot.key}" value="${escapeHtml(url)}" placeholder="Atau tempel URL / Drive..."
                     oninput="onPhotoInspectorChange('${slot.key}')" class="admin-input py-1.5 text-[11px]">
            </div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2 pt-1 text-[10px] text-slate-300">
          <div>
            <label class="block font-bold">Ukuran: <span id="pi-zval-${slot.key}">${zoom}%</span></label>
            <input type="range" id="pi-zoom-${slot.key}" min="60" max="220" value="${zoom}"
                   oninput="onPhotoInspectorChange('${slot.key}')" class="w-full accent-sky-400">
          </div>
          <div>
            <label class="block font-bold">Posisi X: <span id="pi-xval-${slot.key}">${posX}%</span></label>
            <input type="range" id="pi-x-${slot.key}" min="0" max="100" value="${posX}"
                   oninput="onPhotoInspectorChange('${slot.key}')" class="w-full accent-sky-400">
          </div>
          <div>
            <label class="block font-bold">Posisi Y: <span id="pi-yval-${slot.key}">${posY}%</span></label>
            <input type="range" id="pi-y-${slot.key}" min="0" max="100" value="${posY}"
                   oninput="onPhotoInspectorChange('${slot.key}')" class="w-full accent-sky-400">
          </div>
        </div>
      </div>
    `;
  }).join('');
}

async function handlePhotoSlotFileUpload(e, key) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    const compressedUrl = await compressImageToSafeDataUrl(file, 540, 0.74);
    const urlInput = document.getElementById('pi-url-' + key);
    if (urlInput) urlInput.value = compressedUrl;
    onPhotoInspectorChange(key);
    showToast('Foto berhasil dimuat & disesuaikan untuk game!');
  } catch (err) {
    showToast('Gagal memproses file gambar.');
  }
}

async function handleSingleFileToConfig(e, key, maxDim = 180) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    const compressedUrl = await compressImageToSafeDataUrl(file, maxDim, 0.8);
    const inp = document.getElementById('cfg-' + key);
    if (inp) inp.value = compressedUrl;
    appConfig[key] = compressedUrl;
    preloadCustomCharacterSprites();
    showToast('Gambar berhasil diunggah!');
  } catch (err) {
    showToast('Gagal memproses gambar.');
  }
}

function onPhotoInspectorChange(key) {
  const urlVal = document.getElementById('pi-url-' + key)?.value.trim() || '';
  const zoomVal = document.getElementById('pi-zoom-' + key)?.value || '100';
  const xVal = document.getElementById('pi-x-' + key)?.value || '50';
  const yVal = document.getElementById('pi-y-' + key)?.value || '50';

  appConfig[key] = urlVal;
  appConfig[key + '_ZOOM'] = zoomVal;
  appConfig[key + '_X'] = xVal;
  appConfig[key + '_Y'] = yVal;

  const zSpan = document.getElementById('pi-zval-' + key);
  const xSpan = document.getElementById('pi-xval-' + key);
  const ySpan = document.getElementById('pi-yval-' + key);
  if (zSpan) zSpan.innerText = zoomVal + '%';
  if (xSpan) xSpan.innerText = xVal + '%';
  if (ySpan) ySpan.innerText = yVal + '%';

  const prevImg = document.getElementById('pi-prev-' + key);
  if (prevImg) {
    prevImg.src = normalizeDriveImageUrl(urlVal);
    prevImg.style.objectFit = 'cover';
    prevImg.style.objectPosition = xVal + '% ' + yVal + '%';
    prevImg.style.transformOrigin = xVal + '% ' + yVal + '%';
    prevImg.style.transform = 'scale(' + (Number(zoomVal) / 100) + ')';
  }

  applyConfigToDOM();
}

/* --- TAB 3: MANAJEMEN MULTI-TWIBBON --- */
function handleNewTwibbonFileSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 540;
      c.height = 960;
      const cctx = c.getContext('2d');
      cctx.drawImage(img, 0, 0, 540, 960);
      pendingNewTwibbonDataUrl = c.toDataURL('image/png');
      const lbl = document.getElementById('new-twibbon-file-label');
      if (lbl) lbl.innerText = file.name + ' (Siap Ditambahkan)';
      showToast('File PNG 9:16 siap ditambahkan!');
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function addNewTwibbonTemplate() {
  const nameInput = document.getElementById('new-twibbon-name');
  const urlInput = document.getElementById('new-twibbon-url');
  const nameVal = (nameInput?.value || '').trim() || ('Twibbon #' + (twibbonTemplates.length + 1));
  const rawUrl = pendingNewTwibbonDataUrl || (urlInput?.value || '').trim();

  if (!rawUrl) {
    showToast('Pilih file PNG atau tempel URL Twibbon terlebih dahulu!');
    return;
  }

  twibbonTemplates.unshift({
    id: 'twib-' + Date.now(),
    name: nameVal,
    url: rawUrl
  });
  selectedTwibbonIdx = 0;
  pendingNewTwibbonDataUrl = '';
  if (nameInput) nameInput.value = '';
  if (urlInput) urlInput.value = '';
  const lbl = document.getElementById('new-twibbon-file-label');
  if (lbl) lbl.innerText = 'Pilih File PNG dari Perangkat';

  syncTwibbonTemplatesToConfig();
  renderAdminTwibbonList();
  showToast('Template Twibbon baru ditambahkan & dijadikan utama!');
}

function setDefaultTwibbonTemplate(idx) {
  if (idx <= 0 || idx >= twibbonTemplates.length) return;
  const [picked] = twibbonTemplates.splice(idx, 1);
  twibbonTemplates.unshift(picked);
  selectedTwibbonIdx = 0;
  syncTwibbonTemplatesToConfig();
  renderAdminTwibbonList();
  showToast('Template Twibbon utama diperbarui!');
}

function deleteTwibbonTemplate(idx) {
  twibbonTemplates.splice(idx, 1);
  selectedTwibbonIdx = 0;
  syncTwibbonTemplatesToConfig();
  renderAdminTwibbonList();
  showToast('Template Twibbon dihapus.');
}

function syncTwibbonTemplatesToConfig() {
  appConfig.TWIBBON_LIST_JSON = JSON.stringify(twibbonTemplates);
  appConfig.TWIBBON_URL = twibbonTemplates[0]?.url || '';
  saveLocalCachedConfig();
}

function renderAdminTwibbonList() {
  const wrap = document.getElementById('admin-twibbon-list');
  if (!wrap) return;
  if (twibbonTemplates.length === 0) {
    wrap.innerHTML = '<div class="text-xs text-slate-400 py-3 text-center">Belum ada template Twibbon kustom. Tambahkan di atas!</div>';
    return;
  }
  wrap.innerHTML = twibbonTemplates.map((tpl, idx) => {
    const isMain = idx === 0;
    return `
      <div class="twibbon-tpl-card ${isMain ? 'is-default' : ''}">
        <div class="flex items-center gap-3 min-w-0">
          <div class="twibbon-mini-thumb">
            <img src="${escapeHtml(normalizeDriveImageUrl(tpl.url))}" alt="${escapeHtml(tpl.name)}">
          </div>
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-white truncate">${escapeHtml(tpl.name)}</div>
            <div class="text-[10px] ${isMain ? 'text-emerald-400 font-bold' : 'text-slate-400'}">
              ${isMain ? 'Aktif Utama (Muncul Pertama)' : 'Template Cadangan #' + (idx + 1)}
            </div>
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          ${!isMain ? `<button type="button" onclick="setDefaultTwibbonTemplate(${idx})" class="admin-btn admin-btn-gold py-1 px-2.5 text-[11px]">Jadikan Utama</button>` : ''}
          <button type="button" onclick="deleteTwibbonTemplate(${idx})" class="admin-btn admin-btn-danger py-1 px-2.5 text-[11px]">Hapus</button>
        </div>
      </div>
    `;
  }).join('');
}

/* --- SIMPAN SELURUH PENGATURAN ADMIN --- */
async function saveAdminConfig() {
  const inputs = document.querySelectorAll('[id^="cfg-"]');
  const updates = {};
  inputs.forEach(inp => {
    const key = inp.id.replace('cfg-', '');
    if (key === 'COUNTDOWN_PICKER') return;
    const val = inp.value;
    appConfig[key] = val;
    updates[key] = val;
  });

  PHOTO_SLOTS.forEach(slot => {
    updates[slot.key] = appConfig[slot.key] || '';
    updates[slot.key + '_ZOOM'] = appConfig[slot.key + '_ZOOM'] || '100';
    updates[slot.key + '_X'] = appConfig[slot.key + '_X'] || '50';
    updates[slot.key + '_Y'] = appConfig[slot.key + '_Y'] || '50';
  });

  updates.TWIBBON_LIST_JSON = appConfig.TWIBBON_LIST_JSON || '[]';
  updates.TWIBBON_URL = appConfig.TWIBBON_URL || '';

  saveLocalCachedConfig();
  applyConfigToDOM();
  showToast('Menyimpan pengaturan ke database...');

  const res = await apiPost({
    action: 'saveConfig',
    pin: adminPinVerified,
    updates
  });

  if (res && res.success) {
    if (updates.ADMIN_PIN) adminPinVerified = updates.ADMIN_PIN;
    showToast(res.message || 'Seluruh perubahan tersimpan permanen!');
  } else {
    showToast('Tersimpan di perangkat lokal!');
  }
}

/* --- LIVE INLINE VISUAL EDITOR + FLOATING TOOLBAR --- */
function toggleInlineVisualEditor() {
  isInlineEditMode = !isInlineEditMode;
  const toolbar = document.getElementById('inline-edit-toolbar');
  const editableEls = document.querySelectorAll('[data-editable-key]');

  if (isInlineEditMode) {
    inlineEditSnapshot = {};
    editableEls.forEach(el => {
      const key = el.getAttribute('data-editable-key');
      inlineEditSnapshot[key] = el.innerText;
      el.setAttribute('contenteditable', 'true');
    });
    document.body.classList.add('inline-edit-active');
    if (toolbar) toolbar.classList.remove('hidden');
    closeAdminModal();
    switchToFastMode('underground-invitation');
  } else {
    cancelInlineVisualEditor();
  }
}

function cancelInlineVisualEditor() {
  const editableEls = document.querySelectorAll('[data-editable-key]');
  editableEls.forEach(el => {
    const key = el.getAttribute('data-editable-key');
    if (inlineEditSnapshot[key] !== undefined) {
      el.innerText = inlineEditSnapshot[key];
    }
    el.removeAttribute('contenteditable');
  });
  isInlineEditMode = false;
  document.body.classList.remove('inline-edit-active');
  const toolbar = document.getElementById('inline-edit-toolbar');
  if (toolbar) toolbar.classList.add('hidden');
  showToast('Perubahan visual dibatalkan');
}

async function saveAndExitInlineEditor() {
  const editableEls = document.querySelectorAll('[data-editable-key]');
  const updates = {};
  editableEls.forEach(el => {
    const key = el.getAttribute('data-editable-key');
    const newVal = el.innerText.trim();
    appConfig[key] = newVal;
    updates[key] = newVal;
    el.removeAttribute('contenteditable');
  });

  isInlineEditMode = false;
  document.body.classList.remove('inline-edit-active');
  const toolbar = document.getElementById('inline-edit-toolbar');
  if (toolbar) toolbar.classList.add('hidden');

  saveLocalCachedConfig();
  applyConfigToDOM();
  showToast('Menyimpan hasil Edit Visual ke database...');

  const res = await apiPost({
    action: 'saveConfig',
    pin: adminPinVerified,
    updates
  });
  showToast(res && res.success ? 'Teks visual tersimpan ke database!' : 'Tersimpan di perangkat lokal!');
}

/* --- TAB 4: TAMU SATUAN, TEMPLATE EXCEL (.XLSX) & IMPOR PER SEL --- */
async function fetchAdminGuests() {
  const res = await apiGet('guests');
  if (res && res.success && Array.isArray(res.guests)) {
    adminGuestsCache = res.guests;
  } else if (adminGuestsCache.length === 0) {
    adminGuestsCache = [
      { id: 'GUEST-0001', nama: 'Tamu Kehormatan', wa: '6281234567890', sesi: 'all', status: 'Belum Hadir' },
      { id: 'GUEST-0002', nama: 'Budi Santoso', wa: '6281298765432', sesi: '1', status: 'Belum Hadir' }
    ];
  }
  renderAdminGuestsList();
}

function renderAdminGuestsList() {
  const wrap = document.getElementById('admin-guests-list');
  if (!wrap) return;
  const q = (document.getElementById('admin-guest-search')?.value || '').toLowerCase();
  const filtered = adminGuestsCache.filter(g =>
    (g.nama || '').toLowerCase().includes(q) ||
    (g.wa || '').toLowerCase().includes(q) ||
    (g.id || '').toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    wrap.innerHTML = '<div class="text-xs text-slate-400 text-center py-3">Tidak ada data tamu ditemukan.</div>';
    return;
  }

  wrap.innerHTML = filtered.map((g, idx) => {
    const badge = g.status === 'Hadir'
      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
      : 'bg-slate-800 text-slate-300 border-slate-600';
    return `
      <div class="bg-slate-900 border border-slate-700 p-2.5 rounded-xl flex items-center justify-between gap-2 text-xs">
        <div class="min-w-0">
          <div class="font-extrabold text-white truncate">${escapeHtml(g.nama)} <span class="text-sky-400">(${escapeHtml(g.id)})</span></div>
          <div class="text-[11px] text-slate-400">WA: ${escapeHtml(g.wa || '-')} • Sesi: ${escapeHtml(g.sesi || 'all')}</div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <span class="px-2 py-0.5 rounded border text-[10px] font-bold ${badge}">${escapeHtml(g.status)}</span>
          <button type="button" onclick="copyGuestInviteLink(${idx})" class="admin-btn admin-btn-ghost py-1 px-2 text-[11px]">Salin Link</button>
          <button type="button" onclick="sendGuestWhatsapp(${idx})" class="admin-btn admin-btn-success py-1 px-2.5 text-[11px]">Kirim WA</button>
        </div>
      </div>
    `;
  }).join('');
}

function filterAdminGuests() {
  renderAdminGuestsList();
}

function buildPersonalInviteUrl(g) {
  const baseUrl = window.location.origin + window.location.pathname;
  return baseUrl + '?to=' + encodeURIComponent(g.nama) + '&sesi=' + encodeURIComponent(g.sesi || 'all') + '&guest=' + encodeURIComponent(g.id || 'GUEST-0001');
}

function copyGuestInviteLink(idx) {
  const g = adminGuestsCache[idx];
  if (!g) return;
  copyPlainText(buildPersonalInviteUrl(g), 'Link undangan ' + g.nama);
}

async function addSingleGuest() {
  const nama = document.getElementById('single-guest-name').value.trim();
  const wa = document.getElementById('single-guest-wa').value.trim().replace(/[^0-9]/g, '');
  const sesi = document.getElementById('single-guest-sesi').value;
  if (!nama) {
    showToast('Nama tamu wajib diisi');
    return;
  }

  const newGuest = {
    id: 'GUEST-' + String(adminGuestsCache.length + 1).padStart(4, '0'),
    nama,
    wa,
    sesi,
    status: 'Belum Hadir'
  };
  adminGuestsCache.unshift(newGuest);
  renderAdminGuestsList();
  document.getElementById('single-guest-name').value = '';
  document.getElementById('single-guest-wa').value = '';
  showToast('Tamu ' + nama + ' ditambahkan!');

  const res = await apiPost({
    action: 'importGuests',
    pin: adminPinVerified,
    guests: [{ nama, wa, sesi }]
  });
  if (res && res.success && Array.isArray(res.guests)) {
    adminGuestsCache = res.guests;
    renderAdminGuestsList();
  }
}

/**
 * UNDUH TEMPLATE EXCEL ASLI (.XLSX) DENGAN KOLOM TERPISAH PER SEL
 */
function downloadGuestExcelTemplate() {
  if (typeof window.XLSX === 'undefined') {
    showToast('Library Excel sedang dimuat, silakan coba beberapa detik lagi.');
    return;
  }

  const rows = [
    ['Nama_Tamu', 'No_WA', 'Sesi_Undangan'],
    ['Budi Santoso', '6281234567890', 'all'],
    ['Siti Aminah & Keluarga', '6281398765432', '1'],
    ['Raka Wijaya', '6285711223344', '2']
  ];

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!cols'] = [{ wch: 30 }, { wch: 20 }, { wch: 18 }];
  XLSX.utils.book_append_sheet(wb, ws, 'Daftar_Tamu');
  XLSX.writeFile(wb, 'Template_Import_Tamu_Aurum.xlsx');
  showToast('Template Excel (.xlsx) berhasil diunduh!');
}

/**
 * IMPOR FILE EXCEL (.XLSX / .XLS) — MEMBACA TIAP SEL PER KOLOM SECARA OTOMATIS
 */
async function handleGuestExcelImport(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  if (typeof window.XLSX === 'undefined') {
    showToast('Library Excel belum siap, coba muat ulang halaman.');
    return;
  }

  try {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    const matrix = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });

    const parsed = [];
    for (let r = 0; r < matrix.length; r++) {
      const row = matrix[r];
      if (!row || row.length === 0) continue;
      const cellNama = String(row[0] || '').trim();
      const cellWa = String(row[1] || '').replace(/[^0-9]/g, '');
      const cellSesi = String(row[2] || 'all').trim().toLowerCase() || 'all';

      // Lewati baris header
      if (r === 0 && (cellNama.toLowerCase().includes('nama') || cellNama.toLowerCase() === 'guest')) {
        continue;
      }
      if (!cellNama) continue;
      parsed.push({
        nama: cellNama,
        wa: cellWa,
        sesi: ['1', '2', 'all'].includes(cellSesi) ? cellSesi : 'all'
      });
    }

    e.target.value = '';
    if (parsed.length === 0) {
      showToast('Tidak ada baris data tamu yang terbaca di file Excel.');
      return;
    }

    parsed.forEach((p, idx) => {
      adminGuestsCache.push({
        id: 'GUEST-' + String(adminGuestsCache.length + idx + 1).padStart(4, '0'),
        nama: p.nama,
        wa: p.wa,
        sesi: p.sesi,
        status: 'Belum Hadir'
      });
    });
    renderAdminGuestsList();
    showToast('Mengimpor ' + parsed.length + ' tamu dari Excel...');

    const res = await apiPost({
      action: 'importGuests',
      pin: adminPinVerified,
      guests: parsed
    });
    if (res && res.success && Array.isArray(res.guests)) {
      adminGuestsCache = res.guests;
      renderAdminGuestsList();
      showToast(res.message);
    }
  } catch (err) {
    showToast('Gagal membaca file Excel. Pastikan format file adalah .xlsx atau .xls');
  }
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
    showToast('Aman! Tidak ditemukan nomor WhatsApp ganda.');
  } else {
    showToast('Ditemukan ' + dups.length + ' nomor WA ganda: ' + dups.slice(0, 2).join(', '));
  }
}

function sendGuestWhatsapp(idx) {
  const g = adminGuestsCache[idx];
  if (!g) return;
  const tpl = document.getElementById('wa-template-text')?.value || DEFAULT_WA_TEMPLATE;
  const personalUrl = buildPersonalInviteUrl(g);
  const coupleName = appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME;

  const msg = tpl
    .replace(/\{nama_tamu\}/g, g.nama)
    .replace(/\{nama_mempelai\}/g, coupleName)
    .replace(/\{link_undangan\}/g, personalUrl);

  const phone = String(g.wa || '').replace(/[^0-9]/g, '');
  const waUrl = phone
    ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg)
    : 'https://api.whatsapp.com/send?text=' + encodeURIComponent(msg);
  window.open(waUrl, '_blank');
}

/* --- TAB 5: QR SCANNER RESEPSIONIS + UNDO & MODERASI UCAPAN --- */
let qrScannerStream = null;
let qrScanLoopActive = false;
let lastScannedCode = '';
let lastScannedTime = 0;

async function startQrScanner() {
  stopQrScanner();
  const video = document.getElementById('qr-scanner-video');
  try {
    qrScannerStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
      audio: false
    });
    video.srcObject = qrScannerStream;
    await video.play();
    qrScanLoopActive = true;
    tickQrScanFrame();
    showToast('Kamera scanner resepsionis aktif!');
  } catch (err) {
    showToast('Kamera tidak tersedia. Gunakan input ID Tamu manual.');
  }
}

function stopQrScanner() {
  qrScanLoopActive = false;
  if (qrScannerStream) {
    qrScannerStream.getTracks().forEach(t => t.stop());
    qrScannerStream = null;
  }
}

function tickQrScanFrame() {
  if (!qrScanLoopActive) return;
  const video = document.getElementById('qr-scanner-video');
  const scCanvas = document.getElementById('qr-scanner-canvas');
  if (video.readyState === video.HAVE_ENOUGH_DATA && typeof window.jsQR === 'function') {
    scCanvas.width = video.videoWidth;
    scCanvas.height = video.videoHeight;
    const sctx = scCanvas.getContext('2d');
    sctx.drawImage(video, 0, 0, scCanvas.width, scCanvas.height);
    const imgData = sctx.getImageData(0, 0, scCanvas.width, scCanvas.height);
    const code = window.jsQR(imgData.data, imgData.width, imgData.height);

    if (code && code.data) {
      const now = Date.now();
      if (code.data !== lastScannedCode || now - lastScannedTime > 4000) {
        lastScannedCode = code.data;
        lastScannedTime = now;
        processGuestCheckIn(code.data);
      }
    }
  }
  requestAnimationFrame(tickQrScanFrame);
}

async function processGuestCheckIn(rawId) {
  const cleanId = String(rawId || '').trim().toUpperCase();
  if (!cleanId) return;

  const resBox = document.getElementById('qr-scan-result');
  resBox.classList.remove('hidden');
  resBox.innerText = 'Memeriksa ID: ' + cleanId + '...';

  const res = await apiPost({
    action: 'checkInGuest',
    guestId: cleanId,
    petugas: 'Admin Studio'
  });

  if (res && res.success) {
    if (res.alreadyCheckedIn) {
      SoundFX.scanWarn();
      resBox.innerText = res.message;
    } else {
      SoundFX.scanOk();
      resBox.innerText = res.message + ' (' + res.waktu + ')';
      checkinLogHistory.unshift({ id: cleanId, nama: res.nama, waktu: res.waktu });
      renderCheckinLog();
    }
  } else {
    SoundFX.scanWarn();
    resBox.innerText = (res && res.message) ? res.message : 'ID Tamu ' + cleanId + ' dicatat lokal.';
  }
}

function renderCheckinLog() {
  const wrap = document.getElementById('checkin-live-log');
  if (!wrap) return;
  wrap.innerHTML = checkinLogHistory.map(item => `
    <div class="bg-slate-900 border border-slate-700 p-2 rounded-xl flex items-center justify-between text-xs">
      <span><strong>${escapeHtml(item.nama)}</strong> (${escapeHtml(item.id)}) • ${escapeHtml(item.waktu)}</span>
      <button type="button" onclick="undoGuestCheckIn('${escapeHtml(item.id)}')" class="admin-btn admin-btn-danger py-1 px-2 text-[10px]">Batalkan</button>
    </div>
  `).join('');
}

async function undoGuestCheckIn(guestId) {
  const res = await apiPost({ action: 'undoCheckIn', pin: adminPinVerified, guestId });
  if (res && res.success) {
    checkinLogHistory = checkinLogHistory.filter(i => i.id !== guestId);
    renderCheckinLog();
    showToast(res.message);
  }
}

function renderAdminWishesModeration() {
  const wrap = document.getElementById('admin-wishes-list');
  if (!wrap) return;
  if (allLoadedWishes.length === 0) {
    wrap.innerHTML = '<div class="text-xs text-slate-400 text-center py-3">Belum ada ucapan yang masuk.</div>';
    return;
  }
  wrap.innerHTML = allLoadedWishes.map((w, idx) => `
    <div class="bg-slate-900 border border-slate-700 p-2.5 rounded-xl flex items-start justify-between gap-2 text-xs">
      <div class="min-w-0">
        <div class="font-extrabold text-white">${escapeHtml(w.nama)} <span class="text-emerald-400 text-[10px]">(${escapeHtml(w.kehadiran)})</span></div>
        <p class="text-[11px] text-slate-300 mt-0.5 break-words">${escapeHtml(w.ucapan)}</p>
      </div>
      <button type="button" onclick="deleteWishFromAdmin(${idx})" class="admin-btn admin-btn-danger py-1 px-2.5 text-[10px] shrink-0">Hapus</button>
    </div>
  `).join('');
}

async function deleteWishFromAdmin(idx) {
  const target = allLoadedWishes[idx];
  if (!target) return;
  allLoadedWishes.splice(idx, 1);
  totalWishesCount = Math.max(0, totalWishesCount - 1);
  renderPublicWishesList();
  renderAdminWishesModeration();
  showToast('Ucapan dihapus.');

  if (target.id) {
    await apiPost({ action: 'deleteWish', pin: adminPinVerified, wishId: target.id });
  }
}

/* --- TAB 6: STATISTIK, EKSPOR EXCEL/PDF, HAPUS DEMO & RESET DATABASE --- */
function refreshAdminStats() {
  const totalG = adminGuestsCache.length;
  const hadirRsvp = allLoadedWishes.filter(w => w.kehadiran === 'Hadir').length;
  const checkedIn = adminGuestsCache.filter(g => g.status === 'Hadir').length;
  const topScore = leaderboardItems[0]?.totalSkor || 0;

  document.getElementById('stat-total-guests').innerText = totalG;
  document.getElementById('stat-rsvp-hadir').innerText = hadirRsvp;
  document.getElementById('stat-checked-in').innerText = checkedIn;
  document.getElementById('stat-top-score').innerText = topScore;
}

function exportReportExcel() {
  if (typeof window.XLSX !== 'undefined') {
    const wb = XLSX.utils.book_new();
    const rsvpSheetData = [['Nama Tamu', 'Kehadiran', 'Jumlah Pax', 'Ucapan & Doa', 'Waktu']];
    allLoadedWishes.forEach(w => {
      rsvpSheetData.push([w.nama, w.kehadiran, w.pax || '1', w.ucapan, w.timestamp || '']);
    });
    const ws1 = XLSX.utils.aoa_to_sheet(rsvpSheetData);
    XLSX.utils.book_append_sheet(wb, ws1, 'RSVP_Ucapan');

    const guestSheetData = [['ID Tamu', 'Nama Tamu', 'No WA', 'Sesi', 'Status Kehadiran']];
    adminGuestsCache.forEach(g => {
      guestSheetData.push([g.id, g.nama, g.wa || '', g.sesi || 'all', g.status || 'Belum Hadir']);
    });
    const ws2 = XLSX.utils.aoa_to_sheet(guestSheetData);
    XLSX.utils.book_append_sheet(wb, ws2, 'Daftar_Tamu');

    XLSX.writeFile(wb, 'Laporan_Pernikahan_' + appConfig.GROOM_SHORT_NAME + '_' + appConfig.BRIDE_SHORT_NAME + '.xlsx');
    showToast('Laporan Excel (.xlsx) berhasil diunduh!');
    return;
  }

  let table = '<table border="1"><tr><th>Nama</th><th>Kehadiran</th><th>Pax</th><th>Ucapan</th></tr>';
  allLoadedWishes.forEach(w => {
    table += `<tr><td>${escapeHtml(w.nama)}</td><td>${escapeHtml(w.kehadiran)}</td><td>${escapeHtml(w.pax)}</td><td>${escapeHtml(w.ucapan)}</td></tr>`;
  });
  table += '</table>';
  const blob = new Blob([table], { type: 'application/vnd.ms-excel' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Laporan_Pernikahan.xls';
  a.click();
  showToast('Laporan Excel berhasil diunduh!');
}

function exportReportPdf() {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showToast('Library PDF sedang dimuat, coba sesaat lagi.');
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'landscape' });
  doc.setFontSize(14);
  doc.text('Laporan RSVP & Ucapan - ' + appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME, 14, 16);

  const bodyRows = allLoadedWishes.map(w => [w.nama, w.kehadiran, w.pax || '1', w.ucapan]);
  if (typeof doc.autoTable === 'function') {
    doc.autoTable({
      startY: 22,
      head: [['Nama Tamu', 'Status', 'Pax', 'Ucapan & Doa']],
      body: bodyRows
    });
  }
  doc.save('Laporan_Pernikahan_' + appConfig.GROOM_SHORT_NAME + '_' + appConfig.BRIDE_SHORT_NAME + '.pdf');
  showToast('Laporan PDF Landscape berhasil diunduh!');
}

async function clearDemoRows() {
  showToast('Membersihkan data demo bawaan...');
  const res = await apiPost({ action: 'clearDemoData', pin: adminPinVerified });
  if (res && res.success) {
    showToast(res.message);
    loadInitialAppData();
    fetchAdminGuests();
  } else {
    showToast('Data demo dibersihkan.');
  }
}

async function executeFullDatabaseReset() {
  const confirmVal = (document.getElementById('reset-confirm-input')?.value || '').trim().toUpperCase();
  if (confirmVal !== 'HAPUS') {
    showToast('Ketik kata HAPUS secara tepat untuk konfirmasi reset.');
    return;
  }

  showToast('Mereset data database...');
  const res = await apiPost({ action: 'resetDatabase', pin: adminPinVerified });
  if (res && res.success) {
    allLoadedWishes = [];
    totalWishesCount = 0;
    leaderboardItems = [];
    adminGuestsCache = [];
    document.getElementById('reset-confirm-input').value = '';
    renderPublicWishesList();
    renderLeaderboardList();
    renderAdminGuestsList();
    refreshAdminStats();
    showToast(res.message);
  } else {
    showToast('Gagal mereset database. Periksa koneksi backend.');
  }
}

/* ============================================================================
   14. UTILITAS CLIPBOARD, SHARE, TOAST & PARAMETER URL
   ============================================================================ */
function copyTextFromEl(elId, label) {
  const txt = document.getElementById(elId)?.innerText || '';
  copyPlainText(txt, label);
}

function copyPlainText(text, label) {
  const temp = document.createElement('textarea');
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
  SoundFX.coin();
  showToast(label + ' berhasil disalin!');
}

function shareInvitationLink() {
  const shareUrl = window.location.href;
  const shareTitle = 'The Wedding of ' + appConfig.GROOM_SHORT_NAME + ' & ' + appConfig.BRIDE_SHORT_NAME;
  if (navigator.share) {
    navigator.share({ title: shareTitle, text: 'Undangan Pernikahan Digital', url: shareUrl }).catch(() => {});
  } else {
    copyPlainText(shareUrl, 'Tautan undangan');
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast-banner');
  if (!el) return;
  el.innerText = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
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

function parseBrowserUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const toVal = params.get('to');
  const sesiVal = params.get('sesi');
  const guestVal = params.get('guest');
  const adminVal = params.get('admin');

  if (toVal) {
    guestParams.nama = decodeURIComponent(toVal.replace(/\+/g, ' '));
    document.getElementById('cover-guest-name').innerText = guestParams.nama;
    document.getElementById('vip-guest-name').innerText = guestParams.nama;
    const rsvpInput = document.getElementById('rsvp-input-name');
    if (rsvpInput) rsvpInput.value = guestParams.nama;
  }

  if (sesiVal) {
    guestParams.sesi = sesiVal;
    const badge = document.getElementById('cover-session-badge');
    if (badge) {
      badge.classList.remove('hidden');
      badge.innerText = sesiVal === '1' ? 'Khusus Sesi 1 (Akad)' : sesiVal === '2' ? 'Khusus Sesi 2 (Resepsi)' : 'Semua Sesi Acara';
    }
    if (sesiVal === '1') {
      const c2 = document.getElementById('card-resepsi');
      if (c2) c2.classList.add('hidden');
    } else if (sesiVal === '2') {
      const c1 = document.getElementById('card-akad');
      if (c1) c1.classList.add('hidden');
    }
  }

  if (guestVal) {
    guestParams.guestId = guestVal;
    document.getElementById('vip-guest-id').innerText = 'ID: ' + guestVal;
    document.getElementById('vip-qr-img').src = 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' + encodeURIComponent(guestVal);
  }

  if (adminVal === '1') {
    guestParams.isAdminUrl = true;
    setTimeout(() => openAdminGate(), 350);
  }
}

/* ============================================================================
   15. EVENT BINDING KONTROL SENTUH MOBILE, KEYBOARD & INISIALISASI HALAMAN
   ============================================================================ */
function bindConsoleButton(btnId, keyName) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  const onDown = (e) => {
    e.preventDefault();
    SoundFX.init();
    inputKeys[keyName] = true;
    btn.classList.add('pressed');
  };
  const onUp = (e) => {
    e.preventDefault();
    inputKeys[keyName] = false;
    btn.classList.remove('pressed');
  };
  btn.addEventListener('touchstart', onDown, { passive: false });
  btn.addEventListener('touchend', onUp, { passive: false });
  btn.addEventListener('touchcancel', onUp, { passive: false });
  btn.addEventListener('mousedown', onDown);
  btn.addEventListener('mouseup', onUp);
  btn.addEventListener('mouseleave', onUp);
}

window.onload = function() {
  parseBrowserUrlParams();
  initLevelEntities();
  startCountdownTimer();
  loadInitialAppData();

  document.getElementById('btn-press-start')?.addEventListener('click', enterGameArena);
  document.getElementById('btn-fast-mode')?.addEventListener('click', () => {
    SoundFX.init();
    SoundFX.coin();
    playMusicIfConfigured();
    switchToFastMode('underground-invitation');
  });

  document.getElementById('btn-game-sound')?.addEventListener('click', toggleMusicPlayback);
  document.getElementById('btn-game-pause')?.addEventListener('click', () => {
    gameState.paused = true;
    const brief = document.getElementById('mission-briefing-overlay');
    if (brief) {
      brief.classList.remove('hidden');
      brief.classList.add('flex');
    }
  });

  bindConsoleButton('btn-left', 'left');
  bindConsoleButton('btn-right', 'right');
  bindConsoleButton('btn-down', 'down');
  bindConsoleButton('btn-jump', 'up');

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') inputKeys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') inputKeys.right = true;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') inputKeys.down = true;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') inputKeys.up = true;
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') inputKeys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') inputKeys.right = false;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') inputKeys.down = false;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') inputKeys.up = false;
  });

  resizeGameCanvas();
  mainGameLoop();
};
