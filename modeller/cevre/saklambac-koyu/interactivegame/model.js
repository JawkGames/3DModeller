// Saklambaç Köyü (tamamı) (cevre/saklambac-koyu) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.5 @ d0244d6 — saklambac.js: parkKur (satır 298-423), detayKatmani (satır 743-751), ortamDetay (satır 625-741)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/saklambac-koyu/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"saklambac-koyu","ad":"Saklambaç Köyü (tamamı)","kategori":"cevre","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.5","commit":"d0244d63a1715f75d18e3891bc77702a0d9aadd8"}],"ucgen":893756,"olcu":[340,88.324,340]};
export default function olustur(secenek) { return modelKur("saklambac-koyu", secenek); }
