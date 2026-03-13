import CommonBanner from "../../components/commonComponents/banner/CommonBanner";
import img2 from "../../assets/NearByplaces/Airport.jpg";
import img1 from "../../assets/NearByplaces/Qutub-Minar-Delhi.jpg";
import Parallax from "../../components/commonComponents/parallax/Parallax";
import NearByPlaces from "../../components/aboutpage_component/nearbyplaces/NearByPlaces";

const About = () => {
    return (
        <section>
            <div>
                <CommonBanner image={img2} PageName={'About Us'} />
            </div>
            <div className="tracking-wide py-20 px-8 lg:px-32 flex flex-col gap-8 text-justify">
                {/* Title */}
                <div>
                    <span className="text-4xl font-medium">
                        Welcome to His Grace Holiday Home in Kodavoor
                    </span>
                </div>

                {/* Description */}
                <div className="text-base font-thin flex flex-col gap-6 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-8 max-w-7xl mx-auto">
                    <p className="text-gray-700 text-justify">
                        Located at D'souza Compound, Garadimajalu Post in the peaceful area of Kodavoor, Karnataka, His Grace Holiday Home offers a comfortable and relaxing stay near the beautiful coastal town of Udupi. Surrounded by greenery and a calm neighborhood, our property provides a perfect escape for travelers seeking peace, comfort, and convenience.
                    </p>

                    <p className="text-gray-700 text-justify">
                        Whether you are visiting for a family vacation, a spiritual trip to nearby temples, or simply exploring the scenic beauty of coastal Karnataka, His Grace Holiday Home provides a welcoming environment where guests can unwind and feel at home. Our rooms are thoughtfully designed with clean interiors, comfortable bedding, and a warm ambiance to ensure a pleasant stay.
                    </p>

                    <p className="text-gray-700 text-justify">
                        We prioritize your convenience with facilities such as free WiFi, comfortable rooms, ample parking space, 24/7 water supply, and reliable power backup. Every detail is arranged to make your stay smooth and enjoyable, whether you are staying for a short visit or an extended holiday.
                    </p>

                    <p className="text-gray-700 text-justify">
                        Experience genuine hospitality at His Grace Holiday Home in Kodavoor — where comfort, peace, and personalized care come together to create a memorable stay for every guest.
                    </p>
                </div>
            </div>

            {/* Parallax */}
            <div>
                <Parallax
                    image={img1}
                    title={'His Grace Holiday Home – Your Comfortable Stay in Kodavoor'}
                    description={
                        'Kodavoor, located near the beautiful coastal town of Udupi in Karnataka, offers a peaceful and refreshing environment for travelers. His Grace Holiday Home provides a comfortable and relaxing stay surrounded by calm neighborhoods and natural beauty, making it an ideal place for families, pilgrims, and visitors exploring the charm of coastal Karnataka.'
                    }
                />
            </div>
            {/* Nearby Places */}
            <div>
                <NearByPlaces />
            </div>
        </section>
    );
};

export default About;
