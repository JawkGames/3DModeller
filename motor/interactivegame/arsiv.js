// Interactive Game (JawkGames/InteractiveGame) arşiv motoru — kendiliğinden üretildi (scripts/guncelle.mjs), elle düzenleme güncellemede silinir.
// Kaynak: 6.5 @ d0244d63a1715f75d18e3891bc77702a0d9aadd8 (2026-12-22T19:42:59+03:00)
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";
import { MOTOR, O_PARCA, O_ADLARI } from "./__motor.js";
import { cekirdek } from "../cekirdek.js";
import ortak0 from "./cevre.js";
import oyun0 from "./saklambac.js";

export const KAYNAK = {"ad":"interactivegame","repo":"JawkGames/InteractiveGame","surum":"6.5","commit":"d0244d63a1715f75d18e3891bc77702a0d9aadd8","tarih":"2026-12-22T19:42:59+03:00","three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js"};
const KOVALAR = {"saklambac":{"doga":"cevre.dogal","plastik":"mPlastik","boya":"mBoya","cam":"mCam","celik":"mCelik","parlak":"mParlak","kaba":"mPlastik"},"doga":{"doga":"cevre.dogal","plastik":"mPlastik"}};
const DOSYALAR = { "saklambac.js": oyun0 };
const TARIF = {
  "koy-evi": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.evKur(B, 0, 0, 6.6, 5.6, 3.4, 0xfff0d2, R.kirmizi); F.evDetay(B, D.yapilar.ev.at(-1)); } },
  "kargo-konteyneri": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.konteynerKur(B, 0, 0, 4.4, 6.8, 3.2, 0x2ec4b6); F.konteynerDetay(B, D.yapilar.konteyner.at(-1)); } },
  "gozetleme-kulesi": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.kuleKur(B, 0, 0, 3.2); F.kuleDetay(B, D.yapilar.kule.at(-1)); } },
  "kamp-cadiri": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.cadirKur(B, 0, 0, R.turuncu); F.cadirDetay(B, D.yapilar.cadir.at(-1)); } },
  "telefon-kulubesi": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.dolapKur(B, 0, 0, R.kirmizi, true); } },
  "ahsap-dolap": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.dolapKur(B, 0, 0, 0x8f5e38, false); } },
  "kamyon": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.aracKur(B, "kamyon", 0, 0, R.sari); F.aracDetay(B, D.yapilar.arac.at(-1)); } },
  "binek-araba": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.aracKur(B, "araba", 0, 0, R.kirmizi); F.aracDetay(B, D.yapilar.arac.at(-1)); } },
  "yaprakli-agac": { dosya: null, kovalar: "doga", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { O.cevre.agacL(B.doga, 0, 0, 1.55, "yaprak"); } },
  "cam-agaci": { dosya: null, kovalar: "doga", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { O.cevre.agacL(B.doga, 0, 0, 1.63, "cam"); } },
  "cali": { dosya: null, kovalar: "doga", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { O.cevre.caliL(B.doga, 0, 0, 2.05); } },
  "kaya": { dosya: null, kovalar: "doga", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { B.plastik.push(O.p(O.cevre.tasGeo, 0x8b929e, 0, 0, 0, 0, 0, 0, 0.9, 0.55, 0.75)); } },
  "cesme": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.cesmeKur(B, 0, 0); F.cesmeDetay(B, 0, 0); } },
  "park-banki": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.bankKur(B, 0, 0, 0); } },
  "sokak-lambasi": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.lambaKur(B, 0, 0); F.lambaDetay(B, 0, 0); } },
  "pazar-tezgahi": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.tezgahKur(B, 0, 0, R.kirmizi, 0); } },
  "piknik-masasi": { dosya: "saklambac.js", kovalar: "saklambac", ortala: true, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { F.masaKur(B, 0, 0); F.masaDetay(B, 0, 0); } },
  "saklambac-koyu": { dosya: "saklambac.js", kovalar: "saklambac", ortala: false, kaynak: "interactivegame",
    kur({ F, D, B, O, R, THREE, oyun, grup, PI }) { oyun.kur(); const g = D.grup; g.position.set(0, 0, 0); g.visible = true; return g; } }
};
export const modelKur = cekirdek({ THREE, MOTOR, O_PARCA, O_ADLARI, KOVALAR, TARIF, DOSYALAR, hazirla: O => { if (!O.cevre) O.cevre = ortak0(O); } });
export default modelKur;
