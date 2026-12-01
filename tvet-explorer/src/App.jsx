import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BeritaPage from './pages/BeritaPage';
import BidangPage from './pages/BidangPage';
import KursusPage from './pages/KursusPage';
import LaluanPage from './pages/LaluanPage';
import MengenaiPage from './pages/MengenaiPage';
import SumberPage from './pages/SumberPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/berita" element={<BeritaPage />} />
        <Route path="/bidang" element={<BidangPage />} />
        <Route path="/kursus" element={<KursusPage />} />
        <Route path="/laluan" element={<LaluanPage />} />
        <Route path="/mengenai" element={<MengenaiPage />} />
        <Route path="/sumber" element={<SumberPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
