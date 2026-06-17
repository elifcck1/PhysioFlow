import React, { useState, useEffect } from 'react';
// Portala özel grafik simgelerini import ediyoruz.
import { 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle, 
  ArrowLeft, 
  Award, 
  Flame, 
  AlertCircle,
  TrendingDown,
  Activity,
  Volume2,
  VolumeX
} from 'lucide-react';

export default function PatientPortal({ 
  patients,         // App.jsx'ten gelen hastalar veritabanı.
  setPatients,      // Hastaları güncellemek için kullanılan setter.
  exercises,        // Genel egzersiz listesi kütüphanesi.
  loggedInPatientId // Giriş ekranından seçilen veya simüle edilmek istenen hasta ID'si.
}) {
  // --- MOBİL PORTAL STATE'LERİ ---
  
  // Hangi hastayı simüle ettiğimizi tutan state.
  const activePatients = patients.filter(p => p.status === 'active');
  const [simulatedPatientId, setSimulatedPatientId] = useState(loggedInPatientId || activePatients[0]?.id || 1);
  
  // Üst menüden veya harici bir yerden giriş yapan hasta değişirse simülatörü senkronize et.
  useEffect(() => {
    if (loggedInPatientId) {
      setSimulatedPatientId(loggedInPatientId);
    }
  }, [loggedInPatientId]);

  // Aktif hasta nesnesini buluyoruz.
  const patient = patients.find(p => p.id === simulatedPatientId);
  
  // Bugün tamamlanan egzersizlerin ID'lerini tutar (Günlük Uyum İlerlemesi Barı için).
  const [completedToday, setCompletedToday] = useState([]);
  
  // Telefon simülatörünün PIN koduyla kilitli olup olmadığını denetler (Yaşlı dostu güvenlik simülasyonu).
  const [mobileLoggedIn, setMobileLoggedIn] = useState(false);
  
  // Mobil ekranda hangi sayfanın görüneceğini belirler:
  // 'list' (Egzersiz Listesi) | 'exercise' (Aktif Egzersiz Sayacı) | 'feedback' (Ağrı Anketi) | 'success' (Tebrik Ekranı)
  const [portalScreen, setPortalScreen] = useState('list');
  
  // Detayı açılan/yapılan egzersizin ID'sini tutar.
  const [activeExerciseId, setActiveExerciseId] = useState(null);

  // Simüle edilen hasta her değiştiğinde telefon kilit ekranını (PIN ekranını) tekrar devreye al.
  useEffect(() => {
    setMobileLoggedIn(false);
  }, [simulatedPatientId]);

  // Sesli Asistan Karşılama Fonksiyonu: PIN Ekranı yüklendiğinde hastaya sesli yönerge verir.
  useEffect(() => {
    if (!mobileLoggedIn && patient) {
      const greetTimer = setTimeout(() => {
        speak(`Merhaba ${patient.name.split(' ')[0]}. Lütfen uygulamaya erişmek için dört haneli şifrenizi giriniz.`);
      }, 400);
      return () => clearTimeout(greetTimer);
    }
  }, [mobileLoggedIn, simulatedPatientId]);

  // --- KİLİT EKRANI BİLEŞENİ (PIN LOCKSCREEN) ---
  const MobileLoginScreen = () => {
    const [pin, setPin] = useState('');
    const [pinError, setPinError] = useState('');

    // PIN kontrol mekanizması (Demo şifre: 1234)
    const handlePinSubmit = (e) => {
      e.preventDefault();
      if (pin === '1234') {
        setMobileLoggedIn(true);
        setPinError('');
        setPin('');
        speak("Giriş başarılı. Bugünkü egzersizlerinizi tamamlamayı unutmayın, iyi seanslar dilerim.");
      } else {
        setPinError("Hatalı Şifre!");
        setPin('');
        speak("Hatalı şifre, lütfen tekrar deneyiniz.");
      }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '1rem', animation: 'fadeIn 0.3s ease-out' }}>
        {/* Esneyen Adam SVG Logosu (Küçük) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.5rem' }}>
          <svg viewBox="0 0 24 24" fill="none" style={{ width: '2.5rem', height: '2.5rem' }}>
            <circle cx="12" cy="4.5" r="2.2" fill="var(--primary)" />
            <path d="M12 6.7c-.8 1.8-1.5 3.5-1 6.3s1.7 4.5 2.5 6.5" stroke="var(--primary)" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M6.2 9.5c2-1 3.8-1.8 5.8-1.8s3.8.8 5.8 1.8" stroke="var(--secondary)" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M11 13l-2.8 3.8-2 3.2" stroke="var(--secondary)" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            PhysioFlow
          </h2>
        </div>

        <h3 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>Mobil Giriş</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          Sayın <strong>{patient.name}</strong>
        </p>

        <form onSubmit={handlePinSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
            <label style={{ marginBottom: '0.5rem', display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>
              4 HANELİ MOBİL PIN KODU
            </label>
            <input 
              type="password" 
              maxLength="4"
              className="search-input" 
              style={{ padding: '0.75rem', fontSize: '1.5rem', textAlign: 'center', letterSpacing: '0.5em', width: '150px', margin: '0 auto', display: 'block' }}
              value={pin}
              // Sadece rakam girilebilmesi için regex filtreleme.
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
              placeholder="••••"
              required
            />
          </div>

          {pinError && (
            <span style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: 'bold', animation: 'pulse-soft 1s infinite' }}>
              {pinError}
            </span>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem', justifyContent: 'center', marginTop: '1rem', borderRadius: 'var(--radius-md)' }}>
            Uygulamaya Gir
          </button>
        </form>

        <div style={{ marginTop: '2rem', padding: '0.5rem 1rem', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-tertiary)', width: '100%' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            💡 Sunum Şifresi: <strong style={{ color: 'var(--primary)' }}>1234</strong>
          </span>
        </div>
      </div>
    );
  };
  
  // --- KRONOMETRE & GERİ SAYIM STATE'LERİ ---
  const [timeLeft, setTimeLeft] = useState(30);       // Kalan süre (saniye).
  const [timerRunning, setTimerRunning] = useState(false); // Zamanlayıcı çalışıyor mu?
  const [totalDuration, setTotalDuration] = useState(30);   // Egzersizin toplam hedef süresi.
  
  // --- DURUM RAPORU (GERİ BİLDİRİM) STATE'LERİ ---
  const [painLevel, setPainLevel] = useState(5);        // 1-10 arası ağrı derecesi.
  const [difficulty, setDifficulty] = useState('good'); // Egzersiz zorluğu ('easy' | 'good' | 'hard').
  const [voiceEnabled, setVoiceEnabled] = useState(true); // Sesli asistanın açık/kapalı olması.

  const activeExercise = exercises.find(e => e.id === activeExerciseId);

  // --- 🔊 DİNAMİK TÜRKÇE SESLİ ASİSTAN (Web Speech API) ---
  const speak = (text) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    // Sıradaki konuşmaların birikmesini engellemek için önceki sesleri yarıda keser.
    window.speechSynthesis.cancel(); 
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR'; // Türkçe sentezleyici motoru.
    window.speechSynthesis.speak(utterance);
  };

  // Kronometrenin geri saymasını sağlayan ve kritik saniyelerde hastayı sesli uyaran useEffect.
  useEffect(() => {
    let interval = null;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          const nextVal = prev - 1;
          // Geri sayım sesli uyarıları.
          if (nextVal === 5) speak("Son 5 saniye.");
          if (nextVal === 3) speak("Üç.");
          if (nextVal === 2) speak("İki.");
          if (nextVal === 1) speak("Bir.");
          if (nextVal === 0) speak("Süre doldu, harikasınız! Lütfen egzersizi tamamlandı olarak işaretleyin.");
          return nextVal;
        });
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft]);

  // Egzersiz Başlatma Fonksiyonu.
  const startExercise = (ex) => {
    setActiveExerciseId(ex.id);
    setTimeLeft(ex.duration);
    setTotalDuration(ex.duration);
    setTimerRunning(false);
    setPortalScreen('exercise');
    speak(`${ex.name} egzersizi başlıyor. Hedefiniz ${ex.sets} set ve ${ex.reps} tekrar. Hazırsanız başlat düğmesine basın.`);
  };

  // Egzersizi Tamamla.
  const markExerciseCompleted = () => {
    if (!completedToday.includes(activeExerciseId)) {
      const nextCompleted = [...completedToday, activeExerciseId];
      setCompletedToday(nextCompleted);
      if (nextCompleted.length === assigned.length) {
        speak("Harika! Bugünün tüm egzersizlerini bitirdiniz. Lütfen durum raporunuzu gönderin.");
      } else {
        speak("Egzersiz tamamlandı. Sıradaki egzersize geçebilirsiniz.");
      }
    } else {
      speak("Egzersiz tamamlandı.");
    }
    setPortalScreen('list');
    setActiveExerciseId(null);
  };

  // Raporu Gönderme Fonksiyonu (Fizyoterapist Paneline veri yazar).
  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    if (!patient) return;

    // Egzersiz uyum oranını hesapla.
    const assignedCount = patient.assignedExercises.length;
    const completedCount = completedToday.length;
    const compliancePct = assignedCount > 0 ? Math.round((completedCount / assignedCount) * 100) : 100;

    // Yeni feedback log nesnesi.
    const dateStr = new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit' });
    const newLog = {
      date: dateStr,
      pain: parseInt(painLevel),
      compliance: compliancePct
    };

    // Global App.jsx State'indeki hastayı güncelleyerek grafiklere veri ekliyoruz.
    const updated = patients.map(p => {
      if (p.id === patient.id) {
        return {
          ...p,
          feedbackLogs: [...p.feedbackLogs, newLog]
        };
      }
      return p;
    });

    setPatients(updated);
    setPortalScreen('success');
    speak("Raporunuz başarıyla fizyoterapistinize gönderildi. Teşekkürler, sağlıklı günler dileriz.");
  };

  // Simülasyonu yarınki güne sıfırlayan yardımcı fonksiyon.
  const handleResetDay = () => {
    setCompletedToday([]);
    setPortalScreen('list');
    setPainLevel(5);
    setDifficulty('good');
  };

  // --- DAİRESEL SAYAÇ (CIRCULAR TIMER) MATEMATİK PARAMETRELERİ ---
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  // Kalan zamana göre çizilecek halkanın (dash offset) doluluk oranı hesabı.
  const strokeDashoffset = totalDuration > 0 
    ? circumference - (timeLeft / totalDuration) * circumference 
    : 0;

  if (!patient) {
    return (
      <div className="patient-portal-outer fade-in">
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
          <AlertCircle size={48} />
          <p style={{ marginTop: '1rem' }}>Aktif hasta bulunamadı.</p>
        </div>
      </div>
    );
  }

  // Aktif hastaya atanmış egzersiz nesnelerini filtreleyip buluyoruz.
  const assigned = patient.assignedExercises.map(exId => exercises.find(e => e.id === exId)).filter(Boolean);

  return (
    <div className="patient-portal-outer fade-in">
      
      {/* Üst Kısım: Farklı hastaları test etmek için simülasyon barı (Sunum kolaylığı için) */}
      <div style={{ position: 'absolute', top: '70px', display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--bg-secondary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)', zIndex: 10 }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>Simüle Edilen Hasta:</span>
        <select 
          value={simulatedPatientId} 
          onChange={(e) => {
            setSimulatedPatientId(parseInt(e.target.value));
            handleResetDay();
          }}
          style={{ border: 'none', background: 'transparent', fontWeight: 'bold', color: 'var(--primary)', cursor: 'pointer', outline: 'none' }}
        >
          {activePatients.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      {/* --- TELEFON ÇERÇEVESİ (PHONE SIMULATOR FRAME) --- */}
      <div className="phone-frame">
        <div className="phone-notch"></div>
        <div className="phone-content">

          {!mobileLoggedIn ? (
            <MobileLoginScreen />
          ) : (
            <>
              {/* EKRAN 1: GÜNLÜK EGZERSİZ LİSTESİ */}
              {portalScreen === 'list' && (
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                  <div>
                    {/* Profil ve Başarı Serisi (Streak) Bilgisi */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>BUGÜNÜN REÇETESİ</span>
                          <button 
                            onClick={() => {
                              setMobileLoggedIn(false);
                              speak("Oturum kapatıldı.");
                            }}
                            style={{ border: 'none', background: 'none', color: '#ef4444', fontSize: '0.7rem', fontWeight: 'bold', cursor: 'pointer', outline: 'none', padding: 0 }}
                            title="Uygulamadan Çıkış Yap"
                          >
                            (Çıkış)
                          </button>
                        </div>
                        <h3 style={{ fontSize: '1.25rem' }}>Merhaba, {patient.name.split(' ')[0]}</h3>
                      </div>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                        {/* MedBridge benzeri motive edici katılım serisi (Gamification) */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: 'var(--accent-light)', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)', color: 'var(--accent)', fontWeight: 'bold', fontSize: '0.8rem' }}>
                          <Flame size={14} />
                          <span>3 Günlük Seri</span>
                        </div>
                        
                        {/* Sesli Asistan Butonu (Aç/Kapat) */}
                        <button 
                          onClick={() => {
                            const newVoice = !voiceEnabled;
                            setVoiceEnabled(newVoice);
                            if (newVoice && 'speechSynthesis' in window) {
                              window.speechSynthesis.cancel();
                              const u = new SpeechSynthesisUtterance("Sesli asistan aktif.");
                              u.lang = "tr-TR";
                              window.speechSynthesis.speak(u);
                            }
                          }}
                          style={{ border: 'none', background: 'none', color: voiceEnabled ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', marginTop: '0.25rem', outline: 'none' }}
                          title="Sesli Asistanı Aç/Kapat"
                        >
                          {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                          <span>{voiceEnabled ? 'Sesli Açık' : 'Sesli Kapalı'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Günlük İlerleme Barı */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <div style={{ display: 'flex', justify: 'space-between', fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                        <span>Günlük Uyum İlerlemesi</span>
                        <span>{completedToday.length} / {assigned.length} Egzersiz</span>
                      </div>
                      <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                        <div style={{ 
                          width: `${assigned.length > 0 ? (completedToday.length / assigned.length) * 100 : 0}%`, 
                          height: '100%', 
                          backgroundColor: 'var(--secondary)',
                          transition: 'width var(--transition-normal)'
                        }}></div>
                      </div>
                    </div>

                    {/* Atanmış Egzersiz Kartları Listesi */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {assigned.map(ex => {
                        const isCompleted = completedToday.includes(ex.id);
                        return (
                          <div 
                            key={ex.id} 
                            className={`exercise-card ${isCompleted ? 'completed' : ''}`}
                            onClick={() => !isCompleted && startExercise(ex)}
                          >
                            <div className="exercise-info">
                              <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>{ex.name}</h4>
                              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                                {ex.sets} Set x {ex.reps} Tekrar | {ex.duration} sn
                              </p>
                            </div>
                            <div>
                              {isCompleted ? (
                                <CheckCircle size={22} style={{ color: 'var(--secondary)' }} />
                              ) : (
                                <div style={{ width: '22px', height: '22px', borderRadius: '50%', border: '2px solid var(--border-color)', display: 'flex', alignItems: 'center', justify: 'center' }}>
                                  <Play size={10} style={{ color: 'var(--text-muted)', marginLeft: '1px' }} />
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Alt Kısım: Rapor Gönderme Butonu */}
                  <div style={{ padding: '1rem 0 0' }}>
                    {completedToday.length === assigned.length ? (
                      <button 
                        className="btn btn-primary" 
                        style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.95rem' }}
                        onClick={() => setPortalScreen('feedback')}
                      >
                        Günü Tamamla & Rapor Gönder
                      </button>
                    ) : (
                      <button 
                        className="btn btn-secondary" 
                        style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', opacity: 0.5, cursor: 'not-allowed', fontSize: '0.95rem' }}
                        disabled
                      >
                        Kalan Egzersizleri Yapın
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* EKRAN 2: GERİ SAYIM / EGZERSİZ DETAY GÖRÜNÜMÜ */}
              {portalScreen === 'exercise' && activeExercise && (
                <div className="active-exercise-view fade-in">
                  <div style={{ width: '100%', textAlign: 'left' }}>
                    <button 
                      className="btn" 
                      style={{ background: 'none', border: 'none', padding: '0', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                      onClick={() => setPortalScreen('list')}
                    >
                      <ArrowLeft size={16} /> Vazgeç
                    </button>
                    <h3 style={{ marginTop: '1rem', fontSize: '1.4rem' }}>{activeExercise.name}</h3>
                    <p style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase', marginTop: '0.25rem' }}>
                      {activeExercise.target} Bölgesi Egzersizi
                    </p>
                  </div>

                  {/* Dinamik Dairesel Kronometre (SVG) */}
                  <div className="timer-circle-wrapper">
                    <svg className="timer-svg">
                      <circle className="timer-bg-circle" cx="90" cy="90" r={radius} />
                      <circle 
                        className="timer-progress-circle" 
                        cx="90" 
                        cy="90" 
                        r={radius} 
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                      />
                    </svg>
                    <div className="timer-text">
                      {timeLeft}
                      <span style={{ fontSize: '0.8rem', display: 'block', fontWeight: '500', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '-4px' }}>sn</span>
                    </div>
                  </div>

                  {/* Egzersiz Detayları (Set/Tekrar ve Tarif) */}
                  <div style={{ width: '100%' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                      <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>SET HEDEFİ</span>
                        <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{activeExercise.sets} Set</h4>
                      </div>
                      <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>TEKRAR HEDEFİ</span>
                        <h4 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>{activeExercise.reps} Tekrar</h4>
                      </div>
                    </div>

                    <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'left', marginBottom: '1.5rem', maxHeight: '100px', overflowY: 'auto' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>NASIL YAPILIR?</span>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: '1.4' }}>{activeExercise.instructions}</p>
                    </div>

                    {/* Kronometre Butonları */}
                    <div style={{ display: 'flex', justify: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                      <button 
                        className="btn btn-secondary" 
                        style={{ padding: '0.75rem', borderRadius: '50%', width: '48px', height: '48px', display: 'flex', alignItems: 'center', justify: 'center' }}
                        onClick={() => { setTimeLeft(activeExercise.duration); setTimerRunning(false); }}
                      >
                        <RotateCcw size={18} />
                      </button>
                      <button 
                        className="btn btn-primary" 
                        style={{ padding: '0.75rem', borderRadius: '50%', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justify: 'center', backgroundColor: timerRunning ? '#e11d48' : 'var(--primary)' }}
                        onClick={() => setTimerRunning(!timerRunning)}
                      >
                        {timerRunning ? <Pause size={22} /> : <Play size={22} style={{ marginLeft: '2px' }} />}
                      </button>
                    </div>

                    <button 
                      className="btn btn-primary" 
                      style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.95rem' }}
                      onClick={markExerciseCompleted}
                    >
                      Tamamlandı Olarak İşaretle
                    </button>
                  </div>
                </div>
              )}

              {/* EKRAN 3: GERİ BİLDİRİM FORMU (AĞRI VE ZORLUK ANKETİ) */}
              {portalScreen === 'feedback' && (
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }} className="fade-in">
                  <form onSubmit={handleSubmitFeedback} style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        <button type="button" className="btn" style={{ background: 'none', border: 'none', padding: '0', display: 'flex', alignItems: 'center' }} onClick={() => setPortalScreen('list')}>
                          <ArrowLeft size={16} /> Geri
                        </button>
                      </div>

                      <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Bugünkü Durum Raporunuz</h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '2rem' }}>
                        Egzersizlerin ardından kendinizi nasıl hissediyorsunuz? Bu bilgiler fizyoterapistinize iletilecektir.
                      </p>

                      {/* Dinamik Ağrı Skalası Slider (Ağrı derecesine göre rengi değişir) */}
                      <div className="slider-container">
                        <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                          <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Ağrı Seviyeniz</span>
                          <span style={{ 
                            fontSize: '1.1rem', 
                            fontWeight: '800', 
                            color: painLevel > 6 ? '#ef4444' : painLevel > 3 ? '#f59e0b' : '#10b981'
                          }}>{painLevel} / 10</span>
                        </div>
                        <input 
                          type="range" 
                          min="1" 
                          max="10" 
                          value={painLevel} 
                          onChange={(e) => setPainLevel(e.target.value)} 
                          className="pain-slider" 
                        />
                        <div className="slider-labels">
                          <span>Ağrım Yok</span>
                          <span>Orta Seviye</span>
                          <span>Dayanılmaz</span>
                        </div>
                      </div>

                      {/* Egzersiz Zorluk Seçimi */}
                      <div style={{ marginTop: '2rem' }}>
                        <label style={{ fontSize: '0.9rem', fontWeight: 'bold', display: 'block', marginBottom: '0.75rem' }}>Egzersizlerin Zorluk Derecesi</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          {[
                            { id: 'easy', label: 'Kolaydı (Sorunsuz tamamladım)' },
                            { id: 'good', label: 'Uygundu (Hafif zorlandım ama iyiydi)' },
                            { id: 'hard', label: 'Çok Zorlandım (Tamamlarken ağrım arttı)' }
                          ].map(diff => (
                            <button
                              key={diff.id}
                              type="button"
                              className="btn"
                              style={{
                                textAlign: 'left',
                                justifyContent: 'flex-start',
                                padding: '0.75rem 1rem',
                                border: '1px solid',
                                borderColor: difficulty === diff.id ? 'var(--primary)' : 'var(--border-color)',
                                backgroundColor: difficulty === diff.id ? 'var(--primary-light)' : 'var(--bg-secondary)',
                                color: difficulty === diff.id ? 'var(--primary)' : 'var(--text-primary)',
                                borderRadius: 'var(--radius-md)',
                                width: '100%',
                                fontWeight: difficulty === diff.id ? 'bold' : '500'
                              }}
                              onClick={() => setDifficulty(diff.id)}
                            >
                              {diff.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div style={{ padding: '1rem 0 0' }}>
                      <button 
                        type="submit" 
                        className="btn btn-primary" 
                        style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.95rem' }}
                      >
                        Raporu Fizyoterapistime Gönder
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* EKRAN 4: TEBRİKLER & GÖNDERİM BAŞARILI EKRANI */}
              {portalScreen === 'success' && (
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justify: 'space-between', alignItems: 'center', textAlign: 'center', padding: '3rem 1rem' }} className="fade-in">
                  <div></div>
                  
                  <div>
                    {/* Altın Madalya/Kupa Simgesi */}
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--secondary-light)', color: 'var(--secondary)', display: 'flex', alignItems: 'center', justify: 'center', margin: '0 auto 1.5rem' }}>
                      <Award size={40} />
                    </div>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Tebrikler, {patient.name.split(' ')[0]}!</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                      Bugünün egzersizlerini başarıyla tamamladınız ve durum raporunuz fizyoterapistinize iletildi.
                    </p>
                    
                    <div style={{ marginTop: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--bg-tertiary)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <TrendingDown size={16} style={{ color: 'var(--primary)' }} />
                      <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Ağrı Trendi: Düşüş Eğiliminde</span>
                    </div>
                  </div>

                  <div style={{ width: '100%' }}>
                    {/* Tekrar test etmek için günü sıfırlama seçeneği (Simülatör kolaylığı) */}
                    <button 
                      className="btn btn-secondary" 
                      style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.95rem' }}
                      onClick={handleResetDay}
                    >
                      Yarın İçin Günü Sıfırla (Simülasyon)
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
