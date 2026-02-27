import { useState, useEffect, useRef } from 'react';

function Testimonials() {
    const [isVisible, setIsVisible] = useState(false);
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

    const testimonials = [
        {
            text: "It blows my mind how detailed the Cabana system is. It's definitely one of the best design systems out there, without a doubt.",
            author: "Namya Khann",
            role: "Creator of Supafast",
            avatar: "https://framerusercontent.com/images/KVPR1xHPotZiOxN7yBQkIGudvs.jpeg",
            featured: true
        },
        {
            text: "I have only good things to say about Cabana. There's nothing it hasn't been able to do for me since I've been using it. It's fully featured as far as design systems go but doesn't feel bloated or hard to use in any way.",
            author: "Jess Eddy",
            role: "@jesseddy",
            avatar: "https://framerusercontent.com/images/4GbcdOaGrlrvUk7iMcOVljoXCg.jpeg"
        },
        {
            text: "Cabana fundamentally changed how we work. It's the most scaleable, well thought out design system out there. Proper game changer - couldn't recommend enough.",
            author: "Adrian Forster",
            role: "@adrianforster",
            avatar: "https://framerusercontent.com/images/o2AeDUN4sekPvd7CZ8VVVUb7Q0.jpeg"
        },
        {
            text: "There's few products out there that make designing in Figma so easy. It's streamlined my process, making things more efficient, and much more enjoyable. Using Cabana is a no-brainer. Seriously.",
            author: "Gabe Silva",
            role: "@iamgsilva",
            avatar: "https://framerusercontent.com/images/VhTJ6rGeHzGvPn2D0l8zDQTng.jpeg"
        },
        {
            text: "Cabana is everything you need to design kick-ass products! Totally worth the money for a developer like me. Thank you so much for building this Marc.",
            author: "Lazar Nikolov",
            role: "@NikolovLazar",
            avatar: "https://framerusercontent.com/images/lSxJRONeiuFHMKTPgs8C8xqy874.jpeg"
        },
        {
            text: "Really sped up prototyping, making it easy for a developer like me to get something together on Figma. Highly recommend it especially for developers who don't know where to start when building out their UI.",
            author: "Amr Yousef",
            role: "@amrfarid140",
            avatar: "https://framerusercontent.com/images/MkiUEr5xZAg8u0NxoHE8EUymqw.jpeg"
        },
        {
            text: "Really sped up prototyping, making it easy for a developer like me to get something together on Figma. Highly recommend it especially for developers who don't know where to start when building out their UI.",
            author: "Amr Yousef",
            role: "@amrfarid140",
            avatar: "https://framerusercontent.com/images/W6HNaKlRR5brY3XG5NoeWRkFa8.webp"
        },
        {
            text: "I really like that it covers almost everything one needs to build a website in Framer quickly. Premade components, text/color styles and icons are all useful. Definitely recommended to increase your Framer website shipping speed.",
            author: "Vaibhav Khulbe",
            role: "@vaibhav_khulbe",
            avatar: "https://framerusercontent.com/images/9BcB5fXvvbuDe7nXyBWbWZPHv8.jpeg",
            featured: true
        }
    ];

    return (
        <section
            ref={sectionRef}
            className="py-10 md:py-10 px-8 max-w-7xl mx-auto"
        >
            {/* Header */}
            <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                    Trusted by{' '}
                    <span className="bg-[#7c3aed]  bg-clip-text text-transparent">
                        20,000+
                    </span>
                    <br />
                    Designers & Developers.
                </h2>
            </div>

            {/* Testimonials Grid */}
            <div className="w-210 mx-45 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-20">
                {testimonials.map((testimonial, index) => (
                    <div
                        key={index}
                        className={` backdrop-blur-sm border border-[#222226] rounded-2xl p-8  ${testimonial.featured ? 'flex md:col-span-2 bg-[#141415] gap-20' : ''
                            } ${isVisible
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 translate-y-10'
                            }`}
                        style={{ transitionDelay: `${index * 100}ms` }}
                    >
                        <p className={`mx-5 text-gray-300 mb-6 leading-relaxed ${testimonial.featured ? 'w-120' : ''
                            } ${isVisible}`}>{testimonial.text}</p>
                        <div className="flex items-center gap-4">
                            <img
                                src={testimonial.avatar}
                                alt={testimonial.author}
                                className="w-15 h-15 rounded-full object-cover"
                            />
                            <div>
                                <p className="font-semibold">{testimonial.author}</p>
                                <p className="text-sm text-gray-500">{testimonial.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Badge */}
            <div className="flex mx-100 m-0">
                <p className="text-[14px] text-gray-400 mb-4">The only Design System & UI Kit endorsed by</p>
                <img
                    src="https://framerusercontent.com/images/S18IySdo29RumLPnh0y49HHdhBk.svg"
                    alt="Framer Logo"
                    className="mx-2 w-18 h-8"
                />
            </div>
        </section>
    );
}

export default Testimonials;