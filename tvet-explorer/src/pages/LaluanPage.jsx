import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { jpkPathway, kpmPathway, mqfPathway } from '../data/laluanData';
import './LaluanPage.css';

export default function LaluanPage() {
  return (
    <div className="laluan-page">
      <Navbar />

      {/* HERO */}
      <section className="laluan-hero">
        <div className="laluan-hero-content">
          <span className="page-label">PANDUAN LALUAN TVET</span>
          <h1>Laluan Pendidikan TVET Malaysia</h1>
          <p>
            Kenali struktur kelayakan kemahiran, pendidikan vokasional
            dan peluang menyambung pengajian ke peringkat lebih tinggi.
          </p>
        </div>
      </section>

      <main className="laluan-main">

        {/* INTRODUCTION */}
        <section className="laluan-intro">
          <span className="section-tag">KENALI LALUAN ANDA</span>
          <h2>Memahami Sistem Kelayakan TVET</h2>
          <p>
            Pendidikan dan Latihan Teknikal dan Vokasional (TVET)
            menyediakan pelbagai laluan pembelajaran berasaskan
            kemahiran dan keperluan industri. Di Malaysia, terdapat
            sistem pensijilan kemahiran JPK serta laluan pendidikan
            vokasional KPM.
          </p>
        </section>

        {/* IMPORTANT NOTICE */}
        <div className="laluan-notice">
          <span className="notice-symbol">i</span>
          <div>
            <strong>Perkara yang perlu diketahui</strong>
            <p>
              Laluan kemahiran (JPK), laluan pendidikan vokasional (KPM)
              dan Kerangka Kelayakan Malaysia (MQF) mempunyai struktur
              yang berbeza. Tahap kelayakan antara sistem tidak boleh
              disamakan secara automatik, dan setiap peluang menyambung
              pengajian tertakluk kepada kelayakan terdahulu serta syarat
              institusi penerima.
            </p>
          </div>
        </div>

        {/* SECTION A: JPK  →  one big card, one row per level */}
        <section className="laluan-section" id="jpk">
          <div className="section-heading">
            <span className="section-tag">01 — PENSIJILAN KEMAHIRAN</span>
            <h2>Struktur Kelayakan JPK</h2>
            <p>{jpkPathway.description}</p>
          </div>

          <div className="jpk-table">
            <div className="jpk-header-row">
              <span>Tahap MQF</span>
              <span>Nama Kelayakan</span>
              <span>Singkatan</span>
            </div>

            {jpkPathway.levels.map((level, index) => (
              <div className="jpk-row" key={level.code}>
                <div className="jpk-row-level">
                  <span className={`jpk-tahap jpk-tahap-${index + 1}`}>
                    {level.tahap}
                  </span>
                </div>

                <div className="jpk-level-content">
                  <h3>{level.name}</h3>
                  <p>{level.description}</p>
                </div>

                <div className="jpk-row-abbr">
                  <span className="jpk-abbr">{level.code}</span>
                </div>
              </div>
            ))}
          </div>

          {/*<div className="laluan-info-panel">
            <span className="info-icon">!</span>
            <div>
              <strong>Maklumat Tempoh Latihan</strong>
              <p>{jpkPathway.note}</p>
            </div>
          </div>*/}
        </section>

        {/* SECTION B: KPM  →  SVM ► DVM side by side */}
        <section className="laluan-section kpm-section" id="kpm">
          <div className="section-heading">
            <span className="section-tag">02 — PENDIDIKAN VOKASIONAL</span>
            <h2>Laluan Pendidikan Vokasional KPM</h2>
            <p>{kpmPathway.description}</p>
          </div>

          <div className="kpm-flow">
            {kpmPathway.levels.map((level, index) => (
              <Fragment key={level.code}>
                {index > 0 && (
                  <div className="kpm-link">
                    <span>Tertakluk kepada syarat kelayakan &amp; kemasukan</span>
                    <span className="kpm-arrow">↓</span>
                  </div>
                )}

                <div className="kpm-level-card">
                  <div className="kpm-card-number">0{index + 1}</div>

                  <span className="kpm-stage">{level.tahap}</span>
                  <h3>{level.code}</h3>
                  <h4>{level.name}</h4>
                  <p>{level.description}</p>

                  <div className="kpm-duration">
                    <span>Tempoh pengajian</span>
                    <strong>{level.duration}</strong>
                  </div>

                  <div className="kpm-entry">
                    <strong>Syarat / Peralihan</strong>
                    <p>{level.entry}</p>
                  </div>
                </div>
              </Fragment>
            ))}
          </div>

          {/*<div className="laluan-info-panel">
            <span className="info-icon">i</span>
            <div>
              <strong>Laluan Alternatif &amp; Peringatan</strong>
              <p>{kpmPathway.note}</p>
            </div>
          </div>*/}
        </section>

        {/* SECTION C: MQF */}
        <section className="laluan-section mqf-section" id="mqf">
          <div className="section-heading">
            <span className="section-tag">03 — PENDIDIKAN TINGGI</span>
            <h2>Peluang Pengajian Lanjutan</h2>
            <p>{mqfPathway.description}</p>
          </div>

          <div className="mqf-levels">
            {mqfPathway.levels.map((level) => (
              <div className="mqf-card" key={level.level}>
                <div className="mqf-card-top">
                  <span className="mqf-level-badge">{level.level}</span>
                  <span className="mqf-level-label">MQF</span>
                </div>

                <div className="mqf-icon">{level.icon}</div>
                <h3>{level.name}</h3>
                <p>{level.description}</p>
              </div>
            ))}
          </div>

          {/* TVET TO DEGREE  →  potential pathways into Bachelor's degree */}
          <div className="degree-pathway-box">
            <div className="degree-heading">
              <span className="section-tag">{mqfPathway.degreeRoutes.tag}</span>
              <h3>{mqfPathway.degreeRoutes.title}</h3>
              <p>{mqfPathway.degreeRoutes.description}</p>
            </div>

            <div className="degree-converge">
              <div className="degree-sources">
                {mqfPathway.degreeRoutes.sources.map((src) => (
                  <div className="degree-source" key={src.step}>
                    <span className="route-step">
                      {src.step}
                      {src.stepSub && (
                        <>
                          <br />
                          {src.stepSub}
                        </>
                      )}
                    </span>
                    <div className="degree-source-text">
                      <span className="route-label">{src.label}</span>
                      <p>{src.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="degree-bracket" aria-hidden="true" />
              <span className="route-arrow degree-arrow" aria-hidden="true">→</span>

              <span className="route-step route-end degree-target">
                {mqfPathway.degreeRoutes.targetTitle}
                <small className="degree-target-note">
                  {mqfPathway.degreeRoutes.targetNote}
                </small>
              </span>
            </div>

            {/*<div className="degree-warning">
              <strong>⚠ Penting (Tidak Automatik):</strong>
              <p>{mqfPathway.degreeRoutes.warning}</p>
            </div>*/}
          </div>

          {/* POSTGRADUATE */}
          <div className="postgraduate-box">
            <h3>{mqfPathway.postgraduate.title}</h3>
            <p>{mqfPathway.postgraduate.description}</p>

            <div className="postgraduate-flow">
              {mqfPathway.postgraduate.steps.map((step, index) => (
                <Fragment key={step.badge}>
                  {index > 0 && (
                    <span className="postgraduate-arrow" aria-hidden="true">→</span>
                  )}
                  <div>
                    <span>{step.badge}</span>
                    <strong>{step.name}</strong>
                  </div>
                </Fragment>
              ))}
            </div>

            <p className="postgraduate-caption">
              {mqfPathway.postgraduate.caption}
            </p>
          </div>

          <div className="laluan-info-panel">
            <span className="info-icon">i</span>
            <div>
              <strong>Nota Pengajian Lanjutan</strong>
              <p>{mqfPathway.note}</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="laluan-cta">
          <div>
            <span className="section-tag">LANGKAH SETERUSNYA</span>
            <h2>Terokai Peluang Anda dalam TVET</h2>
            <p>
              Kenali bidang kemahiran dan kursus yang boleh
              membantu anda membina masa depan kerjaya.
            </p>
          </div>

          <div className="laluan-cta-actions">
            <Link to="/kursus" className="laluan-button primary">
              Terokai Kursus TVET →
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}