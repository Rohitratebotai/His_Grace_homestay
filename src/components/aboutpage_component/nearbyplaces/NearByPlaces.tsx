import img1 from '../../../assets/NearByplaces/Qutub-Minar-Delhi.jpg';
import img2 from '../../../assets/NearByplaces/JMD.jpg';
import img3 from '../../../assets/NearByplaces/rajiv_gandhi_park.jpg';
import img4 from '../../../assets/NearByplaces/Airport.jpg';

interface Place {
    title: string;
    thumbnail: string;
    description: string;
}

const NearByPlaces = () => {
    const data: Place[] = [
        {
            title: "Qutub Minar, Delhi",
            thumbnail: img1,
            description: "A UNESCO World Heritage Site, Qutub Minar is a towering symbol of Delhi's rich history and architectural brilliance.",
        },
        {
            title: "JMD Megapolis",
            thumbnail: img2,
            description: "A luxurious residential project offering modern amenities and a serene environment for a perfect lifestyle.",
        },
        {
            title: "Rajiv Gandhi Park",
            thumbnail: img3,
            description: "A peaceful green space ideal for relaxation, morning walks, and spending quality time with family.",
        },
        {
            title: "Airport",
            thumbnail: img4,
            description: "A bustling hub connecting the city to the world, offering state-of-the-art facilities for travelers.",
        },
    ];

    return (
        <section className='py-10 md:py-20'>
            <div className='h-full w-full py-10'>
                <div className='capitalize flex justify-center pb-16 px-4 sm:px-6 lg:px-10'>
                    <p className='slide-title border-b-2 border-primary text-center w-max py-2 text-2xl sm:text-3xl md:text-4xl text-primary'>
                        Nearby Places
                    </p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-6 lg:px-9'>
                    {data?.map((item) => (
                        <div key={item.title} className='relative h-[50vh] md:h-[60vh] w-full mb-3 border border-gray-300 rounded-lg overflow-hidden'>
                            {/* Image with Overlay */}
                            <div className="relative h-4/5 w-full">
                                <img className='object-cover h-full w-full' src={item.thumbnail} alt={item.title} />
                                <div className="absolute inset-0 bg-black bg-opacity-10"></div> {/* Dark overlay */}
                            </div>

                            {/* Text Content */}
                            <div className='absolute bottom-0 left-0 w-full pt-10 p-6 bg-gradient-to-t from-black via-black/80 to-transparent text-white'>
                                <p className='text-lg md:text-xl font-semibold'>{item.title}</p>
                                <p className='text-xs md:text-sm mt-1'>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NearByPlaces;
