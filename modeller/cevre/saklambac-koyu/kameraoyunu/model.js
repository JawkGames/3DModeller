// Saklambaç Köyü (tamamı) (cevre/saklambac-koyu) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.09 @ e2f4fd6 — saklambac.js: parkKur (satır 266-407), detayKatmani (satır 717-725), ortamDetay (satır 585-715)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/saklambac-koyu/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"saklambac-koyu","ad":"Saklambaç Köyü (tamamı)","kategori":"cevre","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.09","commit":"e2f4fd62687934906f24a314e762758c01e83c6d"}],"ucgen":612788,"olcu":[340,88.324,340]};
export default function olustur(secenek) { return modelKur("saklambac-koyu", secenek); }
