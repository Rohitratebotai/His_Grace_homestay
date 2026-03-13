import img1 from '../../../assets//aerovilla_images/img_1.png'
import img2 from '../../../assets/palmview_images/1.png'
import img3 from '../../../assets/aerovilla_images/img_4.png'
import img4 from '../../../assets/aerovilla_images/img_2.png'

interface Room {
    title: string,
    thumbnail: string,
    description: string,
}

const ExclusiveService_Card = () => {
    //  Card Data 
    const data: Room[] = [
        {
            title: "Aerovilla: Luxury Stay in Delhi",
            thumbnail: img1,
            description: "Experience unparalleled luxury and comfort at His Grace Holiday Home, located in the heart of Delhi."
        },
        {
            title: "Palmview: Tranquility in Delhi",
            thumbnail: img2,
            description: "Discover the serene charm of Palmview by JMD Group, offering a peaceful retreat in bustling Delhi."
        },
        {
            title: "Aerovilla: Start Your Day Right",
            thumbnail: img3,
            description: "Begin your mornings at Aerovilla in Delhi with a perfect cup of coffee, setting the tone for an inspiring day."
        },
        {
            title: "Aerovilla: Celebrate in Style",
            thumbnail: img4,
            description: "Host unforgettable celebrations at Aerovilla in Delhi, where every detail is crafted to perfection."
        },
    ];

    return (
        <section>
            <div className='h-full w-full'>
                {/* mapping Card  */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-6 '>
                    {data?.map((item) => {
                        return (
                            <div
                                key={item.title}
                                className="group relative h-[50vh] md:h-[65vh] w-full mb-3  rounded-lg overflow-hidden"
                            >
                                <img
                                    className="object-cover h-4/6 w-full  rounded-lg "
                                    src={item.thumbnail}
                                    alt="BackgroundImage"
                                />
                                <div className="h-2/6 flex flex-col justify-start items-center gap-1 text-center px-5 py-4">
                                    <p className="text-base font-light lg:text-xl ">{item.description}</p>
                                </div>
                                <span className="cursor-pointer text-xl md:text-2xl font-bold absolute inset-0 flex justify-center items-center text-white  text-center group-hover:-top-20 transform duration-200 px-4 py-[6px]">
                                    {item.title}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default ExclusiveService_Card;
