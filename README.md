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
| Araç | [Bisiklet](modeller/arac/bisiklet/) | 1 | Karasu |
| Araç | [Kamyon](modeller/arac/kamyon/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Araç | [Ahşap Kayık](modeller/arac/kayik/) | 1 | Karasu |
| Araç | [Mobilet](modeller/arac/mobilet/) | 1 | Karasu |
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
| Obje | [Abaküs](modeller/obje/abakus/) | 1 | Karasu |
| Obje | [Ahşap Dolap](modeller/obje/ahsap-dolap/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Ahşap Masa](modeller/obje/ahsap-masa/) | 1 | Karasu |
| Obje | [Tavan Lambası](modeller/obje/avize/) | 1 | Karasu |
| Obje | [Ayakkabı](modeller/obje/ayakkabi/) | 1 | Karasu |
| Obje | [Bağlama](modeller/obje/baglama/) | 1 | Karasu |
| Obje | [Balık Kılçığı](modeller/obje/balik-kilcigi/) | 1 | Karasu |
| Obje | [Beşik](modeller/obje/besik/) | 1 | Karasu |
| Obje | [Bez Top](modeller/obje/bez-top/) | 1 | Karasu |
| Obje | [Bohça](modeller/obje/bohca/) | 1 | Karasu |
| Obje | [Gemi Çapası](modeller/obje/capa/) | 1 | Karasu |
| Obje | [Çay Bardağı](modeller/obje/cay-bardagi/) | 1 | Karasu |
| Obje | [Çaydanlık](modeller/obje/caydanlik/) | 1 | Karasu |
| Obje | [Çember Oyuncağı](modeller/obje/cember/) | 1 | Karasu |
| Obje | [Çıkrık](modeller/obje/cikrik/) | 1 | Karasu |
| Obje | [Çuval (ağzı bağlı)](modeller/obje/cuval/) | 1 | Karasu |
| Obje | [Açık Çuval](modeller/obje/cuval-acik/) | 1 | Karasu |
| Obje | [Yatık Çuval](modeller/obje/cuval-yatik/) | 1 | Karasu |
| Obje | [Dikiş Makinesi](modeller/obje/dikis-makinesi/) | 1 | Karasu |
| Obje | [Çerçeveli Düğün Fotoğrafı](modeller/obje/dugun-fotografi/) | 1 | Karasu |
| Obje | [Duvar Haritası](modeller/obje/duvar-haritasi/) | 1 | Karasu |
| Obje | [Ahşap El Arabası](modeller/obje/el-arabasi/) | 1 | Karasu |
| Obje | [Emaye Tencere](modeller/obje/emaye-tencere/) | 1 | Karasu |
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
| Obje | [Gaz Lambası](modeller/obje/gaz-lambasi/) | 1 | Karasu |
| Obje | [Süt Güğümü](modeller/obje/gugum/) | 1 | Karasu |
| Obje | [Karpuz Sergisi](modeller/obje/karpuz-sergisi/) | 1 | Karasu |
| Obje | [Pirinç Karyola](modeller/obje/karyola/) | 1 | Karasu |
| Obje | [Küfe](modeller/obje/kufe/) | 1 | Karasu |
| Obje | [Dünya Küresi](modeller/obje/kure-dunya/) | 1 | Karasu |
| Obje | [Kuş Kafesi](modeller/obje/kus-kafesi/) | 1 | Karasu |
| Obje | [Araba Lastiği](modeller/obje/lastik-tekerlek/) | 1 | Karasu |
| Obje | [Mermer Kahve Masası](modeller/obje/mermer-masa/) | 1 | Karasu |
| Obje | [Nargile](modeller/obje/nargile/) | 1 | Karasu |
| Obje | [Taş Ocak](modeller/obje/ocak/) | 1 | Karasu |
| Obje | [Pirinç Çan](modeller/obje/okul-cani/) | 1 | Karasu |
| Obje | [Okul Çantası](modeller/obje/okul-cantasi/) | 1 | Karasu |
| Obje | [Hasır Sandalye](modeller/obje/okul-sandalyesi/) | 1 | Karasu |
| Obje | [Okul Sırası](modeller/obje/okul-sirasi/) | 1 | Karasu |
| Obje | [Odun Sobası](modeller/obje/okul-sobasi/) | 1 | Karasu |
| Obje | [Okul Önlüğü](modeller/obje/onluk/) | 1 | Karasu |
| Obje | [Park Bankı](modeller/obje/park-banki/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Pazar Tezgâhı](modeller/obje/pazar-tezgahi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Piknik Masası](modeller/obje/piknik-masasi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Plastik Sandalye](modeller/obje/plastik-sandalye/) | 1 | Karasu |
| Obje | [Saban](modeller/obje/saban/) | 1 | Karasu |
| Obje | [Şamandıra](modeller/obje/samandira/) | 1 | Karasu |
| Obje | [Sedir](modeller/obje/sedir/) | 1 | Karasu |
| Obje | [Üzüm Selesi](modeller/obje/sele/) | 1 | Karasu |
| Obje | [Semaver](modeller/obje/semaver/) | 1 | Karasu |
| Obje | [Elma Sepeti](modeller/obje/sepet-elma/) | 1 | Karasu |
| Obje | [Cam Şişe](modeller/obje/sise/) | 1 | Karasu |
| Obje | [Döküm Soba](modeller/obje/soba-kahve/) | 1 | Karasu |
| Obje | [Sokak Lambası](modeller/obje/sokak-lambasi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Kâğıt Tabela](modeller/obje/tabela/) | 1 | Karasu |
| Obje | [Tavla](modeller/obje/tavla/) | 1 | Karasu |
| Obje | [Telefon Kulübesi](modeller/obje/telefon-kulubesi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Bakır Kaplı Raf](modeller/obje/terek/) | 1 | Karasu |
| Obje | [Toprak Testi](modeller/obje/testi/) | 1 | Karasu |
| Obje | [Un Ambarı](modeller/obje/un-ambari/) | 1 | Karasu |
| Obje | [Üzerlik](modeller/obje/uzerlik/) | 1 | Karasu |
| Obje | [Yer Sofrası](modeller/obje/yer-sofrasi/) | 1 | Karasu |
<!-- /LISTE -->
