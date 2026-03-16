import { useLocation } from 'react-router-dom';
import { FaBed, FaShower, FaSwimmingPool, FaCar, FaWifi, FaCheck, FaPhone, FaEnvelope } from "react-icons/fa";
import { TbAirConditioning } from "react-icons/tb";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs, Autoplay, FreeMode } from 'swiper/modules';
import { useEffect, useState, useRef } from 'react';
import { propertyData } from '../../../data';

const PropertyDetails = () => {
    const [Id, setId] = useState<any>('');
    const [data, setData] = useState<any>(null);
    const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
    const [activeTab, setActiveTab] = useState<string>('about');
    const location = useLocation();

    const aboutRef    = useRef<HTMLDivElement>(null);
    const amenitiesRef = useRef<HTMLDivElement>(null);
    const nearbyRef   = useRef<HTMLDivElement>(null);
    const locationRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const slug = location.pathname.split('/')[2];
        if (slug && slug !== Id) setId(slug);
        if (!Id || !propertyData || propertyData.length === 0) return;
        let found = null;
        for (let i = 0; i < propertyData.length; i++) {
            const p = propertyData.flatMap((item: any) => item.properties).find((prop: any) => prop.id === Number(Id));
            if (p) { found = p; break; }
        }
        setData(found);
    }, [Id, propertyData, location.pathname]);

    const scrollTo = (ref: React.RefObject<HTMLDivElement>, tab: string) => {
        setActiveTab(tab);
        setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    };

    const renderIcon = (iconName: string) => {
        const map: Record<string, JSX.Element> = {
            bed: <FaBed />, shower: <FaShower />, wifi: <FaWifi />,
            pool: <FaSwimmingPool />, car: <FaCar />, ac: <TbAirConditioning />,
        };
        return map[iconName] || <FaCheck />;
    };

    if (!data) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif", color: '#02b3b8', fontSize: 18 }}>
                Property not found
            </div>
        );
    }

    const tabs = [
        { key: 'about',        label: 'About Hotel',      ref: aboutRef },
        { key: 'amenities',    label: 'Hotel Amenities',  ref: amenitiesRef },
        { key: 'nearby',       label: 'Nearby Places',    ref: nearbyRef },
        { key: 'hotelLocation',label: 'Hotel Location',   ref: locationRef },
    ];

    /* ── PIN SVG ── */
    const PinIcon = ({ size = 14, color = '#02b3b8' }: { size?: number; color?: string }) => (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ flexShrink: 0 }}>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
    );

    return (
        <>
            <style>{`
                /* ── FONTS ── */
                @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@300;400;500&family=Josefin+Sans:wght@300;400;600&display=swap');

                /* ── RESET ── */
                .bh * { box-sizing: border-box; margin: 0; padding: 0; }

                /* ── ROOT ── */
                .bh {
                    font-family: 'DM Sans', sans-serif;
                    background: #faf8f4;
                    color: #2b2b2b;
                    padding-top: 80px;
                    min-height: 100vh;
                }

                /* ━━━━━━━━━━━━ HEADER ━━━━━━━━━━━━ */
                .bh-header {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 36px 40px 0;
                }
                .bh-eyebrow {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.2em;
                    text-transform: uppercase;
                    color: #02b3b8;
                    margin-bottom: 10px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .bh-eyebrow::before {
                    content: '';
                    display: inline-block;
                    width: 28px;
                    height: 1px;
                    background: #02b3b8;
                }
                .bh-prop-name {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 46px;
                    font-weight: 500;
                    color: #1a2e2e;
                    line-height: 1.1;
                    margin-bottom: 14px;
                    letter-spacing: -0.01em;
                }
                .bh-header-meta {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 14px;
                }
                .bh-location {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    font-size: 13px;
                    color: #5e7a7a;
                    font-weight: 400;
                    letter-spacing: 0.01em;
                }
                .bh-status-pill {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    background: linear-gradient(135deg, #02b3b8, #019499);
                    color: #fff;
                    padding: 5px 16px;
                    border-radius: 30px;
                }
                .bh-header-divider {
                    width: 60px;
                    height: 2px;
                    background: linear-gradient(90deg, #02b3b8, transparent);
                    margin: 20px 0 0;
                }

                /* ━━━━━━━━━━━━ GALLERY ━━━━━━━━━━━━ */
                .bh-gallery {
                    max-width: 1200px;
                    margin: 28px auto 0;
                    padding: 0 40px;
                }
                .bh-main-swiper {
                    border-radius: 18px;
                    overflow: hidden;
                    height: 460px;
                    position: relative;
                    box-shadow: 0 20px 60px rgba(2, 100, 104, 0.15);
                }
                .bh-main-swiper img {
                    width: 100%; height: 100%;
                    object-fit: cover; display: block;
                }

                /* image overlay gradient */
                .bh-main-swiper::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(to top, rgba(10,40,40,0.45) 0%, transparent 45%);
                    pointer-events: none;
                    z-index: 1;
                }

                /* nav arrows */
                .bh-prev, .bh-next {
                    position: absolute;
                    top: 50%; transform: translateY(-50%);
                    z-index: 10;
                    width: 44px; height: 44px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.18);
                    backdrop-filter: blur(8px);
                    -webkit-backdrop-filter: blur(8px);
                    border: 1px solid rgba(255,255,255,0.35);
                    color: #fff;
                    cursor: pointer;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 20px; font-weight: 300;
                    transition: all 0.25s;
                    line-height: 1;
                }
                .bh-prev { left: 18px; }
                .bh-next { right: 18px; }
                .bh-prev:hover, .bh-next:hover {
                    background: #02b3b8;
                    border-color: #02b3b8;
                    transform: translateY(-50%) scale(1.1);
                }

                /* pagination */
                .bh-pagination {
                    position: absolute;
                    bottom: 18px; left: 50%;
                    transform: translateX(-50%);
                    display: flex; gap: 6px;
                    z-index: 10;
                }
                .bh-pagination .swiper-pagination-bullet {
                    width: 6px; height: 6px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.4);
                    cursor: pointer;
                    transition: all 0.3s;
                }
                .bh-pagination .swiper-pagination-bullet-active {
                    width: 26px;
                    border-radius: 3px;
                    background: #02b3b8;
                }

                /* slide counter */
                .bh-counter {
                    position: absolute;
                    bottom: 18px; right: 20px;
                    z-index: 10;
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 11px;
                    letter-spacing: 0.1em;
                    color: rgba(255,255,255,0.75);
                    background: rgba(0,0,0,0.25);
                    padding: 4px 12px;
                    border-radius: 20px;
                    backdrop-filter: blur(4px);
                }

                /* ── THUMBNAIL STRIP ── */
                .bh-thumbs-wrap {
                    margin-top: 12px;
                    position: relative;
                    padding: 0 20px;
                }
                .bh-thumbs-swiper { height: 82px; }
                .bh-thumbs-swiper .swiper-slide {
                    border-radius: 10px;
                    overflow: hidden;
                    cursor: pointer;
                    opacity: 0.55;
                    border: 2px solid transparent;
                    transition: all 0.22s;
                }
                .bh-thumbs-swiper .swiper-slide-thumb-active {
                    opacity: 1;
                    border-color: #02b3b8;
                    box-shadow: 0 4px 14px rgba(2,179,184,0.3);
                }
                .bh-thumbs-swiper .swiper-slide:hover { opacity: 0.85; }
                .bh-thumbs-swiper img { width: 100%; height: 100%; object-fit: cover; display: block; }

                .bh-thumb-prev, .bh-thumb-next {
                    position: absolute; top: 50%; transform: translateY(-50%);
                    z-index: 10; width: 28px; height: 28px; border-radius: 50%;
                    background: #fff; border: 1px solid #d8eeee;
                    cursor: pointer; display: flex; align-items: center; justify-content: center;
                    color: #02b3b8; font-size: 14px;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
                    transition: all 0.2s;
                }
                .bh-thumb-prev { left: 0; }
                .bh-thumb-next { right: 0; }
                .bh-thumb-prev:hover, .bh-thumb-next:hover {
                    background: #02b3b8; color: #fff; border-color: #02b3b8;
                }

                /* ━━━━━━━━━━━━ TABS ━━━━━━━━━━━━ */
                .bh-tabs-outer {
                    position: sticky; top: 70px; z-index: 200;
                    background: rgba(250,248,244,0.96);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border-bottom: 1px solid #dde8e8;
                    margin-top: 32px;
                }
                .bh-tabs-inner {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 40px;
                    display: flex;
                    overflow-x: auto;
                    scrollbar-width: none;
                }
                .bh-tabs-inner::-webkit-scrollbar { display: none; }
                .bh-tab {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 12px;
                    font-weight: 600;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    color: #8aabab;
                    padding: 18px 28px;
                    border: none;
                    background: none;
                    cursor: pointer;
                    border-bottom: 2px solid transparent;
                    margin-bottom: -1px;
                    white-space: nowrap;
                    transition: color 0.2s, border-color 0.2s;
                }
                .bh-tab.active {
                    color: #02b3b8;
                    border-bottom-color: #02b3b8;
                }
                .bh-tab:hover:not(.active) { color: #02b3b8; }

                /* ━━━━━━━━━━━━ CONTENT AREA ━━━━━━━━━━━━ */
                .bh-content {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 52px 40px 140px;
                    display: flex;
                    flex-direction: column;
                    gap: 52px;
                }

                /* ── Section heading ── */
                .bh-section-head {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    margin-bottom: 22px;
                }
                .bh-section-tag {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                    color: #02b3b8;
                }
                .bh-section-title {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 32px;
                    font-weight: 500;
                    color: #1a2e2e;
                    line-height: 1.1;
                }
                .bh-section-line {
                    flex: 1;
                    height: 1px;
                    background: linear-gradient(90deg, #b8e0e0, transparent);
                }

                /* ━━━━━━━━━━━━ DESCRIPTION CARD ━━━━━━━━━━━━ */
                .bh-desc-card {
                    background: #fff;
                    border-radius: 20px;
                    padding: 36px 40px;
                    border: 1px solid #e2eeee;
                    position: relative;
                    overflow: hidden;
                }
                .bh-desc-card::before {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 160px;
                    color: #e8f7f7;
                    position: absolute;
                    top: -20px; left: 20px;
                    line-height: 1;
                    pointer-events: none;
                    user-select: none;
                }
                .bh-desc-text {
                    font-size: 15px;
                    line-height: 1.9;
                    color: #4a6060;
                    position: relative;
                    z-index: 1;
                    font-weight: 300;
                }

                /* ━━━━━━━━━━━━ AMENITIES ━━━━━━━━━━━━ */
                .bh-amenities-card {
                    background: #fff;
                    border-radius: 20px;
                    border: 1px solid #e2eeee;
                    overflow: hidden;
                }
                .bh-amenities-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                }
                .bh-amenity-cell {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 16px 20px;
                    border-bottom: 1px solid #f0f8f8;
                    border-right: 1px solid #f0f8f8;
                    font-size: 14px;
                    color: #3a5555;
                    font-weight: 400;
                    transition: background 0.18s;
                }
                .bh-amenity-cell:hover { background: #f5fdfd; }
                .bh-amenity-cell:nth-child(4n) { border-right: none; }
                .bh-a-icon {
                    width: 34px; height: 34px;
                    border-radius: 10px;
                    background: linear-gradient(135deg, #e6fafa, #c8f0f0);
                    display: flex; align-items: center; justify-content: center;
                    color: #02b3b8;
                    font-size: 15px;
                    flex-shrink: 0;
                }
                .bh-a-check {
                    width: 34px; height: 34px;
                    border-radius: 10px;
                    background: #f5fdfd;
                    display: flex; align-items: center; justify-content: center;
                    color: #02b3b8;
                    font-size: 11px;
                    flex-shrink: 0;
                    border: 1px solid #c8f0f0;
                }

                /* ━━━━━━━━━━━━ NEARBY ━━━━━━━━━━━━ */
                .bh-nearby-card {
                    background: #fff;
                    border-radius: 20px;
                    padding: 32px 36px;
                    border: 1px solid #e2eeee;
                }
                .bh-nearby-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 12px 24px;
                }
                .bh-nearby-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 14px;
                    color: #3a5555;
                    padding: 9px 14px;
                    border-radius: 10px;
                    background: #f9fdfd;
                    border: 1px solid #e2f0f0;
                    transition: background 0.18s, border-color 0.18s;
                }
                .bh-nearby-item:hover { background: #e6fafa; border-color: #b8e0e0; }
                .bh-nearby-dot {
                    width: 7px; height: 7px;
                    border-radius: 50%;
                    background: #02b3b8;
                    flex-shrink: 0;
                }

                /* ━━━━━━━━━━━━ MAP ━━━━━━━━━━━━ */
                .bh-map-card {
                    background: #fff;
                    border-radius: 20px;
                    border: 1px solid #e2eeee;
                    overflow: hidden;
                }
                .bh-map-header {
                    padding: 20px 28px;
                    background: linear-gradient(135deg, #f0fdfd, #e6fafa);
                    border-bottom: 1px solid #cceaea;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 13px;
                    color: #2a5555;
                    font-weight: 400;
                }
                .bh-map-frame { width: 100%; height: 400px; border: 0; display: block; }

                /* ━━━━━━━━━━━━ ADDRESS ━━━━━━━━━━━━ */
                .bh-address-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 14px;
                }
                .bh-address-card {
                    background: #fff;
                    border-radius: 14px;
                    padding: 18px 22px;
                    border: 1px solid #e2eeee;
                    transition: border-color 0.2s, transform 0.2s;
                }
                .bh-address-card:hover { border-color: #02b3b8; transform: translateY(-2px); }
                .bh-address-type {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    color: #02b3b8;
                    margin-bottom: 6px;
                }
                .bh-address-value {
                    font-size: 14px;
                    font-weight: 400;
                    color: #1a2e2e;
                    line-height: 1.4;
                }

                /* ━━━━━━━━━━━━ CONTACT ━━━━━━━━━━━━ */
                .bh-contact-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 16px;
                }
                .bh-contact-card {
                    background: #fff;
                    border-radius: 16px;
                    padding: 22px 24px;
                    border: 1px solid #e2eeee;
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    transition: all 0.22s;
                    position: relative;
                    overflow: hidden;
                }
                .bh-contact-card::before {
                    content: '';
                    position: absolute;
                    left: 0; top: 0; bottom: 0;
                    width: 3px;
                    background: linear-gradient(180deg, #02b3b8, #019499);
                    border-radius: 3px 0 0 3px;
                    transform: scaleY(0);
                    transition: transform 0.22s;
                }
                .bh-contact-card:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(2,179,184,0.12); border-color: #b8e0e0; }
                .bh-contact-card:hover::before { transform: scaleY(1); }
                .bh-contact-icon {
                    width: 46px; height: 46px;
                    border-radius: 14px;
                    background: linear-gradient(135deg, #02b3b8, #019499);
                    display: flex; align-items: center; justify-content: center;
                    color: #fff;
                    font-size: 17px;
                    flex-shrink: 0;
                }
                .bh-contact-label {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    color: #8aabab;
                    margin-bottom: 4px;
                }
                .bh-contact-val {
                    font-size: 14px;
                    color: #1a2e2e;
                    font-weight: 500;
                }

                /* ━━━━━━━━━━━━ STICKY BAR ━━━━━━━━━━━━ */
                .bh-sticky {
                    position: fixed; bottom: 0; left: 0; right: 0;
                    background: rgba(250,248,244,0.97);
                    backdrop-filter: blur(14px);
                    -webkit-backdrop-filter: blur(14px);
                    border-top: 1px solid #dde8e8;
                    padding: 14px 40px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    z-index: 300;
                    box-shadow: 0 -4px 30px rgba(2,100,104,0.08);
                }
                .bh-sticky-name {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 20px;
                    font-weight: 500;
                    color: #1a2e2e;
                    margin-bottom: 2px;
                }
                .bh-sticky-loc {
                    font-size: 12px;
                    color: #8aabab;
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }
                .bh-sticky-right {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                }
                .bh-avail-badge {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 0.12em;
                    text-transform: uppercase;
                    padding: 7px 18px;
                    border-radius: 30px;
                    border: 1.5px solid #02b3b8;
                    color: #02b3b8;
                    background: transparent;
                }
                .bh-book-btn {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.15em;
                    text-transform: uppercase;
                    background: linear-gradient(135deg, #02b3b8, #019499);
                    color: #fff;
                    border: none;
                    padding: 13px 32px;
                    border-radius: 40px;
                    cursor: pointer;
                    text-decoration: none;
                    display: inline-block;
                    transition: all 0.22s;
                    box-shadow: 0 4px 18px rgba(2,179,184,0.3);
                }
                .bh-book-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 28px rgba(2,179,184,0.4);
                }

                /* ━━━━━━━━━━━━ RESPONSIVE ━━━━━━━━━━━━ */
                @media (max-width: 1024px) {
                    .bh-amenities-grid { grid-template-columns: repeat(3, 1fr) !important; }
                    .bh-amenity-cell:nth-child(3n) { border-right: none; }
                    .bh-amenity-cell:nth-child(4n) { border-right: 1px solid #f0f8f8; }
                }
                @media (max-width: 900px) {
                    .bh-prop-name { font-size: 36px !important; }
                    .bh-amenities-grid { grid-template-columns: repeat(2, 1fr) !important; }
                    .bh-contact-grid { grid-template-columns: repeat(2, 1fr) !important; }
                    .bh-nearby-grid { grid-template-columns: repeat(2, 1fr) !important; }
                    .bh-address-grid { grid-template-columns: repeat(2, 1fr) !important; }
                    .bh-section-title { font-size: 26px !important; }
                }
                @media (max-width: 640px) {
                    .bh-header { padding: 24px 18px 0 !important; }
                    .bh-gallery { padding: 0 16px !important; }
                    .bh-tabs-inner { padding: 0 10px !important; }
                    .bh-tab { padding: 15px 16px !important; font-size: 10px !important; }
                    .bh-content { padding: 32px 18px 130px !important; gap: 36px !important; }
                    .bh-prop-name { font-size: 28px !important; }
                    .bh-main-swiper { height: 250px !important; border-radius: 14px !important; }
                    .bh-thumbs-swiper { height: 64px !important; }
                    .bh-amenities-grid { grid-template-columns: repeat(2, 1fr) !important; }
                    .bh-contact-grid { grid-template-columns: 1fr !important; }
                    .bh-nearby-grid { grid-template-columns: 1fr !important; }
                    .bh-address-grid { grid-template-columns: repeat(2, 1fr) !important; }
                    .bh-sticky { padding: 12px 18px !important; }
                    .bh-sticky-name { font-size: 16px !important; }
                    .bh-avail-badge { display: none; }
                    .bh-desc-card { padding: 28px 22px !important; }
                    .bh-nearby-card { padding: 24px 20px !important; }
                    .bh-section-title { font-size: 22px !important; }
                    .bh-thumbs-wrap { padding: 0 16px !important; }
                }
            `}</style>

            <div className="bh">

                {/* ━━━ HEADER ━━━ */}
                <div className="bh-header">
                    <div className="bh-eyebrow">Beach &amp; Homestay</div>
                    <h1 className="bh-prop-name">{data.property_name}</h1>
                    <div className="bh-header-meta">
                        <div className="bh-location">
                            <PinIcon size={13} color="#8aabab" />
                            {data.property_location}
                        </div>
                        {data.status && <span className="bh-status-pill">{data.status}</span>}
                    </div>
                    <div className="bh-header-divider" />
                </div>

                {/* ━━━ GALLERY ━━━ */}
                <div className="bh-gallery">
                    <div className="bh-main-swiper">
                        <Swiper
                            modules={[Navigation, Pagination, Thumbs, Autoplay]}
                            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                            navigation={{ nextEl: '.bh-next', prevEl: '.bh-prev' }}
                            pagination={{ el: '.bh-pagination', clickable: true }}
                            autoplay={{ delay: 4500, disableOnInteraction: false }}
                            style={{ width: '100%', height: '100%' }}
                        >
                            {data.property_img.map((img: string, i: number) => (
                                <SwiperSlide key={i}>
                                    <img src={img} alt={`Property ${i + 1}`} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <button className="bh-prev">&#8249;</button>
                        <button className="bh-next">&#8250;</button>
                        <div className="bh-pagination" />
                        <div className="bh-counter">1 / {data.property_img.length}</div>
                    </div>

                    {/* Thumbnail strip */}
                    <div className="bh-thumbs-wrap">
                        <Swiper
                            modules={[FreeMode, Navigation, Thumbs]}
                            onSwiper={setThumbsSwiper}
                            spaceBetween={8}
                            freeMode
                            watchSlidesProgress
                            navigation={{ nextEl: '.bh-thumb-next', prevEl: '.bh-thumb-prev' }}
                            breakpoints={{ 320: { slidesPerView: 4 }, 640: { slidesPerView: 5 }, 900: { slidesPerView: 7 } }}
                            className="bh-thumbs-swiper"
                        >
                            {data.property_img.map((img: string, i: number) => (
                                <SwiperSlide key={i}>
                                    <img src={img} alt={`Thumb ${i + 1}`} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <button className="bh-thumb-prev">&#8249;</button>
                        <button className="bh-thumb-next">&#8250;</button>
                    </div>
                </div>

                {/* ━━━ TABS ━━━ */}
                <div className="bh-tabs-outer">
                    <div className="bh-tabs-inner">
                        {tabs.map(t => (
                            <button
                                key={t.key}
                                className={`bh-tab ${activeTab === t.key ? 'active' : ''}`}
                                onClick={() => scrollTo(t.ref, t.key)}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ━━━ CONTENT ━━━ */}
                <div className="bh-content">

                    {/* ── About ── */}
                    <div ref={aboutRef}>
                        <div className="bh-section-head">
                            <span className="bh-section-tag">Overview</span>
                            <h2 className="bh-section-title">About this property</h2>
                            <div className="bh-section-line" />
                        </div>
                        <div className="bh-desc-card">
                            <p className="bh-desc-text">{data.property_description}</p>
                        </div>
                    </div>

                    {/* ── Amenities ── */}
                    <div ref={amenitiesRef}>
                        <div className="bh-section-head">
                            <span className="bh-section-tag">Facilities</span>
                            <h2 className="bh-section-title">Amenities</h2>
                            <div className="bh-section-line" />
                        </div>
                        <div className="bh-amenities-card">
                            <div className="bh-amenities-grid">
                                {data.property_amenities?.map((a: any, i: number) => (
                                    <div key={i} className="bh-amenity-cell">
                                        <div className="bh-a-icon">{renderIcon(a.amenities_icon)}</div>
                                        <span>{a.amenities_type}</span>
                                    </div>
                                ))}
                                {data.property_services?.map((s: string, i: number) => (
                                    <div key={`s${i}`} className="bh-amenity-cell">
                                        <div className="bh-a-check"><FaCheck /></div>
                                        <span>{s}</span>
                                    </div>
                                ))}
                                {data.property_details?.map((d: any, i: number) => (
                                    <div key={`d${i}`} className="bh-amenity-cell">
                                        <div className="bh-a-check"><FaCheck /></div>
                                        <span>{d.type}</span>
                                    </div>
                                ))}
                                {data.property_aditional_details?.map((d: any, i: number) => (
                                    <div key={`ad${i}`} className="bh-amenity-cell">
                                        <div className="bh-a-check"><FaCheck /></div>
                                        <span>{d.type}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── Nearby ── */}
                    {data.property_nearby?.length > 0 && (
                        <div ref={nearbyRef}>
                            <div className="bh-section-head">
                                <span className="bh-section-tag">Explore</span>
                                <h2 className="bh-section-title">Nearby Places</h2>
                                <div className="bh-section-line" />
                            </div>
                            <div className="bh-nearby-card">
                                <div className="bh-nearby-grid">
                                    {data.property_nearby.map((place: string, i: number) => (
                                        <div key={i} className="bh-nearby-item">
                                            <div className="bh-nearby-dot" />
                                            <span>{place}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── Location / Map ── */}
                    <div ref={locationRef}>
                        <div className="bh-section-head">
                            <span className="bh-section-tag">Find Us</span>
                            <h2 className="bh-section-title">Hotel Location</h2>
                            <div className="bh-section-line" />
                        </div>
                        <div className="bh-map-card">
                            <div className="bh-map-header">
                                <PinIcon size={14} color="#02b3b8" />
                                {data.property_location}
                            </div>
                            <iframe
                                src={data.mapSrc}
                                className="bh-map-frame"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Property Location"
                            />
                        </div>
                    </div>

                    {/* ── Address ── */}
                    {data.property_address?.length > 0 && (
                        <div>
                            <div className="bh-section-head">
                                <span className="bh-section-tag">Where</span>
                                <h2 className="bh-section-title">Address</h2>
                                <div className="bh-section-line" />
                            </div>
                            <div className="bh-address-grid">
                                {data.property_address.map((a: any, i: number) => (
                                    <div key={i} className="bh-address-card">
                                        <div className="bh-address-type">{a.type}</div>
                                        <div className="bh-address-value">{a.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* ── Contact ── */}
                    {data.property_contact?.length > 0 && (
                        <div>
                            <div className="bh-section-head">
                                <span className="bh-section-tag">Reach Us</span>
                                <h2 className="bh-section-title">Get in Touch</h2>
                                <div className="bh-section-line" />
                            </div>
                            <div className="bh-contact-grid">
                                {data.property_contact.map((c: any, i: number) => {
                                    const isEmail = c.type.toLowerCase() === 'email';
                                    return (
                                        <a
                                            key={i}
                                            href={isEmail ? `mailto:${c.value}` : `tel:${c.value}`}
                                            className="bh-contact-card"
                                        >
                                            <div className="bh-contact-icon">
                                                {isEmail ? <FaEnvelope /> : <FaPhone />}
                                            </div>
                                            <div>
                                                <div className="bh-contact-label">{c.type}</div>
                                                <div className="bh-contact-val">{c.value}</div>
                                            </div>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                </div>{/* end .bh-content */}

                {/* ━━━ STICKY BAR ━━━ */}
                <div className="bh-sticky">
                    <div>
                        <div className="bh-sticky-name">{data.property_name}</div>
                        <div className="bh-sticky-loc">
                            <PinIcon size={11} color="#8aabab" />
                            {data.property_location}
                        </div>
                    </div>
                    <div className="bh-sticky-right">
                        {data.status && <span className="bh-avail-badge">{data.status}</span>}
                        <a href={data.property_bookNow} className="bh-book-btn">Book Now</a>
                    </div>
                </div>

            </div>
        </>
    );
};

export default PropertyDetails;