import logo from '../../../assets/Logo.jpeg';
import {
    FaFacebook, FaTwitter, FaYoutube, FaInstagram
} from 'react-icons/fa';
import { ImGithub } from 'react-icons/im';
import { IoIosMail, IoIosCall, IoIosArrowForward } from "react-icons/io";
import { footerData } from '../../../data';

const iconMap: Record<string, any> = {
    ImGithub, FaTwitter, FaFacebook, FaInstagram, FaYoutube,
    IoIosMail, IoIosCall, IoIosArrowForward,
};

const Footer = () => {
    return (
        <>
            <style>{`
                /* ── SOCIAL ICON ── */
                .ft-social {
                    width: 38px; height: 38px;
                    border-radius: 50%;
                    border: 1px solid rgba(2,179,184,0.3);
                    display: flex; align-items: center; justify-content: center;
                    color: #6aacac;
                    font-size: 15px;
                    text-decoration: none;
                    transition: all 0.22s;
                }
                .ft-social:hover {
                    background: #02b3b8;
                    border-color: #02b3b8;
                    color: #fff;
                    transform: translateY(-3px);
                    box-shadow: 0 6px 18px rgba(2,179,184,0.35);
                }

                /* ── CONTACT ROW ── */
                .ft-contact-row {
                    display: flex; align-items: flex-start; gap: 10px;
                    font-family: 'DM Sans', sans-serif;
                    font-size: 13px; font-weight: 300;
                    color: #7aabab;
                    transition: color 0.2s;
                    text-decoration: none;
                    line-height: 1.6;
                }
                .ft-contact-row:hover { color: #c8f0f0; }
                .ft-contact-icon {
                    color: #02b3b8; font-size: 15px;
                    flex-shrink: 0; margin-top: 2px;
                }

                /* ── MAP ── */
                .ft-map {
                    width: 100%; height: 160px;
                    border-radius: 12px;
                    border: 1px solid rgba(2,179,184,0.2);
                    display: block;
                    filter: grayscale(20%);
                    transition: filter 0.3s;
                }
                .ft-map:hover { filter: grayscale(0%); }

                /* ── BOTTOM BAR ── */
                .ft-bottom {
                    border-top: 1px solid rgba(2,179,184,0.12);
                    margin-top: 52px;
                    padding-top: 24px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 12px;
                }

                /* ── WAVE TOP ── */
                .ft-wave { display: block; width: 100%; margin-bottom: -2px; }

                @media (max-width: 900px) {
                    .ft-grid { grid-template-columns: 1fr 1fr !important; }
                }
                @media (max-width: 560px) {
                    .ft-grid { grid-template-columns: 1fr !important; }
                    .ft-bottom { flex-direction: column; text-align: center; }
                }
            `}</style>

            {/* ── WAVE TRANSITION FROM ABOVE ── */}
            <svg className="ft-wave" viewBox="0 0 1440 50" preserveAspectRatio="none" style={{ background: 'var(--secondary-background-color, #f0fdfd)' }}>
                <path d="M0,25 C360,50 720,0 1080,25 C1260,38 1380,15 1440,25 L1440,50 L0,50 Z" fill="#0e2a2a" />
            </svg>

            <footer style={{
                background: 'linear-gradient(180deg, #0e2a2a 0%, #091e1e 100%)',
                padding: '64px 40px 40px',
            }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>

                    <div className="ft-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: '1.2fr 1fr 1fr',
                        gap: 48,
                    }}>

                        {/* ── COL 1 — BRAND ── */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                            <img
                                src={logo}
                                alt="His Grace Holiday Home"
                                style={{ width: 120, borderRadius: 10, objectFit: 'contain' }}
                            />

                            {/* tagline */}
                            <p style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: 18,
                                fontStyle: 'italic',
                                fontWeight: 400,
                                color: 'rgba(200,240,240,0.6)',
                                lineHeight: 1.5,
                                maxWidth: 220,
                            }}>
                                Where every stay feels like coming home to the sea.
                            </p>

                            {/* teal divider */}
                            <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, #02b3b8, transparent)' }} />

                            {/* socials */}
                            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                {footerData.socialLinks.map(({ icon, link }: any, i: number) => {
                                    const Icon = iconMap[icon];
                                    return (
                                        <a key={i} href={link} target="_blank" rel="noopener noreferrer" className="ft-social">
                                            <Icon />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>

                        {/* ── COL 2 — CONTACT ── */}
                        <div>
                            {/* section heading */}
                            <div style={{ marginBottom: 22 }}>
                                <div style={{
                                    fontFamily: "'Josefin Sans', sans-serif",
                                    fontSize: 10, fontWeight: 600,
                                    letterSpacing: '0.18em', textTransform: 'uppercase',
                                    color: '#02b3b8', marginBottom: 8,
                                    display: 'flex', alignItems: 'center', gap: 7,
                                }}>
                                    <span style={{ display: 'inline-block', width: 20, height: 1, background: '#02b3b8' }} />
                                    Reach Us
                                </div>
                                <h3 style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontSize: 24, fontWeight: 500,
                                    color: '#c8f0f0',
                                }}>
                                    Contact
                                </h3>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                {footerData.contactInfo.map(({ icon, text }: any, i: number) => {
                                    const Icon = iconMap[icon];
                                    if (Array.isArray(text)) {
                                        return text.map((line: string, j: number) => (
                                            <div key={`${i}-${j}`} className="ft-contact-row">
                                                <span className="ft-contact-icon"><Icon /></span>
                                                <span>{line}</span>
                                            </div>
                                        ));
                                    }
                                    return (
                                        <div key={i} className="ft-contact-row">
                                            <span className="ft-contact-icon"><Icon /></span>
                                            <span>{text}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* ── COL 3 — MAP ── */}
                        <div>
                            <div style={{ marginBottom: 22 }}>
                                <div style={{
                                    fontFamily: "'Josefin Sans', sans-serif",
                                    fontSize: 10, fontWeight: 600,
                                    letterSpacing: '0.18em', textTransform: 'uppercase',
                                    color: '#02b3b8', marginBottom: 8,
                                    display: 'flex', alignItems: 'center', gap: 7,
                                }}>
                                    <span style={{ display: 'inline-block', width: 20, height: 1, background: '#02b3b8' }} />
                                    Find Us
                                </div>
                                <h3 style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontSize: 24, fontWeight: 500,
                                    color: '#c8f0f0',
                                }}>
                                    Location
                                </h3>
                            </div>

                            <iframe
                                src={footerData.mapSrc}
                                loading="lazy"
                                className="ft-map"
                                title="Our Location"
                            />
                        </div>

                    </div>

                    {/* ── BOTTOM BAR ── */}
                    <div className="ft-bottom">
                        <p style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: 12, fontWeight: 300,
                            color: 'rgba(122,171,171,0.7)',
                        }}>
                            © {new Date().getFullYear()} His Grace Holiday Home. All rights reserved.
                        </p>

                        <p style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: 12, fontWeight: 300,
                            color: 'rgba(122,171,171,0.5)',
                        }}>
                            Designed by{" "}
                            <a
                                href="https://ratebotai.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    color: '#02b3b8',
                                    textDecoration: 'none',
                                    fontWeight: 500,
                                    transition: 'color 0.2s',
                                }}
                                onMouseOver={e => (e.currentTarget.style.color = '#7ef0f2')}
                                onMouseOut={e => (e.currentTarget.style.color = '#02b3b8')}
                            >
                                RateBotAi
                            </a>
                        </p>
                    </div>

                </div>
            </footer>
        </>
    );
};

export default Footer;