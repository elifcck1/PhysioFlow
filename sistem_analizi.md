# PhysioFlow - Sistem Analiz ve Tasarım Raporu

**Proje Adı:** PhysioFlow (Ev Egzersiz Takip ve Rehabilitasyon Yönetim Sistemi)  
**Proje Türü:** HealthTech (Sağlık Teknolojileri) / Dijital Rehabilitasyon Platformu  
**Hedef Kitle:** Fizyoterapistler, Fizik Tedavi Hastaları (Özellikle Yaşlı ve Erişilebilirlik İhtiyacı Olan Bireyler)

---

## İÇİNDEKİLER
1. [Giriş ve Problem Tanımı](#1-giriş-ve-problem-tanımı)
2. [Değer Önerisi ve Çözüm](#2-değer-önerisi-ve-çözüm)
3. [Sistem Gereksinimleri (Fonksiyonel ve Fonksiyonel Olmayan)](#3-sistem-gereksinimleri)
4. [Kullanıcı Rolleri ve Use Case Senaryoları](#4-kullanıcı-rolleri-ve-use-case-senaryoları)
5. [Veri Yapıları ve Mock Veritabanı Şeması](#5-veri-yapıları-ve-mock-veritabanı-şeması)
6. [Teknoloji Yığını ve Mimari](#6-teknoloji-yığını-ve-mimari)
7. [Erişilebilirlik ve Yaşlı Dostu Tasarım Analizi](#7-erişilebilirlik-ve-yaşlı-dostu-tasarım-analizi)
8. [Gelecek Yol Haritası ve Yapay Zeka (AI) Entegrasyonu](#8-gelecek-yol-haritası-ve-yapay-zeka-ai-entegrasyonu)

---

## 1. Giriş ve Problem Tanımı

Fizik tedavi ve rehabilitasyon süreçlerinde, hastaların klinik dışında (ev ortamında) yapması gereken egzersizler tedavinin başarısı için kritik öneme sahiptir. Ancak klinik araştırmalar, hastaların ev egzersizlerine uyum oranının (adherence) son derece düşük olduğunu göstermektedir. Bu durumun temel sebepleri şunlardır:
*   **Takip ve Motivasyon Eksikliği:** Hastaların evde egzersiz yaparken yalnız kalması, hareketlerin yapılışını unutması veya yanlış formda yapması.
*   **Veri Kaybı:** Hastaların seanslar arasındaki süreçte hissettiği ağrı ve egzersiz tamamlama verilerinin fizyoterapiste doğru şekilde ulaşamaması.
*   **Yaşlı Hastaların Dışlanması:** Dijital sağlık uygulamalarının çoğunun, teknoloji okuryazarlığı düşük ve görme/duyma yetileri zayıflamış yaşlı hastalar için çok karmaşık olması, bu hastaları sistemin dışına itmektedir.

---

## 2. Değer Önerisi ve Çözüm

**PhysioFlow**, fizyoterapist ile hasta arasında kesintisiz ve veri odaklı köprü kuran iki taraflı bir platformdur. 

*   **Terapist İçin:** Hastalara özel egzersiz reçete etme, klinik SOAP notları tutma ve hastanın iyileşme seyrini (ağrı/uyum grafikleri) anlık takip etme paneli sunar.
*   **Hasta İçin:** Mobil cihazlarda çalışan, dairesel görsel kronometreler ve interaktif geri bildirim anketleri içeren sadeleştirilmiş bir portal sunar.
*   **Erişilebilirlik Çözümü:** Akıllı telefon kullanamayan yaşlı hastalar için **tek tıkla fiziksel kağıt çıktı alabilme (çizelge)** ve telefon kullananlar için adım adım Türkçe konuşan **sesli asistan motoru** ile sistem genelinde tam kapsayıcılık sağlanmıştır.

---

## 3. Sistem Gereksinimleri

### A. Fonksiyonel Gereksinimler (Functional Requirements)
*   **FR-1 (Kimlik Doğrulama):** Fizyoterapist e-posta ve şifreyle; hastalar ise kendilerine özel atanan 4 haneli PIN koduyla sisteme güvenli giriş yapabilmelidir.
*   **FR-2 (Hasta Yönetimi):** Terapist sisteme yeni hasta ekleyebilmeli, hastaların tanı ve durum bilgilerini güncelleyebilmelidir.
*   **FR-3 (Egzersiz Reçete Etme):** Terapist, egzersiz kütüphanesinden seçtiği hareketleri (set, tekrar, süre belirterek) hastaya atayabilmelidir.
*   **FR-4 (SOAP Notları):** Terapist, her seans sonrasında klinik standartlara uygun SOAP (Subjective, Objective, Assessment, Plan) notları girip geriye dönük listeleyebilmelidir.
*   **FR-5 (Görsel Grafik):** Terapist panelinde, hastanın gönderdiği ağrı verileri dinamik bir çizgi grafik (SVG) üzerinde gün gün çizilmelidir.
*   **FR-6 (Sesli Yönlendirme):** Hasta egzersizi başlattığında sesli asistan egzersiz tarifini okumalı, kalan süreyi geri saymalı ve bitişte hastayı motive etmelidir.
*   **FR-7 (Yazdırılabilir Form):** Terapist, tek tuşla hastanın programını kalemle tik atılabilir temiz bir fiziksel PDF/Kağıt formuna dönüştürebilmelidir.
*   **FR-8 (Geri Bildirim Döngüsü):** Hasta egzersizi tamamladığında hissettiği ağrı seviyesini (1-10) ve zorluk derecesini rapora ekleyip terapistine yollayabilmelidir.

### B. Fonksiyonel Olmayan Gereksinimler (Non-Functional Requirements)
*   **NFR-1 (Performans):** Dinamik grafikler ve veri tabloları harici kütüphane yükü olmadan (native SVG) hızlı ve tarayıcıyı yormadan render edilmelidir.
*   **NFR-2 (Kullanılabilirlik):** Hasta arayüzü, yaşlı hastaların rahat görebilmesi için yüksek kontrastlı, büyük butonlu ve karmaşık menülerden arındırılmış olmalıdır.
*   **NFR-3 (Güvenilirlik):** Ses sentezleyici (Speech Synthesis) tarayıcı takılmalarına yol açmamak için her yeni ses komutunda önceki ses kuyruğunu temizlemelidir.

---

## 4. Kullanıcı Rolleri ve Use Case Senaryoları

Sistemde iki temel aktör bulunmaktadır:

```mermaid
graph LR
    T[Fizyoterapist] -->|SOAP Notu Yazar| DB[(Veri Tabanı)]
    T -->|Egzersiz Reçete Eder| DB
    T -->|Programı Yazdırır| P[Fiziksel Kağıt Çıktı]
    H[Hasta / Yakını] -->|PIN Koduyla Girer| Mob[Mobil Simülatör]
    Mob -->|Egzersiz Yapar / Sesli Asistan| Mob
    Mob -->|Ağrı/Uyum Raporu Gönderir| DB
    DB -->|Dinamik Grafik Çizer| T
```

### A. Fizyoterapist Use Case Akışı
1.  Terapist sisteme giriş yapar.
2.  Hasta listesinden "Ahmet Yılmaz" isimli hastayı seçer.
3.  Hastanın o günkü muayene bulgularını içeren **SOAP notunu** kaydeder.
4.  Hastaya yeni bir egzersiz atar veya mevcut programın **kağıt çıktısını** alarak hastaya teslim eder.
5.  Hastanın evde yapıp gönderdiği egzersizlerin gelişim grafiklerini inceleyerek tedavi sürecini revize eder.

### B. Hasta Use Case Akışı
1.  Hasta mobil uygulamayı açar ve 4 haneli PIN kodunu (`1234`) girer. (Sesli asistan hastayı ismiyle karşılar).
2.  Bugün yapması gereken egzersiz listesini ve ilerleme barını görür.
3.  Egzersizi başlatır. Dairesel sayaç çalışırken sesli asistan yönlendirmelerini dinler.
4.  Egzersiz bitiminde ağrı seviyesini ve zorluğu işaretleyerek **durum raporunu gönderir**.

---

## 5. Veri Yapıları ve Mock Veritabanı Şeması

Sistemin veri bütünlüğünü korumak ve gelecekte ilişkisel bir veritabanına (örn. PostgreSQL) kolayca taşınabilmesini sağlamak amacıyla hazırlanan veri modelleri şunlardır:

### A. Hasta Veri Yapısı (Patient Schema)
```json
{
  "id": 1,
  "name": "Ahmet Yılmaz",
  "age": 45,
  "diagnosis": "Diz ACL Post-Op (Ön Çapraz Bağ)",
  "phone": "0532 123 45 67",
  "status": "active",
  "avatar": "AY",
  "assignedExercises": [1, 2],
  "soapNotes": [
    {
      "date": "08.06.2026",
      "s": "Hasta sol omuz ağrısı şikayetiyle başvurdu.",
      "o": "Eklem hareket açıklığı fleksiyon 110 derece kısıtlı.",
      "a": "Impingement sendromu şüphesi.",
      "p": "Egzersiz programı ve soğuk uygulama planlandı."
    }
  ],
  "feedbackLogs": [
    { "date": "02.06", "pain": 7, "compliance": 50 },
    { "date": "03.06", "pain": 6, "compliance": 100 }
  ]
}
```

### B. Egzersiz Veri Yapısı (Exercise Schema)
```json
{
  "id": 1,
  "name": "Düz Bacak Kaldırma (Straight Leg Raise)",
  "target": "Diz / Kuadriseps",
  "sets": 3,
  "reps": 10,
  "duration": 15,
  "instructions": "Sırt üstü uzanın. Bir bacağınızı düz tutarak 30-45 derece yukarı kaldırın. 5 saniye havada tutup yavaşça başlangıç pozisyonuna indirin."
}
```

---

## 6. Teknoloji Yığını ve Mimari

*   **Arayüz Katmanı (Frontend):** React.js (Vite derleyicisi ile optimize edilmiştir). Hızlı geliştirme, bileşen tabanlı yapı ve anlık durum güncellemeleri (HMR) için tercih edilmiştir.
*   **Tasarım Sistemi (Styling):** Vanilla CSS. Özel tema değişkenleri (`--primary`, `--secondary`), responsive ızgara sistemleri ve telefon simülatörü animasyonları için esnek ve hafif bir yapı kurulmuştur.
*   **İkon Kütüphanesi:** Lucide-React. Modern ve sade klinik semboller için kullanılmıştır.
*   **Ses Sentezleyici:** Web Speech API (SpeechSynthesis). Tarayıcının yerel ses motorunu kullanarak ek bir sunucu maliyeti veya internet kotası harcamadan Türkçe ses üretir.
*   **Grafik Altyapısı:** Native SVG (Scalable Vector Graphics). HTML canvas veya ağır kütüphaneler (Chart.js vb.) yerine, doğrudan matematiksel koordinat hesaplamalarıyla çizilen esnek grafikler kullanılmıştır.

---

## 7. Erişilebilirlik ve Yaşlı Dostu Tasarım Analizi

PhysioFlow'un akademik değerini artıran en önemli vizyon, yaşlı ve engelli hastaları dijital sağlık ekosistemine dahil etmesidir. 

| Özellik | Hedef Kitle | Klinik / Pratik Faydası |
| :--- | :--- | :--- |
| **Sesli Asistan Rehberliği** | Görme güçlüğü çeken veya ekran okumak istemeyen hastalar. | Telefon ekranına bakmadan, sadece sesli komutlarla ("Başla", "Son 5 saniye", "Tebrikler") egzersizi doğru sürelerde tamamlar. |
| **Yazdırılabilir Form (Print)** | Akıllı telefon kullanamayan yaşlı hastalar. | Terapistin hazırladığı programı tek tuşla kağıda basıp evde kalemle tik atarak takip edebilir. |
| **4 Haneli PIN Girişi** | Karmaşık e-posta/şifre kombinasyonlarını hatırlayamayan yaşlılar. | Kolay ve akılda kalıcı 4 haneli PIN şifresiyle sisteme saniyeler içinde erişir. |
| **Yüksek Kontrast ve Büyük Butonlar** | Az gören yaşlı hastalar. | Hata yapma oranını düşürür, uygulamayı kullanırken motivasyonu artırır. |

---

## 8. Gelecek Yol Haritası ve Yapay Zeka (AI) Entegrasyonu

Projenin bir sonraki aşamalarında eklenebilecek akademik ve teknolojik yenilikler:

1.  **Yapay Zeka Destekli Kamera Kontrolü (MediaPipe Pose):** Hastanın bilgisayar/telefon kamerası karşısında yaptığı hareketler AI ile taranarak eklem açıları hesaplanır. Hareketin yanlış yapılması durumunda sistem sesli uyarı verir: *"Lütfen dizinizi biraz daha bükün."*
2.  **Otomatik Reçete Önerici (AI Copilot):** Fizyoterapist tanı koyduğunda (örn. "Bel fıtığı"), sisteme entegre edilen bir dil modeli (Gemini API) hastaya en uygun egzersizleri literatüre uygun şekilde terapistin onayına sunar.
3.  **Bulut Veritabanı Geçişi (Supabase/PostgreSQL):** Mock veritabanı yerine hastaların verilerinin KVKK ve HIPAA standartlarına uygun şekilde saklanacağı ilişkisel bir SQL veritabanı kurulması.
