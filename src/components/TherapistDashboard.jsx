import React, { useState } from 'react';
// Terapist paneline özel simgeleri lucide-react'ten import ediyoruz.
import { 
  Users, 
  Activity, 
  Dumbbell, 
  TrendingUp, 
  Search, 
  Plus, 
  ChevronRight, 
  ChevronLeft,
  Calendar, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Printer
} from 'lucide-react';

export default function TherapistDashboard({ 
  patients,     // App.jsx'ten gelen aktif hastaların listesi.
  setPatients,  // Hastalar listesine yeni veri yazmak/düzenlemek için setter.
  exercises,    // Genel Egzersiz Havuzu (Kütüphane).
  setExercises  // Kütüphaneye yeni egzersiz eklemek için setter.
}) {
  // --- PANEL DURUM (STATE) DEĞİŞKENLERİ ---
  
  // Sol menüde aktif olan ana sekmeyi tutar: 'patients' (Hastalarım) | 'exercises' (Kütüphane) | 'analytics' (Klinik Analiz)
  const [activeTab, setActiveTab] = useState('patients');
  
  // Detayları incelenmek üzere seçilen hastanın ID'sini tutar (null ise hasta listesi gösterilir).
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  
  // Seçili hastanın alt sekmelerini tutar: 'exercises' (Atanan Egzersizler) | 'soap' (Klinik SOAP Notları) | 'progress' (Gelişim Grafiği)
  const [patientSubTab, setPatientSubTab] = useState('exercises');
  
  // Hasta listesindeki arama sorgusunu tutar.
  const [searchQuery, setSearchQuery] = useState('');
  
  // Yan menünün (sidebar) daraltılıp genişletilmesini denetler.
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // Modalların (Yeni Hasta Ekle, Yeni Egzersiz Ekle, Egzersiz Ata) açılıp kapanma durumları.
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [showAddExercise, setShowAddExercise] = useState(false);
  const [showAssignExercise, setShowAssignExercise] = useState(false);
  
  // --- FORM KAYIT STATE'LERİ ---
  const [newPatient, setNewPatient] = useState({ name: '', age: '', diagnosis: '', phone: '' });
  const [newExercise, setNewExercise] = useState({ name: '', target: '', duration: 30, sets: 3, reps: 10, instructions: '' });
  const [newSoapNote, setNewSoapNote] = useState({ s: '', o: '', a: '', p: '' });

  // Seçili hasta nesnesini buluyoruz.
  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  // --- 🖨️ YAZDIRILABİLİR FİZİKSEL ÇİZELGE TASARIMI (window.open & window.print) ---
  // Akıllı telefon kullanmakta zorlanan yaşlı hastaların evde kağıt-kalem ile takibini sağlayan şablon.
  const handlePrintProgram = () => {
    if (!selectedPatient) return;
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    if (!printWindow) {
      alert('Açılır pencere engelleyicisini kapatıp tekrar deneyin.');
      return;
    }
    
    // Hastaya atanmış olan egzersizlerin tüm klinik detaylarını çekiyoruz.
    const patientExercises = selectedPatient.assignedExercises.map(exId => 
      exercises.find(e => e.id === exId)
    ).filter(Boolean);

    // Egzersizleri alt alta, kalemle "tik" atılabilecek şekilde HTML formatında hazırlıyoruz.
    let exerciseRows = patientExercises.map((ex, idx) => `
      <div style="border: 1px solid #cbd5e1; padding: 15px; margin-bottom: 15px; border-radius: 8px; page-break-inside: avoid;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px dashed #e2e8f0; padding-bottom: 8px; margin-bottom: 8px;">
          <h3 style="margin: 0; color: #0284c7; font-size: 18px;">${idx + 1}. ${ex.name}</h3>
          <span style="font-weight: bold; color: #475569; font-size: 14px; border: 1px solid #94a3b8; padding: 4px 8px; border-radius: 4px;">[ ] YAPILDI</span>
        </div>
        <p style="margin: 5px 0; font-size: 14px;"><strong>Hedef Bölge:</strong> ${ex.target} | <strong>Program:</strong> ${ex.sets} Set x ${ex.reps} Tekrar (${ex.duration} sn.)</p>
        <p style="margin: 8px 0 0; color: #334155; font-size: 14px; line-height: 1.5;"><strong>Yapılışı:</strong> ${ex.instructions}</p>
      </div>
    `).join('');

    // Yeni açılan boş sayfaya klinik mavi renk temasına uygun, büyük puntolu ve CSS stilleri içeren dokümanı yazıyoruz.
    printWindow.document.write(`
      <html>
        <head>
          <title>PhysioFlow - ${selectedPatient.name} Egzersiz Programı</title>
          <style>
            body { font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 30px; color: #0f172a; line-height: 1.5; }
            .header { border-bottom: 2px solid #0284c7; padding-bottom: 15px; margin-bottom: 25px; display: flex; justify-content: space-between; align-items: center; }
            .logo { font-size: 24px; font-weight: bold; color: #0284c7; }
            .patient-info { margin-bottom: 25px; background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; }
            .patient-info h2 { margin-top: 0; margin-bottom: 10px; font-size: 20px; }
            .patient-info p { margin: 5px 0; font-size: 14px; color: #475569; }
            .footer { margin-top: 40px; border-top: 1px solid #cbd5e1; padding-top: 15px; text-align: center; font-size: 12px; color: #94a3b8; }
            @media print {
              body { padding: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">PhysioFlow</div>
            <div class="no-print">
              <button onclick="window.print()" style="padding: 8px 16px; background: #0284c7; color: white; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">
                Yazdır / PDF Kaydet
              </button>
            </div>
          </div>
          <div class="patient-info">
            <h2>Ev Egzersiz Takip Çizelgesi</h2>
            <p><strong>Hasta:</strong> ${selectedPatient.name} (${selectedPatient.age} Yaş) | <strong>Tanı:</strong> ${selectedPatient.diagnosis}</p>
            <p><strong>Tarih:</strong> ${new Date().toLocaleDateString('tr-TR')} | <strong>Fizyoterapist:</strong> PhysioFlow Klinik</p>
            <p style="margin-top: 10px; padding-top: 10px; border-top: 1px dashed #cbd5e1; color: #0284c7; font-weight: 500;">
              💡 Lütfen her egzersizi tamamladıktan sonra yanındaki kutucuğa kalemle tik atın. Egzersizleri ağrı sınırınızda yapın, şiddetli ağrıda egzersizi kesin.
            </p>
          </div>
          <div class="exercises">
            ${exerciseRows}
          </div>
          <div class="footer">
            PhysioFlow Ev Egzersiz Takip Platformu - Sağlıklı Günler Dileriz.
          </div>
        </body>
      </html>
    `);
    
    printWindow.document.close();
  };

  // --- HASTA EKLEME İŞLEMİ ---
  const handleAddPatientSubmit = (e) => {
    e.preventDefault();
    const patientObj = {
      id: patients.length + 1,
      name: newPatient.name,
      age: newPatient.age,
      diagnosis: newPatient.diagnosis,
      phone: newPatient.phone,
      status: 'active',
      avatar: newPatient.name.split(' ').map(n => n[0]).join(''),
      assignedExercises: [1, 2], // Yeni kayıt olan hastalara varsayılan 2 egzersiz atıyoruz.
      // SOAP seans başlangıç kaydı.
      soapNotes: [
        { date: new Date().toLocaleDateString('tr-TR'), s: 'Hasta ilk klinik değerlendirme için başvurdu.', o: 'Postür ve hareket kısıtlılığı analiz edildi.', a: 'Yeni fizik tedavi programı başlatıldı.', p: 'Atanan ev egzersizleri ve klinik takip planlandı.' }
      ],
      // Boş gelişim verileri.
      feedbackLogs: [
        { date: new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit' }), pain: 5, compliance: 100 }
      ]
    };
    setPatients([...patients, patientObj]);
    setNewPatient({ name: '', age: '', diagnosis: '', phone: '' });
    setShowAddPatient(false);
  };

  // --- KÜTÜPHANEYE YENİ EGZERSİZ EKLEME İŞLEMİ ---
  const handleAddExerciseSubmit = (e) => {
    e.preventDefault();
    const exerciseObj = {
      id: exercises.length + 1,
      ...newExercise
    };
    setExercises([...exercises, exerciseObj]);
    setNewExercise({ name: '', target: '', duration: 30, sets: 3, reps: 10, instructions: '' });
    setShowAddExercise(false);
  };

  // --- SEÇİLİ HASTAYA EGZERSİZ REÇETE ETME (ATAMA) İŞLEMİ ---
  const handleAssignExercise = (exerciseId) => {
    if (!selectedPatient) return;
    const updated = patients.map(p => {
      if (p.id === selectedPatient.id) {
        // Zaten atanmışsa tekrar atanmasını engelle.
        if (p.assignedExercises.includes(exerciseId)) return p;
        return { ...p, assignedExercises: [...p.assignedExercises, exerciseId] };
      }
      return p;
    });
    setPatients(updated);
    setShowAssignExercise(false);
  };

  // --- SOAP NOTU KAYDETME İŞLEMİ ---
  const handleAddSoapSubmit = (e) => {
    e.preventDefault();
    if (!selectedPatient) return;
    const newNote = {
      date: new Date().toLocaleDateString('tr-TR'),
      ...newSoapNote
    };
    const updated = patients.map(p => {
      if (p.id === selectedPatient.id) {
        return { ...p, soapNotes: [newNote, ...p.soapNotes] }; // En yeni notu en üste ekle.
      }
      return p;
    });
    setPatients(updated);
    setNewSoapNote({ s: '', o: '', a: '', p: '' });
  };

  // Arama filtresi (Hasta Adı veya Tanıya göre filtreleme).
  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard-layout fade-in">
      {/* --- YAN MENÜ (SIDEBAR) --- */}
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-nav" style={{ width: '100%' }}>
          
          {/* Sidebar Daraltma/Genişletme Butonu */}
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="sidebar-link"
            style={{ 
              marginBottom: '1rem', 
              justifyContent: sidebarCollapsed ? 'center' : 'flex-end',
              borderBottom: '1px solid var(--border-color)',
              borderRadius: '0',
              padding: '0.5rem 0',
              background: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              borderTop: 'none',
              width: '100%'
            }}
            title={sidebarCollapsed ? "Menüyü Genişlet" : "Menüyü Daralt"}
          >
            {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>

          {/* Menü Linkleri */}
          <button 
            className={`sidebar-link ${activeTab === 'patients' ? 'active' : ''}`}
            onClick={() => { setActiveTab('patients'); setSelectedPatientId(null); }}
            title="Hastalarım"
          >
            <Users size={20} />
            <span>Hastalarım</span>
          </button>
          
          <button 
            className={`sidebar-link ${activeTab === 'exercises' ? 'active' : ''}`}
            onClick={() => { setActiveTab('exercises'); }}
            title="Egzersiz Kütüphanesi"
          >
            <Dumbbell size={20} />
            <span>Egzersiz Kütüphanesi</span>
          </button>
          
          <button 
            className={`sidebar-link ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => { setActiveTab('analytics'); }}
            title="Analiz & Raporlar"
          >
            <TrendingUp size={20} />
            <span>Analiz & Raporlar</span>
          </button>
        </div>
        
        <div className="sidebar-footer-text" style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem', color: 'var(--text-muted)', width: '100%', textAlign: 'center' }}>
          <p>{sidebarCollapsed ? 'PF' : 'Fizyoterapist Paneli v1.0'}</p>
        </div>
      </aside>

      {/* --- ANA İÇERİK ALANI --- */}
      <main className="dashboard-content">
        
        {/* TAB 1: HASTALAR LİSTESİ / HASTA DETAY EKRANI */}
        {activeTab === 'patients' && (
          <div>
            {!selectedPatient ? (
              // HASTA LİSTESİ TABLOSU
              <div>
                <div className="section-header">
                  <h2>Hasta Yönetim Paneli</h2>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    {/* Arama Barı */}
                    <div className="search-bar-wrapper">
                      <Search className="search-icon" />
                      <input 
                        type="text" 
                        placeholder="Hasta adı veya tanı ara..." 
                        className="search-input" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    {/* Ekleme Butonu */}
                    <button className="btn btn-primary" onClick={() => setShowAddPatient(true)}>
                      <Plus size={18} /> Yeni Hasta Ekle
                    </button>
                  </div>
                </div>

                {/* Hızlı İstatistik Kartları */}
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon-wrapper primary"><Users size={24} /></div>
                    <div className="stat-info">
                      <h3>Toplam Hasta</h3>
                      <div className="stat-value">{patients.length}</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon-wrapper success"><CheckCircle size={24} /></div>
                    <div className="stat-info">
                      <h3>Aktif Takip</h3>
                      <div className="stat-value">{patients.filter(p => p.status === 'active').length}</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon-wrapper accent"><Activity size={24} /></div>
                    <div className="stat-info">
                      <h3>Ortalama Uyum</h3>
                      <div className="stat-value">%88</div>
                    </div>
                  </div>
                </div>

                {/* Hasta Listesi Tablosu Kartı */}
                <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ backgroundColor: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                        <th style={{ padding: '1rem' }}>Hasta</th>
                        <th style={{ padding: '1rem' }}>Tanı</th>
                        <th style={{ padding: '1rem' }}>Atanan Egzersiz</th>
                        <th style={{ padding: '1rem' }}>Son Raporlanan Ağrı</th>
                        <th style={{ padding: '1rem' }}>Durum</th>
                        <th style={{ padding: '1rem', width: '80px' }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPatients.map(patient => {
                        // Son ağrı geri bildirimini okuyoruz.
                        const lastPain = patient.feedbackLogs.length > 0 
                          ? patient.feedbackLogs[patient.feedbackLogs.length - 1].pain 
                          : 'Yok';
                        return (
                          <tr 
                            key={patient.id} 
                            style={{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer', transition: 'background var(--transition-fast)' }}
                            onClick={() => setSelectedPatientId(patient.id)}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          >
                            <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justify: 'center', fontWeight: 'bold' }}>
                                {patient.avatar}
                              </div>
                              <div>
                                <div style={{ fontWeight: '600' }}>{patient.name}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{patient.age} Yaş</div>
                              </div>
                            </td>
                            <td style={{ padding: '1rem', fontWeight: '500' }}>{patient.diagnosis}</td>
                            <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>
                              {patient.assignedExercises.length} Egzersiz
                            </td>
                            <td style={{ padding: '1rem' }}>
                              {/* Ağrı derecesine göre dinamik değişen renkli rozetler */}
                              {lastPain !== 'Yok' ? (
                                <span style={{ 
                                  padding: '0.25rem 0.5rem', 
                                  borderRadius: 'var(--radius-sm)', 
                                  fontSize: '0.8rem', 
                                  fontWeight: '600',
                                  backgroundColor: lastPain > 6 ? '#fee2e2' : lastPain > 3 ? '#fef3c7' : '#d1fae5',
                                  color: lastPain > 6 ? '#991b1b' : lastPain > 3 ? '#92400e' : '#065f46'
                                }}>
                                  Ağrı: {lastPain}/10
                                </span>
                              ) : <span style={{ color: 'var(--text-muted)' }}>Bildirilmedi</span>}
                            </td>
                            <td style={{ padding: '1rem' }}>
                              <span className={`patient-badge ${patient.status}`}>
                                {patient.status === 'active' ? 'Aktif' : 'Tamamlandı'}
                              </span>
                            </td>
                            <td style={{ padding: '1rem' }}><ChevronRight size={18} style={{ color: 'var(--text-muted)' }} /></td>
                          </tr>
                        );
                      })}
                      {filteredPatients.length === 0 && (
                        <tr>
                          <td colSpan="6" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                            <AlertCircle size={32} style={{ marginBottom: '0.5rem', color: 'var(--text-muted)' }} />
                            <p>Hasta bulunamadı.</p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              // SEÇİLİ HASTANIN DETAY EKRANI (PROFIL & ALT SEKMELER)
              <div>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setSelectedPatientId(null)}
                  style={{ marginBottom: '1.5rem' }}
                >
                  Geri Dön (Hastalar Listesi)
                </button>

                <div className="patient-detail-grid fade-in">
                  
                  {/* Sol Sütun: Hastanın Sabit Kart Bilgileri */}
                  <div className="patient-info-card">
                    <div className="patient-avatar-box">
                      <div className="patient-avatar">{selectedPatient.avatar}</div>
                      <h3>{selectedPatient.name}</h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{selectedPatient.age} Yaş</p>
                      <span className={`patient-badge ${selectedPatient.status}`}>
                        {selectedPatient.status === 'active' ? 'Aktif Takip' : 'Tamamlandı'}
                      </span>
                    </div>

                    <div className="detail-info-list">
                      <div className="info-item">
                        <label>Tanı / Rahatsızlık</label>
                        <p>{selectedPatient.diagnosis}</p>
                      </div>
                      <div className="info-item">
                        <label>İletişim</label>
                        <p>{selectedPatient.phone || 'Girilmedi'}</p>
                      </div>
                      <div className="info-item">
                        <label>Tedaviye Başlangıç</label>
                        <p>12 Mayıs 2026</p>
                      </div>
                    </div>
                  </div>

                  {/* Sağ Sütun: Alt Sekmeli Detay Yönetimi */}
                  <div className="tab-container">
                    <div className="tab-headers">
                      <button 
                        className={`tab-header-btn ${patientSubTab === 'exercises' ? 'active' : ''}`}
                        onClick={() => setPatientSubTab('exercises')}
                      >
                        Atanan Egzersizler ({selectedPatient.assignedExercises.length})
                      </button>
                      <button 
                        className={`tab-header-btn ${patientSubTab === 'soap' ? 'active' : ''}`}
                        onClick={() => setPatientSubTab('soap')}
                      >
                        SOAP Notları ({selectedPatient.soapNotes.length})
                      </button>
                      <button 
                        className={`tab-header-btn ${patientSubTab === 'progress' ? 'active' : ''}`}
                        onClick={() => setPatientSubTab('progress')}
                      >
                        Gelişim Analitiği
                      </button>
                    </div>

                    <div className="tab-content">
                      
                      {/* Alt Sekme 1: Atanan Egzersizlerin Listesi */}
                      {patientSubTab === 'exercises' && (
                        <div>
                          <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h4 style={{ color: 'var(--text-secondary)' }}>Egzersiz Reçetesi</h4>
                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                              {/* Yaşlı dostu PDF/Yazıcı çıktısı tetikleme butonu */}
                              <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={handlePrintProgram}>
                                <Printer size={16} /> Programı Yazdır
                              </button>
                              <button className="btn btn-primary btn-sm" onClick={() => setShowAssignExercise(true)}>
                                <Plus size={16} /> Egzersiz Ata
                              </button>
                            </div>
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {selectedPatient.assignedExercises.map(exId => {
                              const ex = exercises.find(e => e.id === exId);
                              if (!ex) return null;
                              return (
                                <div key={ex.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)' }}>
                                  <div>
                                    <h5 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>{ex.name}</h5>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                                      {ex.sets} Set x {ex.reps} Tekrar | {ex.duration} sn. Süre
                                    </p>
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    <Clock size={14} />
                                    <span>Her gün</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Alt Sekme 2: Klinik SOAP Notları Ekleme & Geçmiş Kayıtlar */}
                      {patientSubTab === 'soap' && (
                        <div>
                          <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Klinik SOAP Notları</h4>
                          
                          {/* Yeni SOAP Not Ekleme Formu */}
                          <form onSubmit={handleAddSoapSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                              <div>
                                <label style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>S (Subjective - Hasta Şikayeti)</label>
                                <textarea 
                                  className="search-input" 
                                  style={{ padding: '0.5rem', fontSize: '0.85rem', height: '60px', width: '100%' }}
                                  value={newSoapNote.s}
                                  onChange={(e) => setNewSoapNote({...newSoapNote, s: e.target.value})}
                                  placeholder="Hastanın belirttiği öznel şikayet..."
                                  required
                                />
                              </div>
                              <div>
                                <label style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>O (Objective - Bulgular/Ölçüm)</label>
                                <textarea 
                                  className="search-input" 
                                  style={{ padding: '0.5rem', fontSize: '0.85rem', height: '60px', width: '100%' }}
                                  value={newSoapNote.o}
                                  onChange={(e) => setNewSoapNote({...newSoapNote, o: e.target.value})}
                                  placeholder="Eklem açısı, ödem vb. nesnel ölçümler..."
                                  required
                                />
                              </div>
                              <div>
                                <label style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>A (Assessment - Klinik Değerlendirme)</label>
                                <textarea 
                                  className="search-input" 
                                  style={{ padding: '0.5rem', fontSize: '0.85rem', height: '60px', width: '100%' }}
                                  value={newSoapNote.a}
                                  onChange={(e) => setNewSoapNote({...newSoapNote, a: e.target.value})}
                                  placeholder="Terapist teşhisi ve ilerleme hızı..."
                                  required
                                />
                              </div>
                              <div>
                                <label style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>P (Plan - Tedavi Planı)</label>
                                <textarea 
                                  className="search-input" 
                                  style={{ padding: '0.5rem', fontSize: '0.85rem', height: '60px', width: '100%' }}
                                  value={newSoapNote.p}
                                  onChange={(e) => setNewSoapNote({...newSoapNote, p: e.target.value})}
                                  placeholder="Bir sonraki seansa kadar planlanan süreç..."
                                  required
                                />
                              </div>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-end', padding: '0.5rem 1rem' }}>
                              Notu Kaydet
                            </button>
                          </form>

                          {/* Seans Notları Zaman Çizelgesi */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {selectedPatient.soapNotes.map((note, index) => (
                              <div key={index} style={{ borderLeft: '3px solid var(--primary)', paddingLeft: '1rem', paddingBottom: '0.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                  <Calendar size={14} style={{ color: 'var(--primary)' }} />
                                  <strong style={{ fontSize: '0.9rem' }}>{note.date} Seans Notu</strong>
                                </div>
                                <div style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                                  <p><strong>S (Subjective):</strong> {note.s}</p>
                                  <p><strong>O (Objective):</strong> {note.o}</p>
                                  <p><strong>A (Assessment):</strong> {note.a}</p>
                                  <p><strong>P (Plan):</strong> {note.p}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Alt Sekme 3: Gelişim Trendi Grafiği (Dinamik SVG Grafiği) */}
                      {patientSubTab === 'progress' && (
                        <div>
                          <h4 style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>Hasta Gelişim Trendi</h4>
                          
                          {selectedPatient.feedbackLogs.length === 0 ? (
                            <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Henüz kaydedilmiş gelişim verisi bulunmuyor.</p>
                          ) : (
                            <div>
                              {/* Ekleme yükü olmadan çalışan özel SVG Ağrı Grafiği */}
                              <div style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-tertiary)', marginBottom: '1.5rem' }}>
                                <h5 style={{ fontSize: '0.9rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                  <Activity size={16} style={{ color: '#ef4444' }} /> Ağrı Seviyesi Değişimi (1-10 Skalası)
                                </h5>
                                
                                <div style={{ width: '100%', height: '200px', display: 'flex', flexDirection: 'column' }}>
                                  <svg viewBox="0 0 400 150" style={{ width: '100%', height: '100%' }}>
                                    {/* Kılavuz Grid Çizgileri */}
                                    <line x1="40" y1="10" x2="380" y2="10" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3" />
                                    <line x1="40" y1="45" x2="380" y2="45" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3" />
                                    <line x1="40" y1="80" x2="380" y2="80" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3" />
                                    <line x1="40" y1="115" x2="380" y2="115" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3" />
                                    
                                    {/* Eksenler */}
                                    <line x1="40" y1="10" x2="40" y2="120" stroke="var(--text-muted)" strokeWidth="1" />
                                    <line x1="40" y1="120" x2="380" y2="120" stroke="var(--text-muted)" strokeWidth="1" />
                                    
                                    {/* Sol Değer Etiketleri */}
                                    <text x="10" y="15" fill="var(--text-secondary)" fontSize="8">Ağrı: 10</text>
                                    <text x="15" y="65" fill="var(--text-secondary)" fontSize="8">Ağrı: 5</text>
                                    <text x="15" y="120" fill="var(--text-secondary)" fontSize="8">Ağrı: 0</text>

                                    {/* SVG Polylines Çizimi ve Düğümler */}
                                    {(() => {
                                      const logs = selectedPatient.feedbackLogs;
                                      const len = logs.length;
                                      if (len < 2) return null;
                                      // Her log kaydı için grafik üzerinde koordinat (X, Y) eşleştirmesi yapıyoruz.
                                      const points = logs.map((log, index) => {
                                        const x = 40 + (index * (340 / (len - 1)));
                                        const y = 120 - (log.pain * 11); // Ağrı seviyesi 10 ise y koordinatı 10 (üst), 0 ise 120 (alt) olur.
                                        return `${x},${y}`;
                                      }).join(' ');
                                      return (
                                        <>
                                          <polyline
                                            fill="none"
                                            stroke="#ef4444"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            points={points}
                                          />
                                          {/* Nokta Düğümleri */}
                                          {logs.map((log, index) => {
                                            const x = 40 + (index * (340 / (len - 1)));
                                            const y = 120 - (log.pain * 11);
                                            return (
                                              <g key={index}>
                                                <circle cx={x} cy={y} r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
                                                <text x={x - 8} y={y - 8} fill="var(--text-primary)" fontSize="9" fontWeight="600">{log.pain}</text>
                                                <text x={x - 10} y="135" fill="var(--text-secondary)" fontSize="8">{log.date}</text>
                                              </g>
                                            );
                                          })}
                                        </>
                                      );
                                    })()}
                                  </svg>
                                </div>
                              </div>

                              {/* İyileşme Analiz Özetleri */}
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem', backgroundColor: 'var(--bg-secondary)', textAlign: 'center' }}>
                                  <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>GENEL EGZERSİZ UYUMU</label>
                                  <h4 style={{ fontSize: '2rem', color: 'var(--secondary)', marginTop: '0.5rem' }}>%92</h4>
                                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Hasta ev ödevlerine yüksek sadakat gösteriyor.</p>
                                </div>
                                <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem', backgroundColor: 'var(--bg-secondary)', textAlign: 'center' }}>
                                  <label style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>AĞRI AZALMA YÜZDESİ</label>
                                  <h4 style={{ fontSize: '2rem', color: 'var(--primary)', marginTop: '0.5rem' }}>-%43</h4>
                                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tedavi başladığından bu yana.</p>
                                </div>
                              </div>
                            </div>
                          )}

                        </div>
                      )}

                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: EGZERSİZ KÜTÜPHANESİ */}
        {activeTab === 'exercises' && (
          <div>
            <div className="section-header">
              <h2>Egzersiz Kütüphanesi</h2>
              <button className="btn btn-primary" onClick={() => setShowAddExercise(true)}>
                <Plus size={18} /> Yeni Egzersiz Ekle
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {exercises.map(ex => (
                <div key={ex.id} className="stat-card" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div style={{ width: '100%', display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary)', backgroundColor: 'var(--primary-light)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                      {ex.target}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {ex.sets} Set x {ex.reps} Tekrar
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.1rem' }}>{ex.name}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', minHeight: '60px' }}>{ex.instructions}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', width: '100%', pt: '0.5rem', marginTop: '0.5rem' }}>
                    <Clock size={12} />
                    <span>{ex.duration} saniye geri sayım sayacı</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: GENEL KLİNİK ANALİTİKLERİ */}
        {activeTab === 'analytics' && (
          <div>
            <div className="section-header">
              <h2>Genel Analitik ve Raporlar</h2>
            </div>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon-wrapper primary"><Activity size={24} /></div>
                <div className="stat-info">
                  <h3>Genel Klinik Uyumu</h3>
                  <div className="stat-value">%89.2</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper success"><CheckCircle size={24} /></div>
                <div className="stat-info">
                  <h3>Tamamlanan Program</h3>
                  <div className="stat-value">14 Hasta</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper accent"><TrendingUp size={24} /></div>
                <div className="stat-info">
                  <h3>Ort. Ağrı Düşüşü</h3>
                  <div className="stat-value">4.2 Puan</div>
                </div>
              </div>
            </div>

            {/* Klinik Aktivite Dağılım Grafiği (Dinamik Sütun Grafik) */}
            <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
              <h4 style={{ marginBottom: '1rem' }}>Haftalık Klinik Aktivitesi</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Hastalardan gelen günlük egzersiz raporlamalarının günlere göre dağılımı.
              </p>
              
              <div style={{ height: '220px', width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', padding: '1rem 0' }}>
                {[
                  { day: 'Pazartesi', count: 12, height: '60%' },
                  { day: 'Salı', count: 18, height: '90%' },
                  { day: 'Çarşamba', count: 15, height: '75%' },
                  { day: 'Perşembe', count: 14, height: '70%' },
                  { day: 'Cuma', count: 20, height: '100%' },
                  { day: 'Cumartesi', count: 8, height: '40%' },
                  { day: 'Pazar', count: 5, height: '25%' }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', width: '60px' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.25rem', color: 'var(--primary)' }}>{item.count}</span>
                    <div style={{ 
                      height: item.height, 
                      width: '30px', 
                      backgroundColor: 'var(--primary)', 
                      borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
                      transition: 'height 0.5s ease-out'
                    }}></div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem', whiteSpace: 'nowrap' }}>
                      {item.day.substring(0, 3)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* --- MODAL PENCERELER --- */}

      {/* MODAL 1: YENİ HASTA TANIMLAMA FORMU */}
      {showAddPatient && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Yeni Hasta Tanımla</h3>
            <form onSubmit={handleAddPatientSubmit} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Adı Soyadı</label>
                <input 
                  type="text" 
                  className="search-input" 
                  style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block' }}
                  value={newPatient.name}
                  onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                  required 
                />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Yaş</label>
                  <input 
                    type="number" 
                    className="search-input" 
                    style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block' }}
                    value={newPatient.age}
                    onChange={(e) => setNewPatient({...newPatient, age: e.target.value})}
                    required 
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Telefon</label>
                  <input 
                    type="text" 
                    className="search-input" 
                    style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block' }}
                    value={newPatient.phone}
                    onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Tanı / Şikayet</label>
                <input 
                  type="text" 
                  className="search-input" 
                  style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block' }}
                  value={newPatient.diagnosis}
                  onChange={(e) => setNewPatient({...newPatient, diagnosis: e.target.value})}
                  placeholder="örn. Omuz Impingement, ACL Yırtığı"
                  required 
                />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddPatient(false)}>İptal</button>
                <button type="submit" className="btn btn-primary">Kaydet</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: YENİ EGZERSİZ TANIMLAMA FORMU */}
      {showAddExercise && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Yeni Egzersiz Tanımla (Kütüphane)</h3>
            <form onSubmit={handleAddExerciseSubmit} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Egzersiz Adı</label>
                <input 
                  type="text" 
                  className="search-input" 
                  style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block' }}
                  value={newExercise.name}
                  onChange={(e) => setNewExercise({...newExercise, name: e.target.value})}
                  required 
                />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Hedef Bölge</label>
                  <input 
                    type="text" 
                    className="search-input" 
                    style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block' }}
                    value={newExercise.target}
                    onChange={(e) => setNewExercise({...newExercise, target: e.target.value})}
                    placeholder="örn. Omuz, Diz"
                    required 
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Süre (Saniye)</label>
                  <input 
                    type="number" 
                    className="search-input" 
                    style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block' }}
                    value={newExercise.duration}
                    onChange={(e) => setNewExercise({...newExercise, duration: parseInt(e.target.value) || 0})}
                    required 
                  />
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Set</label>
                  <input 
                    type="number" 
                    className="search-input" 
                    style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block' }}
                    value={newExercise.sets}
                    onChange={(e) => setNewExercise({...newExercise, sets: parseInt(e.target.value) || 0})}
                    required 
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Tekrar</label>
                  <input 
                    type="number" 
                    className="search-input" 
                    style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block' }}
                    value={newExercise.reps}
                    onChange={(e) => setNewExercise({...newExercise, reps: parseInt(e.target.value) || 0})}
                    required 
                  />
                </div>
              </div>
              
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600' }}>Yapılış Talimatları</label>
                <textarea 
                  className="search-input" 
                  style={{ padding: '0.5rem', marginTop: '0.25rem', display: 'block', height: '80px', width: '100%' }}
                  value={newExercise.instructions}
                  onChange={(e) => setNewExercise({...newExercise, instructions: e.target.value})}
                  required 
                />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddExercise(false)}>İptal</button>
                <button type="submit" className="btn btn-primary">Kütüphaneye Ekle</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: SEÇİLİ HASTAYA EGZERSİZ SEÇME / ATAMA FORMU */}
      {showAssignExercise && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <h3>{selectedPatient.name} İçin Egzersiz Seç</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
              Atamak istediğiniz egzersizin yanındaki "Ata" butonuna basın.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '350px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {exercises.map(ex => {
                const isAssigned = selectedPatient.assignedExercises.includes(ex.id);
                return (
                  <div key={ex.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', backgroundColor: isAssigned ? 'var(--bg-tertiary)' : 'var(--bg-secondary)' }}>
                    <div>
                      <h5 style={{ fontSize: '0.95rem' }}>{ex.name} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({ex.target})</span></h5>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{ex.sets} Set x {ex.reps} Tekrar | {ex.duration} sn</p>
                    </div>
                    <button 
                      className={`btn ${isAssigned ? 'btn-secondary' : 'btn-primary'}`} 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                      onClick={() => handleAssignExercise(ex.id)}
                      disabled={isAssigned}
                    >
                      {isAssigned ? 'Zaten Atandı' : 'Ata'}
                    </button>
                  </div>
                );
              })}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn btn-secondary" onClick={() => setShowAssignExercise(false)}>Kapat</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
