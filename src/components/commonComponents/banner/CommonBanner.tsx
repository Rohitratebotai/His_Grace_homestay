interface CommonBannerProps {
    image: string;
    PageName: string;
}

const CommonBanner: React.FC<CommonBannerProps> = ({ image, PageName }) => {
    return (
        <section className='relative h-[70vh] w-full'>
            <img className='h-full w-full object-cover' src={image} alt="Banner_Image" />
            
            <div className='absolute left-1/2 top-[70%] -translate-x-1/2 -translate-y-1/2'>
                <div className='text-white bg-[#bda26c] px-4 lg:px-8 py-3 rounded-md'>
                    <span className='text-xl md:text-3xl font-semibold tracking-wide'>
                        {PageName}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default CommonBanner;
