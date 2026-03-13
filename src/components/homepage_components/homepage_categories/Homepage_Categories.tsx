import { propertyData } from "../../../data";
import { Link } from "react-router-dom";

const Homepage_Categories = () => {
    return (
        <>
            <style>{`
                /* ── CATEGORY CARD ── */
                .hc-card {
                    position: relative;
                    overflow: hidden;
                    border-radius: 18px;
                    display: block;
                    text-decoration: none;
                    cursor: pointer;
                    border: 1px solid #e2eeee;
                    box-shadow: 0 8px 32px rgba(2, 100, 104, 0.07);
                    transition: transform 0.32s ease, box-shadow 0.32s ease;
                }
                .hc-card:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 24px 56px rgba(2, 100, 104, 0.15);
                }

                /* image */
                .hc-card img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                    transition: transform 0.55s ease;
                }
                .hc-card:hover img {
                    transform: scale(1.07);
                }

                /* gradient overlay — default */
                .hc-overlay {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(
                        to top,
                        rgba(10, 38, 38, 0.72) 0%,
                        rgba(10, 38, 38, 0.18) 50%,
                        transparent 100%
                    );
                    transition: background 0.32s ease;
                }
                .hc-card:hover .hc-overlay {
                    background: linear-gradient(
                        to top,
                        rgba(2, 100, 104, 0.82) 0%,
                        rgba(2, 100, 104, 0.28) 55%,
                        transparent 100%
                    );
                }

                /* label block */
                .hc-label {
                    position: absolute;
                    bottom: 0; left: 0; right: 0;
                    padding: 28px 28px 26px;
                    z-index: 3;
                }
                .hc-eyebrow {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    color: rgba(255,255,255,0.6);
                    margin-bottom: 6px;
                    display: flex;
                    align-items: center;
                    gap: 7px;
                    transition: color 0.3s;
                }
                .hc-eyebrow::before {
                    content: '';
                    display: inline-block;
                    width: 20px;
                    height: 1px;
                    background: rgba(255,255,255,0.5);
                    transition: background 0.3s, width 0.3s;
                }
                .hc-card:hover .hc-eyebrow { color: rgba(255,255,255,0.85); }
                .hc-card:hover .hc-eyebrow::before { background: #7ef0f2; width: 28px; }

                .hc-name {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 26px;
                    font-weight: 500;
                    color: #fff;
                    line-height: 1.15;
                    letter-spacing: -0.01em;
                    margin-bottom: 14px;
                    transition: letter-spacing 0.3s;
                }
                .hc-card:hover .hc-name { letter-spacing: 0.01em; }

                /* explore pill */
                .hc-pill {
                    display: inline-flex;
                    align-items: center;
                    gap: 7px;
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 0.14em;
                    text-transform: uppercase;
                    color: #fff;
                    background: rgba(2, 179, 184, 0.25);
                    border: 1px solid rgba(2, 179, 184, 0.5);
                    padding: 7px 18px;
                    border-radius: 30px;
                    backdrop-filter: blur(6px);
                    -webkit-backdrop-filter: blur(6px);
                    transform: translateY(6px);
                    opacity: 0;
                    transition: all 0.28s ease;
                }
                .hc-card:hover .hc-pill {
                    opacity: 1;
                    transform: translateY(0);
                    background: rgba(2, 179, 184, 0.55);
                }
                .hc-pill svg { transition: transform 0.22s; }
                .hc-card:hover .hc-pill svg { transform: translateX(3px); }

                /* top-right corner accent */
                .hc-corner {
                    position: absolute;
                    top: 16px; right: 16px;
                    z-index: 3;
                    width: 34px; height: 34px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.12);
                    border: 1px solid rgba(255,255,255,0.25);
                    backdrop-filter: blur(6px);
                    display: flex; align-items: center; justify-content: center;
                    opacity: 0;
                    transform: scale(0.7);
                    transition: all 0.28s ease;
                }
                .hc-card:hover .hc-corner {
                    opacity: 1;
                    transform: scale(1);
                }

                /* ── RESPONSIVE HEIGHTS ── */
                .hc-card { height: 320px; }
                @media (min-width: 768px)  { .hc-card { height: 380px; } }
                @media (min-width: 1024px) { .hc-card { height: 460px; } }
                @media (max-width: 480px)  {
                    .hc-card { height: 220px; border-radius: 14px !important; }
                    .hc-name { font-size: 20px !important; }
                    .hc-label { padding: 18px 18px 16px !important; }
                }
            `}</style>

            <section style={{
                padding: '80px 40px 72px',
                background: 'linear-gradient(180deg, #f0fdfd 0%, #faf8f4 100%)',
            }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>

                    {/* ── HEADING ── */}
                    <div style={{ textAlign: 'center', marginBottom: 52 }}>
                        <div style={{
                            fontFamily: "'Josefin Sans', sans-serif",
                            fontSize: 11, fontWeight: 600,
                            letterSpacing: '0.2em', textTransform: 'uppercase',
                            color: '#02b3b8', marginBottom: 12,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                        }}>
                            <span style={{ display: 'inline-block', width: 28, height: 1, background: '#02b3b8' }} />
                            Handpicked for You
                            <span style={{ display: 'inline-block', width: 28, height: 1, background: '#02b3b8' }} />
                        </div>

                        <h2 style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: 'clamp(32px, 5vw, 52px)',
                            fontWeight: 500,
                            color: '#1a2e2e',
                            lineHeight: 1.1,
                            letterSpacing: '-0.01em',
                            marginBottom: 14,
                        }}>
                            Explore Our Categories
                        </h2>

                        <p style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: 15,
                            fontWeight: 300,
                            color: '#8aabab',
                            maxWidth: 420,
                            margin: '0 auto',
                            lineHeight: 1.7,
                        }}>
                            Discover stays that match your travel style — from breezy beach cottages to cosy homestays.
                        </p>

                        {/* decorative line */}
                        <div style={{
                            width: 48, height: 2,
                            background: 'linear-gradient(90deg, transparent, #02b3b8, transparent)',
                            margin: '20px auto 0',
                            borderRadius: 2,
                        }} />
                    </div>

                    {/* ── GRID ── */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: 20,
                    }}>
                        {propertyData.map(({ category_type, category_img }, index) => {
                            const slug = category_type.toLowerCase().replace(/\s+/g, "-");

                            return (
                                <Link
                                    to={`/category/${slug}`}
                                    key={index}
                                    className="hc-card"
                                >
                                    {/* Image */}
                                    <img src={category_img} alt={category_type} />

                                    {/* Gradient overlay */}
                                    <div className="hc-overlay" />

                                    {/* Top-right arrow icon */}
                                    <div className="hc-corner">
                                        <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="2.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                                        </svg>
                                    </div>

                                    {/* Label */}
                                    <div className="hc-label">
                                        <div className="hc-eyebrow">Stay Type</div>
                                        <div className="hc-name">{category_type}</div>
                                        <div className="hc-pill">
                                            Explore
                                            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                </div>
            </section>
        </>
    );
};

export default Homepage_Categories;