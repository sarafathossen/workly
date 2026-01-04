import Footer from "../Component/Footer ";
import Header from "../Component/Header";


const AboutUs = () => {
    return (
        <div className="bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-200">

            {/* HERO WITH IMAGE */}
            <Header></Header>
            <section className="relative">
                <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                    alt="Service Team"
                    className="w-full h-[70vh] object-cover"
                />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <div className="text-center px-6">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                            About Our Services
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
                            We connect people with trusted professionals to make life easier.
                        </p>
                    </div>
                </div>
            </section>

            {/* WHO WE ARE */}
            <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-semibold mb-4">Who We Are</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                        We are a technology-driven service booking platform designed to
                        connect customers with verified and experienced professionals.
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        Our focus is simplicity, trust, and quality—so you can book services
                        with confidence.
                    </p>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c"
                    alt="Professionals"
                    className="rounded-2xl shadow-lg"
                />
            </section>

            {/* OUR STORY */}
            <section className="bg-white dark:bg-gray-900 py-20">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                    <img
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7"
                        alt="Our Story"
                        className="rounded-2xl shadow-lg"
                    />

                    <div>
                        <h2 className="text-3xl font-semibold mb-4">Our Story</h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                            Finding reliable services was always a challenge—unclear pricing,
                            lack of trust, and poor availability.
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            We built this platform to solve those problems and create a smooth,
                            transparent experience for everyone.
                        </p>
                    </div>
                </div>
            </section>

            {/* WHAT WE OFFER */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <h2 className="text-3xl font-semibold text-center mb-12">
                    What We Offer
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Fast Booking",
                            img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
                        },
                        {
                            title: "Verified Professionals",
                            img: "https://images.unsplash.com/photo-1590650153855-d9e808231d41",
                        },
                        {
                            title: "Transparent Pricing",
                            img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c",
                        },
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
                        >
                            <img
                                src={item.img}
                                alt={item.title}
                                className="h-48 w-full object-cover"
                            />
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    Experience reliable and professional services with ease.
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="bg-white dark:bg-gray-900 py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-semibold text-center mb-12">
                        How It Works
                    </h2>

                    <div className="grid md:grid-cols-4 gap-8 text-center">
                        {["Choose Service", "Pick Time", "Get Matched", "Job Done"].map(
                            (step, i) => (
                                <div
                                    key={i}
                                    className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8"
                                >
                                    <div className="text-3xl font-bold text-orange-500 mb-3">
                                        {i + 1}
                                    </div>
                                    <p className="font-medium">{step}</p>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative">
                <img
                    src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
                    alt="CTA"
                    className="w-full h-[50vh] object-cover"
                />
                <div className="absolute inset-0 bg-orange-600/80 flex items-center justify-center">
                    <div className="text-center text-white px-6">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Ready to Book a Service?
                        </h2>
                        <p className="mb-6">
                            Join thousands of happy customers today.
                        </p>
                        <button className="bg-white text-orange-600 font-semibold px-8 py-3 rounded-lg hover:scale-105 transition">
                            Book Now
                        </button>
                    </div>
                </div>
            </section>
            <Footer></Footer>
        </div>
    );
};

export default AboutUs;
