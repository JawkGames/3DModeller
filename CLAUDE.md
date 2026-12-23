# 3DModeller – çalışma notları

JawkGames oyunlarındaki kodla çizilmiş 3D modellerin arşivi. Kullanıcı Türkçe yazar, cevaplar kısa.

## "Güncelle" denince
1. `npm install` (ilk seferde), sonra `node scripts/guncelle.mjs`. Kaynak oyunlar `.kaynaklar/`a GitHub'dan çekilir (oturumdaki git erişimiyle).
2. Sonundaki `RAPOR` satırı: `yeni`, `degisen`, `ayni`, `hata`. Kullanıcıya yalnız değişenleri ve hataları söyle.
3. Değişiklik varsa commit + `main`e push. Hata varsa (oyunda fonksiyon adı değişti, dosya taşındı) `kaynaklar.json`daki tarifi düzelt.

## Yapı
- `kaynaklar.json`: kaynak oyunlar (`kaynaklar`), motor çıkarma ayarı (`motorlar`: index.html'den alınacak adlar, `degistir` ile değiştirilenler), kovalar (oyunun parça listesi → malzeme), `modeller` (tarifler).
- Tarif `kur`: `{ F, D, B, O, R, THREE, oyun, grup, PI }` alır. `F` = oyun dosyasının iç fonksiyonları, `D` = iç değişkenleri (kanca ile açılır), `B` = kovalar, `oyun` = dosyanın döndürdüğü oyun nesnesi. Model 0,0'da kurulur; `ortala` (varsayılan açık) tabanı y=0'a, ortayı x=z=0'a getirir.
- `scripts/motor.mjs`: index.html ana betiğinden gereken bildirimleri bağımlılıklarıyla çıkarır (`__motor.js`), import ağacını kopyalar, oyun dosyasına kanca ekler (`O.__ic[dosya] = { F, D }`; davranış değişmez).
- `motor/cekirdek.js`: ortak kurucu (tarayıcı + Node). Oyunun O nesnesinde olup motora alınmayanlar sahte değer alır; tarifin dokunduğu sahteler `kaynak.json` → `sahteKullanilan`da yazar (geometri kuran bir şey orada görünüyorsa motor adlarına ekle).
- `scripts/pisir.mjs`: GLB için oyunun yüzey gölgelendiricisini (yuzey.js) türe göre malzeme + pişmiş renk/normal dokusu + kutu UV'ye çevirir.
- Aynı/farklı tespiti: dünya konumu + renk özetiyle (`geoOzet`). Aynıysa tek klasör, farklıysa kaynak başına alt klasör.
- `motor/`, `modeller/`, `katalog.json`, README listesi elle düzenlenmez; betik yeniden yazar.

## Sabit modeller
`katalog.json`da `sabit: true` olanlar (KARASU, The Next Door, kamera oyunlarının araç/karakter/nesneleri) oyundan bir kez çıkarıldı; yalnız `model.glb` + `README.md`, "güncelle" bunlara dokunmaz.

## Kurallar
- Kategori klasörleri: cevre, obje, arac, karakter, silah. Model id: küçük harf, Türkçe karaktersiz, tireli (`koy-evi`).
- Görsel test / ekran görüntüsü yok; `node --check` yeter.
