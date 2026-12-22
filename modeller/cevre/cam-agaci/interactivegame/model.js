// Çam Ağacı (cevre/cam-agaci) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.3 @ 897b278 — cevre.js: agacL (satır 153-159)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/cam-agaci/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"cam-agaci","ad":"Çam Ağacı","kategori":"cevre","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.3","commit":"897b27865cf97c491eca9d819ee5ca46b6424c93"}],"ucgen":1908,"olcu":[4.897,7.131,4.32]};
export default function olustur(secenek) { return modelKur("cam-agaci", secenek); }
