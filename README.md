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
| Çevre | [Ağaç Kütüğü](modeller/cevre/agac-kutugu/) | 1 | The Next Door |
| Çevre | [Çalı Öbeği](modeller/cevre/cali/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Çalılık](modeller/cevre/calilik/) | 1 | The Next Door |
| Çevre | [Çam Ağacı](modeller/cevre/cam-agaci/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Süs Çeşmesi](modeller/cevre/cesme/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Büyük Demir Kapı](modeller/cevre/demir-kapi/) | 1 | The Next Door |
| Çevre | [Eğrelti Otu](modeller/cevre/egrelti/) | 1 | The Next Door |
| Çevre | [Ahşap Gözetleme Kulesi](modeller/cevre/gozetleme-kulesi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Isırgan Otu](modeller/cevre/isirgan/) | 1 | The Next Door |
| Çevre | [Kamp Çadırı](modeller/cevre/kamp-cadiri/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Kargo Konteyneri](modeller/cevre/kargo-konteyneri/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Kaya](modeller/cevre/kaya/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Köy Evi](modeller/cevre/koy-evi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Kuru Ağaç Gövdesi](modeller/cevre/kuru-agac-govdesi/) | 1 | The Next Door |
| Çevre | [Kuru Dallar](modeller/cevre/kuru-dallar/) | 1 | The Next Door |
| Çevre | [Saklambaç Köyü (tamamı)](modeller/cevre/saklambac-koyu/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Yabani Ot](modeller/cevre/yabani-ot/) | 1 | The Next Door |
| Çevre | [Yapraklı Ağaç](modeller/cevre/yaprakli-agac/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Çevre | [Yosunlu Kayalar 1](modeller/cevre/yosunlu-kayalar-1/) | 1 | The Next Door |
| Çevre | [Yosunlu Kayalar 2](modeller/cevre/yosunlu-kayalar-2/) | 1 | The Next Door |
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
| Karakter | [Sokak Faresi](modeller/karakter/sokak-faresi/) | 1 | The Next Door |
| Obje | [Abaküs](modeller/obje/abakus/) | 1 | Karasu |
| Obje | [Ahşap Dolap](modeller/obje/ahsap-dolap/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Ahşap Fener](modeller/obje/ahsap-fener/) | 1 | The Next Door |
| Obje | [Ahşap Fıçı](modeller/obje/ahsap-fici/) | 1 | The Next Door |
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
| Obje | [Balık Kılçığı](modeller/obje/balik-kilcigi/) | 1 | Karasu |
| Obje | [Beşik](modeller/obje/besik/) | 1 | Karasu |
| Obje | [Bez Top](modeller/obje/bez-top/) | 1 | Karasu |
| Obje | [Bohça](modeller/obje/bohca/) | 1 | Karasu |
| Obje | [Boyalı Ahşap Sandalye](modeller/obje/boyali-sandalye/) | 1 | The Next Door |
| Obje | [Boyalı Ahşap Sıra](modeller/obje/boyali-sira/) | 1 | The Next Door |
| Obje | [Büyüteç](modeller/obje/buyutec/) | 1 | The Next Door |
| Obje | [Gemi Çapası](modeller/obje/capa/) | 1 | Karasu |
| Obje | [Çay Bardağı](modeller/obje/cay-bardagi/) | 1 | Karasu |
| Obje | [Çaydanlık](modeller/obje/caydanlik/) | 1 | Karasu |
| Obje | [Çekiç](modeller/obje/cekic/) | 1 | The Next Door |
| Obje | [Çember Oyuncağı](modeller/obje/cember/) | 1 | Karasu |
| Obje | [Cep Saati](modeller/obje/cep-saati/) | 1 | The Next Door |
| Obje | [Çıkrık](modeller/obje/cikrik/) | 1 | Karasu |
| Obje | [Çıkrık (taranmış)](modeller/obje/cikrik-tarama/) | 1 | The Next Door |
| Obje | [Çuval (ağzı bağlı)](modeller/obje/cuval/) | 1 | Karasu |
| Obje | [Açık Çuval](modeller/obje/cuval-acik/) | 1 | Karasu |
| Obje | [Yatık Çuval](modeller/obje/cuval-yatik/) | 1 | Karasu |
| Obje | [Dikiş Makinesi](modeller/obje/dikis-makinesi/) | 1 | Karasu |
| Obje | [Çerçeveli Düğün Fotoğrafı](modeller/obje/dugun-fotografi/) | 1 | Karasu |
| Obje | [Duvar Haritası](modeller/obje/duvar-haritasi/) | 1 | Karasu |
| Obje | [Duvar Telefonu / Saati](modeller/obje/duvar-telefonu/) | 1 | The Next Door |
| Obje | [Yuvarlak Ekmek](modeller/obje/ekmek/) | 1 | The Next Door |
| Obje | [Ahşap El Arabası](modeller/obje/el-arabasi/) | 1 | Karasu |
| Obje | [El Testeresi](modeller/obje/el-testeresi/) | 1 | The Next Door |
| Obje | [Elma](modeller/obje/elma/) | 1 | The Next Door |
| Obje | [Emaye Tencere](modeller/obje/emaye-tencere/) | 1 | Karasu |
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
| Obje | [Gaz Lambası](modeller/obje/gaz-lambasi/) | 1 | Karasu |
| Obje | [Süt Güğümü](modeller/obje/gugum/) | 1 | Karasu |
| Obje | [Hasır Sepet 1](modeller/obje/hasir-sepet-1/) | 1 | The Next Door |
| Obje | [Hasır Sepet 2](modeller/obje/hasir-sepet-2/) | 1 | The Next Door |
| Obje | [Karpuz Sergisi](modeller/obje/karpuz-sergisi/) | 1 | Karasu |
| Obje | [Pirinç Karyola](modeller/obje/karyola/) | 1 | Karasu |
| Obje | [Kazma](modeller/obje/kazma/) | 1 | The Next Door |
| Obje | [Kesme Tahtası](modeller/obje/kesme-tahtasi/) | 1 | The Next Door |
| Obje | [Küfe](modeller/obje/kufe/) | 1 | Karasu |
| Obje | [Dünya Küresi](modeller/obje/kure-dunya/) | 1 | Karasu |
| Obje | [Kuş Kafesi](modeller/obje/kus-kafesi/) | 1 | Karasu |
| Obje | [Araba Lastiği](modeller/obje/lastik-tekerlek/) | 1 | Karasu |
| Obje | [Tezgâh Mengenesi](modeller/obje/mengene/) | 1 | The Next Door |
| Obje | [Mermer Kahve Masası](modeller/obje/mermer-masa/) | 1 | Karasu |
| Obje | [Metal Testi](modeller/obje/metal-ibrik/) | 1 | The Next Door |
| Obje | [Metal Süzgeçli Kova](modeller/obje/metal-sulama-kovasi/) | 1 | The Next Door |
| Obje | [Nar](modeller/obje/nar/) | 1 | The Next Door |
| Obje | [Nargile](modeller/obje/nargile/) | 1 | Karasu |
| Obje | [Taş Ocak](modeller/obje/ocak/) | 1 | Karasu |
| Obje | [Pirinç Çan](modeller/obje/okul-cani/) | 1 | Karasu |
| Obje | [Okul Çantası](modeller/obje/okul-cantasi/) | 1 | Karasu |
| Obje | [Hasır Sandalye](modeller/obje/okul-sandalyesi/) | 1 | Karasu |
| Obje | [Okul Sırası](modeller/obje/okul-sirasi/) | 1 | Karasu |
| Obje | [Odun Sobası](modeller/obje/okul-sobasi/) | 1 | Karasu |
| Obje | [Okul Önlüğü](modeller/obje/onluk/) | 1 | Karasu |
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
| Obje | [Plastik Sandalye](modeller/obje/plastik-sandalye/) | 1 | Karasu |
| Obje | [Saban](modeller/obje/saban/) | 1 | Karasu |
| Obje | [Şamandıra](modeller/obje/samandira/) | 1 | Karasu |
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
| Obje | [Tatlı Patates](modeller/obje/tatli-patates/) | 1 | The Next Door |
| Obje | [Tavla](modeller/obje/tavla/) | 1 | Karasu |
| Obje | [Telefon Kulübesi](modeller/obje/telefon-kulubesi/) | 2 | JawkGames/kameraoyunu, JawkGames/InteractiveGame |
| Obje | [Bakır Kaplı Raf](modeller/obje/terek/) | 1 | Karasu |
| Obje | [Toprak Testi](modeller/obje/testi/) | 1 | Karasu |
| Obje | [Un Ambarı](modeller/obje/un-ambari/) | 1 | Karasu |
| Obje | [Üzerlik](modeller/obje/uzerlik/) | 1 | Karasu |
| Obje | [Yağ Tenekesi (taranmış)](modeller/obje/yag-tenekesi-tarama/) | 1 | The Next Door |
| Obje | [Yer Sofrası](modeller/obje/yer-sofrasi/) | 1 | Karasu |
| Obje | [Yeşil Sandalye](modeller/obje/yesil-koltuk/) | 1 | The Next Door |
| Obje | [Yuvarlak Gözlük](modeller/obje/yuvarlak-gozluk/) | 1 | The Next Door |
| Obje | [Yuvarlak Ahşap Masa](modeller/obje/yuvarlak-masa/) | 1 | The Next Door |
| Silah | [Balta](modeller/silah/balta/) | 1 | The Next Door |
<!-- /LISTE -->
