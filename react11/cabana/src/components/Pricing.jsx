import { useState, useEffect, useRef } from 'react';

function Pricing() {
    const [isVisible, setIsVisible] = useState(false);
    const [activeTab, setActiveTab] = useState('individual');
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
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

    const plans = [
        {
            name: 'Everything',
            price: '$119',
            color: 'purple',
            features: [
                'Single User License',
                <p className='text-[#7c3ced]'>Includes everything in Figma and Framer</p>,
                <p className='text-[#7c3ced]'>Bonus Tokens Studio Tutorial narrated by Ian Turk</p>,
                <p className='text-[#7c3ced]'>Access to the Tokens Studio Slack Community</p>,
                'Receive 25% OFF xFramer (Pro Annual Subscription)',
                'Receive 20% OFF Supa Palette (Lifetime License)',
                'Receive 10% OFF Charts Supply (Lifetime License)',
                'Receive 10% OFF Master Gorgeous UI Design by Pablo Stanley'
            ]
        },
        {
            name: 'Figma',
            price: '$99',
            color: 'gray',
            features: [
                'Single User License',
                <p className='text-[#7c3ced]'>Includes *all* versions of Cabana for Figma (Variables, Styles, Tokens Studio)</p>,
                '3300+ Icons (Universal + Tabler)',
                '630 Text, Color and Effects Styles',
                '34 Desktop & Mobile examples',
                '3500+ Design Blocks in Lo/Mid Fidelity (Desktop, Tablet & Mobile)'
            ]
        },
        {
            name: 'Framer',
            price: '$79',
            color: 'gray',
            features: [
                'Single User License',
                <li><p className='text-[#7c3ced]'>Includes Cabana for Framer</p>
                    <ul>200+ Smart Components,</ul>
                    <ul>6000+ Open Source Icons,</ul>
                    <ul>200+ Design Blocks,</ul>
                    <ul>170+ Color Styles,</ul>
                    <ul>120+ Gradient Styles,</ul>
                    <ul>72 Typography Styles</ul></li>
            ]
        }
    ];

    return (
        <section
            ref={sectionRef}
            className="py-10 md:py-10 px-8 max-w-7xl mx-auto"
        >
            {/* Header */}
            <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                    Choose the product that<br />fits your needs.
                </h2>
                <p className="text-2xl text-gray-400 mb-12">
                    Have a team larger than 10? Email support@cabanaui.com for pricing.
                </p>

                {/* Toggle Tabs */}
                <div className="inline-flex bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-full p-1">
                    <button
                        onClick={() => setActiveTab('individual')}
                        className={`px-2 py-2 rounded-full font-semibold transition-all duration-300 ${activeTab === 'individual'
                            ? 'bg-gradient-to-r from-purple-600 to-purple-400 text-white'
                            : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        👤 Individual
                    </button>
                    <button
                        onClick={() => setActiveTab('team')}
                        className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${activeTab === 'team'
                            ? 'bg-gradient-to-r from-purple-600 to-purple-400 text-white'
                            : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        👥 Team
                    </button>
                </div>
            </div>

            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {plans.map((plan, index) => (
                    <div
                        key={index}
                        className={`p-8 ${plan.color === 'purple' ? 'bg-[#141415] rounded-3xl p-8 border bg-gray-900/50 border-purple-500/30' : 'border-gray-800'
                            } ${isVisible
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 translate-y-10'
                            }`}
                        style={{ transitionDelay: `${index * 150}ms` }}
                    >
                        {/* Plan Header */}
                        <div className="mb-6">
                            <p className="text-[#7c3aed] text-sm font-semibold mb-2">{plan.name}</p>
                            <p className="text-6xl font-bold mb-6">{plan.price}</p>
                        </div>

                        {/* Features */}
                        <ul className="space-y-4 mb-8">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-[16px] text-gray-300">
                                    <i className="fa-solid fa-check text-[#404245] mt-1"></i>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Buy Button */}
                        <button className={`w-full py-4 rounded-full font-semibold transition-all duration-300 ${plan.color === 'purple'
                            ? 'bg-[#7c3aed] hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50'
                            : 'bg-gray-800 hover:bg-gray-700'
                            }`}>
                            Buy One
                        </button>
                    </div>
                ))}
            </div>

            {/* Security Badge */}
            <div className={`text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="flex flex-col items-center justify-center gap-3 text-gray-400 text-sm">
                    <i className="fa-solid fa-lock text-[#7c3aed] text-2xl"></i>
                    <span>All payments are secured by 256-bit TLS Encryption.</span>
                </div>
            </div>
        </section>
    );
}

export default Pricing;