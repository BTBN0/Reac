import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function FAQ() {
    const [isVisible, setIsVisible] = useState(false);
    const [openIndex, setOpenIndex] = useState(null);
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

    const faqs = [
        {
            question: "What is the difference between the Framer and Figma products?",
            answer: "The Figma product includes a comprehensive design system with variables, styles, and tokens for designing in Figma. The Framer product is optimized for building interactive websites with smart components and is ready to publish."
        },
        {
            question: "How is Cabana different from other Design Systems or UI Kits?",
            answer: "Cabana is built with modern design practices, includes both Figma and Framer versions, and comes with thousands of components, icons, and design blocks. It's constantly updated and backed by a strong community."
        },
        {
            question: "How can I be confident in the product before making a purchase?",
            answer: "You can preview the Figma file before purchasing, watch our detailed trailer videos, and read testimonials from 20,000+ designers and developers who already use Cabana."
        },
        {
            question: "Is there a discount for Students or Tutors?",
            answer: "Yes! We offer special discounts for students and educators. Please reach out to support@cabanaui.com with proof of your status to receive your discount code."
        },
        {
            question: "Does Cabana for Figma include the latest Figma features?",
            answer: "Absolutely! Cabana is regularly updated to support the latest Figma features including Variables, Auto Layout, Components, and more. We stay current with Figma's evolution.",
        }
    ];

    const toggleFAQ = (index) => {
        // Хэрэв нээлттэй байсан бол хаах, эсвэл шинийг нээх
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section
            ref={sectionRef}
            className="py-10 md:py-10 px-8 max-w-5xl mx-auto"
        >
            {/* Header */}
            <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold">
                    Oh, and if you have any<br />questions...
                </h2>
            </div>

            {/* FAQ Items */}
            <div className="space-y-px">
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className={`w-180 mx-30 border border-[#141415] last:border-b-0 transition-all duration-500 ${isVisible
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-10'
                            }`}
                        style={{ transitionDelay: `${index * 100}ms` }}
                    >
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full flex items-center justify-between p-2 md:p-4 text-left hover:bg-[#141415] transition-colors"
                        >
                            <span className="text-lg md:text-[16px] font-normal pr-4">
                                {faq.question}
                            </span>
                            <i class="fa-solid fa-plus text-[#7c3ced]"></i>
                        </button>

                        {/* Answer */}
                        <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                }`}
                        >
                            <div className="px-3 md:px-6 pb-2 md:pb-4 text-gray-400 leading-relaxed">
                                {faq.answer}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default FAQ;