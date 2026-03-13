import CommonBanner from "../../components/commonComponents/banner/CommonBanner";
// import Homepage_Properties from "../../components/homepage_components/homepage_Properties/Homepage_Properties";
import img from '../../assets/HIS GRACE HOLIDAY HOME/HOLIDAY HOME - 1/img_4.jpg';

const contactInfo = [
    { icon: "📍", text: "D'souza compound, garadimajalu post, Kodavoor, Karnataka 576106" },
    { icon: "📞", text: "+91-8310510761" },
    { icon: "✉️", text: "marvelousmangalore@gmail.com" },
];

const ContactUs = () => {
    return (
        <section>
            {/* Banner */}
            <div>
                <CommonBanner image={img} PageName={'Contact Us'} />
            </div>

            {/* Contact Info Section */}
            <div className="flex flex-col md:flex-row gap-8 px-4 lg:px-20 py-8">
                {/* Left Section */}
                <div className="md:w-1/2 text-gray-600 text-lg leading-relaxed">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Get in Touch</h2>
                    <p>
                        At <span className="text-orange-500 font-semibold">His Grace Holiday Home</span>, we prioritize your comfort and convenience. Whether you have questions about reservations, special requests, or need assistance, our team is always ready to help.
                    </p>
                    <p className="mt-4">
                        Feel free to visit us at our property located in Kodavoor near Udupi, Karnataka, or contact us using the details provided. We look forward to welcoming you and making your stay pleasant and memorable.
                    </p>
                </div>

                {/* Right Section */}
                <div className="md:w-1/2 text-gray-800 text-lg leading-relaxed space-y-4">
                    {contactInfo.map((info, index) => (
                        <div key={index} className="flex items-start">
                            <span className="text-orange-500 mr-4">{info.icon}</span>
                            <span>{info.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                {/* <Homepage_form /> */}
            </div>

            {/* Homepage Property section */}
            <div>
                {/* <Homepage_Properties /> */}
            </div>
        </section>
    );
};

export default ContactUs;
