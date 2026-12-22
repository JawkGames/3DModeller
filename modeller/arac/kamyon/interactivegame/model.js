// Kamyon (arac/kamyon) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.2 @ 36d6821 — saklambac.js: aracKur (satır 187-217), aracDetay (satır 511-538)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/arac/kamyon/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"kamyon","ad":"Kamyon","kategori":"arac","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.2","commit":"36d6821b91225f2c3e424de95d5d961052fe16f5"}],"ucgen":12720,"olcu":[4.462,4.76,8.732]};
export default function olustur(secenek) { return modelKur("kamyon", secenek); }
