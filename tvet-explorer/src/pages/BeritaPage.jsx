import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { usePublishedNews } from "../data/usePublishedNews";
import "./BeritaPage.css";

function BeritaPage() {
    const newsData = usePublishedNews();
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("Semua");

    const categories = [
        "Semua",
        "TVET",
        "Kemahiran",
        "Pendidikan",
        "Kerjaya",
    ];

    const filteredNews = useMemo(() => {
        return newsData
            .filter((news) => {
                if (news.featured) return false;

                const query = search.toLowerCase();
                const matchesSearch =
                    (news.title || "").toLowerCase().includes(query) ||
                    (news.publisher || "").toLowerCase().includes(query) ||
                    (news.description || "").toLowerCase().includes(query);

                const matchesCategory =
                    activeCategory === "Semua" ||
                    news.category === activeCategory;

                return matchesSearch && matchesCategory;
            })
            .sort((a, b) => {
                if (!a.date && !b.date) return 0;
                if (!a.date) return 1;
                if (!b.date) return -1;
                return new Date(b.date) - new Date(a.date);
            });
    }, [newsData, search, activeCategory]);

    const featuredNews = newsData.find((news) => news.featured);

    return (
        <div className="berita-page">
            <Navbar />

            {/* PAGE HERO */}
            <section className="berita-hero">
                <div className="berita-hero-content">
                    <span className="page-label">TERKINI &amp; INFORMASI</span>
                    <h1>Berita <span>TVET</span></h1>
                    <p>
                        Ikuti perkembangan terkini berkaitan pendidikan,
                        kemahiran, latihan teknikal dan peluang kerjaya TVET
                        di Malaysia.
                    </p>

                    <div className="berita-breadcrumb">
                        <Link to="/">Utama</Link>
                        <span>/</span>
                        <span>Berita TVET</span>
                    </div>
                </div>
            </section>

            <main className="berita-main">
                {/* FEATURED ARTICLE */}
                {featuredNews && (
                    <section className="featured-news">
                        <div className="featured-image">
                            <img
                                src={featuredNews.image || "/images/news/placeholder-tvet.svg"}
                                alt=""
                                onError={(e) => {
                                    if (!e.target.src.includes("placeholder-tvet.svg")) {
                                        e.target.src = "/images/news/placeholder-tvet.svg";
                                    } else {
                                        e.target.style.display = "none";
                                        e.target.parentElement.classList.add("no-image");
                                    }
                                }}
                            />
                            <span className="featured-label">PILIHAN EDITOR</span>
                        </div>

                        <div className="featured-content">
                            <span className="news-tag">{featuredNews.category}</span>
                            <p className="news-publisher">
                                {featuredNews.publisher}
                            </p>

                            <h2>{featuredNews.title}</h2>
                            <p>{featuredNews.description}</p>

                            {featuredNews.sourceUrl && (
                                <a
                                    href={featuredNews.sourceUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="read-more"
                                >
                                    Baca artikel asal <span>→</span>
                                </a>
                            )}
                        </div>
                    </section>
                )}

                {/* NEWS LIST */}
                <section className="all-news">
                    <div className="news-section-heading">
                        <div>
                            <span className="page-label">JELAJAHI MAKLUMAT</span>
                            <h2>Berita &amp; Perkembangan</h2>
                            <p>Temukan berita dan perkembangan dunia TVET.</p>
                        </div>
                    </div>

                    {/* SEARCH */}
                    <div className="news-toolbar">
                        <div className="news-search">
                            <span>⌕</span>
                            <input
                                type="text"
                                placeholder="Cari berita atau penerbit..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* CATEGORY FILTER */}
                    <div className="news-filters">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={
                                    activeCategory === category ? "selected" : ""
                                }
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* NEWS CARDS */}
                    {filteredNews.length > 0 ? (
                        <div className="berita-grid">
                            {filteredNews.map((news) => (
                                <article className="berita-card" key={news.id}>
                                    <div className="berita-card-image">
                                        <img
                                            src={news.image || "/images/news/placeholder-tvet.svg"}
                                            alt=""
                                            onError={(e) => {
                                                if (!e.target.src.includes("placeholder-tvet.svg")) {
                                                    e.target.src = "/images/news/placeholder-tvet.svg";
                                                } else {
                                                    e.target.style.display = "none";
                                                    e.target.parentElement.classList.add("no-image");
                                                }
                                            }}
                                        />
                                        <span className="news-tag">{news.category}</span>
                                    </div>

                                    <div className="berita-card-content">
                                        <div className="berita-card-meta">
                                            <span>{news.publisher}</span>
                                            {news.date && <span>{news.date}</span>}
                                        </div>

                                        <h3>{news.title}</h3>
                                        <p>{news.description}</p>

                                        {news.sourceUrl ? (
                                            <a
                                                href={news.sourceUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="card-read-more"
                                            >
                                                Baca selanjutnya →
                                            </a>
                                        ) : (
                                            <span className="coming-soon">
                                                Artikel akan dikemas kini
                                            </span>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="no-news">
                            <h3>Tiada berita ditemui</h3>
                            <p>Cuba gunakan kata kunci atau kategori yang lain.</p>
                        </div>
                    )}
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default BeritaPage;
