import React from 'react';
import CommonBanner from "../../components/commonComponents/banner/CommonBanner";
// import img1 from "../../assets/Banner_images/Homepage_banner7.jpg";
import img2 from "../../assets/NearByplaces/Airport.jpg";

const ShippingAndDeliveryPolicy: React.FC = () => {
    return (
        <section className='bg-gray-800 !text-white'>
            <div className=''>
            <CommonBanner image={img2} PageName={'Disclaimer'} />
            </div>
            <div className="tracking-wide text-white py-20 px-8 lg:px-32 flex flex-col gap-8 text-justify">
                {/* Title */}
                {/* <div>
                    <span className="text-4xl font-medium">
                    Shipping Policy
                    </span>
                </div> */}
                {/* Description */}
                <div className="text-base font-thin flex flex-col gap-6 pl-8 mt-8 shadow-lg shadow-gray-500 p-8 rounded-lg bg-gray-900 relative">
                <a 
                    href="/terms-and-conditions" 
                    className="absolute top-3 right-4 text-sm text-blue-500 underline hover:text-blue-300 flex items-center gap-2 z-10 sm:top-4 sm:right-4 md:top-6 md:right-6"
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
                    His Grace Holiday Home - Disclaimer
                    </h1>

                    <p className="text-justify">
                    <strong>Effective Date:</strong> April 01, 2025<br />
                    <strong>Last Updated:</strong> April 15, 2025
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">1. Copyright and Licenses</h2>
                    <p className="text-justify">
                    The contents of this website are protected by international copyright and trademark laws. 
                    His Grace Holiday Home, its affiliates, or third-party licensors hold the copyrights and trademarks. 
                    The materials on the website may not be modified, copied, reproduced, or republished without prior written consent. 
                    Publications, products, content, or services referenced herein or on the website are the exclusive trademarks or service marks of His Grace Holiday Home. 
                    Other product and company names mentioned on the site may be the trademarks of their respective owners.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">2. Use of the Site</h2>
                    <p className="text-justify">
                    You acknowledge that, except for information, products, or services clearly identified as being supplied by His Grace Holiday Home, 
                    the company does not operate, control, or endorse any information, products, or services on the Internet in any way. 
                    All other information, products, and services available through this site or on the Internet are offered by third parties not affiliated with His Grace Holiday Home.
                    </p>
                    <p className="text-justify mt-2">
                    Additionally, His Grace Holiday Home cannot and does not guarantee that files available for download through the site will be free from viruses, worms, Trojan horses, or other harmful code. 
                    You are responsible for implementing adequate protections and procedures to satisfy your particular requirements for data accuracy and safety, 
                    and for maintaining an external means for the reconstruction of any lost data.
                    </p>
                    <p className="text-justify mt-2">
                    His Grace Holiday Home makes no representations about any other website you may access through this one. 
                    Accessing a non-His Grace Holiday Home website is at your own risk, and His Grace Holiday Home does not control the content of such sites. 
                    A link to a non-affiliated site does not imply endorsement or responsibility for its content or use.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">3. Indemnification</h2>
                    <p className="text-justify">
                    You agree to indemnify, defend, and hold harmless His Grace Holiday Home, its officers, directors, employees, agents, licensors, suppliers, 
                    and any third-party information providers from and against all losses, expenses, damages, and costs, 
                    including reasonable attorneys’ fees, resulting from any violation of this Agreement 
                    (including negligent or wrongful conduct) by you or anyone accessing the service on your behalf.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">4. Third-Party Rights</h2>
                    <p className="text-justify">
                    The provisions in Sections 2 (Use of the Site) and 3 (Indemnification) are for the benefit of His Grace Holiday Home and its affiliates, officers, directors, employees, agents, licensors, 
                    suppliers, and third-party information providers. Each of these parties has the right to assert and enforce these provisions directly against you.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">5. Termination</h2>
                    <p className="text-justify">
                    This Agreement may be terminated by either party at any time, without notice, for any reason. 
                    The provisions of Sections 1 (Copyright and Licenses), 2 (Use of the Site), 
                    3 (Indemnification), 4 (Third-Party Rights), and 6 (Miscellaneous) shall survive any termination of this Agreement.
                    </p>

                    <h2 className="text-2xl font-semibold mt-6">6. Miscellaneous</h2>
                    <p className="text-justify">
                    This Agreement shall be governed by and construed in accordance with the laws of India. 
                    You agree that any legal action or proceeding arising from or related to this Agreement shall be brought exclusively in a court of competent jurisdiction in India. 
                    Any claim or cause of action you may have with respect to the site or service must be filed within one (1) year after such claim or cause arises or it will be barred.
                    </p>
                    <p className="text-justify mt-2">
                    The failure of His Grace Holiday Home to enforce any provision of this Agreement shall not be construed as a waiver of any provision or right. 
                    No course of conduct between the parties shall modify any provision of this Agreement. 
                    His Grace Holiday Home may assign its rights and duties under this Agreement to any party at any time without notice to you.
                    All rights not expressly granted herein are reserved.
                    </p>

                </div>
            </div>
        </section>
    );
};

export default ShippingAndDeliveryPolicy;