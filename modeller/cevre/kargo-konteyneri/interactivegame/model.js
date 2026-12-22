// Kargo Konteyneri (cevre/kargo-konteyneri) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.3 @ 897b278 — saklambac.js: konteynerKur (satır 125-164), konteynerDetay (satır 504-526)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/kargo-konteyneri/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"kargo-konteyneri","ad":"Kargo Konteyneri","kategori":"cevre","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.3","commit":"897b27865cf97c491eca9d819ee5ca46b6424c93"}],"ucgen":17732,"olcu":[6.525,4.5,7.1]};
export default function olustur(secenek) { return modelKur("kargo-konteyneri", secenek); }
