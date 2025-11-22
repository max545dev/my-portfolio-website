"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Tech = () => {
  const techRef = useRef(null);
  const animatedRef = useRef(false); // используем ref вместо state

  useEffect(() => {
    const element = techRef.current;
    if (!element || animatedRef.current) return; // проверяем ref

    // Устанавливаем начальное состояние сразу
    gsap.set(element, { opacity: 0, y: 50 });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true; // помечаем что анимация запущена
            
            gsap.to(element, {
              opacity: 1,
              y: 0,
              duration: 0.1,
              delay: 0.1,
              ease: "power3.out",
            });
            
            observer.disconnect(); // полностью отключаем observer
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []); // пустой массив зависимост
  return (
    <div ref={techRef} className="page_2_tech">
      <div className="tech">
        <div className="page_2_text_tech">
          <div className="big_text_tech">
            <h1>Why I like programming</h1>
          </div>
          <div className="small_text_tech">
            <p>
              I enjoy website development because I love learning new technologies and writing code. Creating working interfaces and seeing the results of my work brings me joy and inspires me to keep growing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tech;
