import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import '../../../App.css';
// import Homepage_form from '../homepage_form/Homepage_form';
import imgf1 from '../../../assets/HIS GRACE BEACH AVENUE/img_19.jpg'
import imgf2 from '../../../assets/HIS GRACE PREMIUM HOMESTAY/img_1.jpg';
import imgf3 from '../../../assets/HIS GRACE BEACH AVENUE/img_10.jpg';
import imgf4 from '../../../assets/HIS GRACE BEACH MANSION/img_20.jpg';
import imgf5 from '../../../assets/HIS GRACE HOLIDAY HOME/HOLIDAY HOME - 1/img_2.jpg';
import imgf6 from '../../../assets/HIS GRACE HOLIDAY HOME/HOLIDAY HOME - 2/img_4.jpg';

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
    ];

    const MobileImages = [
        { id: 1, src: imgf1, alt: 'Mobile Image 1' },
        { id: 2, src: imgf2, alt: 'Mobile Image 2' },
        { id: 3, src: imgf3, alt: 'Mobile Image 3' },
        { id: 4, src: imgf4, alt: 'Mobile Image 4' },
    ];


    useEffect(() => {

        const handleResize = () => {
            if (window.innerWidth <= 768) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        }
        handleResize(); // Initial check

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };

    }, [])

    return (
        <section className="relative text-black w-full flex justify-center items-center">
            <div className='mt-[3.3rem] sm:mt-0 h-[58vh] md:h-[100vh] w-full'>
                <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                    spaceBetween={10}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    loop={true}
                    pagination={{ clickable: true }}
                    className="
                    relative
                    pb-12
                    [&_.swiper-pagination]:bottom-2
                    [&_.swiper-pagination]:relative
                    [&_.swiper-pagination]:mt-3 "
                >
                    {(scrolled ? MobileImages : images).map((image) => (
                        <SwiperSlide key={image.id}>
                            <div className="h-[58vh]  md:h-[100vh] w-full">
                                <img src={image.src} alt={image.alt} className="object-cover md:object-cover object-center w-full  md:w-full h-[58vh] md:h-full " />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Overlay Form */}
            {/* <div className='z-20 absolute mt-10 inset-0 w-full h-[88vh]  md:h-full bg-black bg-opacity-50 flex items-center justify-center'>
                <div className='flex flex-col items-center gap-5 text-center tracking-wide capitalize'>
                    <p className='text-3xl hidden md:block font-medium text-[#fff] '>Your Dream Escape Awaits</p>
                    <div>
                        <Homepage_form />
                    </div>
                </div>
            </div> */}
        </section>
    );
};

export default Slider;