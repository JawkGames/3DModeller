// Saklambaç Köyü (tamamı) (cevre/saklambac-koyu) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.3 @ 897b278 — saklambac.js: parkKur (satır 298-423), detayKatmani (satır 743-751), ortamDetay (satır 625-741)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/saklambac-koyu/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"saklambac-koyu","ad":"Saklambaç Köyü (tamamı)","kategori":"cevre","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.3","commit":"897b27865cf97c491eca9d819ee5ca46b6424c93"}],"ucgen":893756,"olcu":[340,88.324,340]};
export default function olustur(secenek) { return modelKur("saklambac-koyu", secenek); }
