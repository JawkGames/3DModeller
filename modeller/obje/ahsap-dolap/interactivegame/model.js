// Ahşap Dolap (obje/ahsap-dolap) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.5 @ d0244d6 — saklambac.js: dolapKur (satır 167-184)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/obje/ahsap-dolap/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"ahsap-dolap","ad":"Ahşap Dolap","kategori":"obje","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.5","commit":"d0244d63a1715f75d18e3891bc77702a0d9aadd8"}],"ucgen":1860,"olcu":[2.26,2.71,2.288]};
export default function olustur(secenek) { return modelKur("ahsap-dolap", secenek); }
