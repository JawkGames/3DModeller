// Ahşap Gözetleme Kulesi (cevre/gozetleme-kulesi) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.5 @ d0244d6 — saklambac.js: kuleKur (satır 220-246), kuleDetay (satır 557-577)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/gozetleme-kulesi/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"gozetleme-kulesi","ad":"Ahşap Gözetleme Kulesi","kategori":"cevre","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.5","commit":"d0244d63a1715f75d18e3891bc77702a0d9aadd8"}],"ucgen":6184,"olcu":[5.096,8.72,6.716]};
export default function olustur(secenek) { return modelKur("gozetleme-kulesi", secenek); }
