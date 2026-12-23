// Binek Araba (arac/binek-araba) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.5 @ d0244d6 — saklambac.js: aracKur (satır 187-217), aracDetay (satır 528-555)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/arac/binek-araba/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"binek-araba","ad":"Binek Araba","kategori":"arac","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.5","commit":"d0244d63a1715f75d18e3891bc77702a0d9aadd8"}],"ucgen":10304,"olcu":[3.262,2.22,5.822]};
export default function olustur(secenek) { return modelKur("binek-araba", secenek); }
