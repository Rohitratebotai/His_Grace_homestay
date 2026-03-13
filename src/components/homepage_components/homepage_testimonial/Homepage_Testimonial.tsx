import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Autoplay } from 'swiper/modules';
import { MdOutlineNavigateNext } from "react-icons/md";
import { GrFormPrevious } from "react-icons/gr";
import { FaQuoteLeft } from "react-icons/fa";
import Heading from '../../commonComponents/heading/Heading';

interface Review {
    review: string;
    clientName: string;
    clientImage?: string;
}

const Homepage_Testimonial = () => {
    const data: Review[] = [
        {
            review: "Small hotel but great place! Clean and comfortable. Mr. Narendra at reception was exceptionally helpful.",
            clientName: 'Nupur Singh',
        },
        {
            review: "Food was delicious and location convenient. Mr. Narendar at reception took great care of us during our stay.",
            clientName: 'SKul Shrestha',
        },
        {
            review: "The rooms and washrooms were hygienic, and the staff were very friendly. Highly recommend this place!",
            clientName: 'Rajesh Jha',
        },
        {
            review: "Amazing stay! The staff is very courteous and the hotel maintains excellent cleanliness.",
            clientName: 'Ananya Roy',
        },
        {
            review: "Great location, comfortable rooms, and delicious food. Highly appreciated the service from the reception team.",
            clientName: 'Rohit Mehta',
        }
    ];

    return (
        <div className="w-full py-12 bg-gray-50">
            <div className="text-center mb-10">
                <Heading title="Hear What Our Happy Guests Are Saying" />
            </div>

            <div className="relative w-full px-6 lg:px-12">
                <Swiper
                    modules={[Navigation, Pagination, A11y, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true} // Loop continuously
                    navigation={{
                        nextEl: '.NextElement',
                        prevEl: '.PrevElement',
                    }}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        640: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="w-full"
                >
                    {data.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="h-full bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-4 relative transition-transform duration-500 hover:-translate-y-2 hover:shadow-2xl">
                                <span className="text-primary text-3xl">
                                    <FaQuoteLeft />
                                </span>
                                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                                    {item.review}
                                </p>
                                <div className="mt-auto pt-4 border-t border-gray-200 flex items-center gap-3">
                                    {item.clientImage && (
                                        <img
                                            src={item.clientImage}
                                            alt={item.clientName}
                                            className="w-10 h-10 rounded-full object-cover"
                                        />
                                    )}
                                    <p className="font-semibold text-gray-900 text-base">{item.clientName}</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Navigation buttons */}
                <div className="absolute top-1/2 left-0 right-0 z-20 flex justify-between items-center px-2 md:px-5 transform -translate-y-1/2">
                    <div className="PrevElement flex justify-center items-center h-10 w-10 md:h-12 md:w-12 bg-white rounded-full shadow-md text-black cursor-pointer hover:bg-primary hover:text-white transition-all duration-300">
                        <GrFormPrevious size={24} />
                    </div>
                    <div className="NextElement flex justify-center items-center h-10 w-10 md:h-12 md:w-12 bg-white rounded-full shadow-md text-black cursor-pointer hover:bg-primary hover:text-white transition-all duration-300">
                        <MdOutlineNavigateNext size={24} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Homepage_Testimonial;
