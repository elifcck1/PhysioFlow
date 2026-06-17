import React, { useState, useEffect } from 'react';
// Kullanıcı arayüzünde kullanılan modern simgeleri 'lucide-react' kütüphanesinden import ediyoruz.
import { Sun, Moon, Info, LogOut, Lock, User } from 'lucide-react';
// Terapist Paneli ve Hasta Portalı bileşenlerini içe aktarıyoruz.
import TherapistDashboard from './components/TherapistDashboard';
import PatientPortal from './components/PatientPortal';

export default function App() {
  // --- UYGULAMA GENEL STATE'LERİ (DURUM DEĞİŞKENLERİ) ---
  
  // Kullanıcının sisteme giriş yapıp yapmadığını tutan state.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Giriş yapan kullanıcının rolünü tutar: 'therapist' (Fizyoterapist) veya 'patient' (Hasta).
  const [userRole, setUserRole] = useState('therapist'); 
  
  // Hasta portalında simüle edilecek olan aktif hastanın ID'sini tutar. Varsayılan olarak 1 (Ahmet Yılmaz).
  const [currentPatientId, setCurrentPatientId] = useState(1);
  
  // Tema durumunu tutar: 'light' (Aydınlık) veya 'dark' (Karanlık) mod.
  const [theme, setTheme] = useState('light');
  
  // Sunum sırasında projenin akademik hedeflerini gösteren "Proje Bilgisi" modal penceresinin açılıp kapanmasını denetler.
  const [showAbout, setShowAbout] = useState(false);

  // --- MOCK DATABASE (VERİTABANI SİMÜLASYONU) ---
  // Sistemde kullanılacak olan başlangıç hastalarını ve seans/grafik verilerini burada tanımlıyoruz.
  const [patients, setPatients] = useState([
    {
      id: 1,
      name: 'Ahmet Yılmaz',
      age: 45,
      diagnosis: 'Diz ACL Post-Op (Ön Çapraz Bağ)',
      phone: '0532 123 45 67',
      status: 'active',
      avatar: 'AY',
      // Ahmet Yılmaz'a atanan egzersizlerin ID'leri (Aşağıdaki exercises listesindeki ID'ler ile eşleşir).
      assignedExercises: [1, 2],
      // SOAP Klinik Seans Notları (Subjective, Objective, Assessment, Plan)
      soapNotes: [
        {
          date: '05.06.2026',
          s: 'Hasta egzersizleri yaparken dizinin arkasında hafif bir gerginlik olduğunu belirtti.',
          o: 'Eklem fleksiyon açısı 125 dereceye yükseldi. Patellar mobilite iyi seviyede.',
          a: 'Post-op 4. hafta iyileşme süreci normal seyrediyor.',
          p: 'Düz bacak kaldırma ağırlığı arttırılacak, köprü egzersizine devam edilecek.'
        },
        {
          date: '28.05.2026',
          s: 'Ameliyat sonrası ödemin büyük oranda azaldığını belirtiyor. Ağrısı azalmış.',
          o: 'Diz çevresi ölçümünde ödem kontrol altında. Aktif ekstansiyon tam.',
          a: 'Hasta ev egzersiz programına uyum gösteriyor.',
          p: 'Günde 2 seans ev egzersizlerine devam. Haftaya kontrole çağrıldı.'
        }
      ],
      // Hastanın mobil portal üzerinden gönderdiği günlük ağrı (1-10) ve egzersiz uyum yüzdesi (%0-100) verileri.
      feedbackLogs: [
        { date: '02.06', pain: 7, compliance: 50 },
        { date: '03.06', pain: 6, compliance: 100 },
        { date: '04.06', pain: 5, compliance: 100 },
        { date: '05.06', pain: 4, compliance: 100 },
        { date: '06.06', pain: 3, compliance: 100 },
        { date: '07.06', pain: 3, compliance: 100 }
      ]
    },
    {
      id: 2,
      name: 'Merve Kaya',
      age: 32,
      diagnosis: 'Boyun Fıtığı (C5-C6 Herniasyonu)',
      phone: '0544 987 65 43',
      status: 'active',
      avatar: 'MK',
      assignedExercises: [2, 3],
      soapNotes: [
        {
          date: '04.06.2026',
          s: 'Sol kola yayılan uyuşma hissinin sıklığında azalma olduğunu belirtiyor.',
          o: 'Boyun lateral fleksiyonu sola doğru 35 derece (kısıtlı ama gelişiyor).',
          a: 'Servikal diskopatide konservatif tedaviye olumlu yanıt alınıyor.',
          p: 'Boyun izometrik egzersizleri ve hafif traksiyon seansına devam.'
        }
      ],
      feedbackLogs: [
        { date: '03.06', pain: 8, compliance: 100 },
        { date: '04.06', pain: 6, compliance: 50 },
        { date: '05.06', pain: 6, compliance: 100 },
        { date: '06.06', pain: 5, compliance: 100 },
        { date: '07.06', pain: 4, compliance: 100 }
      ]
    },
    {
      id: 3,
      name: 'Can Demir',
      age: 28,
      diagnosis: 'Omuz Sıkışma Sendromu (Impingement)',
      phone: '0505 555 44 33',
      status: 'active',
      avatar: 'CD',
      assignedExercises: [4],
      soapNotes: [
        {
          date: '02.06.2026',
          s: 'Hasta kolunu 90 derecenin üzerine kaldırırken keskin bir ağrı duyduğunu ifade ediyor.',
          o: 'Neer ve Hawkins testleri pozitif. Skapular diskinezi gözlemlendi.',
          a: 'Subakromiyal impingement ve skapular diskinezi teşhisi.',
          p: 'Sarkaç egzersizleri ve skapular stabilizasyon egzersizleri planlandı. Ağrı sınırında çalışılacak.'
        }
      ],
      feedbackLogs: [
        { date: '05.06', pain: 6, compliance: 100 },
        { date: '06.06', pain: 5, compliance: 100 },
        { date: '07.06', pain: 5, compliance: 100 }
      ]
    }
  ]);

  // Sistemdeki genel Egzersiz Havuzu (Kütüphane)
  const [exercises, setExercises] = useState([
    {
      id: 1,
      name: 'Düz Bacak Kaldırma (Straight Leg Raise)',
      target: 'Diz / Kuadriseps',
      sets: 3,
      reps: 10,
      duration: 15,
      instructions: 'Sırt üstü uzanın. Bir bacağınızı düz tutarak 30-45 derece yukarı kaldırın. 5 saniye havada tutup yavaşça başlangıç pozisyonuna indirin.'
    },
    {
      id: 2,
      name: 'Köprü Egzersizi (Glute Bridge)',
      target: 'Kalça / Bel Stabilizasyonu',
      sets: 3,
      reps: 12,
      duration: 20,
      instructions: 'Sırt üstü uzanın, dizlerinizi bükün ve ayak tabanlarınızı yere basın. Kalçanızı havaya kaldırarak omuzlarınızdan dizlerinize kadar düz bir hat oluşturun. 3 saniye tutup yavaşça indirin.'
    },
    {
      id: 3,
      name: 'Boyun İzometrik Fleksiyon (Neck Isometric)',
      target: 'Boyun / Servikal',
      sets: 3,
      reps: 8,
      duration: 10,
      instructions: 'Elinizi alnınıza yerleştirin. Başınızla elinize doğru itin, bu sırada elinizle de kafanızı geriye iterek harekete karşı koyun. Boyun kaslarındaki kasılmayı hissedin. 5 saniye tutup gevşeyin.'
    },
    {
      id: 4,
      name: 'Omuz Sarkaç Egzersizi (Codman Pendulum)',
      target: 'Omuz / Rotator Manşet',
      sets: 3,
      reps: 15,
      duration: 45,
      instructions: 'Sağlam elinizle bir masaya veya sandalyeye dayanarak hafifçe öne eğilin. Ağrılı kolunuzu serbestçe aşağı sarkıtın. Kolunuzu öne-arkaya, yanlara ve saat yönünde dairesel şekilde yavaş yer çekimi ivmesiyle sallayın.'
    }
  ]);

  // Tema değişiminde HTML elementine 'data-theme' özniteliğini ekleyen yan etki.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Aydınlık / Karanlık tema geçiş fonksiyonu.
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Kullanıcı çıkış yaptığında state'i temizleyen fonksiyon.
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // --- ÖZEL LOGO BİLEŞENİ ---
  // Fizik tedavi hareketini (esneyen insan siluetini) simgeleyen özel tasarım SVG vektör logosu.
  const LogoSvg = () => (
    <svg viewBox="0 0 24 24" fill="none" className="logo-icon" style={{ width: '2.2rem', height: '2.2rem' }}>
      {/* Baş kısmı */}
      <circle cx="12" cy="4.5" r="2.2" fill="var(--primary)" />
      {/* Omurga ve gövdenin esneme yayı */}
      <path d="M12 6.7c-.8 1.8-1.5 3.5-1 6.3s1.7 4.5 2.5 6.5" stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
      {/* Yukarı doğru esneyen/uzanan kollar */}
      <path d="M6.2 9.5c2-1 3.8-1.8 5.8-1.8s3.8.8 5.8 1.8" stroke="var(--secondary)" strokeWidth="2.4" strokeLinecap="round" />
      {/* Adım atan bacak */}
      <path d="M11 13l-2.8 3.8-2 3.2" stroke="var(--secondary)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );

  // --- GİRİŞ EKRANI BİLEŞENİ (LOGIN SCREEN) ---
  const LoginScreen = () => {
    const [loginRole, setLoginRole] = useState('therapist'); // Hangi rolde giriş yapılacağını belirler.
    const [selectedPatient, setSelectedPatient] = useState('1'); // Hasta seçilerek girilecekse seçilen hasta ID'si.
    const [email, setEmail] = useState('terapist@klinik.com'); // Terapist e-posta mock verisi.
    const [password, setPassword] = useState('123456'); // Terapist şifre mock verisi.

    // Form gönderildiğinde tetiklenen giriş işlemi.
    const handleLoginSubmit = (e) => {
      e.preventDefault();
      setUserRole(loginRole);
      if (loginRole === 'patient') {
        setCurrentPatientId(parseInt(selectedPatient));
      }
      setIsLoggedIn(true);
    };

    // Sunum kolaylığı sağlamak için "Hızlı Demo Girişleri" fonksiyonu.
    const handleQuickLogin = (role, patientId = 1) => {
      setUserRole(role);
      if (role === 'patient') {
        setCurrentPatientId(patientId);
      }
      setIsLoggedIn(true);
    };

    return (
      <div className="login-container">
        <div className="login-card">
          {/* Logo ve Başlık Alnı */}
          <div className="login-logo-box">
            <LogoSvg />
            <h1 style={{ fontSize: '1.75rem', fontWeight: '800', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              PhysioFlow
            </h1>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Hasta Takip & Egzersiz Yönetim Platformu
          </p>

          {/* Terapist ve Hasta Girişi sekmeleri */}
          <div className="login-role-tabs">
            <button 
              className={`login-role-btn ${loginRole === 'therapist' ? 'active' : ''}`}
              onClick={() => setLoginRole('therapist')}
            >
              Fizyoterapist Girişi
            </button>
            <button 
              className={`login-role-btn ${loginRole === 'patient' ? 'active' : ''}`}
              onClick={() => setLoginRole('patient')}
            >
              Hasta Girişi
            </button>
          </div>

          <form onSubmit={handleLoginSubmit}>
            {loginRole === 'therapist' ? (
              // Fizyoterapist için E-posta ve Şifre Alanı
              <div>
                <div className="login-form-group">
                  <label>E-posta Adresi</label>
                  <input 
                    type="email" 
                    className="search-input" 
                    style={{ padding: '0.625rem 1rem', width: '100%' }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="login-form-group" style={{ marginBottom: '1.5rem' }}>
                  <label>Şifre</label>
                  <input 
                    type="password" 
                    className="search-input" 
                    style={{ padding: '0.625rem 1rem', width: '100%' }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            ) : (
              // Hasta girişi için açılır menüden hasta seçimi (PIN kodu mobil simülatör içinde sorgulanacaktır)
              <div className="login-form-group" style={{ marginBottom: '1.5rem' }}>
                <label>Takip Edilen Hasta Seçimi</label>
                <select 
                  className="login-select"
                  value={selectedPatient}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.diagnosis})</option>
                  ))}
                </select>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem', justifyContent: 'center', fontSize: '0.95rem' }}>
              Giriş Yap
            </button>
          </form>

          {/* Jüri ve hocalar önünde sunum yaparken zaman kaybetmemek için yerleştirilen pratik hızlı giriş butonları */}
          <div className="quick-login-box">
            <span className="quick-login-title">Hızlı Demo Girişleri</span>
            <div className="quick-login-grid">
              <button className="quick-btn" onClick={() => handleQuickLogin('therapist')}>
                Fizyoterapist Olarak Gir
              </button>
              <button className="quick-btn" style={{ backgroundColor: 'var(--secondary-light)', color: 'var(--secondary)', border: '1px solid var(--secondary-light)' }} onClick={() => handleQuickLogin('patient', 1)}>
                Hasta Olarak Gir (Ahmet Yılmaz)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Eğer kullanıcı giriş yapmadıysa direkt Login ekranını render et ve dur.
  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  // --- ANA UYGULAMA DÜZENİ (MAIN RENDER) ---
  return (
    <div className="app-container">
      {/* Üst Simülatör Kontrol Başlığı (Master Header) */}
      <header className="mode-header">
        <div className="logo-section">
          <LogoSvg />
          <span className="logo-text">PhysioFlow</span>
          <span className="academic-badge" style={{ marginLeft: '0.75rem' }}>Akademik Prototip</span>
        </div>

        <div className="switcher-group">
          {/* Giriş Yapan Kişinin Adı */}
          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginRight: '0.5rem' }}>
            Giriş yapan: <strong style={{ color: 'var(--primary)' }}>{userRole === 'therapist' ? 'Dr. Fizyoterapist' : patients.find(p => p.id === currentPatientId)?.name}</strong>
          </span>

          {/* Proje Bilgisi & Sunum Klavuzu Butonu */}
          <button 
            className="theme-toggle-btn btn-info" 
            onClick={() => setShowAbout(true)}
            title="Proje Hakkında / Sunum Bilgisi"
            style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.5rem 0.75rem', fontSize: '0.8rem', fontWeight: 'bold' }}
          >
            <Info size={16} />
            <span>Proje Bilgisi</span>
          </button>

          {/* Karanlık/Aydınlık Tema Butonu */}
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            title={theme === 'light' ? 'Karanlık Mod' : 'Aydınlık Mod'}
            aria-label="Karanlık Mod Değiştirici"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Oturumu Kapat Butonu */}
          <button 
            className="theme-toggle-btn" 
            style={{ color: '#ef4444', borderColor: '#fecaca' }}
            onClick={handleLogout}
            title="Oturumu Kapat"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Seçili Role göre Terapist Dashboard'unu veya Hasta Portalı'nı (Telefon Simülatörünü) yüklüyoruz */}
      {userRole === 'therapist' ? (
        <TherapistDashboard 
          patients={patients} 
          setPatients={setPatients} 
          exercises={exercises} 
          setExercises={setExercises} 
        />
      ) : (
        <PatientPortal 
          patients={patients} 
          setPatients={setPatients} 
          exercises={exercises} 
          loggedInPatientId={currentPatientId}
        />
      )}

      {/* --- PROJE DETAY MODALI (ABOUT MODAL) --- */}
      {showAbout && (
        <div className="about-modal-overlay" onClick={() => setShowAbout(false)}>
          <div className="about-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setShowAbout(false)}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>&times;</span>
            </button>
            
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <span className="academic-badge" style={{ marginBottom: '0.5rem' }}>BAP & TÜBİTAK Proje Adayı</span>
              <h3 style={{ fontSize: '1.6rem', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block', width: '100%', fontWeight: '800' }}>
                PhysioFlow Rehabilitasyon Takip Sistemi
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Fizik Tedavi ve Rehabilitasyon Akademik Araştırma Prototipi
              </p>
            </div>

            <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: 'var(--text-primary)' }}>
              <strong>PhysioFlow</strong>, fizyoterapistlerin seans dışı ev egzersiz reçetelerini dijitalleştirmek, hastaların egzersiz uyumunu (adherence) ölçmek ve klinik değerlendirme notlarını (SOAP) kayıt altında tutmak için geliştirilmiş **multidisipliner** bir HealthTech projesidir.
            </p>

            {/* Modal Grid İçeriği */}
            <div className="about-grid">
              <div className="about-section-box">
                <h4 style={{ color: 'var(--primary)' }}>Klinik Problemler</h4>
                <p style={{ marginBottom: '0.5rem' }}>• Hastaların ev ödevi egzersizleri unutması veya yanlış formda yapması.</p>
                <p style={{ marginBottom: '0.5rem' }}>• Kağıt çizelgelerin kaybolması ve seanslar arası gelişim verisinin toplanamaması.</p>
                <p>• Yaşlı hastaların dijital arayüzleri kullanamayarak sistem dışı kalması.</p>
              </div>
              
              <div className="about-section-box">
                <h4 style={{ color: 'var(--primary)' }}>Geliştirilen Çözümler</h4>
                <p style={{ marginBottom: '0.5rem' }}><strong>• Sesli Asistan:</strong> Web Speech API entegrasyonu ile yaşlı hastalara adım adım sesli egzersiz yönlendirmesi.</p>
                <p style={{ marginBottom: '0.5rem' }}><strong>• Yazdırılabilir Çizelge (PDF):</strong> Akıllı telefon kullanmayanlar için tek tuşla fiziksel takip kartı.</p>
                <p><strong>• Geri Bildirim Döngüsü:</strong> Günlük ağrı ve uyum analitiklerinin anlık klinik grafik takibi.</p>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <p><strong>Mühendislik & Klinik İş Birliği:</strong> Bu prototip, üniversite bünyesinde klinik araştırmalarda (hasta-fizyoterapist etkileşim oranları) veri toplamak amacıyla pilot proje olarak kullanılmaya hazırdır.</p>
              <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Geliştiren: Akademik Proje Ekibi</span>
                <span>Danışman: Fizyoterapist Klinik Ekibi</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
