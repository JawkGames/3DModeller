// Kamp Çadırı (cevre/kamp-cadiri) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.3 @ 897b278 — saklambac.js: cadirKur (satır 249-259), cadirDetay (satır 579-592)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/kamp-cadiri/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"kamp-cadiri","ad":"Kamp Çadırı","kategori":"cevre","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.3","commit":"897b27865cf97c491eca9d819ee5ca46b6424c93"}],"ucgen":11228,"olcu":[4.947,2.657,6.98]};
export default function olustur(secenek) { return modelKur("kamp-cadiri", secenek); }
