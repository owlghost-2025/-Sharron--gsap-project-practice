import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './AnimatedCard.css';

const AnimatedCard = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    // Create a GSAP context to ensure proper cleanup
    const ctx = gsap.context(() => {
      const elements = cardRef.current.children;

      gsap.fromTo(
        elements,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2, // Stagger effect for title, p, and button
          ease: 'power3.out',
        }
      );
    }, cardRef);

    // Cleanup function to prevent memory leaks
    return () => ctx.revert();
  }, []);

  return (
    <div className="card-container">
      <div className="card" ref={cardRef}>
        <h2>Hello 🐣🐥</h2>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
        <button>Start 👏</button>
      </div>
    </div>
  );
};

export default AnimatedCard;