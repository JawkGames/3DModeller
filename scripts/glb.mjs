// Modeli GLB'ye döker. Oyundaki yüzey gölgelendiricisi (yuzey.js) başka motorlarda yok: o parçalar yüzey türüne göre ayrı malzemeye
// bölünür, her türe oyunun kendi doku tuvalinden pişirilmiş renk + normal dokusu ve kutu izdüşümlü UV verilir (pisir.mjs).
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import crypto from "node:crypto";
import { pisir } from "./pisir.mjs";

export function geoOzet(kok) {
  kok.updateMatrixWorld(true);
  const h = crypto.createHash("sha256"), v = new THREE.Vector3();
  let ucgen = 0, parca = 0;
  kok.traverse(n => {
    if (!n.isMesh) return;
    parca++;
    const g = n.geometry, p = g.attributes.position, c = g.attributes.color;
    ucgen += (g.index ? g.index.count : p.count) / 3;
    h.update(n.name + "|" + (n.material?.type || "") + "|");
    const yuv = x => Math.round(x * 1e4);
    const a = new Int32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(n.matrixWorld); a[i * 3] = yuv(v.x); a[i * 3 + 1] = yuv(v.y); a[i * 3 + 2] = yuv(v.z); }
    h.update(Buffer.from(a.buffer));
    if (c) { const b = new Int32Array(c.count * c.itemSize); for (let i = 0; i < b.length; i++) b[i] = Math.round(c.array[i] * 1e3); h.update(Buffer.from(b.buffer)); }
    if (g.index) h.update(Buffer.from(new Uint32Array(g.index.array).buffer));
  });
  const k = new THREE.Box3().setFromObject(kok), s = k.getSize(new THREE.Vector3());
  return { ozet: h.digest("hex").slice(0, 16), ucgen: Math.round(ucgen), parca, olcu: [s.x, s.y, s.z].map(x => +x.toFixed(3)) };
}

export async function glbYap(kok, yuzey = null) {
  const dis = kok.clone(true);      // pişirme kopyada yapılır, three.js modeli bozulmaz
  const dokular = yuzey && yuzey.doku ? pisir(dis, yuzey) : [];
  const veri = await new GLTFExporter().parseAsync(dis, { binary: true, onlyVisible: true, maxTextureSize: 1024 });
  return { veri, dokular };
}
