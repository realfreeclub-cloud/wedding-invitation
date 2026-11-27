import React, { useState, useEffect } from 'react';
import img1 from '../assets/couple-1.jpg';
import img2 from '../assets/couple-2.jpg';
import img3 from '../assets/couple-3.jpg';
import img4 from '../assets/couple-4.jpg';
import img5 from '../assets/couple-5.jpg';
import img6 from '../assets/couple-6.jpg';
import { useLanguage } from '../hooks/useLanguage';

const ImageSlider = () => {
    const images = [img1, img2, img3, img4, img5, img6];
    const [currentIndex, setCurrentIndex] = useState(0);
    const { language } = useLanguage();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <section className="slider-section reveal">
            <h2 className="slider-title">
                {language === 'hi' ? 'स्नेह भरे मांगलिक पल' : 'Capturing Our Moments'}
            </h2>
            <div className="slider-container reveal">
                {images.map((img, index) => (
                    <div
                        key={index}
                        className={`slider-slide ${index === currentIndex ? 'active' : ''}`}
                    >
                        {/* Soft blurred background for ambient container fill */}
                        <div 
                            className="slide-bg-blur"
                            style={{ backgroundImage: `url(${img})` }}
                        />
                        
                        {/* Main Image - Full view without cropping on any device */}
                        <div 
                            className="slide-img-main"
                            style={{ backgroundImage: `url(${img})` }}
                        />
                        
                        <div className="slide-overlay"></div>
                    </div>
                ))}

                {/* Dot Navigation Indicators */}
                <div className="slider-dots">
                    {images.map((_, index) => (
                        <div
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
                            aria-label={`Slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ImageSlider;
