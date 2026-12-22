// Arşiv motoru: oyunun index.html ana betiğinden kendiliğinden çıkarıldı (scripts/motor.mjs). Elle düzenleme: güncellemede silinir.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";
import sekilKur from "./sekil.js";
import { yuzeyKur, yuzBul } from "./yuzey.js";
import { govdeOr } from "./gercekci.js";
import { nesneKur } from "./nesne.js";
const cizer = { capabilities: { getMaxAnisotropy: () => 8 } };      // arşiv: oyundaki cizer yerine
const rast = n => Math.floor(Math.random() * n);
const sinirla = (v, a, b) => Math.min(b, Math.max(a, v));
const yaklas = (a, b, k) => a + (b - a) * k;
THREE.ShaderChunk.tonemapping_fragment += `
  #ifdef TONE_MAPPING
    vec3 ton = gl_FragColor.rgb;
    float parlaklik = dot(ton, vec3(0.2126, 0.7152, 0.0722));
    float kroma = max(ton.r, max(ton.g, ton.b)) - min(ton.r, min(ton.g, ton.b));
    float doygunluk = 1.10 + 0.14 * smoothstep(0.015, 0.09, kroma) * (1.0 - smoothstep(0.29, 0.63, kroma));
    ton = clamp(mix(vec3(parlaklik), ton, doygunluk), 0.0, 1.0);
    ton = mix(ton, ton * ton * (3.0 - 2.0 * ton), 0.16);                                  // film eğrisi: gölge derin, ışık yumuşak
    gl_FragColor.rgb = ton * mix(vec3(0.985, 0.995, 1.03), vec3(1.02, 1.005, 0.975), smoothstep(0.05, 0.6, parlaklik));      // soğuk gölge, sıcak ışık
  #endif
`;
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
const grafikDuzeyi = { value: 1 };
const { yuzeyli, zaman: yuzeyZaman, doku: yuzeyDoku } = yuzeyKur(THREE, dokuYap, grafikDuzeyi);
const mPlastik = yuzeyli(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0, envMapIntensity: 0.72 }));
const mBoya = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.8 });
const mCam = new THREE.MeshPhysicalMaterial({ vertexColors: true, color: 0x9fb4c0, roughness: 0.04, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.6 });
const mKumas = yuzeyli(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0, envMapIntensity: 0.4 }), "kumas");
const mPelus = yuzeyli(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, envMapIntensity: 0.35 }), "pelus");
const mDokuma = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.84, metalness: 0, bumpMap: kumasBump, bumpScale: 0.008,
  sheen: 0.65, sheenRoughness: 0.65, sheenColor: new THREE.Color(0xffffff), envMapIntensity: 0.45 });
const mTen = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.46, metalness: 0,
  sheen: 0.3, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xffe2d0), clearcoat: 0.12, clearcoatRoughness: 0.52, envMapIntensity: 0.52 });
const mGoz = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.04,
  clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.45 });
for (const m of [mTen, mDokuma]) {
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
yuzeyli(mDokuma);
const mParlak = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
const mMetal = new THREE.MeshStandardMaterial({ color: 0xffc94a, roughness: 0.22, metalness: 1, envMapIntensity: 1.35 });
const mCelik = new THREE.MeshStandardMaterial({ color: 0xcbd3e0, roughness: 0.28, metalness: 0.88, envMapIntensity: 1.15 });
const mElmas = new THREE.MeshPhysicalMaterial({ color: 0x3cc6ff, roughness: 0.04, metalness: 0.1, flatShading: true, iridescence: 0.6, iridescenceIOR: 1.6,
  clearcoat: 1, clearcoatRoughness: 0.02, emissive: 0x0a78f0, emissiveIntensity: 0.75, envMapIntensity: 2.0, specularIntensity: 1, sheen: 0.4, sheenColor: 0xbff4ff, side: THREE.DoubleSide });
const _eul = new THREE.Euler(), _renk = new THREE.Color(), PI = Math.PI;
const geoInce = (() => { try { return new URLSearchParams(location.search).get("kalite") === null ? localStorage.getItem("ig_grafik") !== "2" : true; } catch { return true; } })();
const dogaInce = (() => { const q = new URLSearchParams(location.search).get("kalite"); let g = "auto"; try { g = localStorage.getItem("ig_grafik") || "auto"; } catch {}      // yaprak / iğne sıklığı: yalnız High (telefonda Auto = Medium: hafif taç)
  return q !== null ? q === "0" : g === "0" || (g === "auto" && devicePixelRatio < 2.5 && (navigator.hardwareConcurrency || 8) > 4 && !("ontouchstart" in window)); })();
const { kure, sil, koni, kapsul, simit, yKutu, p, y: yuz, sade, birlestir } = sekilKur(THREE, { ince: geoInce });
const N = nesneKur({ THREE, p, yuz, birlestir, kure, sil, koni, yKutu, simit, kapsul });
const R = { kirmizi: 0xe6202c, turuncu: 0xff7a1a, sari: 0xffc420, yesil: 0x2fb350, turkuaz: 0x17a89d, mavi: 0x1f6ae0,
  mor: 0x7a45da, pembe: 0xf5488f, beyaz: 0xf8f8f5, krem: 0xfff0d2, ahsap: 0xdba463, koyuAhsap: 0xa06a3c, gri: 0xb9c2cf, siyah: 0x2a2233 };
const CANLI = [R.kirmizi, R.turuncu, R.sari, R.yesil, R.turkuaz, R.mavi, R.mor, R.pembe];
function kupEkle(liste, boyut, y, renk, panel, ry = 0, x = 0, z = 0) {
  const cy = y + boyut / 2, b = boyut;
  liste.push(p(yKutu(b, b, b, b * 0.09), renk, x, cy, z, 0, ry, 0));
  const s = b * 0.66, d = b / 2 + 0.005, cR = b * 0.36;
  for (let i = 0; i < 4; i++) {
    const a = ry + i * PI / 2, sn = Math.sin(a), cs = Math.cos(a);
    liste.push(
      p(yKutu(s, s, 0.055, 0.02), panel, x + sn * d, cy, z + cs * d, 0, a, 0),
      p(yKutu(s * 0.82, s * 0.82, 0.025, 0.012), 0xffffff, x + sn * (d + 0.018), cy, z + cs * (d + 0.018), 0, a, 0)
    );
    // Yüzlerde renkli kabartma şekil (kare/baklava/daire/üçgen dönüşümlü)
    const amblem = i % 2 === 0
      ? p(yKutu(b * 0.26, b * 0.26, 0.03, 0.012), renk, x + sn * (d + 0.03), cy, z + cs * (d + 0.03), 0, a, PI / 4)
      : p(sil(12), renk, x + sn * (d + 0.03), cy, z + cs * (d + 0.03), PI / 2, 0, -a, b * 0.16, 0.028, b * 0.16);
    liste.push(amblem);
  }
  liste.push(
    p(yKutu(s, 0.055, s, 0.02), panel, x, y + b + 0.005, z, 0, ry, 0),
    p(sil(12), renk, x, y + b + 0.03, z, 0, ry, 0, b * 0.17, 0.03, b * 0.17)
  );
  // Köşe ahşap perçin noktaları (üst)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const rx = sx * cR, rz = sz * cR, wx = rx * Math.cos(ry) + rz * Math.sin(ry), wz = -rx * Math.sin(ry) + rz * Math.cos(ry);
    liste.push(p(kure(6), R.krem, x + wx, y + b + 0.01, z + wz, 0, 0, 0, b * 0.032));
  }
}

export const MOTOR = { THREE, R, CANLI, PI, p, birlestir, yuz, yuzeyli, yuzBul, yuzeyZaman, yuzeyDoku, kure, sil, koni, kapsul, simit, yKutu, kupEkle, dokuYap, mPlastik, mPelus, mBoya, mCam, mKumas, mDokuma, mTen, mGoz, mParlak, mMetal, mCelik, mElmas, N, sade, geoInce, dogaInce, grafikDuzeyi, govdeOr, rast, sinirla, yaklas, _eul, _renk, sekilKur, yuzeyKur, cizer, kumasBump, nesneKur };
export const O_PARCA = { N, sade, geoInce, dogaInce, grafikDuzeyi, THREE, R, CANLI, PI, p, birlestir, yuz, yuzeyli, yuzBul, yuzeyZaman, yuzeyDoku, govde: (ist, a) => govdeOr(THREE, ist, a), kure, sil, koni, kapsul, simit, yKutu, kupEkle, dokuYap, mPlastik, mPelus, mBoya, mCam, mKumas, mDokuma, mTen, mGoz, mParlak, mMetal, mCelik, rast, sinirla, yaklas };
export const O_ADLARI = ["N","sade","geoInce","dogaInce","PZ","grafikDuzeyi","boya","aracRengi","dinoAdim","dinoKopya","G","dar","KALCA_Y","KOSU","oyuncuAdlari","t","Z","THREE","sahne","kamera","R","CANLI","PI","p","birlestir","yuz","yuzeyli","yuzBul","yuzeyZaman","yuzeyDoku","govde","kure","sil","koni","kapsul","simit","yKutu","kupEkle","dokuYap","mPlastik","mPelus","mBoya","mCam","mKumas","mDokuma","mTen","mGoz","mParlak","mMetal","mCelik","rast","sinirla","yaklas","cal","sesOynat","parAt","durumYaz","solYaz","sagYaz","ortaYaz","hPoz","hBak","fov","kamHiz","kisiler","ikiP","bekciYap","oyuncular","kosuYol","ucuncu","kotu","kameraKontrol","flas","D","yeniDurus","durusSifir","durusUygula","karakter","diger","karakterTak","elmasEkle","elmasYap","elmasGeoYap","elmasListe","ELMAS_PUAN","elmasAl","tus","isaretci","zaman","bitir","sarsinti","ses","eller","oyuncuYaz","zeminKaydir","izYap","karliUfuk","ikiTakip","hareketEnerji","direksiyon","egilmeGaz","ayakGaz","ayakUyari","yanKayma","elYuk","altSalla","yatis","adimHiz","uzuvHiz","uzuvSifirla","tehlike","sureBar","araSayim","sesDongu","muzikBastan","muzikSure","susGoster","zeminHarita","zeminGoster","has","ZEMIN_EN","ZEMIN_BOY","zeminZ"];
