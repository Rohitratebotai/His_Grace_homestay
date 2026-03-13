import Parallax from "../../components/commonComponents/parallax/Parallax"
import Amenities from "../../components/homepage_components/amenities/Amenities"
// import Homepage_ExclusiveService from "../../components/homepage_components/homepage_exclusiveservice/Homepage_ExclusiveService"
import Homepage_LetUsGuide from "../../components/homepage_components/homepage_letusguide/Homepage_LetUsGuide"
import Homepage_Testimonial from "../../components/homepage_components/homepage_testimonial/Homepage_Testimonial"
import Homepage_WhyChoose from "../../components/homepage_components/homepage_whychoose/Homepage_WhyChoose"
import Slider from "../../components/homepage_components/slider/Slider"
import img from '../../assets/NearByplaces/JMD.jpg'
import Homepage_Categories from "../../components/homepage_components/homepage_categories/Homepage_Categories"
// import bgImg from '../../assets/bg.jpg'

const Home = () => {
    // Slider Images
    return (
        <section className="relative font-roboto">
            <div className="w-full h-fit relative">
                <Slider />
            </div>
            <div>
                <Homepage_Categories />
            </div>
            <div>
                <Parallax
                    image={img}
                    title={'His Grace Holiday Home – Your Comfortable Stay in Kodavoor'}
                    description={
                        'Located in Kodavoor near the beautiful coastal town of Udupi, Karnataka, His Grace Holiday Home offers a peaceful and comfortable retreat for travelers. Surrounded by a calm neighborhood and natural beauty, the property provides a relaxing stay for families, pilgrims, and visitors exploring the charm, temples, and beaches of coastal Karnataka.'
                    }
                />
            </div>
            <div className="">
                <Amenities />
            </div>
            <div className="">
                <Homepage_LetUsGuide />
            </div>
            {/* <div
                className="relative bg-cover bg-center bg-no-repeat py-14 lg:py-28 px-4 lg:px-20 text-white"
                style={{ backgroundImage: `url(${bgImg})` }}
            >
                {/* Overlay */}
            {/* <div className="absolute inset-0 bg-black/40"></div>  */}

            {/* Actual content */}
            <div className="relative z-10">
                {/* <Homepage_ExclusiveService /> */}
                <Homepage_WhyChoose />
            </div>
            {/* </div> */}

            <div className="">
                <Homepage_Testimonial />
            </div>
        </section>
    )
}

export default Home