import React from 'react';
import CommonBanner from "../../components/commonComponents/banner/CommonBanner";
// import img1 from "../../assets/Banner_images/Homepage_banner7.jpg";
import img2 from "../../assets/NearByplaces/Airport.jpg";

const CancellationPolicy: React.FC = () => {
    return (
        <section className='bg-gray-800 text-white'>
            <div>
                <CommonBanner image={img2} PageName={'Cancellation & Refund Policy'} />
            </div>
            <div className="tracking-wide text-white py-10 px-4 sm:px-8 lg:px-32 flex flex-col gap-8 text-justify">
                {/* Description */}
                <div className="relative text-base font-thin flex flex-col gap-6 pl-8 mt-8 shadow-lg shadow-gray-500 p-8 rounded-lg bg-gray-900">
                    <a
                        href="/terms-and-conditions"
                        className="absolute top-4 right-4 text-sm text-blue-500 underline hover:text-blue-300 flex items-center gap-2 z-10 sm:top-4 sm:right-4 md:top-6 md:right-6"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-5 h-5 sm:w-6 sm:h-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                        Back
                    </a>
                    <h1 className="text-justify text-2xl sm:text-3xl font-bold">
                    His Grace Holiday Home - Cancellation & Refund Policy
                    </h1>
                    <p className="text-justify text-sm sm:text-base">
                    <strong>Effective Date:</strong> April 01, 2025<br />
                    <strong>Last Updated:</strong> April 15, 2025
                    </p>
                    <p className="text-justify text-sm sm:text-base">
                    At His Grace Holiday Home, we understand that plans can change. This policy outlines the terms and conditions for cancellations:
                    </p>

                    <ul className="list-disc list-inside text-justify text-sm sm:text-base space-y-2">
                    <li>Early check-in or late check-out is subject to availability and may be chargeable by the hotel directly.</li>
                    <li>Check-in time is 2:00 PM, Check-out time is 11:00 AM.</li>
                    <li>Please note that guests are required to produce a valid ID proof at the time of check-in.</li>
                    <li>Foreign guests need to produce a valid passport with visa whereas Indian guests need to produce a valid Government approved ID. PAN card will not be considered as proof.</li>
                    <li>Guests are required to show a photo identification and credit card upon check-in.</li>
                    <li>Please note that all Special Requests are subject to availability and additional charges may apply.</li>
                    <li>If cancelled before 7 days: 85% refund, Between 7 days-72 hrs: 50% refund, Less than 72hrs, No-Shows or Early Checkout: No refund.</li>
                    <li>Local citizens of Udupi and Udupi NCR are not eligible for booking rooms.</li>
                    <li>We reserve the right to cancel or modify reservations where it appears that a customer has engaged in fraudulent or inappropriate activity or under other circumstances where it appears that the reservations contain or resulted from a mistake or error.</li>
                    <li>To make modifications or cancellations please login to "Cancel/Reschedule Booking" section on booking page.</li>
                    <li>Visitor not allowed in guest room.</li>
                    <li>Refund shall be initiated within 48 hours of receiving the request and the payment would be credited within 5-7 working days via the same mode as used while making the booking.</li>
                    </ul>
                    <p className="mt-4 text-justify text-sm sm:text-base font-semibold">
                    <strong>Note:</strong> The above cancellation policies are subject to change without prior notice. Please review the latest policies at the time of booking or Call Us <a href="tel:+919472419562" className="text-blue-600 underline">+91-947 241 9562</a>
                    </p>
                    <h2 className="text-xl sm:text-2xl font-semibold">Refundable Cancellations</h2>
                    <p className="text-justify text-sm sm:text-base">
                    100% of the paid amount is refundable within 2 business working days if the booking is cancelled at least 7 days prior to the check-in date.
                    </p>
                    <h2 className="text-xl sm:text-2xl font-semibold">Non-Refundable Cancellations</h2>
                    <p className="text-justify text-sm sm:text-base">
                    No refunds will be provided for cancellations made within 7 days of the check-in date. Bookings made within this period, including the day before check-in, are non-refundable.
                    </p>

                </div>
            </div>
        </section>
    );
};

export default CancellationPolicy;