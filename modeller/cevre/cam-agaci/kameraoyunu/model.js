// Çam Ağacı (cevre/cam-agaci) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.10 @ 5b6bbe5 — cevre.js: agacL (satır 209-215)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/cam-agaci/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"cam-agaci","ad":"Çam Ağacı","kategori":"cevre","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.10","commit":"5b6bbe5f826eb695ff5546b05f7642a5453aa4e2"}],"ucgen":6146,"olcu":[5.351,7.417,5.479]};
export default function olustur(secenek) { return modelKur("cam-agaci", secenek); }
