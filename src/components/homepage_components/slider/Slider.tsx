import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import logo from '../../../assets/white_logo-removebg-preview.png'
import '../../../App.css';
import imgf1 from '../../../assets/HIS GRACE HOLIDAY HOME/HOLIDAY HOME - 1/img_2.jpg'
import imgf2 from '../../../assets/HIS GRACE HOLIDAY HOME/HOLIDAY HOME - 2/img_1.jpg';
import imgf3 from '../../../assets/HIS GRACE PREMIUM HOMESTAY/img_1.jpg';
import imgf4 from '../../../assets/HIS GRACE BEACH AVENUE/img_19.jpg';
import imgf5 from '../../../assets/HIS GRACE BEACH HOUSES/img_2.jpg';
import imgf6 from '../../../assets/HIS GRACE BEACH HOUSES/img_18.jpg';
import imgf7 from '../../../assets/HIS GRACE BEACH HOUSES/img_22.jpg';

import { useEffect, useState } from 'react';

const Slider = () => {
    const [scrolled, setScrolled] = useState(false);

    const images = [
        { id: 1, src: imgf1, alt: 'Featured Image 1' },
        { id: 2, src: imgf2, alt: 'Featured Image 2' },
        { id: 3, src: imgf3, alt: 'Featured Image 3' },
        { id: 4, src: imgf4, alt: 'Featured Image 4' },
        { id: 5, src: imgf5, alt: 'Featured Image 5' },
        { id: 6, src: imgf6, alt: 'Featured Image 6' },
        { id: 7, src: imgf7, alt: 'Featured Image 7' },
    ];

    const MobileImages = [
        { id: 1, src: imgf1, alt: 'Mobile Image 1' },
        { id: 2, src: imgf2, alt: 'Mobile Image 2' },
        { id: 3, src: imgf3, alt: 'Mobile Image 3' },
        { id: 4, src: imgf4, alt: 'Mobile Image 4' },
        { id: 5, src: imgf5, alt: 'Mobile Image 5' },
        { id: 6, src: imgf6, alt: 'Mobile Image 6' },
        { id: 7, src: imgf7, alt: 'Mobile Image 7' },
    ];

    useEffect(() => {
        const handleResize = () => {
            setScrolled(window.innerWidth <= 768);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section className="relative text-black w-full flex justify-center items-center">

            {/* Swiper */}
            <div className='mt-[3.3rem] sm:mt-0 h-[70vh] md:h-[100vh] w-full'>
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                    spaceBetween={10}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    loop={true}
                    pagination={{ clickable: true }}
                    className="
                        relative pb-12
                        [&_.swiper-pagination]:bottom-2
                        [&_.swiper-pagination]:relative
                        [&_.swiper-pagination]:mt-3
                    "
                >
                    {(scrolled ? MobileImages : images).map((image) => (
                        <SwiperSlide key={image.id}>
                            <div className="h-[70vh] md:h-[100vh] w-full">
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="object-cover object-center w-full h-[70vh] md:h-full"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Overlay — dark gradient so text is always readable */}
            <div
                className='z-20 absolute top-10 inset-0 w-full h-[72.2vh] md:h-[94%]'
                style={{
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.35) 100%)',
                }}
            />

            {/* Content — sits above the overlay */}
            <div className='z-30 absolute inset-0 w-full h-[72.2vh] md:h-[94%] flex items-center justify-center mt-10'>
                <div className='flex flex-col items-center gap-4 text-center px-6'>

                    {/* Logo */}
                    <div className='hidden md:block mb-1'>
                        <img
                            src={logo}
                            alt='His Grace Holiday Home Logo'
                            className='h-16 w-auto object-contain drop-shadow-lg'
                        />
                    </div>

                    {/* Property Name */}
                    <h1
                        className='text-4xl md:text-6xl font-bold text-white leading-tight tracking-wide'
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            textShadow: '0 2px 20px rgba(0,0,0,0.8)',
                        }}
                    >
                        His Grace{' '}
                        <span
                            className='italic font-normal text-white leading-tight tracking-wide'

                        >
                            Holiday Home
                        </span>
                    </h1>

                    {/* Divider */}
                    <div className='flex items-center gap-3 w-full max-w-xs'>
                        <div className='flex-1 h-px' style={{ background: 'rgba(2,179,184,0.6)' }} />
                        <svg className='w-3.5 h-3.5' fill='#02b3b8' viewBox='0 0 20 20'>
                            <path d='M10 2a8 8 0 100 16A8 8 0 0010 2zm0 2a6 6 0 110 12A6 6 0 0110 4z' />
                        </svg>
                        <div className='flex-1 h-px' style={{ background: 'rgba(2,179,184,0.6)' }} />
                    </div>

                    {/* Tagline */}
                    <p
                        className='text-sm md:text-base font-light uppercase'
                        style={{
                            color: '#fff',
                            letterSpacing: '0.25em',
                            textShadow: '0 1px 8px rgba(0,0,0,0.8)',
                        }}
                    >
                        Your Dream Escape Awaits
                    </p>

                    {/* Description */}
                    <p
                        className='text-sm md:text-base text-white max-w-md leading-relaxed font-light'
                        style={{ textShadow: '0 1px 8px rgba(0,0,0,0.9)' }}
                    >
                        A serene retreat nestled in the heart of coastal Karnataka —<br className='hidden md:block' />
                        where tranquility meets warm hospitality.
                    </p>

                    {/* Address pill */}
                    <div
                        className='flex items-center gap-2 text-sm tracking-wide mt-1 px-4 py-1.5 rounded-full border'
                        style={{
                            color: '#02b3b8',
                            borderColor: 'rgba(2,179,184,0.5)',
                            background: 'rgba(0,0,0,0.4)',
                            backdropFilter: 'blur(6px)',
                            textShadow: 'none',
                        }}
                    >
                        <svg className='w-4 h-4 flex-shrink-0' fill='#02b3b8' viewBox='0 0 20 20'>
                            <path fillRule='evenodd' d='M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z' clipRule='evenodd' />
                        </svg>
                        <span>Udupi, Karnataka 576106</span>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Slider;