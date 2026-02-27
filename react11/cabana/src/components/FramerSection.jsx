import { useState, useEffect, useRef } from 'react';

function FramerSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-10 md:py-10 px-8 max-w-7xl mx-auto"
        >
            {/* Header */}
            <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-6xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                    Building in Framer? We're<br />there too.
                </h2>
                <p className="mt-4 text-lg md:text-[1.25rem] text-gray-400 max-w-4xl mx-68">
                    Build and launch your brand using our Design System & UI Kit for{' '}
                    <span className="text-white font-semibold">Framer</span>, the most powerful tool for creating jaw-dropping websites (including this one 😊)
                </p>
            </div>

            {/* Video - Цэвэр, юу ч байхгүй */}
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <div className="w-200 mx-50 relative  overflow-hidden shadow-2xl">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-auto"
                    >
                        <source src="/videos/framer-demo.mp4" type="video/mp4" />
                    </video>
                </div>
            </div>
        </section>
    );
}

export default FramerSection;