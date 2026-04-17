import squareImg from '../../../assets/HIS GRACE HOLIDAY HOME/HOLIDAY HOME - 1/img_1.jpg';
import img1 from '../../../assets/HIS GRACE HOLIDAY HOME/HOLIDAY HOME - 2/img_2.jpg';
import { MdOutlineDone } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import img2 from '../../../assets/HIS GRACE BEACH AVENUE/img_3.jpg';
import img3 from '../../../assets/HIS GRACE BEACH HOUSES/img_17.jpg'
import img4 from '../../../assets/HIS GRACE BEACH HOUSES/img_18.jpg';
import img5 from '../../../assets/HIS GRACE BEACH HOUSES/img_22.jpg';

interface FeatureData {
    images: string[];
    title: string;
    description: string;
    features: { title: string; description: string }[];
}

const Homepage_WhyChoose = () => {

    const featureData: FeatureData = {
        images: [squareImg, img1, img2, img3, img4, img5],
        title: "Why Choose His Grace Home &  Beach Stays in Udupi",
        description:
            "Our Property is Located in a Peaceful Area.,  a Village Vibe which is Not Far from Main City which is Known as Temple Town and Malpe Beach & World Famous St.Mary's Island with Basaltic Rock formations & Crystal Clear Waters is Very Near Our Stays.",
        features: [
            {
                title: "Prime Location in Udupi",
                description:
                    "Our properties are strategically located in key areas of Udupi, ensuring easy access to business hubs, tourist attractions, and transport facilities."
            },
            {
                title: "Comfortable & Hygienic Stay",
                description:
                    "Our rooms are thoughtfully designed, well-maintained, and cleaned regularly to ensure a safe, relaxing, and pleasant experience."
            },
            {
                title: "Peaceful Coastal Ambience",
                description:
                    "Enjoy a calm and refreshing environment away from city noise, surrounded by the natural beauty of Udupi’s coastline."
            },
            {
                title: "Modern Amenities",
                description:
                    "Stay connected and comfortable with essential amenities including free WiFi, air-conditioned rooms, and convenient in-room facilities."
            },
            {
                title: "Warm & Personalized Hospitality",
                description:
                    "We take pride in offering friendly service and personalized care to make your stay truly memorable."
            }
        ]
    };

    return (
        <>
            <style>{`

/* SWIPER */
.wc-swiper{
width:100%;
height:100%;
border-radius:20px;
overflow:hidden;
}

.wc-swiper .swiper-pagination-bullet{
background:rgba(255,255,255,0.5);
opacity:1;
width:7px;
height:7px;
}

.wc-swiper .swiper-pagination-bullet-active{
background:#02b3b8;
width:22px;
border-radius:4px;
}

/* NAV */
.wc-prev,.wc-next{
width:42px;
height:42px;
border-radius:50%;
background:rgba(255,255,255,0.2);
border:1px solid rgba(255,255,255,0.35);
color:#fff;
display:flex;
align-items:center;
justify-content:center;
cursor:pointer;
font-size:20px;
}

.wc-prev:hover,.wc-next:hover{
background:#02b3b8;
border-color:#02b3b8;
}

/* FEATURE ROW */
.wc-feature{
display:flex;
gap:16px;
padding:16px 20px;
border-radius:14px;
transition:all .2s;
}

.wc-feature:hover{
background:#fff;
border:1px solid #e2eeee;
transform:translateX(4px);
}

.wc-check{
width:34px;
height:34px;
border-radius:10px;
background:#e6fafa;
display:flex;
align-items:center;
justify-content:center;
color:#02b3b8;
flex-shrink:0;
}

.wc-feature:hover .wc-check{
background:#02b3b8;
color:#fff;
}

.wc-feat-title{
font-family:'DM Sans';
font-size:14px;
font-weight:500;
color:#1a2e2e;
}

.wc-feat-desc{
font-family:'DM Sans';
font-size:13px;
color:#6a8888;
line-height:1.6;
}

/* CTA */
.wc-cta{
font-family:'Josefin Sans';
font-size:11px;
font-weight:600;
letter-spacing:.15em;
text-transform:uppercase;
background:#02b3b8;
color:#fff;
padding:14px 34px;
border-radius:40px;
text-decoration:none;
display:inline-flex;
gap:10px;
align-items:center;
}

.wc-cta:hover{
transform:translateY(-2px);
}

/* IMAGE WRAP */
.wc-img-wrap{
position:relative;
border-radius:20px;
overflow:hidden;
box-shadow:0 24px 60px rgba(2,100,104,.16);
height:520px;
width:100%;
max-width:460px;
}

.wc-accent-box{
position:absolute;
bottom:28px;
left:28px;
background:rgba(255,255,255,.1);
backdrop-filter:blur(12px);
border:1px solid rgba(255,255,255,.2);
border-radius:14px;
padding:16px 22px;
}

.wc-accent-num{
font-family:'Cormorant Garamond';
font-size:34px;
color:#fff;
}

.wc-accent-label{
font-family:'Josefin Sans';
font-size:10px;
letter-spacing:.14em;
text-transform:uppercase;
color:rgba(255,255,255,.7);
}

/* LAYOUT */
.wc-layout{
display:flex;
flex-direction:row-reverse;
align-items:center;
gap:64px;
flex-wrap:wrap;
}

/* TABLET */
@media(max-width:900px){

.wc-layout{
flex-direction:column;
gap:40px;
}

.wc-img-wrap{
height:320px;
max-width:100%;
}

}

/* MOBILE */
@media(max-width:600px){

.wc-img-wrap{
height:260px;
}

.wc-accent-box{
bottom:16px;
left:16px;
padding:12px 16px;
}

.wc-accent-num{
font-size:26px;
}

}

`}</style>

            <section
                style={{
                    background: 'linear-gradient(180deg,#f0fdfd 0%,#faf8f4 100%)',
                    padding: '88px clamp(16px,4vw,40px) 80px',
                    position: 'relative'
                }}
            >

                <div style={{ maxWidth: 1200, margin: '0 auto' }}>

                    <div className="wc-layout">

                        {/* IMAGE SIDE */}

                        <div style={{ flex: '1', maxWidth: 460, width: '100%' }}>

                            <div className="wc-img-wrap">

                                <Swiper
                                    modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
                                    slidesPerView={1}
                                    loop
                                    autoplay={{ delay: 3500 }}
                                    pagination={{ clickable: true }}
                                    navigation={{ nextEl: '.wc-next', prevEl: '.wc-prev' }}
                                    className="wc-swiper"
                                >

                                    {featureData.images.map((img, i) => (
                                        <SwiperSlide key={i}>
                                            <img
                                                src={img}
                                                alt="property"
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        </SwiperSlide>
                                    ))}

                                </Swiper>

                                <div
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '0 16px',
                                        pointerEvents: 'none'
                                    }}
                                >

                                    <button className="wc-prev">&#8249;</button>
                                    <button className="wc-next">&#8250;</button>

                                </div>

                                <div className="wc-accent-box">
                                    <div className="wc-accent-num">{featureData.features.length}+</div>
                                    <div className="wc-accent-label">Reasons to stay</div>
                                </div>

                            </div>

                        </div>

                        {/* CONTENT SIDE */}

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 28 }}>

                            <div
                                style={{
                                    fontFamily: 'Josefin Sans',
                                    fontSize: 11,
                                    letterSpacing: '.2em',
                                    textTransform: 'uppercase',
                                    color: '#02b3b8'
                                }}
                            >
                                Our Promise
                            </div>

                            <div>

                                <h2
                                    style={{
                                        fontFamily: 'Cormorant Garamond',
                                        fontSize: 'clamp(28px,3.5vw,46px)',
                                        color: '#1a2e2e',
                                        marginBottom: 12
                                    }}
                                >
                                    {featureData.title}
                                </h2>

                                <div
                                    style={{
                                        width: 52,
                                        height: 2,
                                        background: 'linear-gradient(90deg,#02b3b8,transparent)'
                                    }}
                                />

                            </div>

                            <p
                                style={{
                                    fontFamily: 'DM Sans',
                                    fontSize: 15,
                                    color: '#4a6060',
                                    lineHeight: 1.8
                                }}
                            >
                                {featureData.description}
                            </p>

                            <div>

                                {featureData.features.map((f, i) => (
                                    <div key={i} className="wc-feature">

                                        <div className="wc-check">
                                            <MdOutlineDone />
                                        </div>

                                        <div>
                                            <div className="wc-feat-title">{f.title}</div>
                                            <div className="wc-feat-desc">{f.description}</div>
                                        </div>

                                    </div>
                                ))}

                            </div>

                            <div>

                                <Link to="/contact" className="wc-cta">
                                    Contact Us
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </>
    );
};

export default Homepage_WhyChoose;