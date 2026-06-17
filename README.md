# PhysioFlow - Hasta Takip ve Egzersiz Yönetim Platformu

PhysioFlow, fizyoterapistler ve fizik tedavi gören hastalar arasındaki iletişimi dijitalleştiren, seans dışı rehabilitasyon süreçlerinin verimliliğini ve uyumluluğunu (adherence) ölçmek için tasarlanmış çift taraflı (Terapist ve Hasta) bir **dijital sağlık (HealthTech)** çözümüdür.

Bu proje, özellikle teknoloji okuryazarlığı düşük yaşlı hastaları dışlamayacak şekilde **sesli asistan rehberliği** ve **yazdırılabilir çizelgeler** ile zenginleştirilmiş erişilebilir bir tasarıma sahiptir.

---

## 🚀 Proje Kurulumu ve Çalıştırma

Projenin bilgisayarınızda çalışabilmesi için sisteminizde **Node.js** yüklü olmalıdır.

### 1. Bağımlılıkları Yükleyin
Proje klasörünün içine gidin (Terminal veya Komut Satırında) ve aşağıdaki komutu çalıştırın:
```bash
npm install
```

### 2. Geliştirme Sunucusunu Başlatın
Uygulamayı tarayıcıda canlı olarak görmek ve test etmek için:
```bash
npm run dev
```
Terminalde açılan adrese (genellikle `http://localhost:5173/`) tarayıcınızdan gidin.

### 3. Yayına Hazır Kod Derleme (Production Build)
Projeyi sunucuya yüklemek veya derlemek isterseniz:
```bash
npm run build
```

---

## 🔑 Hızlı Demo Giriş Bilgileri

Sunum ve jüri gösterimleri için giriş ekranında pratik **"Hızlı Demo Girişleri"** butonları bulunmaktadır. İsterseniz aşağıdaki bilgileri manuel olarak da yazabilirsiniz:

*   **Fizyoterapist Girişi:**
    *   E-posta: `terapist@klinik.com`
    *   Şifre: `123456`
*   **Hasta Girişi (Mobil Portala Yönlendirir):**
    *   Hasta seçimi: **Ahmet Yılmaz**
    *   Mobil PIN Kodu (Telefon simülatör ekranında): **1234**

---

## 📂 Proje Klasör Yapısı

Proje dosyaları profesyonel React standartlarına ve temiz kod prensiplerine uygun olarak organize edilmiştir:

```text
PhysioFlow/
│
├── public/                 # Statik dosyalar
│
├── src/
│   ├── assets/             # SVG Logolar ve görseller
│   ├── components/
│   │   ├── TherapistDashboard.jsx  # Terapist Yönetim Paneli
│   │   └── PatientPortal.jsx       # Hasta Portalı (Telefon Simülatörü)
│   │
│   ├── App.jsx             # Ana Uygulama bileşeni ve Veri tabanı simülasyonu
│   ├── App.css             # Ortak stiller
│   ├── index.css           # Global CSS Tasarım Sistemi (Renkler, Modallar, Butonlar)
│   └── main.jsx            # React giriş noktası (React DOM Render)
│
├── index.html              # Ana HTML5 şablonu (SEO ayarlı)
├── package.json            # Proje bağımlılıkları ve çalıştırma komutları
├── vite.config.js          # Vite derleyici ayarları
└── README.md               # Bu kılavuz belgesi
```

---

## 🌟 Öne Çıkan Özellikler ve Kullanım Senaryoları

### 👨‍⚕️ Fizyoterapist Paneli
*   **Hasta Yönetimi:** Aktif/Tamamlanmış hastaları arayabilir, yeni hasta ekleyebilirsiniz.
*   **SOAP Seans Notları:** Klinik not standartlarına uygun Subjective, Objective, Assessment, Plan (SOAP) girdileri ekleyebilirsiniz.
*   **Atanan Egzersizler:** Hastalara özel egzersiz reçete edebilir, kütüphaneye yeni hareketler ekleyebilirsiniz.
*   **Dinamik Gelişim Grafiği:** Hastanın mobil uygulamadan gönderdiği ağrı verilerini anlık çizen, ek kütüphane yükü getirmeyen özel **SVG Ağrı Trend Grafiği**.
*   **Yazdırılabilir Çizelge (Yaşlı Dostu):** Akıllı telefon kullanmayan hastalar için kalemle tik atılabilir büyük puntolu kağıt form çıktısı (`window.print()`).

### 📱 Hasta Portalı (Telefon Simülatörü)
*   **PIN Kodlu Giriş:** Yaşlı dostu 4 haneli PIN şifre kapısı.
*   **🔊 Türkçe Sesli Asistan:** `Web Speech API` entegrasyonu sayesinde egzersizleri başlatan, süreyi geri sayan, kritik saniyelerde uyaran ve bitince hastayı tebrik eden sesli yönlendirme.
*   **Dairesel Kronometre:** Egzersiz süresini canlı gösteren akıcı SVG dairesel ilerleme kronometresi.
*   **Ağrı & Zorluk Anketi:** Egzersiz bittiğinde hastadan ağrı derecesini (1-10 slider) alıp terapiste gönderen akıllı geri bildirim döngüsü.

---

## 🧠 Gelecek Vizyonu: Yapay Zeka (AI) Entegrasyonu

Projenin akademik veya ticari olarak ölçeklenmesi için aşağıdaki AI teknolojileri eklenebilir:
1.  **Kamera Tabanlı Eklem Analizi (Computer Vision):** Google MediaPipe veya TensorFlow.js kullanılarak hastanın egzersiz formunun (eklem açılarının) doğruluğunu denetleyen ve anlık düzeltme uyarısı veren yapay zeka motoru.
2.  **Klinik Karar Destek Modeli:** Terapist hasta kaydı oluştururken, LLM (Gemini API) yardımıyla tanıya uygun başlangıç egzersiz reçetelerinin otomatik önerilmesi.
3.  **Tahminleyici Analitik:** Hastanın haftalık egzersiz uyumunu inceleyerek seans dışı tedaviyi tamamlama olasılığını tahmin eden makine öğrenmesi modelleri.
