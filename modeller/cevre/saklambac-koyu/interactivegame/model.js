// Saklambaç Köyü (tamamı) (cevre/saklambac-koyu) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.2 @ 36d6821 — saklambac.js: parkKur (satır 266-406), detayKatmani (satır 716-724), ortamDetay (satır 584-714)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/saklambac-koyu/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"saklambac-koyu","ad":"Saklambaç Köyü (tamamı)","kategori":"cevre","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.2","commit":"36d6821b91225f2c3e424de95d5d961052fe16f5"}],"ucgen":893756,"olcu":[340,88.324,340]};
export default function olustur(secenek) { return modelKur("saklambac-koyu", secenek); }
