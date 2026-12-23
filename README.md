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
| Araç | [Tekne](modeller/arac/balikci-teknesi/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Binek Araba](modeller/arac/binek-araba/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Araç | [Bisiklet](modeller/arac/bisiklet/) | 1 | Karasu |
| Araç | [Damperli Kamyon](modeller/arac/damperli-kamyon/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Denizaltı](modeller/arac/denizalti/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Düşman Tankı](modeller/arac/dusman-tanki/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Bisiklet (gazeteci)](modeller/arac/gazeteci-bisikleti/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Go-Kart](modeller/arac/go-kart/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Helikopter](modeller/arac/helikopter/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Kepçe](modeller/arac/is-makinesi/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [İtfaiye Aracı](modeller/arac/itfaiye-araci/) | 1 | Interactive Game |
| Araç | [Kamyon](modeller/arac/kamyon/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Araç | [Kayak Takımı](modeller/arac/kayak-takimi/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Ahşap Kayık](modeller/arac/kayik/) | 1 | Karasu |
| Araç | [Kulüp Arabası](modeller/arac/kulup-arabasi/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Lokomotif](modeller/arac/lokomotif/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Mobilet](modeller/arac/mobilet/) | 1 | Karasu |
| Araç | [Motosiklet](modeller/arac/motosiklet/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Oyuncak Kamyon](modeller/arac/oyuncak-kamyon/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Oyuncak Tank](modeller/arac/oyuncak-tank/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Ralli Arabası](modeller/arac/ralli-arabasi/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Uçak](modeller/arac/savas-ucagi/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Sıcak Hava Balonu](modeller/arac/sicak-hava-balonu/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Sörf Tahtası](modeller/arac/sorf-tahtasi/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Spor Araba](modeller/arac/spor-araba/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Dozer](modeller/arac/sumo-dozeri/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Taksi](modeller/arac/taksi/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Traktör](modeller/arac/traktor/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [UFO](modeller/arac/ufo/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Uzay Gemisi](modeller/arac/uzay-gemisi/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Ay Aracı](modeller/arac/uzay-kesif-araci/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Vagon](modeller/arac/vagon/) | 2 | Interactive Game, Kamera Oyunu |
| Araç | [Kule Vinci](modeller/arac/vinc/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Ağaç Kütüğü](modeller/cevre/agac-kutugu/) | 1 | The Next Door |
| Çevre | [Apartman](modeller/cevre/apartman/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Bahçeli Ev](modeller/cevre/bahceli-ev/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Bulut](modeller/cevre/bulut/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Çalı Öbeği](modeller/cevre/cali/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Çalılık](modeller/cevre/calilik/) | 1 | The Next Door |
| Çevre | [Çam Ağacı](modeller/cevre/cam-agaci/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Çayır Öbeği](modeller/cevre/cayir-obegi/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Süs Çeşmesi](modeller/cevre/cesme/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Çiçek Öbeği](modeller/cevre/cicek/) | 1 | Interactive Game |
| Çevre | [Büyük Demir Kapı](modeller/cevre/demir-kapi/) | 1 | The Next Door |
| Çevre | [Deniz Yosunu](modeller/cevre/deniz-yosunu/) | 1 | Interactive Game |
| Çevre | [Eğrelti Otu](modeller/cevre/egrelti/) | 1 | The Next Door |
| Çevre | [Eğrelti Öbeği](modeller/cevre/egrelti-obegi/) | 1 | Interactive Game |
| Çevre | [Sarıkuyu köy evi 1](modeller/cevre/ev-1/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 10](modeller/cevre/ev-10/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 11](modeller/cevre/ev-11/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 12](modeller/cevre/ev-12/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 2](modeller/cevre/ev-2/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 3](modeller/cevre/ev-3/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 4](modeller/cevre/ev-4/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 5](modeller/cevre/ev-5/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 6](modeller/cevre/ev-6/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 7](modeller/cevre/ev-7/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 8](modeller/cevre/ev-8/) | 1 | The Next Door |
| Çevre | [Sarıkuyu köy evi 9](modeller/cevre/ev-9/) | 1 | The Next Door |
| Çevre | [Göktaşı](modeller/cevre/goktasi/) | 1 | Interactive Game |
| Çevre | [Gölet](modeller/cevre/golet/) | 1 | Interactive Game |
| Çevre | [Ahşap Gözetleme Kulesi](modeller/cevre/gozetleme-kulesi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Isırgan Otu](modeller/cevre/isirgan/) | 1 | The Next Door |
| Çevre | [Kaktüs](modeller/cevre/kaktus/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Kamp Çadırı](modeller/cevre/kamp-cadiri/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Kargo Konteyneri](modeller/cevre/kargo-konteyneri/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Karlı Çam](modeller/cevre/karli-cam/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Kaya](modeller/cevre/kaya/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Kış ağacı 1](modeller/cevre/kis-agaci-1/) | 1 | The Next Door |
| Çevre | [Kış ağacı 2](modeller/cevre/kis-agaci-2/) | 1 | The Next Door |
| Çevre | [Kış ağacı 3](modeller/cevre/kis-agaci-3/) | 1 | The Next Door |
| Çevre | [Köknar 1](modeller/cevre/koknar-1/) | 1 | The Next Door |
| Çevre | [Köknar 2](modeller/cevre/koknar-2/) | 1 | The Next Door |
| Çevre | [Köy Evi](modeller/cevre/koy-evi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Kuru Ağaç Gövdesi](modeller/cevre/kuru-agac-govdesi/) | 1 | The Next Door |
| Çevre | [Kuru Dallar](modeller/cevre/kuru-dallar/) | 1 | The Next Door |
| Çevre | [Kütük](modeller/cevre/kutuk/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Mahalle Evi](modeller/cevre/mahalle-evi/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Mantar](modeller/cevre/mantar/) | 1 | Interactive Game |
| Çevre | [Mercan](modeller/cevre/mercan/) | 1 | Interactive Game |
| Çevre | [Dallı Mercan](modeller/cevre/mercan-dalli/) | 1 | Interactive Game |
| Çevre | [Meyve Ağacı](modeller/cevre/meyve-agaci/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Palmiye](modeller/cevre/palmiye/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Saklambaç Köyü (tamamı)](modeller/cevre/saklambac-koyu/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Bakkal dükkânı](modeller/cevre/sarikuyu-bakkal/) | 1 | The Next Door |
| Çevre | [Cami](modeller/cevre/sarikuyu-cami/) | 1 | The Next Door |
| Çevre | [Demirci dükkânı](modeller/cevre/sarikuyu-demirci/) | 1 | The Next Door |
| Çevre | [Köy kahvesi](modeller/cevre/sarikuyu-kahve/) | 1 | The Next Door |
| Çevre | [Meydan kuyusu](modeller/cevre/sarikuyu-kuyu/) | 1 | The Next Door |
| Çevre | [Köy meydanı](modeller/cevre/sarikuyu-meydan/) | 1 | The Next Door |
| Çevre | [Mezarlık](modeller/cevre/sarikuyu-mezarlik/) | 1 | The Next Door |
| Çevre | [Müfettişlik binası](modeller/cevre/sarikuyu-ofis/) | 1 | The Next Door |
| Çevre | [Yanık ev](modeller/cevre/sarikuyu-yanik/) | 1 | The Next Door |
| Çevre | [Şehir Evi](modeller/cevre/sehir-evi/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Sahil Palmiyesi](modeller/cevre/sorf-palmiyesi/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Taş Duvar](modeller/cevre/tas-duvar/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Taş Sütun](modeller/cevre/tas-sutun/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Tepe](modeller/cevre/tepe/) | 1 | Interactive Game |
| Çevre | [Yabani Ot](modeller/cevre/yabani-ot/) | 1 | The Next Door |
| Çevre | [Yapraklı Ağaç](modeller/cevre/yaprakli-agac/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Arena Çiti](modeller/cevre/yaris-citi/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Yosunlu Kaya](modeller/cevre/yosunlu-kaya/) | 2 | Interactive Game, Kamera Oyunu |
| Çevre | [Yosunlu Kayalar 1](modeller/cevre/yosunlu-kayalar-1/) | 1 | The Next Door |
| Çevre | [Yosunlu Kayalar 2](modeller/cevre/yosunlu-kayalar-2/) | 1 | The Next Door |
| Karakter | [Balık](modeller/karakter/balik/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Bekçi](modeller/karakter/bekci/) | 1 | Interactive Game |
| Karakter | [Boksör](modeller/karakter/boksor/) | 1 | Interactive Game |
| Karakter | [Ayı](modeller/karakter/boz-ayi/) | 1 | Interactive Game |
| Karakter | [Çocuk: Şeker](modeller/karakter/cocuk-ada/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Pıtır](modeller/karakter/cocuk-ali/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Haylaz](modeller/karakter/cocuk-can/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Cimcime](modeller/karakter/cocuk-defne/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Karamel](modeller/karakter/cocuk-elif/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Havuç](modeller/karakter/cocuk-emir/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Fişek](modeller/karakter/cocuk-kerem/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Minnoş](modeller/karakter/cocuk-lina/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Leblebi](modeller/karakter/cocuk-mert/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Ponçik](modeller/karakter/cocuk-poncik/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Lokum](modeller/karakter/cocuk-zeynep/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Çocuk: Zıpır](modeller/karakter/cocuk-zipir/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Dev Oyuncak Robot](modeller/karakter/dev-robot/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Dinozor](modeller/karakter/dinozor/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Eğitim Mankeni](modeller/karakter/egitim-mankeni/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Köpek](modeller/karakter/kopek/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Ağa 1 (1936 köylüsü)](modeller/karakter/koylu-aga1/) | 1 | The Next Door |
| Karakter | [Ağa 2 (1936 köylüsü)](modeller/karakter/koylu-aga2/) | 1 | The Next Door |
| Karakter | [Ağa 3 (1936 köylüsü)](modeller/karakter/koylu-aga3/) | 1 | The Next Door |
| Karakter | [Ağa 4 (1936 köylüsü)](modeller/karakter/koylu-aga4/) | 1 | The Next Door |
| Karakter | [Ali (1936 köylüsü)](modeller/karakter/koylu-ali/) | 1 | The Next Door |
| Karakter | [Arif (1936 köylüsü)](modeller/karakter/koylu-arif/) | 1 | The Next Door |
| Karakter | [Baba (1936 köylüsü)](modeller/karakter/koylu-baba/) | 1 | The Next Door |
| Karakter | [Bekir (1936 köylüsü)](modeller/karakter/koylu-bekir/) | 1 | The Next Door |
| Karakter | [Ben (oyuncu) (1936 köylüsü)](modeller/karakter/koylu-ben/) | 1 | The Next Door |
| Karakter | [Hacer (1936 köylüsü)](modeller/karakter/koylu-hacer/) | 1 | The Next Door |
| Karakter | [İmam (1936 köylüsü)](modeller/karakter/koylu-imam/) | 1 | The Next Door |
| Karakter | [Karaltı (1936 köylüsü)](modeller/karakter/koylu-karalti/) | 1 | The Next Door |
| Karakter | [Nine (1936 köylüsü)](modeller/karakter/koylu-nine/) | 1 | The Next Door |
| Karakter | [Salih (1936 köylüsü)](modeller/karakter/koylu-salih/) | 1 | The Next Door |
| Karakter | [Zehra (1936 köylüsü)](modeller/karakter/koylu-zehra/) | 1 | The Next Door |
| Karakter | [Kurmalı Teneke Robot](modeller/karakter/kurmali-robot/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Kuş](modeller/karakter/kus/) | 1 | Interactive Game |
| Karakter | [Maymun](modeller/karakter/maymun/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Oyuncak Asker](modeller/karakter/oyuncak-asker/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Sokak Faresi](modeller/karakter/sokak-faresi/) | 1 | The Next Door |
| Karakter | [Tribün Seyircisi](modeller/karakter/tribun-seyircisi/) | 1 | Interactive Game |
| Karakter | [Yılan Başı](modeller/karakter/yilan-basi/) | 2 | Interactive Game, Kamera Oyunu |
| Karakter | [Yolcu](modeller/karakter/yolcu/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Abaküs](modeller/obje/abakus/) | 1 | Karasu |
| Obje | [Ahşap Dolap](modeller/obje/ahsap-dolap/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Ahşap Fener](modeller/obje/ahsap-fener/) | 1 | The Next Door |
| Obje | [Ahşap Fıçı](modeller/obje/ahsap-fici/) | 1 | The Next Door |
| Obje | [Ahşap Kasa (arena)](modeller/obje/ahsap-kasa/) | 1 | Interactive Game |
| Obje | [Ahşap Kâse](modeller/obje/ahsap-kase/) | 1 | The Next Door |
| Obje | [Ahşap Kova 1](modeller/obje/ahsap-kova-1/) | 1 | The Next Door |
| Obje | [Ahşap Kova 2](modeller/obje/ahsap-kova-2/) | 1 | The Next Door |
| Obje | [Ahşap Masa](modeller/obje/ahsap-masa/) | 1 | Karasu |
| Obje | [Ahşap Merdiven](modeller/obje/ahsap-merdiven/) | 1 | The Next Door |
| Obje | [Ahşap Kasa](modeller/obje/ahsap-sandik-kasa/) | 1 | The Next Door |
| Obje | [Ansiklopedi Takımı](modeller/obje/ansiklopedi-takimi/) | 1 | The Next Door |
| Obje | [Askerî Sandık](modeller/obje/askeri-sandik/) | 1 | The Next Door |
| Obje | [Tavan Lambası](modeller/obje/avize/) | 1 | Karasu |
| Obje | [Ayakkabı](modeller/obje/ayakkabi/) | 1 | Karasu |
| Obje | [Bağlama](modeller/obje/baglama/) | 1 | Karasu |
| Obje | [Bahçe Bankı](modeller/obje/bahce-banki/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Balık Kılçığı](modeller/obje/balik-kilcigi/) | 1 | Karasu |
| Obje | [Balon](modeller/obje/balon/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Beşik](modeller/obje/besik/) | 1 | Karasu |
| Obje | [Bez bebek](modeller/obje/bez-bebek/) | 1 | The Next Door |
| Obje | [Bez Top](modeller/obje/bez-top/) | 1 | Karasu |
| Obje | [Bohça](modeller/obje/bohca/) | 1 | Karasu |
| Obje | [Bowling Lobutu](modeller/obje/bowling-pimi/) | 1 | Interactive Game |
| Obje | [Bowling Topu](modeller/obje/bowling-topu/) | 1 | Interactive Game |
| Obje | [Boya Kalemleri](modeller/obje/boya-kalemleri/) | 1 | Interactive Game |
| Obje | [Boyalı Ahşap Sandalye](modeller/obje/boyali-sandalye/) | 1 | The Next Door |
| Obje | [Boyalı Ahşap Sıra](modeller/obje/boyali-sira/) | 1 | The Next Door |
| Obje | [Büyüteç](modeller/obje/buyutec/) | 1 | The Next Door |
| Obje | [Cadde Lambası](modeller/obje/cadde-lambasi/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Cam şişe](modeller/obje/cam-sise/) | 1 | The Next Door |
| Obje | [Gemi Çapası](modeller/obje/capa/) | 1 | Karasu |
| Obje | [Çay Bardağı](modeller/obje/cay-bardagi/) | 1 | Karasu |
| Obje | [Çaydanlık](modeller/obje/caydanlik/) | 1 | Karasu |
| Obje | [Çekiç](modeller/obje/cekic/) | 1 | The Next Door |
| Obje | [Çember Oyuncağı](modeller/obje/cember/) | 1 | Karasu |
| Obje | [Cep Saati](modeller/obje/cep-saati/) | 1 | The Next Door |
| Obje | [Cetvel Engeli](modeller/obje/cetvel-engeli/) | 1 | Interactive Game |
| Obje | [Çıkrık](modeller/obje/cikrik/) | 1 | Karasu |
| Obje | [Çıkrık (taranmış)](modeller/obje/cikrik-tarama/) | 1 | The Next Door |
| Obje | [Çuval (ağzı bağlı)](modeller/obje/cuval/) | 1 | Karasu |
| Obje | [Açık Çuval](modeller/obje/cuval-acik/) | 1 | Karasu |
| Obje | [Yatık Çuval](modeller/obje/cuval-yatik/) | 1 | Karasu |
| Obje | [Deniz Mayını](modeller/obje/deniz-mayini/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Dikiş Makinesi](modeller/obje/dikis-makinesi/) | 1 | Karasu |
| Obje | [Direksiyon](modeller/obje/direksiyon/) | 1 | Interactive Game |
| Obje | [Kuru biber dizisi](modeller/obje/dizi-biber/) | 1 | The Next Door |
| Obje | [Sarımsak dizisi](modeller/obje/dizi-sarimsak/) | 1 | The Next Door |
| Obje | [Soğan dizisi](modeller/obje/dizi-sogan/) | 1 | The Next Door |
| Obje | [Sucuk dizisi](modeller/obje/dizi-sucuk/) | 1 | The Next Door |
| Obje | [Dost Hedefi](modeller/obje/dost-hedefi/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Düdük](modeller/obje/duduk/) | 1 | The Next Door |
| Obje | [Çerçeveli Düğün Fotoğrafı](modeller/obje/dugun-fotografi/) | 1 | Karasu |
| Obje | [Duvar Haritası](modeller/obje/duvar-haritasi/) | 1 | Karasu |
| Obje | [Duvar Telefonu / Saati](modeller/obje/duvar-telefonu/) | 1 | The Next Door |
| Obje | [Yuvarlak Ekmek](modeller/obje/ekmek/) | 1 | The Next Door |
| Obje | [Ahşap El Arabası](modeller/obje/el-arabasi/) | 1 | Karasu |
| Obje | [Eski fener (1936)](modeller/obje/el-feneri-1936/) | 1 | The Next Door |
| Obje | [El Testeresi](modeller/obje/el-testeresi/) | 1 | The Next Door |
| Obje | [Elma](modeller/obje/elma/) | 1 | The Next Door |
| Obje | [Elmas](modeller/obje/elmas/) | 1 | Interactive Game |
| Obje | [Emaye Tencere](modeller/obje/emaye-tencere/) | 1 | Karasu |
| Obje | [Enerji Kristali](modeller/obje/enerji-kristali/) | 1 | Interactive Game |
| Obje | [Eski Gaz Lambası](modeller/obje/eski-gaz-lambasi/) | 1 | The Next Door |
| Obje | [Eski Karyola](modeller/obje/eski-karyola/) | 1 | The Next Door |
| Obje | [Eski Valiz](modeller/obje/eski-valiz/) | 1 | The Next Door |
| Obje | [Demir Anahtar](modeller/obje/esya-anahtar/) | 1 | Karasu |
| Obje | [Oyuncak At](modeller/obje/esya-at/) | 1 | Karasu |
| Obje | [Çakmak](modeller/obje/esya-cakmak/) | 1 | Karasu |
| Obje | [Küçük Çan](modeller/obje/esya-can/) | 1 | Karasu |
| Obje | [Çay Takımı](modeller/obje/esya-cay/) | 1 | Karasu |
| Obje | [Cezve](modeller/obje/esya-cezve/) | 1 | Karasu |
| Obje | [Düdük](modeller/obje/esya-duduk/) | 1 | Karasu |
| Obje | [Eski Fotoğraf](modeller/obje/esya-foto/) | 1 | Karasu |
| Obje | [Gazoz Şişesi](modeller/obje/esya-gazoz/) | 1 | Karasu |
| Obje | [Gaz Haznesi](modeller/obje/esya-hazne/) | 1 | Karasu |
| Obje | [Karne](modeller/obje/esya-karne/) | 1 | Karasu |
| Obje | [Nakış Kasnağı](modeller/obje/esya-kasnak/) | 1 | Karasu |
| Obje | [Kibrit Kutusu](modeller/obje/esya-kibrit/) | 1 | Karasu |
| Obje | [Sapan Lastiği](modeller/obje/esya-lastik/) | 1 | Karasu |
| Obje | [Mektup](modeller/obje/esya-mektup/) | 1 | Karasu |
| Obje | [Misket](modeller/obje/esya-misket/) | 1 | Karasu |
| Obje | [Mühür](modeller/obje/esya-muhur/) | 1 | Karasu |
| Obje | [El Radyosu](modeller/obje/esya-radyo/) | 1 | Karasu |
| Obje | [Köstekli Saat](modeller/obje/esya-saat/) | 1 | Karasu |
| Obje | [Takke](modeller/obje/esya-takke/) | 1 | Karasu |
| Obje | [Tarak](modeller/obje/esya-tarak/) | 1 | Karasu |
| Obje | [Tebeşir](modeller/obje/esya-tebesir/) | 1 | Karasu |
| Obje | [Tel](modeller/obje/esya-tel/) | 1 | Karasu |
| Obje | [Telsiz](modeller/obje/esya-telsiz/) | 1 | Karasu |
| Obje | [Tesbih](modeller/obje/esya-tesbih/) | 1 | Karasu |
| Obje | [Yağ Tenekesi](modeller/obje/esya-yagtenekesi/) | 1 | Karasu |
| Obje | [Zar](modeller/obje/esya-zar/) | 1 | Karasu |
| Obje | [El Zili](modeller/obje/esya-zil/) | 1 | Karasu |
| Obje | [Zurna](modeller/obje/esya-zurna/) | 1 | Karasu |
| Obje | [Dört Kollu Çapa](modeller/obje/filika-demiri/) | 1 | Karasu |
| Obje | [Gaz feneri](modeller/obje/gaz-feneri/) | 1 | The Next Door |
| Obje | [Gaz Lambası](modeller/obje/gaz-lambasi/) | 1 | Karasu |
| Obje | [Süt Güğümü](modeller/obje/gugum/) | 1 | Karasu |
| Obje | [Halka Kulesi](modeller/obje/halka-kulesi/) | 1 | Interactive Game |
| Obje | [Hasır Sepet 1](modeller/obje/hasir-sepet-1/) | 1 | The Next Door |
| Obje | [Hasır Sepet 2](modeller/obje/hasir-sepet-2/) | 1 | The Next Door |
| Obje | [Haydut Hedefi](modeller/obje/haydut-hedefi/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Hava Hokeyi Diski](modeller/obje/hokey-diski/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Hava Hokeyi Tokmağı](modeller/obje/hokey-tokmagi/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [İp Direği](modeller/obje/ip-diregi/) | 1 | Interactive Game |
| Obje | [İsim kâğıdı](modeller/obje/isim-kagidi/) | 1 | The Next Door |
| Obje | [Kalem Engeli](modeller/obje/kalem-engeli/) | 1 | Interactive Game |
| Obje | [Kalp](modeller/obje/kalp/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Kapalı çuval](modeller/obje/kapali-cuval/) | 1 | The Next Door |
| Obje | [Kapı sürgüsü](modeller/obje/kapi-surgusu/) | 1 | The Next Door |
| Obje | [Karpuz Sergisi](modeller/obje/karpuz-sergisi/) | 1 | Karasu |
| Obje | [Pirinç Karyola](modeller/obje/karyola/) | 1 | Karasu |
| Obje | [Bakkal kavanozu](modeller/obje/kavanoz/) | 1 | The Next Door |
| Obje | [Kazma](modeller/obje/kazma/) | 1 | The Next Door |
| Obje | [Kesme Tahtası](modeller/obje/kesme-tahtasi/) | 1 | The Next Door |
| Obje | [Kitap Yığını](modeller/obje/kitap-yigini/) | 1 | Interactive Game |
| Obje | [Koli](modeller/obje/koli/) | 1 | The Next Door |
| Obje | [Konserve kutusu](modeller/obje/konserve/) | 1 | The Next Door |
| Obje | [Köprü Engeli](modeller/obje/kopru-engeli/) | 1 | Interactive Game |
| Obje | [Kopuk düdük ipi](modeller/obje/kopuk-ip/) | 1 | The Next Door |
| Obje | [Kor demir](modeller/obje/kor-demir/) | 1 | The Next Door |
| Obje | [Kovboy Şapkası](modeller/obje/kovboy-sapkasi/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Küfe](modeller/obje/kufe/) | 1 | Karasu |
| Obje | [Kum Torbası Siperi](modeller/obje/kum-torbasi-siperi/) | 1 | Interactive Game |
| Obje | [Kumaş topu](modeller/obje/kumas-topu/) | 1 | The Next Door |
| Obje | [Oyuncak Küp Kulesi](modeller/obje/kup-kulesi/) | 1 | Interactive Game |
| Obje | [Dünya Küresi](modeller/obje/kure-dunya/) | 1 | Karasu |
| Obje | [Kuş Kafesi](modeller/obje/kus-kafesi/) | 1 | Karasu |
| Obje | [Araba Lastiği](modeller/obje/lastik-tekerlek/) | 1 | Karasu |
| Obje | [Mendil](modeller/obje/mendil/) | 1 | The Next Door |
| Obje | [Tezgâh Mengenesi](modeller/obje/mengene/) | 1 | The Next Door |
| Obje | [Mermer Kahve Masası](modeller/obje/mermer-masa/) | 1 | Karasu |
| Obje | [Fıçı](modeller/obje/mesrube-ficisi/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Metal Testi](modeller/obje/metal-ibrik/) | 1 | The Next Door |
| Obje | [Metal Süzgeçli Kova](modeller/obje/metal-sulama-kovasi/) | 1 | The Next Door |
| Obje | [Metal Varil](modeller/obje/metal-varil/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Meyve Kasası](modeller/obje/meyve-kasasi/) | 1 | Interactive Game |
| Obje | [Mum](modeller/obje/mum/) | 1 | The Next Door |
| Obje | [Nar](modeller/obje/nar/) | 1 | The Next Door |
| Obje | [Nargile](modeller/obje/nargile/) | 1 | Karasu |
| Obje | [Taş Ocak](modeller/obje/ocak/) | 1 | Karasu |
| Obje | [Müfettişlik oda eşyaları](modeller/obje/ofis-esya/) | 1 | The Next Door |
| Obje | [Müfettiş masası eşyaları](modeller/obje/ofis-masa/) | 1 | The Next Door |
| Obje | [Pirinç Çan](modeller/obje/okul-cani/) | 1 | Karasu |
| Obje | [Okul Çantası](modeller/obje/okul-cantasi/) | 1 | Karasu |
| Obje | [Hasır Sandalye](modeller/obje/okul-sandalyesi/) | 1 | Karasu |
| Obje | [Okul Sırası](modeller/obje/okul-sirasi/) | 1 | Karasu |
| Obje | [Odun Sobası](modeller/obje/okul-sobasi/) | 1 | Karasu |
| Obje | [Okul Önlüğü](modeller/obje/onluk/) | 1 | Karasu |
| Obje | [Oyuncak Ayıcık](modeller/obje/oyuncak-ayi/) | 1 | Interactive Game |
| Obje | [Oyuncak Bomba](modeller/obje/oyuncak-bomba/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Oyuncak Ördek](modeller/obje/oyuncak-ordek/) | 1 | Interactive Game |
| Obje | [Pençe Oyuncağı](modeller/obje/oyuncak-pence-ayi/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Oyuncak Roket](modeller/obje/oyuncak-roket/) | 1 | Interactive Game |
| Obje | [Park Bankı](modeller/obje/park-banki/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Paslı Bel Küreği](modeller/obje/pasli-bel/) | 1 | The Next Door |
| Obje | [Paslı Teneke Kutu](modeller/obje/pasli-teneke/) | 1 | The Next Door |
| Obje | [Pazar Tezgâhı](modeller/obje/pazar-tezgahi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Piknik Masası](modeller/obje/piknik-masasi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Pirinç Kandil](modeller/obje/pirinc-kandil/) | 1 | The Next Door |
| Obje | [Pirinç Kap 1](modeller/obje/pirinc-kap-1/) | 1 | The Next Door |
| Obje | [Pirinç Kap 2](modeller/obje/pirinc-kap-2/) | 1 | The Next Door |
| Obje | [Pirinç Şamdanlar](modeller/obje/pirinc-samdanlar/) | 1 | The Next Door |
| Obje | [Pirinç Sahan](modeller/obje/pirinc-tava/) | 1 | The Next Door |
| Obje | [Oyuncak Top](modeller/obje/plaj-topu/) | 1 | Interactive Game |
| Obje | [Plastik Sandalye](modeller/obje/plastik-sandalye/) | 1 | Karasu |
| Obje | [Plastik Varil](modeller/obje/plastik-varil/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Atlama Kutusu](modeller/obje/pliometri-kutusu/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Saban](modeller/obje/saban/) | 1 | Karasu |
| Obje | [Şamandıra](modeller/obje/samandira/) | 1 | Karasu |
| Obje | [Açık çuval](modeller/obje/sarikuyu-cuval/) | 1 | The Next Door |
| Obje | [Sarkaçlı Boy Saati](modeller/obje/sarkacli-saat/) | 1 | The Next Door |
| Obje | [Sedir](modeller/obje/sedir/) | 1 | Karasu |
| Obje | [Üzüm Selesi](modeller/obje/sele/) | 1 | Karasu |
| Obje | [Semaver](modeller/obje/semaver/) | 1 | Karasu |
| Obje | [Elma Sepeti](modeller/obje/sepet-elma/) | 1 | Karasu |
| Obje | [Seramik Çömlek](modeller/obje/seramik-comlek/) | 1 | The Next Door |
| Obje | [Cam Şişe](modeller/obje/sise/) | 1 | Karasu |
| Obje | [Döküm Soba](modeller/obje/soba-kahve/) | 1 | Karasu |
| Obje | [Soğan](modeller/obje/sogan/) | 1 | The Next Door |
| Obje | [Sokak Lambası](modeller/obje/sokak-lambasi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Süpürge](modeller/obje/supurge/) | 1 | The Next Door |
| Obje | [Kâğıt Tabela](modeller/obje/tabela/) | 1 | Karasu |
| Obje | [Ahşap Tabure 1](modeller/obje/tabure-1/) | 1 | The Next Door |
| Obje | [Ahşap Tabure 2](modeller/obje/tabure-2/) | 1 | The Next Door |
| Obje | [Tahta Kaşık](modeller/obje/tahta-kasik/) | 1 | The Next Door |
| Obje | [Zar](modeller/obje/tahta-zar/) | 1 | The Next Door |
| Obje | [Tatlı Patates](modeller/obje/tatli-patates/) | 1 | The Next Door |
| Obje | [Tavla](modeller/obje/tavla/) | 1 | Karasu |
| Obje | [Telefon Kulübesi](modeller/obje/telefon-kulubesi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Teneke kutu](modeller/obje/teneke-kutu/) | 1 | The Next Door |
| Obje | [Bakır Kaplı Raf](modeller/obje/terek/) | 1 | Karasu |
| Obje | [Toprak Testi](modeller/obje/testi/) | 1 | Karasu |
| Obje | [Top](modeller/obje/top/) | 1 | Interactive Game |
| Obje | [Trafik Konisi](modeller/obje/trafik-konisi/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Uçurtma](modeller/obje/ucurtma/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Un Ambarı](modeller/obje/un-ambari/) | 1 | Karasu |
| Obje | [Üzerlik](modeller/obje/uzerlik/) | 1 | Karasu |
| Obje | [Yağ Tenekesi (taranmış)](modeller/obje/yag-tenekesi-tarama/) | 1 | The Next Door |
| Obje | [Yanan kiriş](modeller/obje/yanan-kiris/) | 1 | The Next Door |
| Obje | [Yer Sofrası](modeller/obje/yer-sofrasi/) | 1 | Karasu |
| Obje | [Yeşil Sandalye](modeller/obje/yesil-koltuk/) | 1 | The Next Door |
| Obje | [Yön tabelası](modeller/obje/yon-tabelasi/) | 1 | The Next Door |
| Obje | [Yumurta](modeller/obje/yumurta/) | 2 | Interactive Game, Kamera Oyunu |
| Obje | [Yuvarlak Gözlük](modeller/obje/yuvarlak-gozluk/) | 1 | The Next Door |
| Obje | [Yuvarlak Ahşap Masa](modeller/obje/yuvarlak-masa/) | 1 | The Next Door |
| Silah | [Balta](modeller/silah/balta/) | 1 | The Next Door |
| Silah | [Ninja Yıldızı](modeller/silah/ninja-yildizi/) | 2 | Interactive Game, Kamera Oyunu |
| Silah | [Ok](modeller/silah/ok/) | 2 | Interactive Game, Kamera Oyunu |
| Silah | [Kovboy Tabancası](modeller/silah/su-tabancasi/) | 2 | Interactive Game, Kamera Oyunu |
| Silah | [Yay](modeller/silah/yay/) | 2 | Interactive Game, Kamera Oyunu |
<!-- /LISTE -->
