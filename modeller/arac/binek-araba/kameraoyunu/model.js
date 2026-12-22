// Binek Araba (arac/binek-araba) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.10 @ 5b6bbe5 — saklambac.js: aracKur (satır 187-217), aracDetay (satır 529-556)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/arac/binek-araba/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"binek-araba","ad":"Binek Araba","kategori":"arac","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.10","commit":"5b6bbe5f826eb695ff5546b05f7642a5453aa4e2"}],"ucgen":4928,"olcu":[3.264,2.22,5.816]};
export default function olustur(secenek) { return modelKur("binek-araba", secenek); }
