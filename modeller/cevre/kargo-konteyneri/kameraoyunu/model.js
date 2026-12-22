// Kargo Konteyneri (cevre/kargo-konteyneri) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.09 @ e2f4fd6 — saklambac.js: konteynerKur (satır 125-164), konteynerDetay (satır 488-510)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/kargo-konteyneri/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"kargo-konteyneri","ad":"Kargo Konteyneri","kategori":"cevre","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.09","commit":"e2f4fd62687934906f24a314e762758c01e83c6d"}],"ucgen":12708,"olcu":[6.525,4.501,7.1]};
export default function olustur(secenek) { return modelKur("kargo-konteyneri", secenek); }
