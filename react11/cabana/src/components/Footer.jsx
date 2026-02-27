import { Link } from 'react-router-dom';
function Footer() {
    return (
        <footer className=" py-12 px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 mx-45">
                    {/* Left - Logo & Info */}
                    <div>
                        <div className="flex-shrink-0 mb-6">
                            <img src="https://framerusercontent.com/images/itkT84ZwJQzsf4dBkYQpQj6kg.png?scale-down-to=512&width=3183&height=875" alt="Logo" className="h-10 w-auto" />
                        </div>

                        <p className="text-gray-400 text-sm mb-4 font-bold">
                            ©2025 Cabana.<br />
                            All rights reserved.
                        </p>
                        <p className="text-gray-400 text-sm font-bold">
                            Originally created by{' '}
                            <a href="#" className="text-white hover:text-purple-400 transition-colors">
                                Marc Andrew
                            </a>
                            .
                        </p>
                    </div>

                    {/* Middle - Navigation */}
                    <div>
                        <ul className="space-y-3">
                            <li>
                                <a href="#home" className="text-gray-300 hover:text-white transition-colors font-bold">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="#features" className="text-gray-300 hover:text-white transition-colors font-bold">
                                    Features
                                </a>
                            </li>
                            <li>
                                <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors font-bold">
                                    Testimonials
                                </a>
                            </li>
                            <li>
                                <a href="#pricing" className="text-gray-300 hover:text-white transition-colors font-bold">
                                    Pricing
                                </a>
                            </li>
                            <li>
                                <a href="#faqs" className="text-gray-300 hover:text-white transition-colors font-bold">
                                    FAQs
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Right - CTA */}
                    <div>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors font-bold">
                                    Get Cabana
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors font-bold">
                                    Preview in Figma
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom - Disclaimer */}
                <div className="text-center pt-8">
                    <p className="text-gray-500 text-sm">
                        Cabana is not affiliated with Figma, nor is it endorsed by or sponsored by Figma or Framer.
                    </p>
                </div>
            </div>

        </footer >
    );
}

export default Footer;