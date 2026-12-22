// Çam Ağacı (cevre/cam-agaci) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.09 @ e2f4fd6 — cevre.js: agacL (satır 209-215)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/cam-agaci/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"cam-agaci","ad":"Çam Ağacı","kategori":"cevre","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.09","commit":"e2f4fd62687934906f24a314e762758c01e83c6d"}],"ucgen":6146,"olcu":[5.351,7.417,5.479]};
export default function olustur(secenek) { return modelKur("cam-agaci", secenek); }
