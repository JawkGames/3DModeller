// Ahşap Gözetleme Kulesi (cevre/gozetleme-kulesi) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.09 @ e2f4fd6 — saklambac.js: kuleKur (satır 220-246), kuleDetay (satır 541-561)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/gozetleme-kulesi/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"gozetleme-kulesi","ad":"Ahşap Gözetleme Kulesi","kategori":"cevre","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.09","commit":"e2f4fd62687934906f24a314e762758c01e83c6d"}],"ucgen":4352,"olcu":[5.096,8.708,6.716]};
export default function olustur(secenek) { return modelKur("gozetleme-kulesi", secenek); }
