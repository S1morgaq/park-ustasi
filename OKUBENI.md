# Park Ustası

GDevelop 5 ile yapılmış, kuş bakışı araba park etme oyunu. 20 bölüm, 5 farklı araç, 4 gece bölümü.

## Oynamak

`Oyunu Başlat.bat` dosyasına çift tıkla. Oyun tarayıcıda açılır; siyah pencereyi kapatınca durur. (Bilgisayarda Python olmalı. `web/index.html` dosyasını doğrudan açmak çalışmayabilir.)

| Tuş | Ne yapar |
|---|---|
| Ok tuşları / WASD | Gaz, geri, direksiyon |
| Boşluk | El freni |
| Esc / P | Mola |
| R | Bölümü yeniden başlat |
| Enter | Sonraki bölüm / devam |

Arabanın tamamını sarı alana sok ve bir saniye dur. Üç kez sert çarparsan bölüm biter.
Üç yıldız için hiç çarpma ve hedef süreyi geçme; çarpmak ve süreyi aşmak birer yıldız götürür.

Telefonda ekrandaki düğmelerle oynanır; telefonu yan tutmak gerekir.
Engele yaklaşınca park sensörü yanar, geri giderken bip sesi sıklaşır.

## Yayınlamak

Yayın paketi: `park-ustasi-web.zip`. İçinde oyunun tamamı var, sunucu tarafında bir şey kurmak gerekmez.

- **itch.io:** Yeni proje aç, türünü HTML yap, zip'i yükle, "This file will be played in the browser" kutusunu işaretle. Boyut 1280 x 720, tam ekran düğmesi açık olsun.
- **Netlify / Cloudflare Pages / GitHub Pages:** Zip'i aç, içindeki dosyaları (veya `web` klasörünün içeriğini) yükle.

Projeyi GDevelop'ta değiştirip yeniden dışa aktarırsan sayfa başlığı, simge ve "telefonunu yan çevir" uyarısı yeni çıktıda olmaz; bunları `web/index.html` dosyasından taşıman gerekir.

## GDevelop'ta düzenlemek

GDevelop 5'i kur, "Proje aç" ile `game.json` dosyasını seç. `gorseller` ve `sesler` klasörleri `game.json` ile aynı yerde kalmalı.

- **Bölümler:** `Bolum1` … `Bolum20` adlı harici yerleşimler (External layouts). Nesneleri sürükleyip değiştirebilirsin.
- **Hangi bölümde hangi araç:** `BolumArabalari` global değişkeni. Değerler: `klasik`, `mini`, `spor`, `kamyonet`, `minibus`.
- **Araçların hızı, ivmesi, dönüşü:** `Oyun` sahnesindeki "Araç özellikleri" olay grubu.
- **Gece bölümleri:** `BolumGece` global değişkeni (1 gece, 0 gündüz).
- **Bölüm adları ve hedef süreler:** `BolumAdlari` ve `HedefSureler` global değişkenleri.

### Yeni bölüm eklemek

1. `Bolum20` yerleşimini çoğalt, adını `Bolum21` yap ve düzenle. İçinde bir `Araba` ve bir `Hedef` olmalı.
2. `BolumAdlari`, `BolumArabalari`, `HedefSureler`, `BolumGece`, `Rekorlar` ve `Yildizlar` dizilerine birer değer ekle (son üçü için 0).
3. `Menu` sahnesine bir `BolumKarti` koy ve `No` değişkenini 21 yap.
