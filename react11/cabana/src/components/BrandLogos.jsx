import React, { useState, useEffect } from 'react';
function BrandLogos() {
    const brands = [
        <img src='https://framerusercontent.com/images/E2kmSsxJl4Nd6HgEz9ugjLOCGKg.svg' alt="" />,
        <img src='https://framerusercontent.com/images/GKWsHlNYnhbjtHtujRo31PD07lA.png?scale-down-to=512' alt="Brand logo" />,
        <img src='https://framerusercontent.com/images/UbsLTW6Qd16bJ39LniKMPGrixk.png?scale-down-to=512' alt="Brand logo" />,
        <img src='https://framerusercontent.com/images/XfzQojcjL94ez68kdAIGqDCinBA.png?scale-down-to=512' alt="Brand logo" />,
        <img src='https://framerusercontent.com/images/cT32sJPkDRhieZQ6PcRp2LHFl6Q.png?scale-down-to=512' alt="Brand logo" />,
        <img src='https://framerusercontent.com/images/mrnxftJyAES9i8JZeN0E6OBjbTA.png?scale-down-to=512' alt="Brand logo" />,
        <img src='https://framerusercontent.com/images/nTPpAKXxrc1l95bAMWGC2qRo.svg?scale-down-to=512' alt="Brand logo" />
    ];
    const duplicatedBrands = [...brands, ...brands];
    return (
        <div className="w-300 mx-4 md:mx-8 lg:mx-42 overflow-hidden pt-35 bottom-50 relative">
            <div className="flex gap-25 animate-scroll">
                {duplicatedBrands.map((img, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 opacity-60 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0"
                    >
                        <img
                            src={img.props.src}
                            alt={img.props.alt}
                            className="h-8 w-auto object-contain filter brightness-200"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default BrandLogos;