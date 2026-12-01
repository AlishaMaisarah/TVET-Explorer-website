
import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { coursesData } from '../data/coursesData';
import { fieldsData } from '../data/fieldsData';
import './KursusPage.css';

const colorMap = {
  blue: { bg: '#EEF4FF', border: '#BFDBFE', text: '#1E40AF' },
  red: { bg: '#FEF2F2', border: '#FECACA', text: '#B91C1C' },
  yellow: { bg: '#FFFBEB', border: '#FDE68A', text: '#B45309' },
  teal: { bg: '#F0FDFA', border: '#99F6E4', text: '#0F766E' },
  green: { bg: '#F0FDF4', border: '#BBF7D0', text: '#15803D' },
  orange: { bg: '#FFF7ED', border: '#FED7AA', text: '#C2410C' },
  pink: { bg: '#FDF2F8', border: '#FBCFE8', text: '#BE185D' },
  purple: { bg: '#FAF5FF', border: '#E9D5FF', text: '#7C3AED' },
  indigo: { bg: '#EEF2FF', border: '#C7D2FE', text: '#4338CA' },
  cyan: { bg: '#ECFEFF', border: '#A5F3FC', text: '#0E7490' },
  lime: { bg: '#F7FEE7', border: '#BEF264', text: '#4D7C0F' },
  emerald: { bg: '#ECFDF5', border: '#6EE7B7', text: '#047857' },
};

const defaultColor = {
  bg: '#F4F6FA',
  border: '#E2E8F0',
  text: '#142B4D',
};

export default function KursusPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState('');
  const [selectedField, setSelectedField] = useState(
    () => searchParams.get('bidang') || null
  );
  const [expandedId, setExpandedId] = useState(null);

  // Keep category selection synchronised with URL parameters
  useEffect(() => {
    const bidangParam = searchParams.get('bidang');

    const validField = fieldsData.some(
      (field) => field.id === bidangParam
    );

    setSelectedField(validField ? bidangParam : null);

    if (bidangParam && !validField) {
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  // Get the selected category
  const currentField = useMemo(() => {
    return fieldsData.find((field) => field.id === selectedField) || null;
  }, [selectedField]);

  // Match courses with their categories
  const getCoursesByField = (fieldId) => {
    return coursesData.filter((course) => course.fieldId === fieldId);
  };

  // Search categories
  const filteredFields = useMemo(() => {
    const q = search.toLowerCase().trim();

    if (!q) return fieldsData;

    return fieldsData.filter((field) => {
      const relatedCourses = getCoursesByField(field.id);

      const searchableContent = [
        field.name,
        field.shortName,
        field.description,
        field.longDescription,
        field.industry,
        ...(field.skills || []),
        ...(field.courses || []),
        ...(field.careers || []),
        ...(field.institutions || []),
        ...relatedCourses.flatMap((course) => [
          course.name,
          course.nameEn,
          course.shortDesc,
          course.description,
          ...(course.subjects || []),
          ...(course.careers || []),
          ...(course.levels || []),
        ]),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchableContent.includes(q);
    });
  }, [search]);

  // Search courses within the selected category
  const filteredCourses = useMemo(() => {
    if (!selectedField) return [];

    const q = search.toLowerCase().trim();

    return getCoursesByField(selectedField).filter((course) => {
      const searchableContent = [
        course.name,
        course.nameEn,
        course.shortDesc,
        course.description,
        ...(course.subjects || []),
        ...(course.careers || []),
        ...(course.levels || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return !q || searchableContent.includes(q);
    });
  }, [selectedField, search]);

  // Open a category
  const openCategory = (fieldId) => {
    setSelectedField(fieldId);
    setExpandedId(null);
    setSearch('');
    setSearchParams({ bidang: fieldId });
  };

  // Return to all categories
  const backToCategories = () => {
    setSelectedField(null);
    setExpandedId(null);
    setSearch('');
    setSearchParams({});
  };

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="kursus-page">
      <Navbar />

      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="hero-content">
          <span className="page-label">DIREKTORI KURSUS</span>

          <h1>
            {currentField ? currentField.name : 'Direktori Kursus TVET'}
          </h1>

          <p>
            {currentField
              ? currentField.description
              : 'Terokai pelbagai bidang kemahiran dan temui program TVET yang sesuai dengan minat serta perancangan kerjaya anda.'}
          </p>
        </div>
      </section>

      {/* INFORMATION BANNER */}
      <div className="kursus-banner">
        <div className="kursus-banner-inner">
          <span className="kursus-banner-icon">ℹ️</span>

          <p>
            <strong>Maklumat Penerokaan:</strong> Maklumat kursus dan
            institusi dipaparkan berdasarkan maklumat yang dikumpulkan
            untuk tujuan penerokaan. Tawaran program, tahap pensijilan
            dan pengambilan terkini hendaklah disahkan dengan institusi
            atau agensi berkaitan.
          </p>
        </div>
      </div>

      <main className="kursus-main">

        {/* CATEGORY VIEW */}
        {!selectedField && (
          <>
            <div className="kursus-directory-heading">
              <div>
                <span className="kursus-section-label">
                  TEROKAI BIDANG
                </span>

                <h2>Bidang Pengajian TVET</h2>

                <p>
                  Pilih bidang untuk melihat program kemahiran yang
                  ditawarkan oleh institusi latihan.
                </p>
              </div>

              <span className="kursus-total-count">
                {fieldsData.length} Bidang
              </span>
            </div>

            {/* SEARCH */}
            <div className="kursus-toolbar">
              <div className="kursus-search">
                <span className="search-icon">🔍</span>

                <input
                  type="text"
                  placeholder="Cari bidang, kursus, kemahiran atau institusi..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Cari bidang atau kursus"
                />

                {search && (
                  <button
                    className="clear-search-btn"
                    onClick={() => setSearch('')}
                    title="Padam carian"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            <div className="kursus-result-count">
              <span>
                Menunjukkan {filteredFields.length} daripada {fieldsData.length} bidang
              </span>
            </div>

            {/* CATEGORY GRID */}
            {filteredFields.length > 0 ? (
              <div className="kursus-category-grid">
                {filteredFields.map((field) => {
                  const colors = colorMap[field.color] || defaultColor;
                  const relatedCourses = getCoursesByField(field.id);

                  return (
                    <button
                      type="button"
                      className="kursus-category-card"
                      key={field.id}
                      onClick={() => openCategory(field.id)}
                    >
                      <div
                        className="category-card-icon"
                        style={{
                          backgroundColor: field.bgColor || colors.bg,
                        }}
                      >
                        <span>{field.icon}</span>
                      </div>

                      <div className="category-card-content">
                        <h3>{field.name}</h3>

                        <p>{field.description}</p>

                        <div className="category-card-meta">
                          <span>
                            {relatedCourses.length} program
                          </span>

                          <span>
                            {field.institutions?.length || 0} institusi
                          </span>
                        </div>

                        <div className="category-card-link">
                          Teroka bidang
                          <span>→</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="no-kursus">
                <h3>Tiada bidang ditemui</h3>
                <p>Cuba gunakan kata kunci yang lain.</p>

                <button
                  className="reset-filters-btn"
                  onClick={() => setSearch('')}
                >
                  Padam Carian
                </button>
              </div>
            )}
          </>
        )}

        {/* SELECTED CATEGORY VIEW */}
        {currentField && (
          <>
            <button
              type="button"
              className="kursus-back-btn"
              onClick={backToCategories}
            >
              ← Kembali ke Semua Bidang
            </button>

            {/* CATEGORY INTRODUCTION */}
            <div className="selected-category-intro">
              <div
                className="selected-category-icon"
                style={{
                  backgroundColor:
                    currentField.bgColor ||
                    colorMap[currentField.color]?.bg ||
                    defaultColor.bg,
                }}
              >
                <span>{currentField.icon}</span>
              </div>

              <div className="selected-category-info">
                <span className="kursus-section-label">
                  BIDANG TVET
                </span>

                <h2>{currentField.name}</h2>

                <p>{currentField.longDescription}</p>
              </div>
            </div>

            {/* SKILLS */}
            {currentField.skills?.length > 0 && (
              <div className="kursus-skills-section">
                <h3>Kemahiran dalam Bidang Ini</h3>

                <div className="kursus-skills-tags">
                  {currentField.skills.map((skill, index) => (
                    <span className="kursus-chip" key={index}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* COURSE SEARCH */}
            <div className="kursus-directory-heading course-list-heading">
              <div>
                <span className="kursus-section-label">
                  PROGRAM PENGAJIAN
                </span>

                <h2>Kursus yang Berkaitan</h2>

                <p>
                  Lihat program kemahiran yang terdapat dalam bidang ini.
                </p>
              </div>

              <span className="kursus-total-count">
                {filteredCourses.length} Program
              </span>
            </div>

            <div className="kursus-toolbar">
              <div className="kursus-search">
                <span className="search-icon">🔍</span>

                <input
                  type="text"
                  placeholder="Cari nama kursus atau peluang kerjaya..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Cari kursus"
                />

                {search && (
                  <button
                    className="clear-search-btn"
                    onClick={() => setSearch('')}
                    title="Padam carian"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* COURSE CARDS */}
            {filteredCourses.length > 0 ? (
              <div className="kursus-grid">
                {filteredCourses.map((course) => {
                  const colors =
                    colorMap[course.color] || defaultColor;

                  const isExpanded = expandedId === course.id;

                  const levels =
                    course.levels ||
                    (course.level ? [course.level] : []);

                  return (
                    <div
                      className={`kursus-card ${isExpanded ? 'expanded' : ''}`}
                      key={course.id}
                    >
                      <div
                        className="kursus-card-header"
                        style={{
                          backgroundColor: colors.bg,
                          borderBottomColor: colors.border,
                        }}
                      >
                        <span
                          className="kursus-card-icon"
                          role="img"
                          aria-label={course.name}
                        >
                          {course.icon}
                        </span>

                        <div className="kursus-levels-wrap">
                          {levels.map((lvl, idx) => {
                            const isPending =
                              course.levelStatus === 'pending' ||
                              String(lvl).toLowerCase().includes('pengesahan') ||
                              String(lvl).toLowerCase().includes('pending');

                            return (
                              <span
                                key={idx}
                                className={`kursus-level-badge ${isPending ? 'is-pending' : ''}`}
                                style={{
                                  color: isPending ? '#B45309' : colors.text,
                                  borderColor: isPending ? '#FDE68A' : colors.border,
                                  backgroundColor: isPending
                                    ? '#FFFBEB'
                                    : 'rgba(255,255,255,0.92)',
                                }}
                              >
                                {lvl}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <div className="kursus-card-body">
                        <span className="kursus-category-label">
                          {currentField.name}
                        </span>

                        <h3 className="kursus-card-title">
                          {course.name}
                        </h3>

                        {course.nameEn && (
                          <span className="kursus-title-en">
                            {course.nameEn}
                          </span>
                        )}

                        <p className="kursus-card-desc">
                          {course.shortDesc}
                        </p>

                        {course.careers?.length > 0 && (
                          <div className="kursus-careers-section">
                            <span className="kursus-section-title">
                              Peluang Kerjaya:
                            </span>

                            <div className="kursus-careers-tags">
                              {course.careers.map((career, idx) => (
                                <span className="kursus-chip" key={idx}>
                                  {career}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* EXPANDED DETAILS */}
                        {isExpanded && (
                          <div className="kursus-detail-expanded">
                            {course.description && (
                              <div className="expanded-block">
                                <span className="kursus-section-title">
                                  Penerangan Program:
                                </span>

                                <p>{course.description}</p>
                              </div>
                            )}

                            {course.subjects?.length > 0 && (
                              <div className="expanded-block">
                                <span className="kursus-section-title">
                                  Kemahiran yang Dipelajari:
                                </span>

                                <ul className="kursus-subjects-list">
                                  {course.subjects.map((subject, idx) => (
                                    <li key={idx}>{subject}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {course.entryReq && (
                              <div className="expanded-block">
                                <span className="kursus-section-title">
                                  Syarat Kemasukan:
                                </span>

                                <p>{course.entryReq}</p>
                              </div>
                            )}

                            {course.furtherStudy && (
                              <div className="expanded-block">
                                <span className="kursus-section-title">
                                  Pengajian Lanjutan:
                                </span>

                                <p>{course.furtherStudy}</p>
                              </div>
                            )}
                          </div>
                        )}

                        <div className="kursus-card-footer">
                          <button
                            className="kursus-detail-btn"
                            onClick={() => toggleExpand(course.id)}
                            aria-expanded={isExpanded}
                          >
                            {isExpanded ? 'Tutup ▲' : 'Lihat Detail ▼'}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="no-kursus">
                <h3>
                  {search
                    ? 'Tiada kursus ditemui'
                    : 'Maklumat program belum tersedia'}
                </h3>

                <p>
                  {search
                    ? 'Cuba gunakan kata kunci yang lain.'
                    : 'Maklumat program bagi bidang ini belum dimasukkan ke dalam direktori.'}
                </p>

                {search && (
                  <button
                    className="reset-filters-btn"
                    onClick={() => setSearch('')}
                  >
                    Padam Carian
                  </button>
                )}
              </div>
            )}

            {/* INSTITUTIONS */}
            {currentField.institutions?.length > 0 && (
              <section className="kursus-institutions-section">
                <span className="kursus-section-label">
                  PENYEDIA LATIHAN
                </span>

                <h2>Institusi Berkaitan</h2>

                <p>
                  Institusi yang disenaraikan mempunyai maklumat
                  program berkaitan bidang ini dalam rujukan projek.
                  Sila semak tawaran terkini dengan pihak institusi.
                </p>

                <ul className="kursus-institutions-list">
                  {currentField.institutions.map((institution, index) => (
                    <li
                      className="kursus-institution-item"
                      key={index}
                    >
                      <span className="kursus-institution-icon" aria-hidden="true">🏫</span>
                      <span>{institution}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}

        {/* BOTTOM NOTE */}
        <div className="kursus-bottom-note">
          <p>
            * Maklumat dalam direktori ini disediakan untuk tujuan
            penerokaan pendidikan dan kerjaya. Tahap pensijilan,
            kod program, tempoh latihan, syarat kemasukan dan
            status pengambilan hendaklah dirujuk kepada sumber
            rasmi institusi atau agensi berkaitan.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
