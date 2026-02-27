import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
function Hero() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Scroll-д үндэслэн opacity тооцоолох (0-500px scroll)
    const opacity = Math.max(1 - scrollY / 500, 0);
    const translateY = scrollY * 0.5;

    return (
        <section className="text-center px-10 py-50 pb-20 max-w-6xl mx-auto"
            style={{
                opacity: opacity,
                transform: `translateY(${translateY}px)`
            }}>
            {/* Main Heading */}
            <h1 className="text-white text-[72px] md:text-[90px] font-extrabold leading-[1.05] mb-6">
                Design <span className="bg-gradient-to-r from-[#8b5cf6] to-purple-300 bg-clip-text text-transparent italic">faster</span>
                <br />
                Launch <span className="bg-gradient-to-r from-[#8b5cf6] to-purple-300 bg-clip-text text-transparent italic">sooner</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-400 mb-12">
                Ship pixel-perfect designs without starting from scratch 🚀
            </p>

            {/* Buttons */}
            <div className="flex flex-col md:flex-row gap-6 justify-center mb-12">
                <button className="text-white flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-purple-400 px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 transition">
                    <i class="fa-brands fa-figma"></i>
                    Watch Figma Trailer
                </button>
                <button className="text-white flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-purple-400 px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 transition">
                    <i class="fa-solid fa-f"></i>
                    Watch Framer Trailer
                </button>
            </div>

            {/* Trusted text */}
            <p className="text-gray-500 text-sm mb-5">Trusted by leading brands</p>
        </section>
    );
}

export default Hero;