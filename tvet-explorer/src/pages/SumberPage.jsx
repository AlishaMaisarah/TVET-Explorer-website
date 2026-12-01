import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './SumberPage.css';

export default function SumberPage() {
  const governmentAgencies = [
    {
      acronym: 'JPK',
      name: 'Jabatan Pembangunan Kemahiran',
      url: 'https://www.jpk.gov.my',
      description:
        'Badan kerajaan bertanggungjawab ke atas pembangunan kemahiran dan pensijilan SKM di Malaysia.',
      icon: '🏛️',
    },
    {
      acronym: 'KPM',
      name: 'Kementerian Pendidikan Malaysia',
      url: 'https://www.moe.gov.my',
      description:
        'Kementerian yang menguruskan Kolej Vokasional dan pendidikan vokasional di Malaysia.',
      icon: '🎓',
    },
    {
      acronym: 'MySkills',
      name: 'Portal MySkills (JPK)',
      url: 'https://www.myskills.gov.my',
      description:
        'Portal rasmi Jabatan Pembangunan Kemahiran untuk mencari kursus dan institusi latihan kemahiran.',
      icon: '🔍',
    },
    {
      acronym: 'Portal TVET',
      name: 'Portal Maklumat TVET Kebangsaan',
      url: 'https://tvet.malaysia.gov.my',
      description:
        'Portal maklumat TVET kebangsaan Malaysia untuk penyelarasan dan rujukan ekosistem TVET.',
      icon: '🌐',
    },
    {
      acronym: 'MARA',
      name: 'Majlis Amanah Rakyat',
      url: 'https://www.mara.gov.my',
      description:
        'Majlis Amanah Rakyat — menyediakan pelbagai program kemahiran dan biasiswa untuk bumiputera.',
      icon: '🏢',
    },
    {
      acronym: 'JTM',
      name: 'Jabatan Tenaga Manusia',
      url: 'https://www.jtm.gov.my',
      description:
        'Bertanggungjawab ke atas tenaga manusia, pekerjaan dan latihan kemahiran industri.',
      icon: '⚙️',
    },
  ];

  const publicInstitutions = [
    {
      name: 'Kolej Vokasional (KV)',
      details: '95+ buah institusi di seluruh Malaysia, di bawah kelolaan Kementerian Pendidikan Malaysia (KPM).',
      tag: 'KPM',
      icon: '🏫',
    },
    {
      name: 'Institut Latihan Kemahiran Swasta (ILKS)',
      details: 'Institusi latihan swasta bertauliah yang dilesenkan untuk menjalankan modul latihan berasaskan SKM.',
      tag: 'Bertauliah JPK',
      icon: '🏬',
    },
    {
      name: 'Politeknik',
      details: 'Institusi pengajian teknikal dan vokasional peringkat diploma di bawah Kementerian Pendidikan Malaysia / KPT.',
      tag: 'KPM / KPT',
      icon: '🏛️',
    },
    {
      name: 'Institut Kemahiran Belia Negara (IKBN)',
      details: 'Institusi kemahiran yang memfokuskan latihan teknikal belia di bawah Kementerian Belia dan Sukan (KBS).',
      tag: 'KBS',
      icon: '🏅',
    },
    {
      name: 'GiatMARA',
      details: 'Pusat latihan kemahiran akar umbi komuniti di seluruh daerah di bawah Majlis Amanah Rakyat (MARA).',
      tag: 'MARA',
      icon: '🛠️',
    },
  ];

  const usefulGuides = [
    {
      title: 'Cara Memohon ke Kolej Vokasional',
      description:
        'Permohonan kemasukan ke Kolej Vokasional biasanya dibuka untuk lepasan Tingkatan Tiga melalui portal permohonan berpusat KPM pada penghujung tahun persekolahan.',
      note: 'Sila layari portal rasmi Kementerian Pendidikan Malaysia (KPM) untuk jadual dan syarat terkini.',
    },
    {
      title: 'Cara Mendaftar Ujian SKM',
      description:
        'Pendaftaran penilaian dan peperiksaan SKM boleh dibuat melalui Pusat Bertauliah (PB) yang diiktiraf atau melalui skim Pengiktirafan Pencapaian Terdahulu (PPT).',
      note: 'Rujuk garis panduan pendaftaran calon di portal rasmi JPK.',
    },
    {
      title: 'Peperiksaan dan Pensijilan Kemahiran',
      description:
        'Pensijilan dianugerahkan selepas calon lulus penilaian teori dan praktikal berasaskan Standard Kemahiran Pekerjaan Kebangsaan (NOSS).',
      note: 'Semak kelayakan dan standard modul di laman sesawang JPK.',
    },
    {
      title: 'Biasiswa dan Bantuan Kewangan TVET',
      description:
        'Pelbagai bentuk pembiayaan ditawarkan seperti Perbadanan Tabung Pembangunan Kemahiran (PTPK), dermasiswa MARA, dan elaun latihan agensi pelaksana.',
      note: 'Maklumat pembiayaan rasmi boleh dirujuk melalui laman sesawang PTPK atau penaja masing-masing.',
    },
  ];

  return (
    <div className="sumber-page">
      <Navbar />

      {/* Page Hero */}
      <div className="page-hero">
        <span className="page-label">SUMBER RUJUKAN</span>
        <h1>Sumber Rujukan TVET</h1>
        <p>
          Direktori pautan rasmi agensi kerajaan, profil institusi latihan awam, dan panduan penting berkaitan ekosistem TVET di Malaysia.
        </p>
      </div>

      {/* Main Content */}
      <main className="sumber-main">
        {/* Section 1: Agensi Kerajaan */}
        <section className="sumber-section">
          <div className="section-header">
            <span className="section-subtitle">PAUTAN RASMI</span>
            <h2>Agensi Kerajaan</h2>
            <p>
              Portal dan agensi rasmi kerajaan yang bertanggungjawab dalam menyelaras latihan kemahiran dan dasar TVET negara.
            </p>
          </div>

          <div className="agencies-grid">
            {governmentAgencies.map((agency, index) => (
              <div key={index} className="agency-card">
                <div className="agency-card-top">
                  <span className="agency-icon">{agency.icon}</span>
                  <span className="agency-acronym-badge">{agency.acronym}</span>
                </div>
                <h3 className="agency-title">{agency.name}</h3>
                <p className="agency-desc">{agency.description}</p>
                <div className="agency-card-footer">
                  <a
                    href={agency.url}
                    target="_blank"
                    rel="noreferrer"
                    className="agency-link-btn"
                  >
                    Layari Laman Web →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Institusi TVET Awam */}
        <section className="sumber-section">
          <div className="section-header">
            <span className="section-subtitle">EKOSISTEM LATIHAN</span>
            <h2>Institusi TVET Awam</h2>
            <p>
              Gambaran keseluruhan institusi dan rangkaian latihan kemahiran teknikal yang beroperasi di Malaysia.
            </p>
          </div>

          <div className="institutions-grid">
            {publicInstitutions.map((inst, index) => (
              <div key={index} className="institution-card">
                <div className="institution-card-header">
                  <span className="institution-icon">{inst.icon}</span>
                  <span className="institution-tag">{inst.tag}</span>
                </div>
                <h3 className="institution-title">{inst.name}</h3>
                <p className="institution-details">{inst.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Maklumat Berguna */}
        <section className="sumber-section">
          <div className="section-header">
            <span className="section-subtitle">PANDUAN & BANTUAN</span>
            <h2>Maklumat Berguna</h2>
            <p>
              Ringkasan prosedur penting untuk rujukan bakal pelajar dan pelatih TVET.
            </p>
          </div>

          <div className="guides-list">
            {usefulGuides.map((guide, index) => (
              <div key={index} className="guide-card">
                <div className="guide-number">0{index + 1}</div>
                <div className="guide-body">
                  <h3 className="guide-title">{guide.title}</h3>
                  <p className="guide-desc">{guide.description}</p>
                  <div className="guide-note">
                    <strong>Peringatan:</strong> {guide.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Nota Penting Warning Box */}
        <section className="sumber-section warning-section">
          <div className="sumber-warning-box">
            <div className="warning-icon">⚠️</div>
            <div className="warning-content">
              <h3>Nota Penting</h3>
              <p>
                Semua pautan di halaman ini adalah pautan kepada laman web rasmi kerajaan Malaysia. TVET Explorer adalah platform penerokaan maklumat bebas dan tidak mempunyai kaitan rasmi dengan mana-mana agensi yang disenaraikan.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
