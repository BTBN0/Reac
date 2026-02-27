
import { Link } from 'react-router-dom';

function Navbar() {

    return (
        <nav className="fixed top-8 w-160 bg-black shadow-md z-50 px-1 py-1 rounded-full mx-4 md:mx-8 lg:mx-110 border border-[#1d1d1d]">
            <div className="max-w-7xl mx-auto px-2 sm:px-1 lg:px-3">
                <div className="flex justify-between items-center h-14">
                    <div className="flex-shrink-0 pl-4">
                        <img src="https://framerusercontent.com/images/itkT84ZwJQzsf4dBkYQpQj6kg.png?scale-down-to=512&width=3183&height=875" alt="Logo" className="h-6 w-auto" />
                    </div>
                    <div className="w-px h-10 bg-[#1d1d1d]"></div>


                    <ul className="hidden md:flex items-center gap-8">
                        <li>
                            <Link to="#features" className="hover:text-[#8b5cf6] opacity-70 transition-opacity duration-300">
                                Features
                            </Link>
                        </li>
                        <li>
                            <Link to="#testimonials" className="hover:text-[#8b5cf6] opacity-70 transition-opacity duration-300">
                                Testimonials
                            </Link>
                        </li>
                        <li>
                            <Link to="#pricing" className="hover:text-[#8b5cf6] opacity-70 transition-opacity duration-300">
                                Pricing
                            </Link>
                        </li>
                        <li>
                            <Link to="#faqs" className="hover:text-[#8b5cf6] opacity-70 transition-opacity duration-300">
                                FAQs
                            </Link>
                        </li>


                        {/* Book Now Button */}
                        <div className="hidden md:block">
                            <button className="bg-[#8b5cf6] text-white px-6 py-2 rounded-full hover:bg-[#8b5cf6] transition">
                                Get Cabana
                            </button>
                        </div>
                    </ul>
                </div>
            </div>
        </nav >
    );
}
export default Navbar;