import CommonBanner from "../../components/commonComponents/banner/CommonBanner";
import img2 from "../../assets/about_images/mattubeach2.webp";
import img1 from "../../assets/about_images/kapubeach.jpeg";
import Parallax from "../../components/commonComponents/parallax/Parallax";
import NearByPlaces from "../../components/aboutpage_component/nearbyplaces/NearByPlaces";

const AMENITIES = [
    { icon: '📶', label: 'Free WiFi' },
    { icon: '🛏️', label: 'Cosy Rooms' },
    { icon: '🅿️', label: 'Ample Parking' },
    { icon: '💧', label: '24 / 7 Water' },
    { icon: '⚡', label: 'Power Backup' },
    { icon: '🌿', label: 'Peaceful Setting' },
];

const STATS = [
    { number: '11+', label: 'Nearby', sub: 'Attractions' },
    { number: '24/7', label: 'Guest', sub: 'Support' },
    { number: '100%', label: 'Clean &', sub: 'Hygienic' },
];

const About = () => {
    return (
        <section>

            {/* Banner */}
            <CommonBanner image={img2} PageName={'About Us'} />

            {/* About Content */}
            <div className="tracking-wide py-20 px-8 lg:px-32 flex flex-col gap-12">

                {/* Header */}
                <div className="flex flex-col gap-3">
                    <p className="text-xs uppercase tracking-[0.22em] text-primary font-semibold">
                        Our Story
                    </p>
                    <h2 className="text-4xl sm:text-5xl font-light text-stone-900 leading-tight">
                        Welcome to{' '}
                        <span className="font-semibold italic text-primary">His Grace</span>
                        <br className="hidden sm:block" /> Holiday Home
                    </h2>
                    <p className="text-stone-400 text-sm mt-1">
                        D'souza Compound, Garadimajalu Post — Udupi, Karnataka
                    </p>
                </div>

                {/* Two-column content grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Left — prose */}
                    <div className="flex flex-col gap-6 text-stone-600 text-base leading-relaxed">
                        <p>
                            Nestled in the serene neighbourhood of Garadimajalu, Udupi, His Grace Holiday Home
                            is a haven of calm just moments from Karnataka's iconic coastline. Surrounded by
                            lush greenery and a tranquil atmosphere, we offer a genuine home-away-from-home for
                            every traveller who walks through our doors.
                        </p>
                        <p>
                            Whether you're on a family holiday, a spiritual journey to Udupi's ancient temples,
                            or simply soaking in the scenic beauty of coastal Karnataka — our thoughtfully
                            designed rooms welcome you with clean interiors, comfortable bedding, and a warm
                            ambiance crafted for restful stays.
                        </p>
                        <p>
                            From quick weekend escapes to extended retreats, every detail here is arranged with
                            your ease in mind. We believe the best hospitality is quiet, attentive, and
                            unhurried — and that's exactly what we offer.
                        </p>

                        {/* Quote accent */}
                        <blockquote className="border-l-4 border-primary pl-5 py-1 mt-2">
                            <p className="text-stone-700 italic text-[15px] leading-relaxed">
                                "Where comfort, peace, and personalized care come together to create a
                                memorable stay for every guest."
                            </p>
                        </blockquote>
                    </div>

                    {/* Right — amenities + stats */}
                    <div className="flex flex-col gap-8">

                        {/* Amenities grid */}
                        <div>
                            <p className="text-xs uppercase tracking-widest text-stone-400 font-semibold mb-4">
                                What We Offer
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {AMENITIES.map(({ icon, label }) => (
                                    <div
                                        key={label}
                                        className="flex items-center gap-3 bg-stone-50 border border-stone-100 rounded-xl px-4 py-3"
                                    >
                                        <span className="text-lg leading-none">{icon}</span>
                                        <span className="text-sm font-medium text-stone-700">{label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Stats row */}
                        <div className="grid grid-cols-3 gap-4">
                            {STATS.map(({ number, label, sub }) => (
                                <div
                                    key={number}
                                    className="flex flex-col items-center text-center bg-primary/5 rounded-2xl py-5 px-2 border border-primary/10"
                                >
                                    <span className="text-2xl font-semibold text-primary">{number}</span>
                                    <span className="text-xs text-stone-500 mt-1 leading-tight">
                                        {label}<br />{sub}
                                    </span>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>

            {/* Parallax */}
            <Parallax
                image={img1}
                title={'His Grace Holiday Home – Your Comfortable Stay in Malpe, Udupi'}
                description={
                    'Malpe Udupi, located near the beautiful coastal town of Udupi in Karnataka, offers a peaceful and refreshing environment for travelers. His Grace Holiday Home provides a comfortable and relaxing stay surrounded by calm neighborhoods and natural beauty, making it an ideal place for families, pilgrims, and visitors exploring the charm of coastal Karnataka.'
                }
            />

            {/* Nearby Places */}
            <NearByPlaces />

        </section>
    );
};

export default About;