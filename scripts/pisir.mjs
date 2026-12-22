// GLB için yüzey pişirme. Oyunda (yuzey.js) her köşe "yuz" = [pürüz, metallik, tür, lif yönü] taşır ve gölgelendirici dokuyu nesne uzayında
// kutu izdüşümüyle örer. glTF'te özel gölgelendirici olmadığı için burada aynı şey kalıcı veriye çevrilir:
//   • her yüzey türü (+ pürüz / metallik) ayrı malzeme olur,
//   • her türe oyunun kendi 256² doku tuvalinden, gölgelendiricideki katsayılarla renk çarpanı + normal dokusu üretilir,
//   • UV = gölgelendiricideki gibi baskın eksene göre kutu izdüşümü × türün ölçeği (lif yönü de çevrilir).
// three.js'te tam hâli için model.js kullanılır; GLB başka motorlar içindir.
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createCanvas } from "@napi-rs/canvas";

// Gölgelendiricideki doku ölçeği (kat) ve renk / yükseklik katsayıları: d = doku - 0.5 (r bulut, g tane, b lif)
const KAT = t => (t < 1.5 ? 1.6 : t < 2.5 ? 0.62 : t < 3.5 ? 0.75 : t < 4.5 ? 1.4 : t < 5.5 ? 1.8 : t < 7.5 ? 1.1 : t > 15.5 ? 1.0 : t > 10.5 ? 0.13 : 0.5);
const FORMUL = {
  1: d => [1 + d.r * 0.04 + d.g * 0.025, d.r * 0.05 + d.g * 0.04],
  2: d => { const ha = d.b * 1.15 + d.r * 0.35; return [[1 + ha * 0.52, 1 + ha * 0.62, 1 + ha * 0.72], d.b * 0.5]; },
  3: d => [1 + d.r * 0.44 + d.g * 0.2, d.r * 1.25 + d.g * 0.34],
  4: d => [1 + d.r * 0.14 + d.b * 0.1, d.b * 0.09],
  5: d => [1 + d.r * 0.22 + d.g * 0.12, d.g * 0.25],
  6: d => [1 + d.r * 0.2, d.r * 0.3],
  7: d => [1 + d.r * 0.34 + d.b * 0.42 + d.g * 0.2, d.b * 0.34 + d.r * 0.5],
  8: d => [1 + d.r * 0.3, 0], 9: d => [1 + d.r * 0.3, 0],
  10: d => [1 + d.r * 0.07, d.r * 0.7 + d.g * 0.1],
  11: d => [1 + d.r * 0.12, d.r * 1.9],
  14: d => [1 + d.r * 0.6, d.r * 0.3],
  15: d => [1 + d.b * 0.87, d.b * 0.42]
};
for (const t of [16, 17, 18, 19]) FORMUL[t] = d => [1 + d.r * 0.1 + d.g * 0.1, d.r * 0.36];
const TUGLA = 13, ISIK = 12;
const YUKSEKLIK = 0.03;      // gölgelendiricideki kabartma: 0.03 m × yükseklik

function dokuUret(tur, kaynak) {
  const N = 256, c = createCanvas(N, N), cx = c.getContext("2d");
  const renk = new Float32Array(N * N * 3), yuk = new Float32Array(N * N);
  if (tur === TUGLA) {      // 4 tuğla × 8 sıra = 1.04 × 0.72 m; derz açık, her tuğla ayrı ton
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const by = y / N * 8, sr = Math.floor(by), bx = x / N * 4 + 0.5 * (sr % 2), fx = bx % 1, fy = by % 1;
      const derz = fx < 0.03 || fx > 0.97 || fy < 0.08 || fy > 0.92;
      const t = (Math.sin((Math.floor(bx) % 4) * 12.99 + sr * 78.23) * 43758.5) % 1, ton = 0.8 + 0.34 * Math.abs(t);
      const i = y * N + x;
      for (let k = 0; k < 3; k++) renk[i * 3 + k] = derz ? 1.12 : ton;
      yuk[i] = derz ? 0 : 0.5;
    }
  } else {
    const kd = kaynak.getContext("2d").getImageData(0, 0, N, N).data, f = FORMUL[tur];
    for (let i = 0; i < N * N; i++) {
      const d = { r: kd[i * 4] / 255 - 0.5, g: kd[i * 4 + 1] / 255 - 0.5, b: kd[i * 4 + 2] / 255 - 0.5 };
      const [m, h] = f(d), mm = Array.isArray(m) ? m : [m, m, m];
      for (let k = 0; k < 3; k++) renk[i * 3 + k] = mm[k];
      yuk[i] = h;
    }
  }
  let ust = 0; for (const v of renk) ust = Math.max(ust, v);
  const kat = tur === TUGLA ? 1 / 1.04 : KAT(tur), pikselMetre = N * kat;
  const rim = cx.createImageData(N, N), nim = createCanvas(N, N).getContext("2d").createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    for (let k = 0; k < 3; k++) rim.data[i * 4 + k] = Math.round(255 * Math.min(1, renk[i * 3 + k] / ust));
    rim.data[i * 4 + 3] = 255;
    const h = (xx, yy) => yuk[((yy + N) % N) * N + ((xx + N) % N)];
    const dx = (h(x + 1, y) - h(x - 1, y)) / 2 * pikselMetre * YUKSEKLIK, dy = (h(x, y + 1) - h(x, y - 1)) / 2 * pikselMetre * YUKSEKLIK;
    const L = Math.hypot(dx, dy, 1);
    nim.data[i * 4] = Math.round(127.5 * (-dx / L + 1)); nim.data[i * 4 + 1] = Math.round(127.5 * (dy / L + 1)); nim.data[i * 4 + 2] = Math.round(127.5 * (1 / L + 1)); nim.data[i * 4 + 3] = 255;
  }
  cx.putImageData(rim, 0, 0);
  const nc = createCanvas(N, N); nc.getContext("2d").putImageData(nim, 0, 0);
  const harita = new THREE.CanvasTexture(c); harita.colorSpace = THREE.SRGBColorSpace; harita.wrapS = harita.wrapT = THREE.RepeatWrapping;
  const normal = new THREE.CanvasTexture(nc); normal.colorSpace = THREE.NoColorSpace; normal.wrapS = normal.wrapT = THREE.RepeatWrapping;
  return { harita, normal, ust };
}

const yuzeyliMi = m => { try { const k = m && m.customProgramCacheKey && m.customProgramCacheKey(); const e = typeof k === "string" && k.match(/\|yz6([a-z]*)$/); return e ? e[1] : null; } catch (e) { return null; } };

export function pisir(kok, { doku, YUZ }) {
  const dokular = new Map(), kullanilan = new Set();
  const dokuAl = t => { if (!dokular.has(t)) dokular.set(t, dokuUret(t, doku)); return dokular.get(t); };
  const degis = [];
  kok.traverse(n => { if (n.isMesh && !Array.isArray(n.material) && n.geometry.attributes.yuz) { const s = yuzeyliMi(n.material); if (s !== null) degis.push([n, s]); } });
  const n3 = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (const [mesh, sabit] of degis) {
    const g0 = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry;
    const P = g0.attributes.position, Nn = g0.attributes.normal, C = g0.attributes.color, Y = g0.attributes.yuz;
    const S = sabit && YUZ[sabit];
    const kumeler = new Map();
    for (let i = 0; i < P.count; i += 3) {
      const y = S ? [S[0], S[1], S[2] / 255, Y.getW(i)] : [Y.getX(i), Y.getY(i), Y.getZ(i), Y.getW(i)];
      const tur = Math.floor(y[2] * 255 + 0.5);
      const anahtar = tur + "|" + Math.round(y[0] * 50) + "|" + Math.round(y[1] * 20);
      let k = kumeler.get(anahtar);
      if (!k) kumeler.set(anahtar, k = { tur, pur: y[0], met: y[1], p: [], n: [], c: [], uv: [] });
      a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, i + 1); c.fromBufferAttribute(P, i + 2);
      n3.subVectors(c, b).cross(a.clone().sub(b)).normalize();
      // gölgelendirici: lif ekseni y olacak biçimde döndür, sonra baskın eksen
      const cevir = v => (y[3] < 0.25 ? [v.y, v.x, v.z] : y[3] > 0.75 ? [v.x, v.z, v.y] : [v.x, v.y, v.z]);
      let an = cevir(n3).map(Math.abs);
      for (const [j, v] of [[i, a], [i + 1, b], [i + 2, c]]) {
        k.p.push(v.x, v.y, v.z);
        if (Nn) k.n.push(Nn.getX(j), Nn.getY(j), Nn.getZ(j));
        if (C) k.c.push(C.getX(j), C.getY(j), C.getZ(j));
        let uv;
        if (tur === TUGLA) {
          const bn = [Math.abs(n3.x), Math.abs(n3.y), Math.abs(n3.z)];
          uv = bn[1] > 0.7 ? [v.x / 1.04, v.z / 0.72] : [(bn[0] > bn[2] ? v.z : v.x) / 1.04, v.y / 0.72];
        } else {
          const q = cevir(v), kat = KAT(tur);
          uv = an[0] > an[1] && an[0] > an[2] ? [q[2], q[1]] : an[2] > an[1] ? [q[0], q[1]] : [q[0], q[2]];
          uv = [uv[0] * kat, uv[1] * kat];
        }
        k.uv.push(uv[0], uv[1]);
      }
    }
    const grup = new THREE.Group();
    grup.name = mesh.name; grup.position.copy(mesh.position); grup.quaternion.copy(mesh.quaternion); grup.scale.copy(mesh.scale);
    const taban = mesh.material;
    for (const k of kumeler.values()) {
      const dokulu = FORMUL[k.tur] || k.tur === TUGLA;
      const d = dokulu ? dokuAl(k.tur) : null;
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(k.p, 3));
      if (k.n.length) g.setAttribute("normal", new THREE.Float32BufferAttribute(k.n, 3)); else g.computeVertexNormals();
      if (k.c.length) {
        const ust = d ? d.ust : 1, cc = new Uint8Array(k.c.length);
        for (let i = 0; i < cc.length; i++) { const lin = k.c[i] * ust; cc[i] = Math.round(255 * Math.min(1, lin)); }
        g.setAttribute("color", new THREE.BufferAttribute(cc, 3, true));
      }
      if (dokulu) g.setAttribute("uv", new THREE.Float32BufferAttribute(k.uv, 2));
      const gm = mergeVertices(g, 1e-4);
      const m = new THREE.MeshStandardMaterial({ vertexColors: !!k.c.length, color: taban.color ? taban.color.clone() : 0xffffff,
        roughness: k.tur > 0 || k.pur > 0 ? THREE.MathUtils.clamp(k.pur, 0.05, 1) : taban.roughness ?? 0.5,
        metalness: k.met > 0 ? k.met : taban.metalness ?? 0, transparent: !!taban.transparent, opacity: taban.opacity ?? 1, side: taban.side });
      if (taban.isMeshPhysicalMaterial && taban.clearcoat) m.userData.clearcoat = taban.clearcoat;
      if (d) { m.map = d.harita; m.normalMap = d.normal; kullanilan.add(k.tur); }
      if (k.tur === ISIK && k.c.length) {      // kendi ışığı: ortalama renkle parlar
        let r = 0, gg = 0, bb = 0; for (let i = 0; i < k.c.length; i += 3) { r += k.c[i]; gg += k.c[i + 1]; bb += k.c[i + 2]; }
        const s = 3 / k.c.length; m.emissive.setRGB(r * s, gg * s, bb * s); m.emissiveIntensity = 1;
      }
      m.name = (Object.keys(YUZ).find(a => YUZ[a][2] === k.tur) || "tur" + k.tur);
      const yeni = new THREE.Mesh(gm, m);
      yeni.name = mesh.name + "_" + m.name; yeni.castShadow = mesh.castShadow; yeni.receiveShadow = mesh.receiveShadow;
      grup.add(yeni);
    }
    for (const ch of [...mesh.children]) grup.add(ch);
    mesh.parent.add(grup); mesh.removeFromParent();
  }
  return [...kullanilan].map(t => Object.keys(YUZ).find(a => YUZ[a][2] === t) || "tur" + t);
}
