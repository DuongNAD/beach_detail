import React, { useState } from "react";
import { initialSlides } from '../data';

const Slider = () => {
    const [slides, setSlides] = useState(initialSlides);
    
    // activeIndex = 1 để khớp với CSS selector :nth-child(2)
    const activeIndex = 1;

    const handleNext = () => {
        const newSlides = [...slides];
        const firstSlide = newSlides.shift();
        newSlides.push(firstSlide);
        setSlides(newSlides);
    };

    const handlePrev = () => {
        const newSlides = [...slides];
        const lastSlide = newSlides.pop();
        newSlides.unshift(lastSlide);
        setSlides(newSlides);
    };

    return (
        <main className="slider-container">
            <div className="slider__track">
                {slides.map((slide, index) => (
                    <article 
                        key={slide.title} 
                        className="slider__item" 
                        style={{ backgroundImage: `url(/${slide.image})` }}
                    >
                        {index === activeIndex && (
                            <div className="slider__content">
                                <h2 className="slider__title">{slide.title}</h2>
                                <p className="slider__description">{slide.description}</p>
                            </div>
                        )}
                    </article>
                ))}
            </div>
            <div className="slider__nav">
                <button onClick={handlePrev} className="slider__nav-button slider__nav-button--prev" aria-label="Previous slide">‹</button>
                <button onClick={handleNext} className="slider__nav-button slider__nav-button--next" aria-label="Next slide">›</button>
            </div>
        </main>
    );
};

export default Slider;