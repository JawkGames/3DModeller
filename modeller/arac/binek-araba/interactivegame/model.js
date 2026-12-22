// Binek Araba (arac/binek-araba) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.2 @ 36d6821 — saklambac.js: aracKur (satır 187-217), aracDetay (satır 511-538)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/arac/binek-araba/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"binek-araba","ad":"Binek Araba","kategori":"arac","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.2","commit":"36d6821b91225f2c3e424de95d5d961052fe16f5"}],"ucgen":10304,"olcu":[3.262,2.22,5.822]};
export default function olustur(secenek) { return modelKur("binek-araba", secenek); }
