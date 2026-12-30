import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ---------------------------------------------------------
// CULTURAL DATA (3 TABS PER EXHIBIT)
// ---------------------------------------------------------
const EXHIBITS = {
  joglo: {
    kicker: 'Rumah Adat Keraton',
    title: 'Bangsal Kencono (Pendopo Joglo)',
    subtitle: 'Bangsal Kencono',
    tts: 'Bangsal Kencono adalah pendopo agung paling sakral di Keraton Ngayogyakarta Hadiningrat. Ditopang empat tiang utama Saka Guru dari kayu jati berukir prada emas, dua belas tiang hijau ijo gadhung, serta atap brunjung menjulang yang melambangkan Manunggaling Kawula Gusti.',
    sejarah: 'Bangsal Kencono merupakan pendopo utama paling sakral di kompleks Kedhaton Keraton Yogyakarta sejak masa Sri Sultan Hamengkubuwono I (1755). Bangsal ini menjadi tempat upacara kenegaraan agung seperti penobatan Sultan (Jumenengan), penyambutan tamu kehormatan, serta pagelaran tari pusaka Bedhaya.',
    filosofi: 'Bentuk atap Brunjung yang curam menjulang ke satu titik melambangkan hubungan vertikal manusia dengan Sang Pencipta (Manunggaling Kawula Gusti), sedangkan empat Saka Guru melambangkan empat unsur alam dan keseimbangan semesta.',
    struktur: [
      '<strong>Atap Brunjung &amp; Mustaka:</strong> Puncak atap limas curam bergenteng terakota dengan mahkota emas (mustaka) dan bubungan berhias.',
      '<strong>Saka Guru &amp; Tumpangsari:</strong> 4 tiang jati utama menopang langit-langit bertingkat berukir warna merah-hijau-emas (prada).',
      '<strong>Tiang Ijo Gadhung &amp; Umpak:</strong> 12 tiang keliling berwarna hijau khas Keraton bertumpu pada umpak batu hitam beraksen emas.'
    ],
    fakta: [
      'Lantai batur marmer putih-abu dibuat bertingkat lebih tinggi sebagai tanda kesakralan ruang utama.',
      'Lampu gantung klasik (Lampu Robyong) di tengah pendopo melambangkan pencerahan dan kewibawaan Sultan.',
      'Struktur kayu tradisional Joglo dirancang fleksibel dengan sambungan pasak sehingga tahan terhadap guncangan gempa.'
    ],
    hotspots: [
      { label: 'Atap Brunjung', pos: [4.6, 5.2, 4.6], target: [0, 3.6, 0] },
      { label: 'Saka Guru & Tumpangsari', pos: [2.8, 2.2, 2.8], target: [0, 2.2, 0] },
      { label: 'Tiang Hijau & Umpak', pos: [4.2, 1.3, 4.2], target: [0, 0.7, 0] }
    ]
  },
  surjan: {
    kicker: 'Pakaian Adat Khas Jogja',
    title: 'Surjan Lurik, Jarik & Blangkon',
    subtitle: 'Surjan & Blangkon',
    tts: 'Surjan Lurik adalah busana adat pria khas Yogyakarta ciptaan Sunan Kalijaga. Dipadukan dengan kain Jarik Batik Parang berlipat wiru, stagen kamus timang, Keris Branggah di belakang pinggang, serta Blangkon Ngayogyakarta dengan tonjolan khas Mondolan.',
    sejarah: 'Surjan diciptakan oleh Sunan Kalijaga sebagai busana dakwah dan tata krama Jawa yang kemudian menjadi pakaian resmi di lingkungan Keraton Yogyakarta. Dipadukan dengan kain Jarik Batik Parang, Keris gaya Yogyakarta, dan Blangkon khas Mataram.',
    filosofi: 'Surjan berasal dari kata "Sura Ing Janma" yang berarti pelita penerang bagi manusia. Enam kancing di bagian kerah melambangkan Rukun Iman, sedangkan tonjolan Mondolan di belakang Blangkon melambangkan kebijaksanaan menyimpan rahasia.',
    struktur: [
      '<strong>Blangkon Mondolan:</strong> Penutup kepala batik dengan lipatan depan (wiron) dan tonjolan bulat khas Yogyakarta di bagian belakang.',
      '<strong>Baju Surjan Lurik:</strong> Lengan panjang berkerah tegak dengan tenun lurik bergaris cokelat-hitam-emas serta 6 kancing simbolis.',
      '<strong>Jarik Parang &amp; Keris Branggah:</strong> Kain batik berlipat wiru, ikat pinggang stagen-timang emas, dan keris terselip miring di belakang.'
    ],
    fakta: [
      'Dahulu, motif Batik Parang Barong hanya boleh dikenakan oleh Sultan dan kerabat dekat Keraton (Batik Larangan).',
      'Keris gaya Yogyakarta memiliki bentuk warangka Branggah (menyerupai perahu) yang gagah dan elegan.',
      'Pemakaian keris di belakang pinggang melambangkan sifat ksatria yang mengutamakan kedamaian sebelum mengangkat senjata.'
    ],
    hotspots: [
      { label: 'Blangkon Mondolan', pos: [-1.6, 3.3, -1.7], target: [0, 3.0, 0] },
      { label: 'Baju Surjan Lurik', pos: [0.3, 2.2, 2.6], target: [0, 2.05, 0] },
      { label: 'Jarik & Keris Branggah', pos: [-1.6, 1.7, -2.2], target: [0, 1.45, -0.3] }
    ]
  },
  gamelan: {
    kicker: 'Alat Musik Tradisional',
    title: 'Gamelan Ageng Keraton',
    subtitle: 'Gamelan Ageng',
    tts: 'Gamelan Ageng adalah ansambel musik perunggu sakral Keraton Yogyakarta, terdiri dari Gong Ageng, Kempul, Saron Demung, Bonang Barung, dan Kendhang. Anda dapat menekan tombol di layar untuk membunyikan tiap instrumen atau memainkan gending demo.',
    sejarah: 'Gamelan merupakan pusaka budaya sakral di Keraton Yogyakarta, seperti Kanjeng Kyai Guntur Madu dan Kanjeng Kyai Nagawilaga yang ditabuh saat upacara Sekaten dan Garebeg. Setiap instrumen dibuat dari perunggu tempaan berkualitas tinggi.',
    filosofi: 'Harmoni Gamelan mencerminkan ajaran hidup rukun dan saling melengkapi (Memayu Hayuning Bawana). Gaung panjang Gong Ageng melambangkan ketenangan batin, sedangkan Kendhang menjadi pemimpin irama kebersamaan.',
    struktur: [
      '<strong>Gong Ageng &amp; Gayor Ukir:</strong> Piringan perunggu besar berbenjolan (pencu) tergantung dengan tali pluntur pada palang ukir merah-hijau-emas.',
      '<strong>Saron Demung:</strong> Wadah kayu ukir (rancakan) hijau-emas dengan 7 bilah perunggu (wilahan) pembawa melodi balungan.',
      '<strong>Bonang Barung &amp; Kendhang:</strong> Dua baris pencon perunggu berkilau dan gendang dua sisi di atas penyangga plangkan.'
    ],
    fakta: [
      'Suara Gong Ageng asli memiliki fenomena akustik bernama "ombak", yaitu getaran naik-turun yang menenangkan.',
      'Gamelan Jawa memiliki dua sistem tangga nada utama: Laras Slendro (5 nada) dan Laras Pelog (7 nada).',
      'Saat memasuki ruangan gamelan pusaka, abdi dalem pantang melangkahi instrumen sebagai bentuk penghormatan.'
    ],
    hotspots: [
      { label: 'Gong Ageng & Gayor', pos: [0.4, 2.2, 3.8], target: [-0.4, 1.7, -0.5] },
      { label: 'Bilah Saron Demung', pos: [1.8, 1.6, 2.8], target: [-0.6, 0.55, 0.9] },
      { label: 'Bonang & Kendhang', pos: [2.8, 1.7, 2.5], target: [1.0, 0.65, 0.9] }
    ]
  }
};

// ---------------------------------------------------------
// GLOBAL STATE & ANIMATION STATE
// ---------------------------------------------------------
let currentExhibit = 'joglo';
let currentTab = 'sejarah';
let isARMode = false;
let isDrawerOpen = false;
let isPageVisible = true;
let arStream = null;
let gendingInterval = null;
let isSpeaking = false;
let qrResizeTimer = null;

let scene, camera, renderer, controls, pmremGenerator;
let exhibitGroup = null;
let customGLBGroup = null;
let arReticle = null;
let contactShadow = null;
let animatedParts = { gong: null, saronKeys: [], bonangPots: [], kendhang: null };

const animState = {
  gongRotX: 0,
  saronOffsets: new Array(7).fill(0),
  bonangOffsets: new Array(10).fill(0),
  kendhangScale: 1
};

let camLerpActive = false;
const camTargetPos = new THREE.Vector3();
const camTargetLook = new THREE.Vector3();

// ---------------------------------------------------------
// MEMORY OPTIMIZATION: GPU DISPOSE HELPER
// ---------------------------------------------------------
function disposeGroup(group) {
  if (!group) return;
  group.traverse((child) => {
    if (child.isMesh) {
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => m.dispose());
      }
    }
  });
}

document.addEventListener('visibilitychange', () => {
  isPageVisible = !document.hidden;
  if (!isPageVisible && gendingInterval) {
    stopGendingDemo();
  }
});

// ---------------------------------------------------------
// DOM REFERENCES
// ---------------------------------------------------------
const desktopGatekeeper = document.getElementById('desktop-gatekeeper');
const mobileApp = document.getElementById('mobile-app');
const httpsBadge = document.getElementById('https-badge');
const btnSimulateMobile = document.getElementById('btn-simulate-mobile');
const btnDownloadQR = document.getElementById('btn-download-qr');
const btnCopyQrUrl = document.getElementById('btn-copy-qr-url');
const qrUrlPreview = document.getElementById('qr-url-preview');
const qrExhibitLabel = document.getElementById('qr-exhibit-label');
const btnBackQR = document.getElementById('btn-back-qr');
const btnToggleAR = document.getElementById('btn-toggle-ar');
const arBtnLabel = document.getElementById('ar-btn-label');
const arVideo = document.getElementById('ar-video');
const arControls = document.getElementById('ar-controls');
const arScaleSlider = document.getElementById('ar-scale-slider');
const arScaleLabel = document.getElementById('ar-scale-label');
const btnArRotate = document.getElementById('btn-ar-rotate');
const btnArReset = document.getElementById('btn-ar-reset');
const btnResetCam = document.getElementById('btn-reset-cam');
const btnSnapshot = document.getElementById('btn-snapshot');
const btnTTS = document.getElementById('btn-tts');
const gamelanPanel = document.getElementById('gamelan-panel');
const btnGendingDemo = document.getElementById('btn-gending-demo');
const gendingLabel = document.getElementById('gending-label');
const drawer = document.getElementById('cultural-drawer');
const drawerToggle = document.getElementById('drawer-toggle');
const drawerChevron = document.getElementById('drawer-chevron');
const drawerContent = document.getElementById('drawer-content');
const drawerKicker = document.getElementById('drawer-kicker');
const drawerTitle = document.getElementById('drawer-title');
const headerSubtitle = document.getElementById('header-subtitle');
const hotspotBar = document.getElementById('hotspot-bar');
const settingsModal = document.getElementById('settings-modal');
const btnSettings = document.getElementById('btn-settings');
const btnCloseSettings = document.getElementById('btn-close-settings');
const btnQualHigh = document.getElementById('btn-qual-high');
const btnQualEco = document.getElementById('btn-qual-eco');
const toggleAutorotate = document.getElementById('toggle-autorotate');
const toggleHotspots = document.getElementById('toggle-hotspots');
const glbFileInput = document.getElementById('glb-file-input');
const btnRestoreProcedural = document.getElementById('btn-restore-procedural');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(msg, duration = 3000) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), duration);
}

// ---------------------------------------------------------
// 1. DESKTOP GATEKEEPER & ADAPTIVE QR CODE
// ---------------------------------------------------------
function getMobileUrl() {
  try {
    const u = new URL(window.location.href);
    u.searchParams.set('mode', 'mobile');
    u.searchParams.set('exhibit', currentExhibit);
    return u.toString();
  } catch {
    const sep = window.location.href.includes('?') ? '&' : '?';
    return `${window.location.href}${sep}mode=mobile&exhibit=${currentExhibit}`;
  }
}

function getAdaptiveQRSize() {
  const qrContainer = document.getElementById('qrcode');
  if (qrContainer && qrContainer.clientWidth > 0) {
    return Math.max(150, Math.min(240, Math.floor(qrContainer.clientWidth - 16)));
  }
  return Math.max(150, Math.min(220, Math.floor(window.innerWidth * 0.2)));
}

function updateHTTPSBadge() {
  const isSecure = window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  if (isSecure) {
    httpsBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border bg-emerald-900/50 border-emerald-400/50 text-emerald-200';
    httpsBadge.innerHTML = '● HTTPS Siap AR';
  } else {
    httpsBadge.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border bg-amber-900/50 border-amber-400/50 text-amber-200';
    httpsBadge.innerHTML = '▲ Perlu HTTPS untuk Kamera AR';
  }
}

function generateQRCode() {
  const qrContainer = document.getElementById('qrcode');
  if (!qrContainer) return;

  qrContainer.innerHTML = '';
  const targetUrl = getMobileUrl();
  const size = getAdaptiveQRSize();

  if (qrExhibitLabel) {
    qrExhibitLabel.textContent = `Tujuan: ${EXHIBITS[currentExhibit].subtitle}`;
  }
  if (qrUrlPreview) {
    qrUrlPreview.textContent = targetUrl;
    qrUrlPreview.title = targetUrl;
  }

  if (typeof QRCode !== 'undefined') {
    try {
      new QRCode(qrContainer, {
        text: targetUrl,
        width: size,
        height: size,
        colorDark: '#0d3b26',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });
      return;
    } catch (e) { /* fallback below */ }
  }
  const img = document.createElement('img');
  img.src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&color=0d3b26&data=${encodeURIComponent(targetUrl)}`;
  img.alt = 'QR Code WebAR Keraton Jogja';
  img.className = 'w-full h-full rounded-lg';
  qrContainer.appendChild(img);
}

// Re-render QR adaptif saat ukuran jendela berubah
window.addEventListener('resize', () => {
  if (!desktopGatekeeper.classList.contains('hidden')) {
    clearTimeout(qrResizeTimer);
    qrResizeTimer = setTimeout(generateQRCode, 180);
  }
});

if (btnCopyQrUrl) {
  btnCopyQrUrl.addEventListener('click', async () => {
    const url = getMobileUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast('Tautan mobile berhasil disalin!');
    } catch {
      showToast('Gagal menyalin otomatis. Salin dari teks di atas.');
    }
  });
}

btnDownloadQR.addEventListener('click', () => {
  const qrCanvas = document.querySelector('#qrcode canvas');
  const qrImg = document.querySelector('#qrcode img');
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = 480;
  exportCanvas.height = 580;
  const ctx = exportCanvas.getContext('2d');

  ctx.fillStyle = '#0d3b26';
  ctx.fillRect(0, 0, 480, 580);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, 452, 552);

  ctx.fillStyle = '#d4af37';
  ctx.font = 'bold 22px serif';
  ctx.textAlign = 'center';
  ctx.fillText('KERATON NGAYOGYAKARTA', 240, 62);
  ctx.fillStyle = '#f7f1e3';
  ctx.font = '14px sans-serif';
  ctx.fillText(`Artefak: ${EXHIBITS[currentExhibit].subtitle}`, 240, 88);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(80, 115, 320, 320);

  const drawSource = qrCanvas || qrImg;
  if (drawSource) ctx.drawImage(drawSource, 100, 135, 280, 280);

  ctx.fillStyle = '#f3dc85';
  ctx.font = '13px sans-serif';
  ctx.fillText('Rumah Adat • Pakaian Adat • Gamelan Ageng', 240, 485);
  ctx.fillStyle = 'rgba(247,241,227,0.7)';
  ctx.font = '11px sans-serif';
  ctx.fillText('Akses khusus perangkat seluler (Android / iOS)', 240, 515);

  const link = document.createElement('a');
  link.download = `QR-WebAR-Keraton-${currentExhibit}.png`;
  link.href = exportCanvas.toDataURL('image/png');
  link.click();
  showToast('QR Code PNG berhasil diunduh!');
});

function checkDeviceAndInit() {
  updateHTTPSBadge();
  const params = new URLSearchParams(window.location.search);
  const exhibitParam = params.get('exhibit');
  if (exhibitParam && EXHIBITS[exhibitParam]) {
    currentExhibit = exhibitParam;
  }

  const forceMobile = params.get('mode') === 'mobile';
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const isSmallScreen = window.innerWidth <= 768;

  if (forceMobile || isMobileUA || isSmallScreen) {
    launchMobileExperience(false);
  } else {
    desktopGatekeeper.classList.remove('hidden');
    mobileApp.classList.add('hidden');
    generateQRCode();
  }
}

function launchMobileExperience(fromDesktopSim = false) {
  desktopGatekeeper.classList.add('hidden');
  mobileApp.classList.remove('hidden');
  btnBackQR.classList.toggle('hidden', !fromDesktopSim);

  if (!renderer) initThreeJS();
  else onWindowResize();

  loadExhibit(currentExhibit);
}

btnSimulateMobile.addEventListener('click', () => launchMobileExperience(true));
btnBackQR.addEventListener('click', () => {
  stopGendingDemo();
  stopTTS();
  if (isARMode) stopARMode();
  desktopGatekeeper.classList.remove('hidden');
  mobileApp.classList.add('hidden');
  generateQRCode();
});

// ---------------------------------------------------------
// 2. PROCEDURAL PBR CANVAS TEXTURES (SHARED)
// ---------------------------------------------------------
function makeTextureSet(drawFn, repeatX = 1, repeatY = 1) {
  const cMap = document.createElement('canvas');
  const cBump = document.createElement('canvas');
  cMap.width = cBump.width = 512;
  cMap.height = cBump.height = 512;
  drawFn(cMap.getContext('2d'), cBump.getContext('2d'), 512);

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);

  return { map, bumpMap };
}

const texTerracotta = makeTextureSet((ctx, bCtx, S) => {
  ctx.fillStyle = '#7c341d';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#666';
  bCtx.fillRect(0, 0, S, S);
  for (let y = 0; y < S; y += 32) {
    const off = ((y / 32) % 2) * 24;
    for (let x = -24; x < S + 24; x += 48) {
      const grad = ctx.createLinearGradient(x + off, y, x + off, y + 32);
      grad.addColorStop(0, '#9c4427');
      grad.addColorStop(1, '#5d2412');
      ctx.fillStyle = grad;
      ctx.fillRect(x + off + 2, y + 2, 44, 28);
      bCtx.fillStyle = '#d8d8d8';
      bCtx.fillRect(x + off + 3, y + 3, 42, 24);
      bCtx.fillStyle = '#222';
      bCtx.fillRect(x + off, y + 29, 48, 3);
    }
  }
}, 5, 4);

const texMarble = makeTextureSet((ctx, bCtx, S) => {
  ctx.fillStyle = '#ece6da';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#999';
  bCtx.fillRect(0, 0, S, S);
  for (let i = 0; i < 45; i++) {
    ctx.strokeStyle = `rgba(140, 132, 120, ${0.08 + Math.random() * 0.12})`;
    ctx.lineWidth = 1 + Math.random() * 2.5;
    ctx.beginPath();
    let x = Math.random() * S, y = Math.random() * S;
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 80, y + 30, x - 40, y + 110, x + 120, y + 160);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(110,100,90,0.22)';
  ctx.lineWidth = 2;
  for (let p = 0; p <= S; p += 128) {
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(S, p); ctx.stroke();
  }
}, 3, 3);

const texTeak = makeTextureSet((ctx, bCtx, S) => {
  ctx.fillStyle = '#472512';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#777';
  bCtx.fillRect(0, 0, S, S);
  for (let x = 0; x < S; x += 3) {
    const v = Math.sin(x * 0.08) * 18 + (Math.random() * 14 - 7);
    ctx.fillStyle = `rgb(${68 + v}, ${36 + v * 0.5}, ${18 + v * 0.3})`;
    ctx.fillRect(x, 0, 3, S);
    const bv = Math.max(0, Math.min(255, 128 + v * 2));
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(x, 0, 3, S);
  }
}, 2, 2);

const texLurik = makeTextureSet((ctx, bCtx, S) => {
  ctx.fillStyle = '#2d1d14';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, S, S);
  for (let x = 0; x < S; x += 16) {
    ctx.fillStyle = '#180f0a'; ctx.fillRect(x, 0, 5, S);
    ctx.fillStyle = '#6b4a30'; ctx.fillRect(x + 5, 0, 4, S);
    ctx.fillStyle = '#d4b274'; ctx.fillRect(x + 9, 0, 2, S);
    ctx.fillStyle = '#4a3120'; ctx.fillRect(x + 11, 0, 5, S);
    bCtx.fillStyle = '#b0b0b0'; bCtx.fillRect(x + 9, 0, 2, S);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let y = 0; y < S; y += 4) ctx.fillRect(0, y, S, 1);
}, 3, 2);

const texBatikParang = makeTextureSet((ctx, bCtx, S) => {
  ctx.fillStyle = '#29160b';
  ctx.fillRect(0, 0, S, S);
  bCtx.fillStyle = '#757575';
  bCtx.fillRect(0, 0, S, S);
  for (let i = -S; i < S * 2; i += 44) {
    ctx.strokeStyle = '#e8cfa0';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.bezierCurveTo(i + 55, S * 0.35, i + 105, S * 0.65, i + 180, S);
    ctx.stroke();
    ctx.strokeStyle = '#8b4c1f';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#d4af37';
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.arc(i + 22 + k * 36, k * 102 + 24, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}, 2, 2);

// ---------------------------------------------------------
// 3. PROCEDURAL 3D EXHIBIT BUILDERS
// ---------------------------------------------------------
function buildJogloExhibit() {
  const group = new THREE.Group();

  const marbleMat = new THREE.MeshStandardMaterial({ map: texMarble.map, bumpMap: texMarble.bumpMap, bumpScale: 0.015, roughness: 0.28, metalness: 0.05 });
  const umpakMat = new THREE.MeshStandardMaterial({ color: 0x1e1d1c, roughness: 0.75, metalness: 0.15 });
  const teakMat = new THREE.MeshStandardMaterial({ map: texTeak.map, bumpMap: texTeak.bumpMap, bumpScale: 0.03, roughness: 0.45, metalness: 0.08 });
  const greenKeratonMat = new THREE.MeshStandardMaterial({ color: 0x104c31, roughness: 0.38, metalness: 0.12 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0x7c1919, roughness: 0.42, metalness: 0.1 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.22, metalness: 0.9 });
  const roofMat = new THREE.MeshStandardMaterial({ map: texTerracotta.map, bumpMap: texTerracotta.bumpMap, bumpScale: 0.05, roughness: 0.72 });

  const batur1 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.24, 6.2), marbleMat);
  batur1.position.y = 0.12;
  batur1.receiveShadow = true;
  group.add(batur1);

  const batur2 = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.24, 5.3), marbleMat);
  batur2.position.y = 0.36;
  batur2.receiveShadow = true;
  group.add(batur2);

  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 0.32), marbleMat);
    step.position.set(0, 0.07 + s * 0.14, 3.25 - s * 0.24);
    step.receiveShadow = true;
    group.add(step);
  }

  const sokoPos = [[-1.0, -1.0], [1.0, -1.0], [-1.0, 1.0], [1.0, 1.0]];
  sokoPos.forEach(([x, z]) => {
    const umpak = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.27, 0.34, 8), umpakMat);
    umpak.position.set(x, 0.65, z);
    umpak.castShadow = true;
    group.add(umpak);

    const umpakGold = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.022, 8, 20), goldMat);
    umpakGold.rotation.x = Math.PI / 2;
    umpakGold.position.set(x, 0.78, z);
    group.add(umpakGold);

    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.145, 2.25, 20), teakMat);
    pillar.position.set(x, 1.94, z);
    pillar.castShadow = true;
    group.add(pillar);

    const topRing = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.028, 10, 20), goldMat);
    topRing.rotation.x = Math.PI / 2;
    topRing.position.set(x, 2.95, z);
    group.add(topRing);
  });

  [
    { w: 2.35, y: 3.06, mat: crimsonMat },
    { w: 2.10, y: 3.18, mat: goldMat },
    { w: 1.85, y: 3.30, mat: greenKeratonMat },
    { w: 1.55, y: 3.42, mat: goldMat }
  ].forEach(l => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(l.w, 0.12, l.w), l.mat);
    m.position.y = l.y;
    group.add(m);
  });

  const outerCoords = [
    [-2.25, -2.25], [-0.75, -2.25], [0.75, -2.25], [2.25, -2.25],
    [-2.25, 2.25], [-0.75, 2.25], [0.75, 2.25], [2.25, 2.25],
    [-2.25, -0.75], [-2.25, 0.75], [2.25, -0.75], [2.25, 0.75]
  ];
  outerCoords.forEach(([x, z]) => {
    const u = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.24, 8), umpakMat);
    u.position.set(x, 0.60, z);
    group.add(u);

    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.82, 16), greenKeratonMat);
    p.position.set(x, 1.62, z);
    p.castShadow = true;
    group.add(p);

    const g1 = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.018, 8, 16), goldMat);
    g1.rotation.x = Math.PI / 2;
    g1.position.set(x, 0.85, z);
    group.add(g1);

    const g2 = g1.clone();
    g2.position.set(x, 2.42, z);
    group.add(g2);
  });

  const blandar = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.16, 4.7), greenKeratonMat);
  blandar.position.y = 2.55;
  group.add(blandar);

  const emperan = new THREE.Mesh(new THREE.ConeGeometry(4.65, 0.85, 4), roofMat);
  emperan.rotation.y = Math.PI / 4;
  emperan.position.y = 2.95;
  emperan.castShadow = true;
  group.add(emperan);

  const pananggap = new THREE.Mesh(new THREE.ConeGeometry(3.45, 1.15, 4), roofMat);
  pananggap.rotation.y = Math.PI / 4;
  pananggap.position.y = 3.55;
  pananggap.castShadow = true;
  group.add(pananggap);

  const brunjung = new THREE.Mesh(new THREE.ConeGeometry(2.1, 2.0, 4), roofMat);
  brunjung.rotation.y = Math.PI / 4;
  brunjung.position.y = 4.65;
  brunjung.castShadow = true;
  group.add(brunjung);

  const wuwung = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.14, 0.18), goldMat);
  wuwung.position.y = 5.65;
  group.add(wuwung);

  const mustakaBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 0.28, 12), goldMat);
  mustakaBase.position.y = 5.82;
  group.add(mustakaBase);

  const mustakaTip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.52, 12), goldMat);
  mustakaTip.position.y = 6.20;
  group.add(mustakaTip);

  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.65, 8), goldMat);
  chain.position.y = 2.8;
  group.add(chain);

  const lampBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0xfff0c2, emissive: 0xffb347, emissiveIntensity: 1.8 })
  );
  lampBody.position.y = 2.42;
  group.add(lampBody);

  const lampCrown = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 10, 24), goldMat);
  lampCrown.rotation.x = Math.PI / 2;
  lampCrown.position.y = 2.46;
  group.add(lampCrown);

  const warmLight = new THREE.PointLight(0xffb84d, 2.2, 8);
  warmLight.position.set(0, 2.35, 0);
  group.add(warmLight);

  return group;
}

function buildSurjanExhibit() {
  const group = new THREE.Group();

  const teakMat = new THREE.MeshStandardMaterial({ map: texTeak.map, bumpMap: texTeak.bumpMap, bumpScale: 0.025, roughness: 0.42 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.22, metalness: 0.92 });
  const lurikMat = new THREE.MeshStandardMaterial({ map: texLurik.map, bumpMap: texLurik.bumpMap, bumpScale: 0.02, roughness: 0.82 });
  const batikMat = new THREE.MeshStandardMaterial({ map: texBatikParang.map, bumpMap: texBatikParang.bumpMap, bumpScale: 0.02, roughness: 0.75 });
  const mannequinMat = new THREE.MeshStandardMaterial({ color: 0xdcc5a9, roughness: 0.52 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0x7a1c1c, roughness: 0.65 });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.28, 0.24, 36), teakMat);
  base.position.y = 0.12;
  base.receiveShadow = true;
  group.add(base);

  const goldRim = new THREE.Mesh(new THREE.TorusGeometry(1.13, 0.032, 12, 40), goldMat);
  goldRim.rotation.x = Math.PI / 2;
  goldRim.position.y = 0.24;
  group.add(goldRim);

  const jarik = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.49, 1.38, 32), batikMat);
  jarik.position.y = 0.93;
  jarik.castShadow = true;
  group.add(jarik);

  for (let w = -2; w <= 2; w++) {
    const pleat = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.35, 0.04), batikMat);
    pleat.position.set(w * 0.045, 0.93, 0.45);
    group.add(pleat);
  }

  const stagen = new THREE.Mesh(new THREE.CylinderGeometry(0.435, 0.43, 0.2, 32), crimsonMat);
  stagen.position.y = 1.56;
  group.add(stagen);

  const timang = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.05), goldMat);
  timang.position.set(0, 1.56, 0.44);
  group.add(timang);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.42, 0.98, 32), lurikMat);
  torso.position.y = 2.08;
  torso.castShadow = true;
  group.add(torso);

  const shoulderL = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 18), lurikMat);
  shoulderL.position.set(-0.46, 2.45, 0);
  group.add(shoulderL);
  const shoulderR = shoulderL.clone();
  shoulderR.position.x = 0.46;
  group.add(shoulderR);

  const sleeveL = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.105, 0.9, 18), lurikMat);
  sleeveL.position.set(-0.58, 2.02, 0);
  sleeveL.rotation.z = 0.24;
  sleeveL.castShadow = true;
  group.add(sleeveL);

  const sleeveR = sleeveL.clone();
  sleeveR.position.x = 0.58;
  sleeveR.rotation.z = -0.24;
  group.add(sleeveR);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.24, 0.17, 24), lurikMat);
  collar.position.y = 2.62;
  group.add(collar);

  for (let i = 0; i < 3; i++) {
    const bL = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 12), goldMat);
    bL.position.set(-0.075, 2.52 - i * 0.13, 0.45);
    group.add(bL);
    const bR = bL.clone();
    bR.position.x = 0.075;
    group.add(bR);
  }

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.22, 18), mannequinMat);
  neck.position.y = 2.74;
  group.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 28), mannequinMat);
  head.scale.set(0.95, 1.08, 1.0);
  head.position.y = 2.98;
  group.add(head);

  const blangkonDome = new THREE.Mesh(new THREE.SphereGeometry(0.265, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.58), batikMat);
  blangkonDome.position.y = 3.02;
  group.add(blangkonDome);

  const blangkonRim = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.036, 12, 32), batikMat);
  blangkonRim.rotation.x = Math.PI / 2;
  blangkonRim.position.y = 3.01;
  group.add(blangkonRim);

  const mondolan = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 20), batikMat);
  mondolan.position.set(0, 2.98, -0.27);
  group.add(mondolan);

  const keris = new THREE.Group();
  const pendok = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.022, 0.88, 16), goldMat);
  keris.add(pendok);

  const branggah = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.085), teakMat);
  branggah.position.y = 0.45;
  keris.add(branggah);

  const ukiran = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.03, 0.17, 14), teakMat);
  ukiran.position.set(0.07, 0.55, 0);
  ukiran.rotation.z = -0.4;
  keris.add(ukiran);

  keris.position.set(0.08, 1.56, -0.46);
  keris.rotation.z = -0.68;
  keris.rotation.x = 0.14;
  group.add(keris);

  return group;
}

function buildGamelanExhibit() {
  const group = new THREE.Group();
  animatedParts = { gong: null, saronKeys: [], bonangPots: [], kendhang: null };
  animState.gongRotX = 0;
  animState.saronOffsets.fill(0);
  animState.bonangOffsets.fill(0);
  animState.kendhangScale = 1;

  const crimsonWood = new THREE.MeshStandardMaterial({ color: 0x6e1414, roughness: 0.42 });
  const greenKeraton = new THREE.MeshStandardMaterial({ color: 0x104c31, roughness: 0.42 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.2, metalness: 0.92 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xc98e2b, roughness: 0.24, metalness: 0.88 });
  const darkBronze = new THREE.MeshStandardMaterial({ color: 0x3b2613, roughness: 0.42, metalness: 0.72 });
  const teakMat = new THREE.MeshStandardMaterial({ map: texTeak.map, roughness: 0.5 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0xd9c2a3, roughness: 0.75 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0x8b1e1e, roughness: 0.9 });

  const stage = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.16, 3.6), new THREE.MeshStandardMaterial({ color: 0x1d110a, roughness: 0.8 }));
  stage.position.y = 0.08;
  stage.receiveShadow = true;
  group.add(stage);

  const carpet = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.03, 3.2), new THREE.MeshStandardMaterial({ color: 0x4f1212, roughness: 0.95 }));
  carpet.position.y = 0.17;
  carpet.receiveShadow = true;
  group.add(carpet);

  const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 2.75, 16), crimsonWood);
  postL.position.set(-1.65, 1.55, -0.65);
  postL.castShadow = true;
  group.add(postL);

  const postR = postL.clone();
  postR.position.x = 1.65;
  group.add(postR);

  const topBar = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 0.24), greenKeraton);
  topBar.position.set(0, 2.9, -0.65);
  group.add(topBar);

  const topGold = new THREE.Mesh(new THREE.BoxGeometry(3.88, 0.06, 0.28), goldMat);
  topGold.position.set(0, 3.04, -0.65);
  group.add(topGold);

  const crest = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.55, 4), goldMat);
  crest.rotation.y = Math.PI / 4;
  crest.position.set(0, 3.34, -0.65);
  group.add(crest);

  const gongGroup = new THREE.Group();
  const gongDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.74, 0.22, 40), darkBronze);
  gongDisc.rotation.x = Math.PI / 2;
  gongDisc.castShadow = true;
  gongGroup.add(gongDisc);

  const gongRim = new THREE.Mesh(new THREE.TorusGeometry(0.70, 0.055, 12, 40), bronzeMat);
  gongRim.position.z = 0.09;
  gongGroup.add(gongRim);

  const pencu = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), goldMat);
  pencu.scale.set(1, 1, 0.65);
  pencu.position.z = 0.13;
  gongGroup.add(pencu);

  gongGroup.position.set(-0.5, 1.68, -0.65);
  group.add(gongGroup);
  animatedParts.gong = gongGroup;

  [-0.8, -0.2].forEach(rx => {
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.65, 8), ropeMat);
    rope.position.set(rx, 2.48, -0.65);
    group.add(rope);
  });

  const kempul = gongGroup.clone();
  kempul.scale.set(0.66, 0.66, 0.66);
  kempul.position.set(0.85, 1.85, -0.65);
  group.add(kempul);

  [0.65, 1.05].forEach(rx => {
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 8), ropeMat);
    rope.position.set(rx, 2.52, -0.65);
    group.add(rope);
  });

  const saronFrame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.34, 0.58), greenKeraton);
  saronFrame.position.set(-0.85, 0.35, 0.85);
  saronFrame.castShadow = true;
  group.add(saronFrame);

  const saronGold = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.05, 0.62), goldMat);
  saronGold.position.set(-0.85, 0.53, 0.85);
  group.add(saronGold);

  for (let i = 0; i < 7; i++) {
    const key = new THREE.Mesh(new THREE.BoxGeometry(0.21 - i * 0.006, 0.045, 0.46 - i * 0.015), bronzeMat);
    key.position.set(-1.62 + i * 0.255, 0.58, 0.85);
    key.castShadow = true;
    group.add(key);
    animatedParts.saronKeys.push(key);
  }

  const bonangFrame = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.34, 0.72), crimsonWood);
  bonangFrame.position.set(1.15, 0.35, 0.65);
  bonangFrame.castShadow = true;
  group.add(bonangFrame);

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 5; col++) {
      const pot = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.09, 18), bronzeMat);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), goldMat);
      knob.position.y = 0.055;
      pot.add(body, knob);
      pot.position.set(0.65 + col * 0.25, 0.56, 0.48 + row * 0.34);
      group.add(pot);
      animatedParts.bonangPots.push(pot);
    }
  }

  const kendhangGroup = new THREE.Group();
  const kBody = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.72, 24), teakMat);
  kBody.rotation.z = Math.PI / 2;
  kBody.castShadow = true;
  kendhangGroup.add(kBody);

  const headL = new THREE.Mesh(new THREE.CylinderGeometry(0.222, 0.222, 0.02, 24), leatherMat);
  headL.rotation.z = Math.PI / 2;
  headL.position.x = -0.36;
  kendhangGroup.add(headL);

  const headR = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.02, 24), leatherMat);
  headR.rotation.z = Math.PI / 2;
  headR.position.x = 0.36;
  kendhangGroup.add(headR);

  for (let r = -0.24; r <= 0.24; r += 0.16) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.012, 8, 24), leatherMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = r;
    kendhangGroup.add(ring);
  }

  kendhangGroup.position.set(0.55, 0.42, 1.32);
  kendhangGroup.rotation.y = -0.25;
  group.add(kendhangGroup);
  animatedParts.kendhang = kendhangGroup;

  return group;
}

// ---------------------------------------------------------
// 4. WEB AUDIO API: GAMELAN INTERAKTIF + DEMO GENDING
// ---------------------------------------------------------
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function triggerInstrument(type) {
  try {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;

    if (type === 'gong') {
      [66, 99.4, 132.5, 198].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);

        const lfo = ctx.createOscillator();
        const lfoG = ctx.createGain();
        lfo.frequency.value = 1.75;
        lfoG.gain.value = 0.09;
        lfo.connect(lfoG); lfoG.connect(g.gain);
        lfo.start(now); lfo.stop(now + 4.4);

        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(idx === 0 ? 0.4 : 0.12 / idx, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 4.2);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now); osc.stop(now + 4.3);
      });
      animState.gongRotX = 0.14;
    } else if (type === 'saron') {
      const pelog = [523.25, 587.33, 659.25, 783.99, 880.0];
      const idx = Math.floor(Math.random() * pelog.length);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pelog[idx], now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.28, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.15);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 1.2);
      if (animatedParts.saronKeys.length > 0) {
        animState.saronOffsets[idx % animatedParts.saronKeys.length] = 0.045;
      }
    } else if (type === 'bonang') {
      const notes = [659.25, 783.99, 1046.5];
      const f = notes[Math.floor(Math.random() * notes.length)];
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(0.22, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.9);
      if (animatedParts.bonangPots.length > 0) {
        const bIdx = Math.floor(Math.random() * animatedParts.bonangPots.length);
        animState.bonangOffsets[bIdx] = 0.045;
      }
    } else if (type === 'kendhang') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.16);
      g.gain.setValueAtTime(0.38, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.24);
      animState.kendhangScale = 1.07;
    }
  } catch {
    showToast('Audio tidak didukung di browser ini.');
  }
}

document.querySelectorAll('.gamelan-btn').forEach(btn => {
  btn.addEventListener('click', () => triggerInstrument(btn.dataset.sound));
});

function stopGendingDemo() {
  if (gendingInterval) {
    clearInterval(gendingInterval);
    gendingInterval = null;
    gendingLabel.textContent = 'Mainkan Gending Demo';
  }
}

btnGendingDemo.addEventListener('click', () => {
  if (gendingInterval) {
    stopGendingDemo();
    showToast('Gending Demo dihentikan.');
    return;
  }
  gendingLabel.textContent = 'Hentikan Gending Demo';
  showToast('🎵 Memainkan Gending Demo Pelog...');
  const pattern = ['gong', 'kendhang', 'saron', 'bonang', 'kendhang', 'saron', 'bonang', 'saron'];
  let step = 0;
  triggerInstrument(pattern[0]);
  step = 1;
  gendingInterval = setInterval(() => {
    triggerInstrument(pattern[step % pattern.length]);
    step++;
  }, 460);
});

// ---------------------------------------------------------
// 5. NARASI SUARA (TEXT-TO-SPEECH BAHASA INDONESIA)
// ---------------------------------------------------------
function stopTTS() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  isSpeaking = false;
  btnTTS.classList.remove('bg-prada', 'text-keratonDark');
}

btnTTS.addEventListener('click', () => {
  if (!('speechSynthesis' in window)) {
    showToast('Narasi suara tidak didukung di browser ini.');
    return;
  }
  if (isSpeaking) {
    stopTTS();
    showToast('Narasi suara dihentikan.');
    return;
  }
  stopTTS();
  const utter = new SpeechSynthesisUtterance(EXHIBITS[currentExhibit].tts);
  utter.lang = 'id-ID';
  utter.rate = 0.96;
  utter.onend = () => stopTTS();
  utter.onerror = () => stopTTS();
  isSpeaking = true;
  btnTTS.classList.add('bg-prada', 'text-keratonDark');
  window.speechSynthesis.speak(utter);
  showToast('🔊 Membacakan narasi budaya...');
});

// ---------------------------------------------------------
// 6. AMBIL FOTO AR (SNAPSHOT PNG)
// ---------------------------------------------------------
btnSnapshot.addEventListener('click', () => {
  try {
    const snap = document.createElement('canvas');
    snap.width = renderer.domElement.width;
    snap.height = renderer.domElement.height;
    const ctx = snap.getContext('2d');

    if (isARMode && !arVideo.classList.contains('hidden') && arVideo.readyState >= 2) {
      ctx.drawImage(arVideo, 0, 0, snap.width, snap.height);
    } else {
      const grad = ctx.createRadialGradient(snap.width / 2, snap.height * 0.35, 20, snap.width / 2, snap.height / 2, snap.height * 0.8);
      grad.addColorStop(0, '#184f36');
      grad.addColorStop(1, '#05160e');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, snap.width, snap.height);
    }

    renderer.render(scene, camera);
    ctx.drawImage(renderer.domElement, 0, 0, snap.width, snap.height);

    const pad = Math.round(snap.width * 0.03);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = Math.max(3, Math.round(snap.width * 0.005));
    ctx.strokeRect(pad, pad, snap.width - pad * 2, snap.height - pad * 2);

    const barH = Math.max(54, Math.round(snap.height * 0.08));
    ctx.fillStyle = 'rgba(7, 34, 22, 0.82)';
    ctx.fillRect(pad, snap.height - pad - barH, snap.width - pad * 2, barH);

    ctx.fillStyle = '#d4af37';
    ctx.font = `bold ${Math.max(14, Math.round(snap.width * 0.028))}px serif`;
    ctx.textAlign = 'center';
    ctx.fillText('WebAR Keraton Ngayogyakarta Hadiningrat', snap.width / 2, snap.height - pad - barH * 0.48);

    ctx.fillStyle = '#f7f1e3';
    ctx.font = `${Math.max(11, Math.round(snap.width * 0.02))}px sans-serif`;
    ctx.fillText(EXHIBITS[currentExhibit].title, snap.width / 2, snap.height - pad - barH * 0.18);

    const link = document.createElement('a');
    link.download = `WebAR-Keraton-${currentExhibit}.png`;
    link.href = snap.toDataURL('image/png');
    link.click();
    showToast('📸 Foto AR berhasil disimpan (PNG)!');
  } catch {
    showToast('Gagal mengambil foto AR.');
  }
});

// ---------------------------------------------------------
// 7. THREE.JS INITIALIZATION & OPTIMIZED RENDER LOOP
// ---------------------------------------------------------
function initThreeJS() {
  const container = document.getElementById('canvas-container');
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(5.4, 3.8, 5.8);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  [texTerracotta, texMarble, texTeak, texLurik, texBatikParang].forEach(t => {
    t.map.anisotropy = Math.min(4, maxAniso);
  });

  pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;

  scene.add(new THREE.AmbientLight(0xfff4e0, 0.55));
  const keyLight = new THREE.DirectionalLight(0xffe6bd, 1.85);
  keyLight.position.set(6, 11, 7);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xd4af37, 0.65);
  fillLight.position.set(-6, 5, -6);
  scene.add(fillLight);

  contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.ShadowMaterial({ opacity: 0.35 })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.005;
  contactShadow.receiveShadow = true;
  scene.add(contactShadow);

  arReticle = new THREE.Mesh(
    new THREE.RingGeometry(1.75, 1.88, 48),
    new THREE.MeshBasicMaterial({ color: 0xd4af37, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
  );
  arReticle.rotation.x = -Math.PI / 2;
  arReticle.position.y = 0.012;
  arReticle.visible = false;
  scene.add(arReticle);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI / 2 - 0.03;
  controls.minDistance = 2.0;
  controls.maxDistance = 13.0;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.85;
  controls.target.set(0, 1.6, 0);
  controls.addEventListener('start', () => { camLerpActive = false; });

  window.addEventListener('resize', onWindowResize);
  animate();
}

function onWindowResize() {
  if (!camera || !renderer) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  requestAnimationFrame(animate);
  if (!isPageVisible || !renderer || !scene || !camera) return;

  if (camLerpActive) {
    camera.position.lerp(camTargetPos, 0.075);
    controls.target.lerp(camTargetLook, 0.075);
    if (camera.position.distanceTo(camTargetPos) < 0.04) camLerpActive = false;
  }

  if (currentExhibit === 'gamelan' && animatedParts.gong) {
    animState.gongRotX *= 0.88;
    animatedParts.gong.rotation.x = animState.gongRotX;

    animatedParts.saronKeys.forEach((k, i) => {
      if (k && animState.saronOffsets[i] > 0.0005) {
        animState.saronOffsets[i] *= 0.82;
        k.position.y = 0.58 + animState.saronOffsets[i];
      } else if (k) {
        k.position.y = 0.58;
      }
    });

    animatedParts.bonangPots.forEach((p, i) => {
      if (p && animState.bonangOffsets[i] > 0.0005) {
        animState.bonangOffsets[i] *= 0.82;
        p.position.y = 0.56 + animState.bonangOffsets[i];
      } else if (p) {
        p.position.y = 0.56;
      }
    });

    if (animatedParts.kendhang) {
      animState.kendhangScale += (1 - animState.kendhangScale) * 0.2;
      animatedParts.kendhang.scale.setScalar(animState.kendhangScale);
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

// ---------------------------------------------------------
// 8. LOAD EXHIBIT & CULTURAL TABS
// ---------------------------------------------------------
function renderDrawerTab() {
  const d = EXHIBITS[currentExhibit];
  document.querySelectorAll('.drawer-tab').forEach(btn => {
    const active = btn.dataset.tab === currentTab;
    btn.className = active
      ? 'drawer-tab flex-1 py-1.5 rounded-xl text-[11px] font-semibold bg-prada text-keratonDark transition cursor-pointer'
      : 'drawer-tab flex-1 py-1.5 rounded-xl text-[11px] font-semibold text-batikCream/75 hover:text-prada transition cursor-pointer';
  });

  if (currentTab === 'sejarah') {
    drawerContent.innerHTML = `
      <div class="p-3.5 rounded-2xl bg-keratonDark/70 border border-prada/25">
        <div class="text-[11px] uppercase tracking-wider text-prada font-semibold mb-1">Sejarah di Keraton</div>
        <p class="leading-relaxed text-batikCream/90 text-xs sm:text-sm">${d.sejarah}</p>
      </div>
      <div class="p-3.5 rounded-2xl bg-prada/10 border border-prada/30">
        <div class="text-[11px] uppercase tracking-wider text-pradaLight font-semibold mb-1">Makna Filosofis</div>
        <p class="leading-relaxed text-batikCream/90 text-xs sm:text-sm">${d.filosofi}</p>
      </div>`;
  } else if (currentTab === 'struktur') {
    drawerContent.innerHTML = `<ul class="space-y-2.5">${d.struktur.map(s => `
      <li class="flex items-start gap-2.5 p-3 rounded-2xl bg-keratonDark/70 border border-prada/20">
        <span class="text-prada mt-0.5">✦</span>
        <span class="text-xs sm:text-sm leading-relaxed text-batikCream/90">${s}</span>
      </li>`).join('')}</ul>`;
  } else {
    drawerContent.innerHTML = `<ul class="space-y-2.5">${d.fakta.map(f => `
      <li class="flex items-start gap-2.5 p-3 rounded-2xl bg-crimson/25 border border-prada/25">
        <span class="text-pradaLight mt-0.5">★</span>
        <span class="text-xs sm:text-sm leading-relaxed text-batikCream/90">${f}</span>
      </li>`).join('')}</ul>`;
  }
}

document.querySelectorAll('.drawer-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    currentTab = btn.dataset.tab;
    renderDrawerTab();
  });
});

function resetCameraToDefault() {
  camTargetPos.set(currentExhibit === 'surjan' ? 0.6 : 5.2, currentExhibit === 'surjan' ? 2.5 : 3.6, currentExhibit === 'surjan' ? 4.5 : 5.6);
  camTargetLook.set(0, currentExhibit === 'joglo' ? 1.9 : 1.5, 0);
  camLerpActive = true;
}

btnResetCam.addEventListener('click', () => {
  resetCameraToDefault();
  showToast('Sudut kamera direset.', 1500);
});

function loadExhibit(key) {
  stopGendingDemo();
  stopTTS();
  currentExhibit = key;
  const data = EXHIBITS[key];

  if (exhibitGroup) {
    scene.remove(exhibitGroup);
    disposeGroup(exhibitGroup);
    exhibitGroup = null;
  }
  if (customGLBGroup) {
    scene.remove(customGLBGroup);
    disposeGroup(customGLBGroup);
    customGLBGroup = null;
    btnRestoreProcedural.classList.add('hidden');
  }

  if (key === 'joglo') exhibitGroup = buildJogloExhibit();
  else if (key === 'surjan') exhibitGroup = buildSurjanExhibit();
  else if (key === 'gamelan') exhibitGroup = buildGamelanExhibit();
  scene.add(exhibitGroup);

  arScaleSlider.value = 100;
  arScaleLabel.textContent = '100%';
  resetCameraToDefault();

  document.querySelectorAll('.exhibit-tab').forEach(btn => {
    const active = btn.dataset.exhibit === key;
    btn.className = active
      ? 'exhibit-tab px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap cursor-pointer bg-prada text-keratonDark shadow'
      : 'exhibit-tab px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap cursor-pointer text-batikCream/85 hover:text-prada';
  });

  gamelanPanel.classList.toggle('hidden', key !== 'gamelan' || isARMode);

  hotspotBar.innerHTML = '';
  data.hotspots.forEach(hs => {
    const b = document.createElement('button');
    b.className = 'glass-keraton px-2.5 py-1.5 rounded-xl text-[11px] font-medium text-pradaLight hover:bg-prada/25 active:scale-95 transition flex items-center gap-1.5 shadow cursor-pointer';
    b.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-prada"></span>${hs.label}`;
    b.addEventListener('click', () => {
      camTargetPos.set(...hs.pos);
      camTargetLook.set(...hs.target);
      camLerpActive = true;
      showToast(`Fokus: ${hs.label}`, 1600);
    });
    hotspotBar.appendChild(b);
  });

  headerSubtitle.textContent = data.subtitle;
  drawerKicker.textContent = data.kicker;
  drawerTitle.textContent = data.title;
  renderDrawerTab();
}

document.querySelectorAll('.exhibit-tab').forEach(btn => {
  btn.addEventListener('click', () => loadExhibit(btn.dataset.exhibit));
});

// ---------------------------------------------------------
// 9. MODE KAMERA AR + FALLBACK
// ---------------------------------------------------------
async function startARMode() {
  isARMode = true;
  arBtnLabel.textContent = 'Keluar AR';
  btnToggleAR.classList.remove('pulse-prada');
  arReticle.visible = true;
  arControls.classList.remove('hidden');
  gamelanPanel.classList.add('hidden');

  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('No camera');
    arStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: 'environment' } },
      audio: false
    });
    arVideo.srcObject = arStream;
    arVideo.classList.remove('hidden');
    showToast('📷 Mode AR Kamera Aktif! Atur skala & putar objek.');
  } catch {
    arVideo.classList.add('hidden');
    showToast('Kamera tidak tersedia/ditolak. Menggunakan Studio Mode Keraton.', 3800);
  }
}

function stopARMode() {
  isARMode = false;
  arBtnLabel.textContent = 'Mode AR';
  btnToggleAR.classList.add('pulse-prada');
  arReticle.visible = false;
  arControls.classList.add('hidden');
  arVideo.classList.add('hidden');
  if (currentExhibit === 'gamelan') gamelanPanel.classList.remove('hidden');

  if (arStream) {
    arStream.getTracks().forEach(t => t.stop());
    arStream = null;
  }
}

btnToggleAR.addEventListener('click', () => isARMode ? stopARMode() : startARMode());

arScaleSlider.addEventListener('input', (e) => {
  const val = parseInt(e.target.value, 10);
  arScaleLabel.textContent = `${val}%`;
  const s = val / 100;
  const obj = customGLBGroup || exhibitGroup;
  if (obj) obj.scale.set(s, s, s);
});

btnArRotate.addEventListener('click', () => {
  const obj = customGLBGroup || exhibitGroup;
  if (obj) obj.rotation.y += Math.PI / 4;
});

btnArReset.addEventListener('click', () => {
  arScaleSlider.value = 100;
  arScaleLabel.textContent = '100%';
  const obj = customGLBGroup || exhibitGroup;
  if (obj) { obj.scale.set(1, 1, 1); obj.rotation.y = 0; }
});

// ---------------------------------------------------------
// 10. DRAWER, SETTINGS, QUALITY & CUSTOM .GLB
// ---------------------------------------------------------
drawerToggle.addEventListener('click', () => {
  isDrawerOpen = !isDrawerOpen;
  drawer.style.transform = isDrawerOpen ? 'translateY(0)' : 'translateY(calc(70dvh - 84px))';
  drawerChevron.style.transform = isDrawerOpen ? 'rotate(180deg)' : 'rotate(0deg)';
});

btnSettings.addEventListener('click', () => settingsModal.classList.remove('hidden'));
btnCloseSettings.addEventListener('click', () => settingsModal.classList.add('hidden'));

function setQuality(mode) {
  if (!renderer) return;
  if (mode === 'high') {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.needsUpdate = true;
    btnQualHigh.className = 'py-2 rounded-xl text-xs font-semibold bg-prada text-keratonDark cursor-pointer';
    btnQualEco.className = 'py-2 rounded-xl text-xs font-semibold bg-keratonDark/80 border border-prada/30 text-batikCream/80 cursor-pointer';
    showToast('Kualitas Grafis: Tinggi (PBR)');
  } else {
    renderer.setPixelRatio(1);
    renderer.shadowMap.enabled = false;
    btnQualEco.className = 'py-2 rounded-xl text-xs font-semibold bg-prada text-keratonDark cursor-pointer';
    btnQualHigh.className = 'py-2 rounded-xl text-xs font-semibold bg-keratonDark/80 border border-prada/30 text-batikCream/80 cursor-pointer';
    showToast('Kualitas Grafis: Hemat Baterai');
  }
}

btnQualHigh.addEventListener('click', () => setQuality('high'));
btnQualEco.addEventListener('click', () => setQuality('eco'));

toggleAutorotate.addEventListener('change', (e) => { if (controls) controls.autoRotate = e.target.checked; });
toggleHotspots.addEventListener('change', (e) => hotspotBar.classList.toggle('hidden', !e.target.checked));

glbFileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const loader = new GLTFLoader();
  showToast('Memuat model .GLB Anda...');

  loader.load(url, (gltf) => {
    if (exhibitGroup) exhibitGroup.visible = false;
    if (customGLBGroup) {
      scene.remove(customGLBGroup);
      disposeGroup(customGLBGroup);
    }
    customGLBGroup = gltf.scene;

    const box = new THREE.Box3().setFromObject(customGLBGroup);
    const size = box.getSize(new THREE.Vector3());
    const scale = 3.2 / (Math.max(size.x, size.y, size.z) || 1);
    customGLBGroup.scale.setScalar(scale);

    const center = box.getCenter(new THREE.Vector3());
    customGLBGroup.position.sub(center.multiplyScalar(scale));
    customGLBGroup.position.y += (size.y * scale) / 2;

    scene.add(customGLBGroup);
    btnRestoreProcedural.classList.remove('hidden');
    settingsModal.classList.add('hidden');
    showToast(`✅ Model "${file.name}" berhasil dimuat!`);
    URL.revokeObjectURL(url);
  }, undefined, () => {
    showToast('Gagal memuat file .GLB. Pastikan format valid.');
    URL.revokeObjectURL(url);
  });
});

btnRestoreProcedural.addEventListener('click', () => {
  if (customGLBGroup) {
    scene.remove(customGLBGroup);
    disposeGroup(customGLBGroup);
    customGLBGroup = null;
  }
  if (exhibitGroup) exhibitGroup.visible = true;
  btnRestoreProcedural.classList.add('hidden');
  settingsModal.classList.add('hidden');
  showToast('Model bawaan Keraton dikembalikan.');
});

window.addEventListener('load', checkDeviceAndInit);
