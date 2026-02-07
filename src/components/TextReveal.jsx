import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TextReveal = ({ children, className }) => {
    const el = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Simple fade up reveal
            gsap.fromTo(el.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.5,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }, el);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={el} className={className}>
            {children}
        </div>
    );
};

export default TextReveal;
