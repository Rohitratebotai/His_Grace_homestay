import { Link } from "react-router-dom";

const Homepage_LetUsGuide = () => {
    return (
        <section className="bg-Bg_secondary py-8 md:py-20 px-4 lg:px-60">
            <div className="">
                <div className="flex flex-col md:flex-row justify-between gap-10 h-fit py-20 px-4 md:px-10 rounded-2xl bg-black text-Bg_Primary tracking-wider">
                    {/* left section  */}
                    <div className="flex-1 flex flex-col gap-4 md:gap-10">
                        <span className="text-xl font-semibold text-center md:text-left">
                            Explore Your Dream Escape
                        </span>
                        <span className="text-2xl md:text-4xl font-semibold text-center md:text-left">
                            Let us design a vacation you’ll cherish.
                        </span>
                    </div>
                    {/* right section  */}
                    <div className="flex-1 flex flex-col gap-6 md:gap-14 text-Bg_Primary">
                        <span className="text-base md:text-xl font-light text-center md:text-left">
                            Udupi is a destination where spiritual life, coastal landscapes, and culinary heritage exist in perfect harmony. Known across the world for its temple traditions and distinctive vegetarian cuisine, Udupi offers a deeply rooted cultural experience shaped by devotion, discipline, and simplicity.
                        </span>
                        <span className="text-center md:text-left">
                            <Link to={'/contact'} className="px-6 py-3 bg-primary text-lg md:text-xl rounded-2xl inline-block">
                                Contact Us
                            </Link>
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Homepage_LetUsGuide;
