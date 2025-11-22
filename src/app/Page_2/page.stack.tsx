"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Stack = () => {
  const stackRef = useRef(null);
  const animatedRef = useRef(false); // используем ref вместо state

  useEffect(() => {
    const element = stackRef.current;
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
              duration: 0.2,
              delay: 0.2,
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
    <div ref={stackRef} className="page_2_stack">
      <div className="stack">
        <div className="icon_stack">
          <div className="icon_page_2">
            <div className="icon_up">
              <div>
                <img src="/nextjs-icon-dark-background.png" alt="" />
              </div>
              <div>
                <img src="/tailwind.png" alt="" />
              </div>
            </div>
            <div className="icon_middle">
              <div className='icon_middle_img'>
                <img src="/react 1.png" alt="" />
              </div>
              <div className='logo_page_2 icon_middle_img'>
                <img src="/logo.jpg" alt="" />
              </div>
              <div>
                <img src="/js.webp" alt="" />
              </div>
            </div>
            <div className="icon_down">
              <div>
                <img src="/css.webp" alt="" />
              </div>
              <div>
                <img src="/html.webp" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="page_2_text_stack">
          <div className="big_text_stack">
            <h1>Tech Stack</h1>
          </div>
          <div className="small_text_stack">
            <p>
              I develop modern web applications using React, Next.js, Tailwind CSS, JavaScript, HTML, and CSS. I know how to create responsive interfaces optimized for speed and user experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stack;
