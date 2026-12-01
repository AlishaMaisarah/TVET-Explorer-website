import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { fieldsData } from '../data/fieldsData';
import './BidangPage.css';

/**
 * BidangPage – Halaman Penerokaan 11 Bidang Kemahiran TVET.
 * Memaparkan grid 11 bidang kemahiran dengan tetingkap overlay butiran (modal) dan CTA ke Direktori Kursus.
 */
export default function BidangPage() {
  const [activeField, setActiveField] = useState(null);
  const [activeTab, setActiveTab] = useState('penerangan');

  // Reset tab to 'penerangan' when active field changes
  useEffect(() => {
    setActiveTab('penerangan');
  }, [activeField]);

  // Lock body scroll and listen for Escape key when modal is open
  useEffect(() => {
    if (activeField) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          setActiveField(null);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [activeField]);

  const selectedField = fieldsData.find((f) => f.id === activeField) || null;

  const handleOpenModal = (fieldId) => {
    setActiveField(fieldId);
  };

  const handleCloseModal = () => {
    setActiveField(null);
  };

  const tabs = [
    { key: 'penerangan', label: 'Penerangan' },
    { key: 'kemahiran', label: 'Kemahiran' },
    { key: 'kursus', label: 'Contoh Kursus' },
    { key: 'kerjaya', label: 'Peluang Kerjaya' },
    { key: 'institusi', label: 'Institusi Berkaitan' },
  ];

  return (
    <div className="bidang-page">
      <Navbar />

      {/* ── Section A: Extended Hero (heading + stat cards) ─── */}
      <section className="page-hero">
        <div className="hero-content">
          <span className="page-label">BIDANG TVET</span>
          <h1>Terokai Bidang Kemahiran TVET</h1>
          <p>
            Kenali pelbagai bidang teknikal dan vokasional yang membuka peluang kerjaya di Malaysia.
          </p>
        </div>

        {/* Stat cards inside the hero */}
        {/*<div className="hero-stats">
          <div className="hero-stat-card">
            <span className="hero-stat-icon" aria-hidden="true">📊</span>
            <span className="hero-stat-value">11 Bidang</span>
            <span className="hero-stat-label">Pilihan Kemahiran Teknikal &amp; Vokasional</span>
          </div>
          <div className="hero-stat-card">
            <span className="hero-stat-icon" aria-hidden="true">🏆</span>
            <span className="hero-stat-value">Diiktiraf Industri</span>
            <span className="hero-stat-label">Kurikulum Selaras Keperluan Pasaran</span>
          </div>
          <div className="hero-stat-card">
            <span className="hero-stat-icon" aria-hidden="true">🚀</span>
            <span className="hero-stat-value">Peluang Kerjaya</span>
            <span className="hero-stat-label">Laluan Terus ke Sektor Berkembang</span>
          </div>
        </div>*/}
      </section>

      {/* ── News Ticker / Marquee ─────────────────────────── */}
      <div className="bidang-ticker" aria-label="Maklumat TVET terkini">
        <span className="ticker-label">TVET INFO</span>
        <div className="ticker-track">
          <div className="ticker-content" aria-hidden="true">
            <span>TEROKAI 11 BIDANG TVET</span>
            <span className="ticker-dot">•</span>
            <span>KENALI PELUANG KERJAYA</span>
            <span className="ticker-dot">•</span>
            <span>PILIH KURSUS ANDA</span>
            <span className="ticker-dot">•</span>
            <span>BINA MASA DEPAN</span>
            <span className="ticker-dot">•</span>
            <span>KEMAHIRAN DIIKTIRAF INDUSTRI</span>
            <span className="ticker-dot">•</span>
            <span>LALUAN KERJAYA TERSUSUN</span>
            <span className="ticker-dot">•</span>
          </div>
          {/* Duplicate for seamless loop */}
          <div className="ticker-content" aria-hidden="true">
            <span>TEROKAI 11 BIDANG TVET</span>
            <span className="ticker-dot">•</span>
            <span>KENALI PELUANG KERJAYA</span>
            <span className="ticker-dot">•</span>
            <span>PILIH KURSUS ANDA</span>
            <span className="ticker-dot">•</span>
            <span>BINA MASA DEPAN</span>
            <span className="ticker-dot">•</span>
            <span>KEMAHIRAN DIIKTIRAF INDUSTRI</span>
            <span className="ticker-dot">•</span>
            <span>LALUAN KERJAYA TERSUSUN</span>
            <span className="ticker-dot">•</span>
          </div>
        </div>
      </div>

      {/* ── Main Section: Section C (Grid 11 Bidang) ────── */}
      <main className="bidang-main">
        <div className="bidang-grid">
          {fieldsData.map((field) => (
            <div key={field.id} className="bidang-card">
              <div
                className="bidang-card-top"
                style={{ backgroundColor: field.bgColor || '#F4F6FA' }}
              >
                <span className="bidang-card-icon" role="img" aria-label={field.name}>
                  {field.icon}
                </span>
                <h2 className="bidang-card-title">{field.name}</h2>
              </div>
              <div className="bidang-card-body">
                <p className="bidang-desc">{field.description}</p>
                <button
                  className="bidang-card-btn"
                  onClick={() => handleOpenModal(field.id)}
                >
                  Lihat Butiran →
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ── Section D: Floating Modal Overlay (Center of Screen) ── */}
      {selectedField && (
        <div
          className="bidang-modal-overlay"
          onClick={handleCloseModal}
          role="presentation"
        >
          <div
            className="bidang-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-field-title"
          >
            {/* Modal Header */}
            <div className="bidang-detail-header">
              <div className="bidang-detail-header-left">
                <span
                  className="bidang-detail-icon"
                  style={{ backgroundColor: selectedField.bgColor || '#F4F6FA' }}
                  role="img"
                  aria-label={selectedField.name}
                >
                  {selectedField.icon}
                </span>
                <div>
                  <h3 id="modal-field-title" className="bidang-detail-title">
                    {selectedField.name}
                  </h3>
                  <span className="bidang-detail-industry">{selectedField.industry}</span>
                </div>
              </div>
              <button
                className="bidang-detail-close"
                onClick={handleCloseModal}
                aria-label="Tutup butiran"
              >
                ✕
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="bidang-tabs" role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  className={`bidang-tab ${activeTab === tab.key ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.key)}
                  role="tab"
                  aria-selected={activeTab === tab.key}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Modal Body / Tab Content */}
            <div className="bidang-tab-content">
              {activeTab === 'penerangan' && (
                <p>{selectedField.longDescription}</p>
              )}

              {activeTab === 'kemahiran' && (
                <ul className="bidang-skills-list">
                  {selectedField.skills && selectedField.skills.map((skill, idx) => (
                    <li key={idx}>{skill}</li>
                  ))}
                </ul>
              )}

              {activeTab === 'kursus' && (
                <div className="bidang-courses-cards">
                  {selectedField.courses && selectedField.courses.map((course, idx) => (
                    <div key={idx} className="bidang-course-item">
                      {course}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'kerjaya' && (
                <div className="bidang-careers-tags">
                  {selectedField.careers && selectedField.careers.map((career, idx) => (
                    <span key={idx} className="bidang-career-chip">
                      {career}
                    </span>
                  ))}
                </div>
              )}

              {activeTab === 'institusi' && (
                <ul className="bidang-institutions-list">
                  {selectedField.institutions && selectedField.institutions.map((inst, idx) => (
                    <li key={idx}>{inst}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bidang-modal-footer">
              <Link
                to={`/kursus?bidang=${selectedField.id}`}
                className="bidang-modal-action-btn"
                onClick={handleCloseModal}
              >
                Lihat Kursus Berkaitan →
              </Link>
              <button
                className="bidang-modal-close-btn"
                onClick={handleCloseModal}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
