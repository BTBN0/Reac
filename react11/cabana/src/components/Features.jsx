import { useState, useEffect, useRef } from 'react';

function Features() {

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

    const features = [
        {
            icon: <i class="fa-regular fa-star"></i>,
            title: 'Powerful Components ',
            description: 'An endless choice of Components to help speed through your projects.'
        },
        {
            icon: <i class="fa-solid fa-hexagon"></i>,
            title: 'Variables Support',
            description: 'This latest Figma feature is implemented throughout to help you customise rapidly.'
        },
        {
            icon: <i class="fa-solid fa-spinner"></i>,
            title: 'Tokens Studio Support',
            description: 'Optimised for Tokens Studio enabling you much more efficiency on your projects.'
        },
        {
            icon: <i class="fa-solid fa-dumbbell"></i>,
            title: 'Auto-Layout ready',
            description: 'Don\'t waste time messing  Auto Layout.Everything\'s done for you.'
        },
        {
            icon: <i class="fa-solid fa-bars"></i>,
            title: 'Variants to the max',
            description: 'Components powered by Variants to improve your workflow even more.'
        },
        {
            icon: <i class="fa-solid fa-square-plus"></i>,
            title: 'Design Blocks',
            description: 'Assemble full page sections fast on either Desktop, Tablet or Mobile screen sizes.'
        },
        {
            icon: <i class="fa-regular fa-moon"></i>,
            title: 'Dark Mode ready',
            description: 'Every Component is Dark Mode ready saving you so much valuable time.'
        },
        {
            icon: <i class="fa-solid fa-fill-drip"></i>,
            title: 'Color System',
            description: 'A massively versatile colour system based on the popular TailwindUI palette.'
        },
        {
            icon: <i class="fa-solid fa-t"></i>,
            title: 'Typography System',
            description: 'Rock-solid type system perfectly suited for any screen size you choose.'
        }
    ];

    return (
        <section
            ref={sectionRef}
            className="py-20 md:py-20 px-8 max-w-7xl mx-auto"
        >
            {/* Section Header */}
            <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-6xl md:text-7xl font-bold mb-8 px-25">
                    Designing in Figma? We've got you covered.
                </h2>
                <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
                    With Figma's most powerful features optimized for Cabana, say goodbye to the old way of working, and hello to a new and improved workflow
                </p>
            </div>

            {/* Features Grid */}
            <div className="w-250 h-100 m-25 mt-3 grid grid-cols-3 md:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className={` w-80 bg-[#141415] backdrop-blur-sm border border-[#222226] rounded-[1rem] p-9 ${isVisible
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-10'
                            }`}
                        style={{ transitionDelay: `${index * 50}ms` }}
                    >
                        <div className="text-[#7c3aed] text-2xl mb-4 absolute">{feature.icon}</div>
                        <h3 className="text-[#c4b5fd] text-[1rem] font-bold mb-3 ml-12">{feature.title}</h3>
                        <p className="text-gray-400 leading-relaxed text-sm ml-15 ">{feature.description}</p>
                    </div>
                ))}
            </div>
            <a href="#" className="mt-60 block text-2xl text-center text-[#c4b5fd]">Preview in Figma</a>
        </section>
    );
}

export default Features;