import Parallax from "../../components/commonComponents/parallax/Parallax"
import Amenities from "../../components/homepage_components/amenities/Amenities"
import Homepage_LetUsGuide from "../../components/homepage_components/homepage_letusguide/Homepage_LetUsGuide"
import Homepage_Testimonial from "../../components/homepage_components/homepage_testimonial/Homepage_Testimonial"
import Homepage_WhyChoose from "../../components/homepage_components/homepage_whychoose/Homepage_WhyChoose"
import Slider from "../../components/homepage_components/slider/Slider"
import img from '../../assets/parallax.jpeg'
import Homepage_Categories from "../../components/homepage_components/homepage_categories/Homepage_Categories"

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
                    title={'His Grace Holiday Home – Your Comfortable Stay in Malpe, Udupi'}
                    description={
                        'Located in malpe near the beautiful coastal town of Udupi, Karnataka, His Grace Holiday Home offers a peaceful and comfortable retreat for travelers. Surrounded by a calm neighborhood and natural beauty, the property provides a relaxing stay for families, pilgrims, and visitors exploring the charm, temples, and beaches of coastal Karnataka.'
                    }
                />
            </div>
            <div className="">
                <Amenities />
            </div>
            <div className="">
                <Homepage_LetUsGuide />
            </div>
            {/* Actual content */}
            <div className="relative z-10">
                <Homepage_WhyChoose />
            </div>

            <div className="">
                <Homepage_Testimonial />
            </div>
        </section>
    )
}

export default Home