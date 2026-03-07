# Co Authorship

Proje, yazarlar arasindaki ortak yayin bilgilerini kullanarak bir ag olusturur:
- Dugum (node): Yazar
- Kenar (edge): Iki yazarin ayni yayinda birlikte yer almasi

Olusturulan ag uzerinde merkez yazarlar, bagli bilesenler ve yazarlar arasi yollar gibi yapilar incelenir. Ayrica bir arayuz uzerinden yazar ID girerek farkli analiz senaryolari calistirilabilir.

### Gorseller ve Yorum Notlari

1) Tum ag gorunumu (ham ag)
- Bu gorsel, tum yazarlarin ve iliskilerin genel topolojisini gosterir.
- Ag tek parca olmak zorunda degildir; birden fazla bagimsiz alt ag (bagli bilesen) bulunabilir.

![Tum Ag Gorunumu](/assets/projects/co-authorship/network_full.png)

2) Bagli bilesenler ve star/topoloji desenleri
- Bu gorselde, ayri bagli bilesenlerin ve sik gorulen star benzeri yapilarin (merkezde bir yazar ve etrafinda baglantilar) daha belirgin oldugu gorulur.
- Merkez dugumlerin daha yogun baglantiya sahip olmasi, akademik aglarda sik rastlanan "hub yazar" desenini yansitir.

![Bagli Bilesenler](/assets/projects/co-authorship/components.png)

3) Interaktif arayuz ve kontrol paneli
- Bu ekranda, yazar ID girerek farkli analiz senaryolari calistirilabilir.
- Sag taraftaki kontrol paneli uzerinden iki yazar arasi analiz, yazar silme ve en uzun yol gibi islemler tetiklenir.

![Arayuz ve Kontrol Paneli](/assets/projects/co-authorship/graph_ui_with_controls.png)

## Isterler (Analiz Senaryolari) - Turkce

Arayuzde yer alan "Ister" butonlari, graf uzerinde farkli senaryolari calistirmak icin tasarlanmistir. Projede 1'den 7'ye kadar olan isterler, yazar ID girisleri ile birlikte ag uzerinde belirli analizleri tetikler.

Not: Isterlerin isimleri ve ayrintilari, proje uygulamasindaki implementasyona gore degisebilir. Asagidaki maddeler arayuzde gorunen input alanlariyla uyumlu sekilde aciklanmistir.

1. Ister
- Yazarlar arasi isbirligi grafiginin olusturulmasi ve temel gorsellestirme.

2. Ister
- Girilen iki yazar ID uzerinden iliski/komsuluk veya baglantinin incelenmesi (dogrudan veya dolayli).

3. Ister
- Belirtilen yazar ID'nin agdan kaldirilmasi (dugum ve ilgili kenarlarin silinmesi).

4. Ister
- Agin bagli bilesenlerinin incelenmesi (ag kac parcaya ayriliyor, hangi alt aglar var).

5. Ister
- En yuksek baglanti sayisina (degree) sahip yazar(lar)in tespit edilmesi.

6. Ister
- Belirli bir yazarin alt aginin (ego network) veya komsuluk yapisinin gosterilmesi.

7. Ister
- "En uzun yol" senaryosu icin girilen yazar ID uzerinden agin yayiliminin incelenmesi (graf capina yaklasan bir analiz).

## Kurulum ve Calistirma (Turkce)

1) Sanal ortam (opsiyonel ama onerilir)
- Python surumu: Projede kullanilan ortama gore degisebilir (ornek: Python 3.9)

2) Calistirma
- Proje tek dosya yapisinda ise:
  python yazar_projesi.py

Not: Eger ek kutuphaneler gerekiyorsa requirements.txt olusturup kurulum adimini eklemek gerekir.