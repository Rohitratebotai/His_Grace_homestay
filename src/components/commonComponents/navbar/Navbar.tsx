import { Link } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { useEffect, useState } from "react";
import { IoIosCall } from "react-icons/io";
import { navbarData } from "../../../data";
import logo from "../../../assets/Logo.jpeg";
import Bglogo from '../../../assets/white_logo-removebg-preview.png';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(p => !p);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <>
            <style>{`
                /* ── NAV LINK ── */
                .nav-link {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.16em;
                    text-transform: uppercase;
                    text-decoration: none;
                    position: relative;
                    padding-bottom: 3px;
                    transition: color 0.22s;
                }
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: 0; left: 0;
                    width: 0; height: 1.5px;
                    background: #02b3b8;
                    border-radius: 2px;
                    transition: width 0.25s ease;
                }
                .nav-link:hover::after { width: 100%; }

                /* scrolled state */
                .nav-link-dark  { color: #1a2e2e; }
                .nav-link-dark:hover  { color: #02b3b8; }
                .nav-link-light { color: rgba(255,255,255,0.88); }
                .nav-link-light:hover { color: #fff; }
                .nav-link-light::after { background: #fff; }

                /* ── PHONE LINK ── */
                .nav-phone {
                    font-family: 'DM Sans', sans-serif;
                    font-size: 13px;
                    font-weight: 400;
                    text-decoration: none;
                    transition: color 0.22s;
                    display: flex; align-items: center; gap: 6px;
                }

                /* ── MOBILE DRAWER ── */
                .mob-drawer {
                height:100vh;
                    position: absolute; top: 100%; left: 0; right: 0;
                    background: rgba(250,248,244,0.98);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border-top: 1px solid #e2eeee;
                    z-index: 50;
                    overflow: hidden;
                    animation: slideDown 0.28s ease forwards;
                }
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-8px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .mob-link {
                    display: block;
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 12px;
                    font-weight: 600;
                    letter-spacing: 0.16em;
                    text-transform: uppercase;
                    color: #1a2e2e;
                    text-decoration: none;
                    padding: 16px 14px;
                    border-bottom: 1px solid #edf6f6;
                    transition: background 0.18s, color 0.18s, padding-left 0.18s;
                }
                .mob-link:hover {
                    background: #f0fdfd;
                    color: #02b3b8;
                    padding-left: 36px;
                }

                /* ── INSTAGRAM ICON ── */
                .nav-ig { transition: color 0.22s, transform 0.22s; }
                .nav-ig:hover { transform: scale(1.15); }

                /* ── HAMBURGER ── */
                .nav-burger {
                    background: none; border: none; cursor: pointer;
                    color: inherit; font-size: 22px;
                    display: flex; align-items: center;
                    transition: color 0.22s;
                }
            `}</style>

            <header style={{
                position: 'fixed', top: 0, left: 0, right: 0,
                zIndex: 200,
                transition: 'background 0.4s, box-shadow 0.4s',
                background: isScrolled ? 'rgba(250,248,244,0.97)' : 'rgba(250,248,244,0.97)',
                boxShadow: isScrolled ? '0 2px 24px rgba(2,100,104,0.08)' : 'none',
                backdropFilter: isScrolled ? 'blur(14px)' : 'none',
                WebkitBackdropFilter: isScrolled ? 'blur(14px)' : 'none',
            }}>

                {/* hero gradient overlay — only when not scrolled */}
                {!isScrolled && (
                    <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0,
                        height: '40vh', pointerEvents: 'none',
                        background: 'linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, transparent 100%)',
                    }} />
                )}

                <div style={{ maxWidth: 1200, margin: '0 auto', padding: '', position: 'relative' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 76 }}>

                        {/* ── LOGO ── */}
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                            <img
                                src={isScrolled ? logo : Bglogo}
                                alt="His Grace Holiday Home"
                                style={{ height: 52, width: 'auto', objectFit: 'contain' }}
                            />
                        </Link>

                        {/* ── DESKTOP RIGHT ── */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>

                            {/* top row — phone + instagram */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                                <a
                                    href="tel:+918310510761"
                                    className="nav-phone"
                                    style={{ color: isScrolled ? '#4a6060' : 'rgba(255,255,255,0.8)' }}
                                >
                                    <IoIosCall style={{ fontSize: 15 }} />
                                    +91 8310510761
                                </a>

                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="nav-ig"
                                    style={{ color: isScrolled ? '#02b3b8' : 'rgba(255,255,255,0.85)', display: 'flex' }}
                                >
                                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M7 2C4.24 2 2 4.24 2 7V17C2 19.76 4.24 22 7 22H17C19.76 22 22 19.76 22 17V7C22 4.24 19.76 2 17 2H7ZM7 4H17C18.66 4 20 5.34 20 7V17C20 18.66 18.66 20 17 20H7C5.34 20 4 18.66 4 17V7C4 5.34 5.34 4 7 4ZM17 6C16.45 6 16 6.45 16 7C16 7.55 16.45 8 17 8C17.55 8 18 7.55 18 7C18 6.45 17.55 6 17 6ZM12 7C9.24 7 7 9.24 7 12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12C17 9.24 14.76 7 12 7ZM12 9C13.66 9 15 10.34 15 12C15 13.66 13.66 15 12 15C10.34 15 9 13.66 9 12C9 10.34 10.34 9 12 9Z" />
                                    </svg>
                                </a>

                                {/* mobile burger */}
                                <button
                                    className="nav-burger"
                                    onClick={toggleMenu}
                                    style={{ display: 'none', color: isScrolled ? '#1a2e2e' : '#fff' }}
                                    id="nav-mob-btn"
                                >
                                    {isMenuOpen ? <HiX /> : <HiMenuAlt3 />}
                                </button>
                            </div>

                            {/* bottom row — nav links (desktop only) */}
                            <nav style={{ display: 'flex', alignItems: 'center', gap: 36 }} id="nav-desktop">
                                {navbarData?.navmenu?.map((item: any) => (
                                    <Link
                                        key={item.id}
                                        to={item.link}
                                        onClick={closeMenu}
                                        className={`nav-link ${isScrolled ? 'nav-link-dark' : 'nav-link-light'}`}
                                    >
                                        {item.title}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>

                {/* ── MOBILE DRAWER ── */}
                {isMenuOpen && (
                    <div className="mob-drawer">
                        <div style={{ padding: '8px 0 20px' }}>
                            {navbarData?.navmenu?.map((item: any) => (
                                <Link
                                    key={item.id}
                                    to={item.link}
                                    onClick={closeMenu}
                                    className="mob-link"
                                >
                                    {item.title}
                                </Link>
                            ))}

                        </div>
                    </div>
                )}

                {/* inline responsive override */}
                <style>{`
                    @media (max-width: 768px) {
                        #nav-desktop { display: none !important; }
                        #nav-mob-btn { display: flex !important; }
                    }
                    @media (max-width: 640px) {
                        header > div > div { padding: 0 18px !important; }
                    }
                `}</style>
            </header>
        </>
    );
};

export default Navbar;