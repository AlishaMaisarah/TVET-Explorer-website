import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        {/* Column 1 — Brand */}
        <div className="footer-col footer-brand-col">
          <img
            src="/images/tvet-explorer-logo.png"
            alt="TVET Explorer"
            className="footer-logo"
          />
          <p className="footer-site-name">TVET EXPLORER</p>
          <p className="footer-desc">
            Platform penerokaan maklumat pendidikan, kursus dan kerjaya TVET di Malaysia.
          </p>
        </div>

        {/* Column 2 — Navigation */}
        <div className="footer-col">
          <h4>Navigasi</h4>
          <ul>
            <li><Link to="/">Utama</Link></li>
            <li><Link to="/berita">Berita TVET</Link></li>
            <li><Link to="/bidang">Bidang TVET</Link></li>
            <li><Link to="/kursus">Direktori Kursus</Link></li>
            <li><Link to="/laluan">Laluan Kelayakan</Link></li>
            <li><Link to="/mengenai">Mengenai TVET</Link></li>
            <li><Link to="/sumber">Sumber Rujukan</Link></li>
          </ul>
        </div>

        {/* Column 3 — Official References */}
        <div className="footer-col">
          <h4>Rujukan Rasmi</h4>
          <ul>
            <li>
              <a href="https://www.jpk.gov.my" target="_blank" rel="noreferrer">
                JPK
              </a>
            </li>
            <li>
              <a href="https://www.moe.gov.my" target="_blank" rel="noreferrer">
                KPM
              </a>
            </li>
            {/*<li>
              <a href="https://www.myskills.gov.my" target="_blank" rel="noreferrer">
                MySkills Portal
              </a>
            </li>*/}
            <li>
              <a href="https://tvet.malaysia.gov.my" target="_blank" rel="noreferrer">
                Portal TVET
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 TVET Explorer. Platform penerokaan maklumat pendidikan dan kerjaya TVET di Malaysia.</span>
        <span>Kandungan adalah untuk tujuan maklumat dan penerokaan sahaja.</span>
      </div>
    </footer>
  );
}
