import { FaCar, FaWifi, FaTv, FaDoorOpen } from "react-icons/fa";
import { MdWifiCalling3, MdWorkOutline, MdLocalAirport } from "react-icons/md";
import { TbAirConditioning } from "react-icons/tb";
import { PiCoffee } from "react-icons/pi";
import { Link } from "react-router-dom";

interface AmenitiesData {
    id: number;
    icon: any;
    title: string;
}

const Amenities = () => {

    const amenitiesData: AmenitiesData[] = [
        { id: 5, icon: <FaCar />, title: "Parking area" },
        { id: 4, icon: <FaWifi />, title: "Wi-Fi access" },
        { id: 1, icon: <TbAirConditioning />, title: "Air conditioning" },
        { id: 2, icon: <MdWifiCalling3 />, title: "Service on call" },
        { id: 3, icon: <FaTv />, title: "Flat-screen TV" },
        { id: 6, icon: <MdWorkOutline />, title: "Work desk" },
        { id: 7, icon: <MdLocalAirport />, title: "Airport pickup & drop" },
        { id: 8, icon: <PiCoffee />, title: "Electric kettle" },
        { id: 9, icon: <FaWifi />, title: "Free Wi-Fi (high speed)" },
        { id: 10, icon: <FaDoorOpen />, title: "Wardrobe" },
    ];

    return (
        <>
            <style>{`
                /* ── AMENITY ITEM ── */
                .am-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 12px;
                    padding: 24px 16px;
                    border-radius: 16px;
                    background: #fff;
                    border: 1px solid #e2eeee;
                    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
                    cursor: default;
                }
                .am-item:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 16px 40px rgba(2, 100, 104, 0.1);
                    border-color: #02b3b8;
                }
                .am-icon-wrap {
                    width: 52px; height: 52px;
                    border-radius: 14px;
                    background: linear-gradient(135deg, #e6fafa, #c8f0f0);
                    display: flex; align-items: center; justify-content: center;
                    color: #02b3b8;
                    font-size: 22px;
                    transition: background 0.25s, transform 0.25s;
                    flex-shrink: 0;
                }
                .am-item:hover .am-icon-wrap {
                    background: linear-gradient(135deg, #02b3b8, #019499);
                    color: #fff;
                    transform: scale(1.1) rotate(-4deg);
                }
                .am-title {
                    font-family: 'DM Sans', sans-serif;
                    font-size: 12px;
                    font-weight: 400;
                    color: #3a5555;
                    text-align: center;
                    line-height: 1.4;
                    letter-spacing: 0.01em;
                }

                /* ── KNOW MORE LINK ── */
                .am-link {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    color: #02b3b8;
                    text-decoration: none;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    border-bottom: 1px solid #b8e9ea;
                    padding-bottom: 3px;
                    transition: gap 0.22s, color 0.22s, border-color 0.22s;
                }
                .am-link:hover {
                    color: #019499;
                    border-color: #019499;
                    gap: 14px;
                }

                /* ── DECORATIVE WAVE ── */
                .am-wave { display: block; width: 100%; }

                @media (max-width: 768px) {
                    .am-layout { flex-direction: column !important; }
                    .am-left { text-align: center !important; align-items: center !important; }
                    .am-left p { text-align: center !important; }
                    .am-link { align-self: center !important; }
                    .am-grid { grid-template-columns: repeat(3, 1fr) !important; }
                    .am-item { padding: 16px 10px !important; }
                    .am-icon-wrap { width: 42px !important; height: 42px !important; font-size: 18px !important; }
                    .am-title { font-size: 11px !important; }
                }
                @media (max-width: 480px) {
                    .am-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 10px !important; }
                    .am-h { font-size: 30px !important; }
                }
            `}</style>

            <section style={{
                background: 'linear-gradient(180deg, #faf8f4 0%, #f0fdfd 60%, #faf8f4 100%)',
                padding: '88px 80px 80px',
                position: 'relative',
                overflow: 'hidden',
            }}>

                {/* background circle accents */}
                <div style={{
                    position: 'absolute', top: -100, right: -100,
                    width: 400, height: 400, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(2,179,184,0.06) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', bottom: -80, left: -80,
                    width: 320, height: 320, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(2,179,184,0.05) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                <div style={{ maxWidth: '100vw', margin: '0 auto', position: 'relative', zIndex: 1 }}>
                    <div className="am-layout" style={{ display: 'flex', alignItems: 'center', gap: 64 }}>

                        {/* ── LEFT — TEXT ── */}
                        <div className="am-left" style={{
                            flex: '0 0 380px',
                            display: 'flex', flexDirection: 'column', gap: 24,
                        }}>
                            {/* eyebrow */}
                            <div style={{
                                fontFamily: "'Josefin Sans', sans-serif",
                                fontSize: 11, fontWeight: 600,
                                letterSpacing: '0.2em', textTransform: 'uppercase',
                                color: '#02b3b8',
                                display: 'flex', alignItems: 'center', gap: 8,
                            }}>
                                <span style={{ display: 'inline-block', width: 28, height: 1, background: '#02b3b8' }} />
                                What We Offer
                            </div>

                            {/* heading */}
                            <h2 className="am-h" style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: 52,
                                fontWeight: 500,
                                color: '#1a2e2e',
                                lineHeight: 1.05,
                                letterSpacing: '-0.02em',
                            }}>
                                The<br />
                                <em style={{ fontStyle: 'italic', color: '#02b3b8' }}>Essentials</em>
                            </h2>

                            {/* divider */}
                            <div style={{
                                width: 48, height: 2,
                                background: 'linear-gradient(90deg, #02b3b8, transparent)',
                                borderRadius: 2,
                            }} />

                            {/* body */}
                            <p style={{
                                fontFamily: "'DM Sans', sans-serif",
                                fontSize: 15,
                                fontWeight: 300,
                                color: '#4a6060',
                                lineHeight: 1.85,
                            }}>
                                Discover the exceptional amenities at His Grace Holiday Home that redefine comfort and convenience. Whether you're unwinding, adventuring, or blending both — our thoughtfully designed facilities promise an experience tailored to you.
                            </p>

                            {/* cta */}
                            <Link to="/contact" className="am-link">
                                Know More
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>

                        {/* ── RIGHT — GRID ── */}
                        <div style={{ flex: 1 }}>
                            <div className="am-grid" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(4, 1fr)',
                                gap: 14,
                            }}>
                                {amenitiesData.map((item) => (
                                    <div key={item.id} className="am-item">
                                        <div className="am-icon-wrap">{item.icon}</div>
                                        <p className="am-title">{item.title}</p>
                                    </div>
                                ))}
                            </div>

                            {/* subtle count line */}
                            <div style={{
                                marginTop: 20,
                                display: 'flex', alignItems: 'center', gap: 10,
                            }}>
                                <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, #b8e9ea, transparent)' }} />
                                <span style={{
                                    fontFamily: "'Josefin Sans', sans-serif",
                                    fontSize: 10, letterSpacing: '0.14em',
                                    color: '#8aabab', textTransform: 'uppercase',
                                }}>
                                    {amenitiesData.length} amenities &amp; counting
                                </span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
};

export default Amenities;