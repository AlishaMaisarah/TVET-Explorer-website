import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './MengenaiPage.css';

export default function MengenaiPage() {
  return (
    <div className="mengenai-page">
      <Navbar />

      {/* Page Hero */}
      <div className="page-hero">
        <span className="page-label">MENGENAI TVET</span>
        <h1>Memahami TVET: Pendidikan Teknikal dan Vokasional</h1>
        <p>
          Membina kemahiran berkualiti, membuka peluang masa hadapan, dan memperkasa tenaga kerja berkemahiran tinggi untuk keperluan industri negara.
        </p>
      </div>

      {/* Editorial Content Layout */}
      <div className="mengenai-container">
        <div className="mengenai-layout">
          {/* Main Column */}
          <main className="mengenai-main">
            {/* Section 1 */}
            <section className="mengenai-section">
              <h2>Apa itu TVET?</h2>
              <div className="section-divider" />
              <p>
                TVET adalah singkatan kepada <em>Technical and Vocational Education and Training</em> (Pendidikan dan Latihan Teknikal dan Vokasional). Ia merupakan satu proses pendidikan dan latihan komprehensif yang dirangka khusus dengan penekanan utama terhadap komponen praktikal, kemahiran psikomotor, serta pemahaman amali yang diperlukan secara langsung dalam alam pekerjaan.
              </p>
              <p>
                Berbeza dengan pendidikan akademik tradisional yang lebih berfokus kepada teori dan penyelidikan ilmiah, TVET memberi tumpuan kepada kemahiran kerja yang spesifik melalui kaedah pembelajaran <em>hands-on</em> dan simulasi persekitaran tempat kerja sebenar. Pelajar dilatih untuk mengendalikan peralatan moden, mengaplikasikan piawaian industri, serta menyelesaikan masalah teknikal secara tepat.
              </p>
              <p>
                Pendekatan ini bertindak sebagai jambatan penghubung yang berkesan antara institusi latihan dan pasaran buruh. Melalui kurikulum berasaskan standard kompetensi pekerjaan, graduan TVET dibekalkan dengan kecekapan kerja sedia guna, sekali gus mengurangkan jurang ketidakpadanan kemahiran (skills mismatch) antara penawaran tenaga kerja dan permintaan majikan.
              </p>
            </section>

            {/* Section 2 */}
            <section className="mengenai-section">
              <h2>Kepentingan TVET di Malaysia</h2>
              <div className="section-divider" />
              <p>
                Di Malaysia, TVET telah diiktiraf sebagai salah satu pemacu utama transformasi ekonomi negara. Kerajaan terus memperkukuh agenda pemerkasaan TVET melalui dasar-dasar negara yang menyelaraskan ekosistem latihan kemahiran dengan Pelan Induk Perindustrian Baharu serta keperluan teknologi masa hadapan.
              </p>
              <p>
                Peranan TVET amat penting dalam membangunkan modal insan tempatan yang berdaya saing dan berpengetahuan teknikal tinggi. Dengan peningkatan automasi, kecerdasan buatan, dan digitalisasi dalam pelbagai sektor, negara memerlukan tenaga mahir yang mampu mengadaptasi perubahan teknologi serta mengekalkan produktiviti sektor pembuatan dan perkhidmatan.
              </p>
              <p>
                Sumbangan TVET secara berterusan memberi impak signifikan terhadap pertumbuhan ekonomi mampan. Pelaburan dalam pendidikan teknikal bukan sahaja meningkatkan pendapatan dan mobiliti sosial belia, bahkan turut menarik pelaburan langsung domestik dan asing kerana adanya sokongan ekosistem tenaga kerja yang berkemahiran tinggi di peringkat tempatan.
              </p>
            </section>

            {/* Section 3 */}
            <section className="mengenai-section">
              <h2>Kemahiran Praktikal dan Latihan Teknikal</h2>
              <div className="section-divider" />
              <p>
                Struktur kurikulum TVET dibangunkan bersama pihak industri bagi memastikan setiap modul latihan kekal relevan dengan amalan perindustrian semasa. Aspek teras latihan merangkumi:
              </p>
              <ul className="mengenai-skills-list">
                <li>
                  <strong>Latihan Berasaskan Industri:</strong> Pembelajaran yang diselaraskan dengan Standard Kemahiran Pekerjaan Kebangsaan (NOSS) serta keperluan teknologi di tempat kerja.
                </li>
                <li>
                  <strong>Kemahiran Hands-on yang Relevan:</strong> Peruntukan masa praktikal yang tinggi di makmal, bengkel, dan fasiliti latihan yang dilengkapi peralatan standard industri.
                </li>
                <li>
                  <strong>Pensijilan Kemahiran Diiktiraf:</strong> Kelayakan rasmi seperti Sijil Kemahiran Malaysia (SKM) dan Diploma Kemahiran Malaysia (DKM) yang diiktiraf oleh agensi kerajaan dan majikan swasta.
                </li>
                <li>
                  <strong>Program Perantisan dan Latihan Industri (Internship):</strong> Pendedahan awal kepada budaya kerja, disiplin perindustrian, dan rangkaian profesional sebelum tamat pengajian.
                </li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="mengenai-section">
              <h2>Peluang Kerjaya</h2>
              <div className="section-divider" />
              <p>
                Lulusan TVET menikmati laluan kerjaya yang luas merangkumi pelbagai sektor ekonomi penting, termasuk sektor teknologi maklumat, pembuatan termaju, automotif, kejuruteraan elektrik, pembinaan, hospitaliti, dan penjagaan diri. Kekompetenan praktikal membolehkan graduan memulakan kerjaya sebagai juruteknik mahir, penyelia tapak, pakar kimpalan, atau pengaturcara sistem.
              </p>
              <p>
                Di samping laluan makan gaji, kemahiran teknikal yang mantap membuka peluang besar kepada graduan untuk menceburi bidang keusahawanan teknikal (<em>technopreneurship</em>). Ramai pengamal kemahiran berjaya membina perniagaan sendiri seperti bengkel kenderaan, firma penyaman udara, studio reka bentuk kreatif, agensi kecantikan, serta kafe dan katering.
              </p>
              <p>
                Permintaan berterusan terhadap tenaga kerja berkemahiran menjadikan lulusan TVET sentiasa dicari oleh para majikan. Pengalaman praktikal dan keupayaan menyelesaikan tugas teknikal secara pantas memberikan graduan kelebihan tersendiri dalam kemajuan kerjaya jangka panjang.
              </p>
            </section>

            {/* Section 5 */}
            <section className="mengenai-section">
              <h2>TVET dan Pengajian Lanjutan</h2>
              <div className="section-divider" />
              <p>
                Pendidikan TVET bukanlah laluan akhir atau jalan buntu. Sebaliknya, laluan kemahiran menyediakan tangga kemajuan yang tersusun dari peringkat asas sehingga ke peringkat pengurusan tinggi, bermula dari Sijil Kemahiran Malaysia (SKM Tahap 1 hingga 3), Diploma Kemahiran Malaysia (DKM - Tahap 4), hingga Diploma Lanjutan Kemahiran Malaysia (DLKM - Tahap 5).
              </p>
              <p>
                Graduan TVET yang berpotensi juga mempunyai ruang untuk menyambung pengajian ke peringkat ijazah sarjana muda teknologi (B.Tech) di Rangkaian Universiti Teknikal Malaysia (MTUN) atau universiti terpilih, tertakluk kepada syarat kelayakan masuk dan pengiktirafan laluan artikulasi semasa.
              </p>
              <p>
                Di samping itu, konsep pembelajaran sepanjang hayat membolehkan pengamal industri meningkatkan tahap kemahiran menerusi pensijilan profesional dan program Penilaian Pencapaian Terdahulu (PPT) yang mengiktiraf pengalaman kerja sedia ada.
              </p>
            </section>
          </main>

          {/* Sidebar Column */}
          <aside className="mengenai-sidebar">
            <div className="sidebar-card sidebar-info-box">
              <h3>Maklumat Penting</h3>
              <ul className="sidebar-bullet-list">
                <li>
                  TVET menekankan latihan berorientasikan industri dan kemahiran amali.
                </li>
                <li>
                  Pensijilan SKM dikeluarkan oleh Jabatan Pembangunan Kemahiran (JPK).
                </li>
                <li>
                  Kolej Vokasional (KV) menyediakan laluan Sijil Vokasional Malaysia (SVM) dan Diploma Vokasional Malaysia (DVM).
                </li>
                <li>
                  Pelbagai kementerian dan agensi terlibat dalam penyelarasan latihan TVET kebangsaan.
                </li>
                <li>
                  Kemahiran teknikal diiktiraf sama penting dengan laluan akademik dalam pembangunan negara.
                </li>
              </ul>
            </div>

            <div className="sidebar-card sidebar-nav-box">
              <h3>Pautan Pantas</h3>
              <div className="sidebar-links-list">
                <Link to="/bidang" className="sidebar-link-item">
                  <span>Terokai Bidang TVET</span>
                  <span>→</span>
                </Link>
                <Link to="/kursus" className="sidebar-link-item">
                  <span>Direktori Kursus</span>
                  <span>→</span>
                </Link>
                <Link to="/laluan" className="sidebar-link-item">
                  <span>Laluan Kelayakan</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            <div className="sidebar-card sidebar-note-box">
              <span className="note-badge">Peringatan Rasmi</span>
              <p>
                Untuk maklumat terperinci, kemasukan rasmi dan maklumat terkini, sila semak laman web rasmi Jabatan Pembangunan Kemahiran (JPK) dan Kementerian Pendidikan Malaysia (KPM).
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* CTA Section */}
      <section className="mengenai-cta">
        <div className="cta-inner">
          <h2>Mula Terokai TVET Sekarang</h2>
          <p>Ketahui bidang dan peluang latihan yang menepati cita-cita dan minat anda hari ini.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
