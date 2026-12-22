// Arşiv motoru: oyunun index.html ana betiğinden kendiliğinden çıkarıldı (scripts/motor.mjs). Elle düzenleme: güncellemede silinir.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";
import { govdeOr } from "./gercekci.js";
import { nesneKur } from "./nesne.js";
const cizer = { capabilities: { getMaxAnisotropy: () => 8 } };      // arşiv: oyundaki cizer yerine
const rast = n => Math.floor(Math.random() * n);
const sinirla = (v, a, b) => Math.min(b, Math.max(a, v));
const yaklas = (a, b, k) => a + (b - a) * k;
function dokuYap(w, h, ciz, tx = 1, ty = 1) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  ciz(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(tx, ty);
  t.anisotropy = Math.min(16, cizer.capabilities.getMaxAnisotropy());
  return t;
}
const kumasBump = dokuYap(64, 64, (c, w, h) => {
  c.fillStyle = "#808080"; c.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) {
    const t = ((x + y) & 4) === 0;
    c.fillStyle = t ? "#b6b6b6" : "#585858"; c.fillRect(x, y, 3, 2);
    c.fillStyle = t ? "#585858" : "#adadad"; c.fillRect(x + 1, y + 2, 2, 3);
  }
});
kumasBump.colorSpace = THREE.NoColorSpace;
const mPlastik = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.74, metalness: 0, envMapIntensity: 0.4 });
const mBoya = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.0 });
const mCam = new THREE.MeshPhysicalMaterial({ vertexColors: true, color: 0x3c474e, roughness: 0.05, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.4 });
const mKumas = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0, envMapIntensity: 0.4 });
const mDokuma = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.84, metalness: 0, bumpMap: kumasBump, bumpScale: 0.008,
  sheen: 0.65, sheenRoughness: 0.65, sheenColor: new THREE.Color(0xffffff), envMapIntensity: 0.45 });
const mTen = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.46, metalness: 0,
  sheen: 0.3, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xffe2d0), clearcoat: 0.12, clearcoatRoughness: 0.52, envMapIntensity: 0.52 });
const mGoz = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.04,
  clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.45 });
const grafikDuzeyi = { value: 1 };
for (const m of [mTen, mDokuma, mKumas]) {
  m.onBeforeCompile = shader => {
    shader.uniforms.grafikDuzeyi = grafikDuzeyi;
    shader.fragmentShader = "uniform float grafikDuzeyi;\n" + shader.fragmentShader.replace(
      "#include <opaque_fragment>", `
      if (grafikDuzeyi < 1.5) {
        float kenar = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
        float ustIsik = smoothstep(-0.35, 0.85, normal.y - 0.45 * normal.x);
        float parlama = kenar * kenar * ustIsik * (grafikDuzeyi < 0.5 ? 0.28 : 0.14);
        outgoingLight += parlama * (diffuseColor.rgb + vec3(0.22, 0.24, 0.29));
      }
      #include <opaque_fragment>`);
  };
}
const mParlak = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
const mMetal = new THREE.MeshStandardMaterial({ color: 0xffc94a, roughness: 0.22, metalness: 1, envMapIntensity: 1.35 });
const mCelik = new THREE.MeshStandardMaterial({ color: 0xcbd3e0, roughness: 0.28, metalness: 0.88, envMapIntensity: 1.15 });
const mElmas = new THREE.MeshPhysicalMaterial({ color: 0x3cc6ff, roughness: 0.04, metalness: 0.1, flatShading: true, iridescence: 0.6, iridescenceIOR: 1.6,
  clearcoat: 1, clearcoatRoughness: 0.02, emissive: 0x0a78f0, emissiveIntensity: 0.75, envMapIntensity: 2.0, specularIntensity: 1, sheen: 0.4, sheenColor: 0xbff4ff, side: THREE.DoubleSide });
const _mat = new THREE.Matrix4(), _poz = new THREE.Vector3(), _kuat = new THREE.Quaternion(), _olc = new THREE.Vector3(1, 1, 1);
const _eul = new THREE.Euler(), _renk = new THREE.Color(), PI = Math.PI;
const gc = {};
const kure = (seg = 14) => gc["k" + seg] || (gc["k" + seg] = new THREE.SphereGeometry(1, seg, Math.max(6, Math.round(seg * 0.7))));
const sil = (seg = 14) => gc["s" + seg] || (gc["s" + seg] = new THREE.CylinderGeometry(1, 1, 1, seg));
const koni = (seg = 14) => gc["n" + seg] || (gc["n" + seg] = new THREE.ConeGeometry(1, 1, seg));
const kapsul = (r, boy) => new THREE.CapsuleGeometry(r, boy, 5, 12);
const simit = (r, kalinlik, yay = PI * 2, seg = 22) => new THREE.TorusGeometry(r, kalinlik, 8, seg, yay);
function yKutu(w, h, d, r = 0.06) {           // kenarları yumuşatılmış kutu
  const b = Math.min(r, w / 2 - 0.002, h / 2 - 0.002, d / 2 - 0.002);
  const iw = w - 2 * b, ih = h - 2 * b, cr = Math.min(b, iw / 2, ih / 2), s = new THREE.Shape();
  s.moveTo(-iw / 2 + cr, -ih / 2); s.lineTo(iw / 2 - cr, -ih / 2); s.quadraticCurveTo(iw / 2, -ih / 2, iw / 2, -ih / 2 + cr);
  s.lineTo(iw / 2, ih / 2 - cr); s.quadraticCurveTo(iw / 2, ih / 2, iw / 2 - cr, ih / 2);
  s.lineTo(-iw / 2 + cr, ih / 2); s.quadraticCurveTo(-iw / 2, ih / 2, -iw / 2, ih / 2 - cr);
  s.lineTo(-iw / 2, -ih / 2 + cr); s.quadraticCurveTo(-iw / 2, -ih / 2, -iw / 2 + cr, -ih / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 3, steps: 1 });
  g.translate(0, 0, -(d - 2 * b) / 2);
  return g;
}
function p(geo, renk, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy, sz) {
  return { geo, renk, x, y, z, rx, ry, rz, sx, sy: sy === undefined ? sx : sy, sz: sz === undefined ? sx : sz };
}
function birlestir(parcalar, dokulu = false) {
  // Paylaşılan köşeleri koru. Kaynak tamponları değiştirmeden doğrudan son tampona yaz.
  let toplam = 0, adet = 0;
  const boyalar = [];
  for (const { geo } of parcalar) {
    toplam += geo.attributes.position.count;
    adet += geo.index?.count ?? geo.attributes.position.count;
  }
  const I = toplam < 65536 ? new Uint16Array(adet) : new Uint32Array(adet);
  const P = new Float32Array(toplam * 3), N = new Float32Array(toplam * 3), C = new Float32Array(toplam * 3);
  const U = dokulu ? new Float32Array(toplam * 2) : null;
  const normalMat = new THREE.Matrix3(), v = new THREE.Vector3();
  let o = 0, im = 0;
  parcalar.forEach((q, i) => {
    const { position, normal } = q.geo.attributes, n = position.count, ix = q.geo.index;
    _mat.compose(_poz.set(q.x, q.y, q.z), _kuat.setFromEuler(_eul.set(q.rx, q.ry, q.rz)), _olc.set(q.sx, q.sy, q.sz));
    normalMat.getNormalMatrix(_mat);
    for (let j = 0; j < (ix ? ix.count : n); j++) I[im++] = o + (ix ? ix.getX(j) : j);
    for (let j = 0; j < n; j++) {
      v.fromBufferAttribute(position, j).applyMatrix4(_mat).toArray(P, (o + j) * 3);
      v.fromBufferAttribute(normal, j).applyNormalMatrix(normalMat).toArray(N, (o + j) * 3);
    }
    _renk.set(parcalar[i].renk);
    const oyuncu=parcalar[i].renk?.oyuncu;
    const tonlar=oyuncu===undefined?null:new Float32Array(n);
    if(tonlar) boyalar.push({i:oyuncu,ilk:o,ao:tonlar});
    // Pişmiş ortam gölgesi (sahte AO): her parçanın alt kısmı ve aşağı bakan yüzleri hafif koyu, üstü hafif aydınlık → derinlik, "render" görünümü
    let yAlt = Infinity, yUst = -Infinity;
    for (let k = 0; k < n; k++) { const y = P[(o + k) * 3 + 1]; if (y < yAlt) yAlt = y; if (y > yUst) yUst = y; }
    const yBoy = Math.max(1e-4, yUst - yAlt), aoGuc = parcalar[i].ao === undefined ? 1 : parcalar[i].ao;
    const kTon = q.geo.userData.ton ? q.geo.attributes.color : null;      // kaynak geometride pişmiş doğal ton (yaprak, kaya, bulut: cevre.js tonla) varsa renkle çarpılır
    for (let k = 0; k < n; k++) {
      const j = (o + k) * 3, ny = N[j + 1], t = (P[j + 1] - yAlt) / yBoy, alt = 1 - Math.min(1, t / 0.45);
      const ao = 1 - aoGuc * (0.19 * alt * alt * (3 - 2 * alt) + 0.105 * Math.max(0, -ny) - 0.035 * Math.max(0, ny));
      if(tonlar) tonlar[k]=ao;
      if (kTon) { C[j] = _renk.r * ao * kTon.getX(k); C[j + 1] = _renk.g * ao * kTon.getY(k); C[j + 2] = _renk.b * ao * kTon.getZ(k); }
      else { C[j] = _renk.r * ao; C[j + 1] = _renk.g * ao; C[j + 2] = _renk.b * ao; }
      if (U) {
        const ax = Math.abs(N[j]), ay = Math.abs(N[j + 1]), az = Math.abs(N[j + 2]), u = (o + k) * 2;
        U[u] = (ax > ay && ax > az ? P[j + 2] : P[j]) * 18;
        U[u + 1] = (ay > ax && ay > az ? P[j + 2] : P[j + 1]) * 18;
      }
    }
    o += n;
  });
  const cikti = new THREE.BufferGeometry();
  cikti.setIndex(new THREE.BufferAttribute(I, 1));
  cikti.setAttribute("position", new THREE.BufferAttribute(P, 3));
  cikti.setAttribute("normal", new THREE.BufferAttribute(N, 3));
  cikti.setAttribute("color", new THREE.BufferAttribute(C, 3));
  if (U) cikti.setAttribute("uv", new THREE.BufferAttribute(U, 2));
  if(boyalar.length) cikti.userData.boya=boyalar;
  cikti.computeBoundingSphere();
  return cikti;
}
const R = { kirmizi: 0xc4262b, turuncu: 0xe06a1f, sari: 0xe8b72c, yesil: 0x3f8f3e, turkuaz: 0x1f948c, mavi: 0x2563b8,
  mor: 0x6a3f9a, pembe: 0xd2507a, beyaz: 0xeeede8, krem: 0xe3d6bb, ahsap: 0x9a7048, koyuAhsap: 0x5e4129, gri: 0x8d9196, siyah: 0x1c1d20 };
const CANLI = [R.kirmizi, R.turuncu, R.sari, R.yesil, R.turkuaz, R.mavi, R.mor, R.pembe];
const N = nesneKur({ THREE, p, birlestir, kure, sil, yKutu });

export const MOTOR = { THREE, R, CANLI, PI, p, birlestir, kure, sil, koni, kapsul, simit, yKutu, dokuYap, mPlastik, mBoya, mCam, mKumas, mDokuma, mTen, mGoz, mParlak, mMetal, mCelik, mElmas, N, grafikDuzeyi, govdeOr, rast, sinirla, yaklas, _eul, _renk, _mat, _poz, _kuat, _olc, gc, cizer, kumasBump, nesneKur };
export const O_PARCA = { govde: (ist, ayar) => govdeOr(THREE, ist, ayar), grafikDuzeyi, THREE, R, CANLI, PI, p, N, birlestir, kure, sil, koni, kapsul, simit, yKutu, dokuYap, mPlastik, mBoya, mCam, mKumas, mDokuma, mTen, mGoz, mParlak, mMetal, mCelik, rast, sinirla, yaklas };
export const O_ADLARI = ["PZ","govde","grafikDuzeyi","boya","aracRengi","dinoAdim","dinoKopya","G","dar","KALCA_Y","KOSU","oyuncuAdlari","t","Z","THREE","sahne","kamera","R","CANLI","PI","p","N","birlestir","kure","sil","koni","kapsul","simit","yKutu","dokuYap","mPlastik","mBoya","mCam","mKumas","mDokuma","mTen","mGoz","mParlak","mMetal","mCelik","rast","sinirla","yaklas","cal","sesOynat","parAt","durumYaz","solYaz","sagYaz","ortaYaz","hPoz","hBak","fov","kamHiz","kisiler","ikiP","bekciYap","oyuncular","kosuYol","ucuncu","robot","kotu","kameraKontrol","flas","D","yeniDurus","durusSifir","durusUygula","karakter","diger","karakterTak","nesneKopya","elmasEkle","elmasYap","elmasGeoYap","elmasListe","ELMAS_PUAN","elmasAl","tus","isaretci","zaman","bitir","sarsinti","ses","eller","oyuncuYaz","zeminKaydir","izYap","karliUfuk","ikiTakip","hareketEnerji","direksiyon","egilmeGaz","ayakGaz","ayakUyari","yanKayma","elYuk","altSalla","yatis","adimHiz","uzuvHiz","uzuvSifirla","tehlike","sureBar","araSayim","sesDongu","muzikBastan","muzikSure","susGoster","zeminHarita","zeminGoster","has","ZEMIN_EN","ZEMIN_BOY","zeminZ"];
