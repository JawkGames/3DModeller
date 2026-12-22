// Kaya (cevre/kaya) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.09 @ e2f4fd6 — nesne.js: kayaGeo (satır 43-46)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/kaya/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"kaya","ad":"Kaya","kategori":"cevre","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.09","commit":"e2f4fd62687934906f24a314e762758c01e83c6d"}],"ucgen":180,"olcu":[1.665,1.007,1.584]};
export default function olustur(secenek) { return modelKur("kaya", secenek); }
