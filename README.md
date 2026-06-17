# PhysioFlow - Hasta Takip ve Egzersiz Yönetim Platformu

PhysioFlow, fizyoterapistler ile fizik tedavi gören hastalar arasındaki iletişimi dijitalleştiren ve seans dışı rehabilitasyon süreçlerinin verimliliğini takip etmeyi amaçlayan çift taraflı bir **HealthTech** web uygulamasıdır.

## 🎯 Projenin Amacı
Rehabilitasyon sürecindeki hastaların ev egzersizlerine katılım oranını (adherence) artırmak, egzersizlerin doğruluğunu sesli rehberle desteklemek ve fizyoterapistlerin hastalarının klinik durumunu uzaktan kolayca izlemesini sağlamaktır.

## 🖥️ Arayüz ve Özellikler

### 👨‍⚕️ Fizyoterapist Paneli
* **Hasta Yönetimi:** Aktif hastaları arama, yeni hasta ekleme ve takip süreçlerini yönetme.
* **SOAP Klinik Notları:** Klinik standartlara uygun seans gelişim notlarını (Subjective, Objective, Assessment, Plan) kaydetme.
* **Gelişim Grafikleri:** Hastaların mobil portaldan gönderdiği ağrı/zorluk verilerini görselleştiren dinamik SVG grafikler.
* **Erişilebilirlik Çözümleri:** Teknoloji okuryazarlığı düşük hastalar için tek tuşla yazdırılabilir, kalemle tik atılabilir büyük puntolu egzersiz reçetesi.

### 📱 Hasta Portalı (Telefon Simülatörü)
* **PIN Girişi:** Şifre karmaşasını önleyen, yaşlı dostu 4 haneli PIN giriş ekranı.
* **Sesli Asistan Rehberliği (Web Speech API):** Egzersiz süresini geri sayan, kritik saniyelerde hastayı yönlendiren Türkçe sesli asistan.
* **Dairesel Kronometre:** Egzersiz esnasında hastaya görsel geri bildirim sağlayan akıcı kronometre halkası.
* **Ağrı & Zorluk Anketi:** Egzersiz bitiminde hastadan ağrı derecesini alarak fizyoterapiste ileten geri bildirim döngüsü.

## 🛠️ Teknolojiler
* **Frontend:** React, Vite, CSS3
* **API:** Web Speech API (Ses Sentezi)

## 🚀 Hızlı Kurulum
```bash
npm install
npm run dev
```
Uygulamayı yerel bilgisayarınızda çalıştırmak için bağımlılıkları yükledikten sonra tarayıcıdan `http://localhost:5173/` adresini açabilirsiniz.
