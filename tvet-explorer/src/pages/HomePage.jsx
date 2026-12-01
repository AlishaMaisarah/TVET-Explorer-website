import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { usePublishedNews } from '../data/usePublishedNews';
import { fieldsData } from '../data/fieldsData';
import { coursesData } from '../data/coursesData';
import './HomePage.css';

// Featured courses across distinct fields for Section D
const FEATURED_COURSE_IDS = [
  'elektrik-satu-fasa',
  'automasi-industri',
  'kulinari',
  'auto-diagnostic-skm3',
];

function formatCourseLevels(levels) {
  if (!levels || levels.length === 0) return '';
  if (levels.length === 1) return levels[0];
  if (levels[0] === 'SKM Tahap 2' && levels[1] === 'SKM Tahap 3') {
    const rest = levels.slice(2);
    return ['SKM Tahap 2–3', ...rest].join(' · ');
  }
  return levels.join(' · ');
}

export default function HomePage() {
  const newsData = usePublishedNews();

  // Editorial news selection: featured article on the left, 2 newest non-duplicate articles on the right
  const sortedNews = [...(newsData || [])].sort((a, b) => {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(b.date) - new Date(a.date);
  });
  const featuredArticle = sortedNews.find((n) => n.featured) || sortedNews[0];
  const sideArticles = sortedNews
    .filter((n) => n.id !== featuredArticle?.id)
    .slice(0, 4);

  // Featured courses: 4 diverse programmes
  const selectedCourses = FEATURED_COURSE_IDS
    .map((id) => (coursesData || []).find((c) => c.id === id))
    .filter(Boolean);
  const featuredCourses =
    selectedCourses.length > 0 ? selectedCourses : (coursesData || []).slice(0, 4);

  // Field lookup for course cards
  const fieldsMap = (fieldsData || []).reduce((acc, field) => {
    acc[field.id] = field;
    return acc;
  }, {});

  return (
    <div className="homepage-root">
      <Navbar />

      <main className="homepage">
        {/* ================================================================
            SECTION A — EDITORIAL FEATURED NEWS
        ================================================================ */}
        <section className="section-editorial-news" aria-label="Berita & Maklumat TVET">
          <div className="container">
            {/* Ticker / Label Bar */}
            <div className="news-ticker-bar">
              <span className="news-ticker-badge">BERITA &amp; MAKLUMAT TVET</span>
              <span className="news-ticker-divider"></span>
              <span className="news-ticker-sub">Liputan Terkini &amp; Perkembangan Pendidikan Kemahiran</span>
            </div>

            <div className="editorial-grid">
              {/* Left Column: 1 Large Featured Article (60%) */}
              {featuredArticle && (
                <article className="featured-card">
                  <div className="featured-card__media">
                    <div className="media-frame">
                      <img
                        src={featuredArticle.image || '/images/news/placeholder-tvet.svg'}
                        alt={featuredArticle.title}
                        className="media-frame__img"
                        onError={(e) => {
                          if (!e.target.src.includes('placeholder-tvet.svg')) {
                            e.target.src = '/images/news/placeholder-tvet.svg';
                          } else {
                            e.target.style.display = 'none';
                            e.target.parentElement.classList.add('no-image');
                          }
                        }}
                      />
                      <div className="media-placeholder" aria-hidden="true">
                        <span className="media-placeholder__icon">📰</span>
                        <span className="media-placeholder__text">TVET Malaysia</span>
                      </div>
                    </div>
                    <span className="featured-tag">{featuredArticle.category || 'TVET Utama'}</span>
                  </div>

                  <div className="featured-card__content">
                    <div className="meta-row">
                      {featuredArticle.publisher && (
                        <span className="meta-publisher">{featuredArticle.publisher}</span>
                      )}
                      {featuredArticle.publisher && featuredArticle.date && (
                        <span className="meta-dot" aria-hidden="true">•</span>
                      )}
                      {featuredArticle.date && (
                        <span className="meta-date">{featuredArticle.date}</span>
                      )}
                    </div>

                    <h2 className="featured-card__title">
                      <Link to="/berita">{featuredArticle.title}</Link>
                    </h2>

                    {featuredArticle.description && (
                      <p className="featured-card__desc">{featuredArticle.description}</p>
                    )}

                    <div className="featured-card__footer">
                      <Link to="/berita" className="editorial-arrow-link featured-link">
                        Baca di halaman Berita TVET <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Right Column: 2 Smaller Articles Stacked (40%) */}
              <aside className="editorial-sidebar" aria-label="Berita Pilihan Lain">
                <div className="sidebar-stack">
                  {sideArticles.map((item) => (
                    <article key={item.id} className="side-card">
                      <div className="side-card__media">
                        <div className="media-frame side-frame">
                          <img
                            src={item.image || '/images/news/placeholder-tvet.svg'}
                            alt={item.title}
                            className="media-frame__img"
                            onError={(e) => {
                              if (!e.target.src.includes('placeholder-tvet.svg')) {
                                e.target.src = '/images/news/placeholder-tvet.svg';
                              } else {
                                e.target.style.display = 'none';
                                e.target.parentElement.classList.add('no-image');
                              }
                            }}
                          />
                          <div className="media-placeholder" aria-hidden="true">
                            <span className="media-placeholder__icon">📄</span>
                          </div>
                        </div>
                      </div>

                      <div className="side-card__content">
                        <div className="meta-row side-meta">
                          <span className="category-pill">{item.category}</span>
                          {item.publisher && (
                            <span className="meta-publisher side-pub">{item.publisher}</span>
                          )}
                        </div>

                        <h3 className="side-card__title">
                          <Link to="/berita">{item.title}</Link>
                        </h3>

                        <Link to="/berita" className="side-card__link">
                          Baca berita <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="sidebar-bottom-link">
                  <Link to="/berita" className="all-news-link">
                    Lihat semua berita <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION B — TVET INTRODUCTION (Compact Strip)
        ================================================================ */}
        <section className="section-tvet-intro" aria-label="Pengenalan TVET">
          <div className="container">
            <div className="intro-strip">
              {/* Left Column: Heading + Paragraphs */}
              <div className="intro-strip__text">
                <span className="section-eyebrow">PENGENALAN RINGKAS</span>
                <h2 className="intro-heading">Apa itu TVET?</h2>
                <p className="intro-paragraph">
                  Pendidikan dan Latihan Teknikal dan Vokasional (TVET) merupakan proses pendidikan
                  dan latihan yang memberi penekanan utama kepada amalan dan kemahiran praktikal
                  yang bersesuaian dengan keperluan pekerjaan semasa di Malaysia.
                </p>
                <p className="intro-paragraph">
                  Melalui TVET, para belia dibekalkan dengan kemahiran teknikal yang diiktiraf
                  oleh industri bagi membina laluan kerjaya yang cerah serta memacu pembangunan ekonomi negara.
                </p>
              </div>

              {/* Right Column: 3 Descriptive Stat Blocks */}
              <div className="intro-strip__stats">
                <div className="intro-stat-card">
                  <div className="intro-stat-card__icon" aria-hidden="true">🏭</div>
                  <div className="intro-stat-card__info">
                    <h3 className="intro-stat-card__title">Pelbagai Bidang Teknikal</h3>
                    <p className="intro-stat-card__desc">Peluang kerjaya dalam pelbagai sektor industri</p>
                  </div>
                </div>

                <div className="intro-stat-card">
                  <div className="intro-stat-card__icon" aria-hidden="true">📜</div>
                  <div className="intro-stat-card__info">
                    <h3 className="intro-stat-card__title">Laluan Kelayakan Tersusun</h3>
                    <p className="intro-stat-card__desc">Dari SKM hingga Diploma dan seterusnya</p>
                  </div>
                </div>

                <div className="intro-stat-card">
                  <div className="intro-stat-card__icon" aria-hidden="true">🛠️</div>
                  <div className="intro-stat-card__info">
                    <h3 className="intro-stat-card__title">Latihan Praktikal</h3>
                    <p className="intro-stat-card__desc">Pembelajaran hands-on yang relevan dengan industri</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION C — EXPLORE FIELDS (From fieldsData)
        ================================================================ */}
        <section className="section-fields" aria-label="Bidang Pengajian TVET">
          <div className="container">
            <div className="section-header">
              <div className="section-header__title-group">
                <span className="section-eyebrow">TEROKAI PELUANG</span>
                <h2 className="section-title">Bidang Pengajian TVET</h2>
              </div>
              <Link to="/bidang" className="section-header-link">
                Semua Bidang <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="fields-grid">
              {(fieldsData || []).slice(0, 4).map((field) => (
                <Link
                  key={field.id || field.slug}
                  to={`/kursus?bidang=${field.id}`}
                  className="field-card"
                >
                  <div className="field-card__top">
                    <div
                      className="field-card__icon-box"
                      style={{ backgroundColor: field.bgColor || '#F4F6FA' }}
                    >
                      <span className="field-card__icon" role="img" aria-hidden="true">
                        {field.icon}
                      </span>
                    </div>
                    <span className="field-card__arrow" aria-hidden="true">→</span>
                  </div>

                  <div className="field-card__content">
                    <h3 className="field-card__name">{field.name}</h3>
                    <p className="field-card__desc">{field.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION D — FEATURED COURSES (From coursesData)
        ================================================================ */}
        <section className="section-courses" aria-label="Pilihan Kursus TVET">
          <div className="container">
            <div className="courses-showcase">
              <div className="courses-showcase__header">
                <div className="courses-showcase__title-group">
                  <span className="courses-showcase__eyebrow">PROGRAM PILIHAN</span>
                  <h2 className="courses-showcase__title">Kenali Pilihan Kursus TVET</h2>
                  <p className="courses-showcase__sub">
                    Terokai bidang kemahiran dan program yang ditawarkan.
                  </p>
                </div>
                <span className="courses-showcase__count" aria-hidden="true">
                  01 / {String(featuredCourses.length).padStart(2, '0')}
                </span>
              </div>

              <div className="courses-list">
                {featuredCourses.map((course, index) => {
                  const parentField = fieldsMap[course.fieldId];
                  const levelText = formatCourseLevels(course.levels);
                  const courseIcon = course.icon || parentField?.icon || '🎓';

                  return (
                    <Link
                      key={course.id || course.slug}
                      to={`/kursus?bidang=${course.fieldId}`}
                      className="course-row"
                    >
                      <span className="course-row__num">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="course-row__icon" role="img" aria-hidden="true">
                        {courseIcon}
                      </span>

                      <div className="course-row__body">
                        <h3 className="course-row__name">{course.name}</h3>
                        {levelText && (
                          <span className="course-row__meta">{levelText}</span>
                        )}
                      </div>

                      <span className="course-row__arrow" aria-hidden="true">↗</span>
                    </Link>
                  );
                })}
              </div>

              <div className="courses-showcase__footer">
                <Link to="/kursus" className="courses-showcase__all-link">
                  Lihat Semua Kursus <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="courses-disclaimer">
              <p>
                * Contoh paparan program. Maklumat dan syarat kemasukan perlu disahkan berdasarkan sumber rasmi.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            SECTION E — QUALIFICATION PATHWAY PREVIEW
        ================================================================ */}
        <section className="section-pathway" aria-label="Laluan Kelayakan TVET Malaysia">
          <div className="container">
            <div className="pathway-heading-block">
              <span className="pathway-eyebrow">LALUAN KELAYAKAN</span>
              <h2 className="pathway-title">Fahami Laluan Kelayakan TVET Malaysia</h2>
            </div>

            <div className="pathway-tracks-wrapper">
              {/* Left Track: JPK Track */}
              <div className="pathway-track-card">
                <div className="pathway-track-card__header">
                  <span className="pathway-track-badge">Laluan JPK</span>
                  <p className="pathway-track-sub">Jabatan Pembangunan Kemahiran</p>
                </div>

                <div className="pathway-steps-list">
                  <div className="pathway-step-item">
                    <div className="step-pill">SKM 1</div>
                    <span className="step-label">Sijil Kemahiran Malaysia Tahap 1</span>
                  </div>
                  <div className="step-connector" aria-hidden="true">↓</div>

                  <div className="pathway-step-item">
                    <div className="step-pill">SKM 2</div>
                    <span className="step-label">Sijil Kemahiran Malaysia Tahap 2</span>
                  </div>
                  <div className="step-connector" aria-hidden="true">↓</div>

                  <div className="pathway-step-item">
                    <div className="step-pill">SKM 3</div>
                    <span className="step-label">Sijil Kemahiran Malaysia Tahap 3</span>
                  </div>
                  <div className="step-connector" aria-hidden="true">↓</div>

                  <div className="pathway-step-item">
                    <div className="step-pill">DKM</div>
                    <span className="step-label">Diploma Kemahiran Malaysia (Tahap 4)</span>
                  </div>
                  <div className="step-connector" aria-hidden="true">↓</div>

                  <div className="pathway-step-item">
                    <div className="step-pill">DLKM</div>
                    <span className="step-label">Diploma Lanjutan Kemahiran Malaysia (Tahap 5)</span>
                  </div>
                </div>
              </div>

              {/* Right Track: KPM Track */}
              <div className="pathway-track-card">
                <div className="pathway-track-card__header">
                  <span className="pathway-track-badge">Laluan KPM</span>
                  <p className="pathway-track-sub">Kementerian Pendidikan Malaysia (KV)</p>
                </div>

                <div className="pathway-steps-list">
                  <div className="pathway-step-item">
                    <div className="step-pill">SVM</div>
                    <span className="step-label">Sijil Vokasional Malaysia (Peringkat Menengah)</span>
                  </div>
                  <div className="step-connector" aria-hidden="true">↓</div>

                  <div className="pathway-step-item">
                    <div className="step-pill">DVM</div>
                    <span className="step-label">Diploma Vokasional Malaysia (Peringkat Diploma)</span>
                  </div>
                </div>

                <div className="pathway-kpm-info">
                  <p>Laluan bermula terus selepas Tingkatan 3 di Kolej Vokasional Kementerian Pendidikan Malaysia.</p>
                </div>
              </div>
            </div>

            <div className="pathway-footer-block">
              <p className="pathway-summary-text">
                Dua laluan berbeza dengan peluang perkembangan masing-masing.
              </p>
              <Link to="/laluan" className="btn-pathway-cta">
                Ketahui Lebih Lanjut <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
