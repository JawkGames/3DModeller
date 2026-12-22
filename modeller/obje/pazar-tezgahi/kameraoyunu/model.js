// Pazar Tezgâhı (obje/pazar-tezgahi) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.10 @ 5b6bbe5 — saklambac.js: tezgahKur (satır 286-291), siperKur (satır 268-268)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/obje/pazar-tezgahi/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"pazar-tezgahi","ad":"Pazar Tezgâhı","kategori":"obje","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.10","commit":"5b6bbe5f826eb695ff5546b05f7642a5453aa4e2"}],"ucgen":4472,"olcu":[5.47,3.44,3.6]};
export default function olustur(secenek) { return modelKur("pazar-tezgahi", secenek); }
