# 3DModeller

JawkGames oyunlarında kodla çizilen 3D modellerin arşivi. Her model kullanıma hazırdır ve nereden alındığı yazılıdır.

- **`model.glb`**: her motor (Unity, Godot, Blender, three.js…) için. Oyundaki yüzey dokuları (ahşap damarı, taş, metal, kauçuk, tuğla…) renk + normal dokusu olarak pişirilmiştir.
- **`model.js`**: three.js oyunları için. Modeli oyundaki kodun aynısıyla kurar (aynı malzeme, gölgelendirici ve doku), `THREE.Group` döndürür.
- **`kaynak.json`** / **`README.md`**: hangi oyunun hangi sürümünden, hangi dosyanın hangi fonksiyonundan (satır linkiyle) alındığı.

Önizleme: `onizleme.html` (bütün modelleri listeler, GLB ya da oyundaki hâliyle döndürerek gösterir).

## Klasörler

```
modeller/
  cevre/      binalar, ağaçlar, kayalar, haritalar
  obje/       eşyalar, dolaplar, kulübeler
  arac/       araçlar
  karakter/   karakterler
  silah/      silahlar
motor/        kaynak oyunların motoru (oyundan kendiliğinden kopyalanır; model.js bunu kullanır)
scripts/      güncelleme betikleri
kaynaklar.json  kaynak oyunlar + model listesi (tarifler)
katalog.json    son güncellemenin özeti
```

Aynı model iki oyunda birebir aynıysa tek klasör olur (iki kaynak da yazılır). Farklıysa model klasörünün içinde her oyunun kendi alt klasörü olur (ör. `modeller/cevre/koy-evi/kameraoyunu/`, `.../interactivegame/`).

## Kullanım (three.js)

Oyunlarla aynı three adresi kullanılmalı (`https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js`):

```js
import olustur from "./3DModeller/modeller/cevre/koy-evi/kameraoyunu/model.js";
const ev = olustur();          // tabanı y = 0, ortası x = z = 0
sahne.add(ev);
```

GLB için: `new GLTFLoader().load(".../model.glb", g => sahne.add(g.scene))`.

## Güncelleme

```bash
npm install
node scripts/guncelle.mjs            # bütün modeller, oyunların GitHub'daki son hâlinden
node scripts/guncelle.mjs koy-evi    # yalnız seçilenler
```

Betik kaynak oyunları çeker, motorlarını `motor/`a taşır, her modeli yeniden kurar, GLB'ye döker ve sonunda hangi modelin değiştiğini yazar (`RAPOR`).
Yeni model eklemek: `kaynaklar.json` → `modeller` listesine bir satır (kategori, ad, kaynak dosya, fonksiyonlar, kurulum satırı).

## Modeller

<!-- LISTE -->
| Kategori | Model | Sürümler | Kaynak |
|---|---|---|---|
| Araç | [Binek Araba](modeller/arac/binek-araba/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Araç | [Kamyon](modeller/arac/kamyon/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Çalı Öbeği](modeller/cevre/cali/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Çam Ağacı](modeller/cevre/cam-agaci/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Süs Çeşmesi](modeller/cevre/cesme/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Ahşap Gözetleme Kulesi](modeller/cevre/gozetleme-kulesi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Kamp Çadırı](modeller/cevre/kamp-cadiri/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Kargo Konteyneri](modeller/cevre/kargo-konteyneri/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Kaya](modeller/cevre/kaya/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Köy Evi](modeller/cevre/koy-evi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Saklambaç Köyü (tamamı)](modeller/cevre/saklambac-koyu/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Yapraklı Ağaç](modeller/cevre/yaprakli-agac/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Ahşap Dolap](modeller/obje/ahsap-dolap/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Park Bankı](modeller/obje/park-banki/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Pazar Tezgâhı](modeller/obje/pazar-tezgahi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Piknik Masası](modeller/obje/piknik-masasi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Sokak Lambası](modeller/obje/sokak-lambasi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Telefon Kulübesi](modeller/obje/telefon-kulubesi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
<!-- /LISTE -->
