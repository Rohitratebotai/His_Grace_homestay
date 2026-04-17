import { useNavigate } from "react-router-dom";
import { propertyData } from "../../../data";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
// import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const Homepage_Properties = () => {
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState<any[]>([]);
    const param = useParams();

    useEffect(() => {
        const data = propertyData.filter(
            (item) => item.category_type.toLowerCase() == param.slug
        );
        setSelectedCategory(data[0].properties);
    }, [param.slug, propertyData]);

    const handleNavigate = (id: string) => {
        navigate(`/property_details/${id}`);
    };

    return (
        <>
            <style>{`
                /* ── PAGINATION ── */
                .hp-pagination {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 0;
                    margin-top: 40px;
                }
                .hp-pagination .swiper-pagination-bullet {
                    width: 36px;
                    height: 2px;
                    border-radius: 0;
                    background: #cce8e8;
                    opacity: 1;
                    transition: all 0.3s ease;
                }
                .hp-pagination .swiper-pagination-bullet-active {
                    background: #02b3b8;
                    width: 56px;
                }

                /* ── CARD ── */
                .hp-card {
                    background: #fff;
                    border-radius: 18px;
                    overflow: hidden;
                    height: 100%;
                    border: 1px solid #e2eeee;
                    transition: transform 0.28s ease, box-shadow 0.28s ease;
                    display: flex;
                    flex-direction: column;
                }
                .hp-card:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 24px 56px rgba(2, 100, 104, 0.13);
                }

                /* ── CARD IMAGE AREA ── */
                .hp-img-wrap {
                    position: relative;
                    height: 260px;
                    overflow: hidden;
                }
                .hp-img-wrap .swiper,
                .hp-img-wrap .swiper-wrapper,
                .hp-img-wrap .swiper-slide {
                    height: 100% !important;
                }
                .hp-img-wrap img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    display: block;
                    transition: transform 0.5s ease;
                }
                .hp-card:hover .hp-img-wrap img {
                    transform: scale(1.04);
                }

                /* image gradient overlay */
                .hp-img-overlay {
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(to top, rgba(10,38,38,0.5) 0%, transparent 50%);
                    pointer-events: none;
                    z-index: 2;
                }

                /* inner swiper arrows */
                .hp-inner-prev, .hp-inner-next {
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    z-index: 10;
                    width: 32px; height: 32px;
                    border-radius: 50%;
                    background: rgba(255,255,255,0.2);
                    backdrop-filter: blur(6px);
                    -webkit-backdrop-filter: blur(6px);
                    border: 1px solid rgba(255,255,255,0.3);
                    color: #fff;
                    display: flex; align-items: center; justify-content: center;
                    cursor: pointer;
                    font-size: 16px;
                    opacity: 0;
                    transition: opacity 0.2s, background 0.2s;
                }
                .hp-img-wrap:hover .hp-inner-prev,
                .hp-img-wrap:hover .hp-inner-next { opacity: 1; }
                .hp-inner-prev { left: 10px; }
                .hp-inner-next { right: 10px; }
                .hp-inner-prev:hover,
                .hp-inner-next:hover { background: #02b3b8; border-color: #02b3b8; }

                /* status tag */
                .hp-tag {
                    position: absolute;
                    top: 14px; left: 14px;
                    z-index: 5;
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 9px;
                    font-weight: 600;
                    letter-spacing: 0.14em;
                    text-transform: uppercase;
                    background: rgba(2,179,184,0.9);
                    color: #fff;
                    padding: 4px 12px;
                    border-radius: 20px;
                    backdrop-filter: blur(4px);
                }

                /* image counter */
                .hp-img-count {
                    position: absolute;
                    bottom: 12px; right: 12px;
                    z-index: 5;
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 10px;
                    letter-spacing: 0.08em;
                    color: rgba(255,255,255,0.8);
                    background: rgba(0,0,0,0.3);
                    padding: 3px 10px;
                    border-radius: 14px;
                    backdrop-filter: blur(4px);
                }

                /* ── CARD BODY ── */
                .hp-card-body {
                    padding: 22px 24px 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                    flex: 1;
                }

                .hp-prop-name {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 22px;
                    font-weight: 500;
                    color: #1a2e2e;
                    line-height: 1.2;
                    letter-spacing: -0.01em;
                }

                .hp-location {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    font-size: 12px;
                    color: #8aabab;
                    font-family: 'DM Sans', sans-serif;
                    font-weight: 300;
                }

                /* divider */
                .hp-divider {
                    height: 1px;
                    background: linear-gradient(90deg, #e2eeee, transparent);
                }

                /* card footer */
                .hp-card-footer {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                }

                /* rating */
                .hp-rating {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                .hp-rating-num {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 18px;
                    font-weight: 500;
                    color: #1a2e2e;
                    line-height: 1;
                }
                .hp-stars { display: flex; align-items: center; gap: 1px; color: #02b3b8; font-size: 12px; }
                .hp-reviews { font-size: 11px; color: #aabcbc; font-family: 'DM Sans', sans-serif; }

                /* book button */
                .hp-book-btn {
                    font-family: 'Josefin Sans', sans-serif;
                    font-size: 10px;
                    font-weight: 600;
                    letter-spacing: 0.14em;
                    text-transform: uppercase;
                    background: transparent;
                    color: #02b3b8;
                    border: 1.5px solid #02b3b8;
                    padding: 9px 22px;
                    border-radius: 30px;
                    text-decoration: none;
                    display: inline-block;
                    transition: all 0.22s;
                    white-space: nowrap;
                    cursor: pointer;
                }
                .hp-book-btn:hover {
                    background: #02b3b8;
                    color: #fff;
                    box-shadow: 0 4px 16px rgba(2,179,184,0.28);
                }

                /* ── OUTER NAV ARROWS ── */
                .hp-nav-btn {
                    width: 44px; height: 44px;
                    border-radius: 50%;
                    border: 1.5px solid #b8e9ea;
                    background: #fff;
                    color: #02b3b8;
                    display: flex; align-items: center; justify-content: center;
                    cursor: pointer;
                    transition: all 0.22s;
                    flex-shrink: 0;
                }
                .hp-nav-btn:hover {
                    background: #02b3b8;
                    color: #fff;
                    border-color: #02b3b8;
                    box-shadow: 0 4px 16px rgba(2,179,184,0.28);
                }

                @media (max-width: 640px) {
                    .hp-img-wrap { height: 210px !important; }
                    .hp-card-body { padding: 18px 18px 20px !important; }
                    .hp-prop-name { font-size: 19px !important; }
                }
            `}</style>

            <section style={{
                background: 'linear-gradient(180deg, #faf8f4 0%, #f0fdfd 100%)',
                padding: '130px 40px 60px',
            }}>
                <div style={{ maxWidth: 1200, margin: '0 auto' }}>

                    {/* ── HEADER ROW ── */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
                        <div>
                            {/* eyebrow */}
                            <div style={{
                                fontFamily: "'Josefin Sans', sans-serif",
                                fontSize: 11, fontWeight: 600,
                                letterSpacing: '0.2em', textTransform: 'uppercase',
                                color: '#02b3b8', marginBottom: 10,
                                display: 'flex', alignItems: 'center', gap: 8,
                            }}>
                                <span style={{ display: 'inline-block', width: 28, height: 1, background: '#02b3b8' }} />
                                Curated Stays
                            </div>
                            <h2 style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: 42, fontWeight: 500,
                                color: '#1a2e2e', lineHeight: 1.1,
                                letterSpacing: '-0.01em',
                            }}>
                                Our Properties
                            </h2>
                        </div>

                        {/* nav arrows */}
                        <div style={{ display: 'flex', gap: 10 }}>
                            <button className="hp-nav-btn hotel-slider-prev" aria-label="Previous">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button className="hp-nav-btn hotel-slider-next" aria-label="Next">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* ── PROPERTIES SWIPER ── */}
                    <Swiper
                        modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                        spaceBetween={24}
                        slidesPerView={1}
                        autoplay={{ delay: 3500, pauseOnMouseEnter: true, disableOnInteraction: false }}
                        navigation={{ nextEl: '.hotel-slider-next', prevEl: '.hotel-slider-prev' }}
                        loop={true}
                        pagination={{ el: '.hp-pagination', clickable: true }}
                        breakpoints={{
                            640: { slidesPerView: 1, spaceBetween: 20 },
                            768: { slidesPerView: 2, spaceBetween: 24 },
                            1024: { slidesPerView: 2.5, spaceBetween: 28 },
                        }}
                        className="w-full"
                    >
                        {selectedCategory.map((property) => (
                            <SwiperSlide key={property.id} style={{ height: 'auto' }}>
                                <div className="hp-card">

                                    {/* ── IMAGE AREA ── */}
                                    <div className="hp-img-wrap">
                                        <Swiper
                                            modules={[Navigation, Scrollbar, A11y]}
                                            spaceBetween={0}
                                            navigation={{
                                                nextEl: `.hp-inner-next-${property.id}`,
                                                prevEl: `.hp-inner-prev-${property.id}`,
                                            }}
                                            loop={true}
                                            style={{ width: '100%', height: '100%' }}
                                        >
                                            {property.property_img.map((image: string, index: number) => (
                                                <SwiperSlide key={index}>
                                                    <div
                                                        onClick={() => handleNavigate(property.id)}
                                                        style={{ width: '100%', height: '100%', cursor: 'pointer' }}
                                                    >
                                                        <img
                                                            src={image}
                                                            alt={`${property.property_name} - ${index + 1}`}
                                                        />
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>

                                        {/* gradient overlay */}
                                        <div className="hp-img-overlay" />

                                        {/* status tag */}
                                        {property.status && (
                                            <div className="hp-tag">{property.status}</div>
                                        )}

                                        {/* image counter */}
                                        <div className="hp-img-count">
                                            {property.property_img.length} photos
                                        </div>

                                        {/* inner nav */}
                                        <button className={`hp-inner-prev hp-inner-prev-${property.id}`}>&#8249;</button>
                                        <button className={`hp-inner-next hp-inner-next-${property.id}`}>&#8250;</button>
                                    </div>

                                    {/* ── CARD BODY ── */}
                                    <div className="hp-card-body">
                                        <div>
                                            <h3 className="hp-prop-name">{property.property_name}</h3>
                                            {property.property_location && (
                                                <div className="hp-location" style={{ marginTop: 6 }}>
                                                    <svg width="11" height="11" viewBox="0 0 24 24" fill="#8aabab">
                                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                                    </svg>
                                                    {property.property_location}
                                                </div>
                                            )}
                                        </div>

                                        <div className="hp-divider" />

                                        {/* footer: rating + book btn */}
                                        <div className="hp-card-footer">
                                            {/* <div className="hp-rating">
                                                <span className="hp-rating-num">{property.property_rating}</span>
                                                <div className="hp-stars">
                                                    {Array.from({ length: 5 }).map((_, i) => {
                                                        const r = property.property_rating;
                                                        return (
                                                            <span key={i}>
                                                                {r >= 4.5 ? <FaStar /> :
                                                                    r >= i + 1 ? <FaStar /> :
                                                                        r >= i + 0.5 ? <FaStarHalfAlt /> :
                                                                            <FaRegStar style={{ color: '#cce8e8' }} />}
                                                            </span>
                                                        );
                                                    })}
                                                </div>
                                                <span className="hp-reviews">({property.property_reviews})</span>
                                            </div> */}

                                            <a
                                                href={property.property_bookNow}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="hp-book-btn"
                                            >
                                                Book Now
                                            </a>
                                        </div>
                                    </div>

                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* ── PAGINATION ── */}
                    <div className="hp-pagination" />

                </div>
            </section>
        </>
    );
};

export default Homepage_Properties;