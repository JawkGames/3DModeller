// Saklambaç Köyü (tamamı) (cevre/saklambac-koyu) — oyundaki hâliyle aynı kodla kurulur (aynı malzeme, doku ve gölgelendirici).
// Kaynak:
//   JawkGames/kameraoyunu 0.10 @ 5b6bbe5 — saklambac.js: parkKur (satır 298-424), detayKatmani (satır 744-752), ortamDetay (satır 626-742)
// Kullanım (three.js; oyunlarla aynı three adresi: https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js):
//   import olustur from "./modeller/cevre/saklambac-koyu/kameraoyunu/model.js";
//   sahne.add(olustur());          // THREE.Group, tabanı y = 0, ortası x = z = 0
import { modelKur } from "../../../../motor/kameraoyunu/arsiv.js";
export const BILGI = {"id":"saklambac-koyu","ad":"Saklambaç Köyü (tamamı)","kategori":"cevre","kaynak":[{"repo":"JawkGames/kameraoyunu","surum":"0.10","commit":"5b6bbe5f826eb695ff5546b05f7642a5453aa4e2"}],"ucgen":612788,"olcu":[340,88.324,340]};
export default function olustur(secenek) { return modelKur("saklambac-koyu", secenek); }
