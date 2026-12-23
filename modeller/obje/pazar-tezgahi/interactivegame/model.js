// Pazar Tezgâhı (obje/pazar-tezgahi) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/InteractiveGame 6.5 @ d0244d6 — saklambac.js: tezgahKur (satır 286-291), siperKur (satır 268-268)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/obje/pazar-tezgahi/interactivegame/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/interactivegame/arsiv.js";
export const BILGI = {"id":"pazar-tezgahi","ad":"Pazar Tezgâhı","kategori":"obje","kaynak":[{"repo":"JawkGames/InteractiveGame","surum":"6.5","commit":"d0244d63a1715f75d18e3891bc77702a0d9aadd8"}],"ucgen":5736,"olcu":[5.47,3.44,3.6]};
export default function olustur(secenek) { return modelKur("pazar-tezgahi", secenek); }
