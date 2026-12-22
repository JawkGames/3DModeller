// Ahşap Gözetleme Kulesi (cevre/gozetleme-kulesi) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.10 @ 5b6bbe5 — saklambac.js: kuleKur (satır 220-246), kuleDetay (satır 558-578)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/gozetleme-kulesi/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"gozetleme-kulesi","ad":"Ahşap Gözetleme Kulesi","kategori":"cevre","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.10","commit":"5b6bbe5f826eb695ff5546b05f7642a5453aa4e2"}],"ucgen":4352,"olcu":[5.096,8.708,6.716]};
export default function olustur(secenek) { return modelKur("gozetleme-kulesi", secenek); }
