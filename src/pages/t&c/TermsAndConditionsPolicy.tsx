import React from 'react';
import CommonBanner from "../../components/commonComponents/banner/CommonBanner";
// import img1 from "../../assets/Banner_images/Homepage_banner7.jpg";
import img2 from "../../assets/NearByplaces/Airport.jpg";

const TermsAndConditionsPolicy: React.FC = () => {
    return (
        <section className='bg-gray-800 !text-white'>
            <div className=''>
                <CommonBanner image={img2} PageName={'Terms & Conditions'} />
            </div>
            <div className="tracking-wide text-white py-20 px-8 lg:px-32 flex flex-col gap-8 text-justify">
                {/* Title */}
                {/* <div>
                <span className="text-4xl font-medium">
                Terms & Conditions
                </span>
            </div> */}
                {/* Description */}
                <div className="text-base font-thin flex flex-col gap-6 pl-8 mt-8 shadow-lg shadow-gray-500 p-8 rounded-lg bg-gray-900 relative">
                    <a
                        href="/terms-and-conditions"
                        className="absolute top-3 right-4 text-sm text-blue-500 underline hover:text-blue-300 flex items-center gap-2 z-10 sm:top-6 sm:right-6 md:top-6 md:right-6"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-6 h-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                        Back
                    </a>
                    <h1 className="text-justify text-3xl font-bold"> 
                    His Grace Holiday Home - Terms & Conditions
                    </h1>

                    <p className="text-justify">
                    <strong>Effective Date:</strong> April 01, 2025<br />
                    <strong>Last Updated:</strong> April 15, 2025
                    </p>

                    <p className="text-justify">
                    Welcome to the website of His Grace Holiday Home. If you continue to browse and use this website, you are agreeing to comply with and be bound by the following terms and conditions of use, which together with our privacy policy govern His Grace Holiday Home’ relationship with you in relation to this website. If you disagree with any part of these terms and conditions, please do not use our website.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">Website Usage</h2>
                    <p className="text-justify">
                    The content of the pages of this website is for your general information and use only. It is subject to change without notice.
                    </p>
                    <p className="text-justify mt-2">
                    Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness, or suitability of the information and materials found or offered on this website for any particular purpose. You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.
                    </p>
                    <p className="text-justify mt-2">
                    Your use of any information or materials on this website is entirely at your own risk, for which we shall not be liable. It shall be your own responsibility to ensure that any products, services, or information available through this website meet your specific requirements.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">Intellectual Property</h2>
                    <p className="text-justify">
                    This website contains material which is owned by or licensed to us. This material includes, but is not limited to, the design, layout, look, appearance, and graphics. Reproduction is prohibited other than in accordance with the copyright notice, which forms part of these terms and conditions.
                    </p>
                    <p className="text-justify mt-2">
                    All trademarks reproduced in this website which are not the property of, or licensed to, the operator are acknowledged on the website. Unauthorised use of this website may give rise to a claim for damages and/or be a criminal offence.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">External Links</h2>
                    <p className="text-justify">
                    From time to time, this website may also include links to other websites. These links are provided for your convenience to provide further information. They do not signify that we endorse the website(s). We have no responsibility for the content of the linked website(s).
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">Booking & Payment</h2>
                    <p className="text-justify">
                    All bookings are subject to availability.
                    </p>
                    <p className="text-justify">
                    Full payment must be made at the time of booking through our secure payment partner.
                    </p>
                    <p className="text-justify">
                    Booking confirmation will be sent via email and SMS.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">Check-in & Check-out</h2>
                    <p className="text-justify">
                    Check-in time: 12:00 PM | Check-out time: 10:00 AM
                    </p>
                    <p className="text-justify">
                    Early check-in or late check-out is subject to availability and may incur additional charges.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">Use of Property</h2>
                    <p className="text-justify">
                    Guests are expected to respect the premises, staff, other guests, and local guidelines.
                    </p>
                    <p className="text-justify">
                    Any damage to the property will be chargeable based on the repair or replacement cost.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">Children & Pets</h2>
                    <p className="text-justify">
                    Children of all ages are welcome.
                    </p>
                    <p className="text-justify">
                    Pets are allowed only with prior approval.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">Force Majeure</h2>
                    <p className="text-justify">
                    His Grace Holiday Home is not responsible for delays, changes, or cancellations caused by natural disasters, weather conditions, or other unforeseen events beyond our control.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">Changes to Terms</h2>
                    <p className="text-justify">
                    We reserve the right to update or modify these terms at any time without prior notice.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">Contact Information</h2>
                    <p className="text-justify">
                    For any queries, suggestions, or complaints, please email us at <a
                    href="mailto:marvelousmangalore@gmail.com"
                    className="relative inline-block text-white group"
                    >
                    marvelousmangalore@gmail.com
                    <span
                        className="absolute left-0 bottom-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full"
                    ></span>
                    </a>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default TermsAndConditionsPolicy;