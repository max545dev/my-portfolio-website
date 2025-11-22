"use client";
import React, { useEffect, useRef } from 'react';
import Btn_page_2 from "./page.button";
import gsap from 'gsap';

const Location = () => {
  const locRef = useRef(null);
  const animatedRef = useRef(false); // используем ref вместо state

  useEffect(() => {
    const element = locRef.current;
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
              duration: 0.3,
              delay: 0.3,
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
    <div ref={locRef} className="page_2_location">
      <div className="location">
        <div className="icon_location">
          <video autoPlay
        loop
        muted
        playsInline className='video_location' src="/glob.mp4"></video>
        </div>
        <div className="page_2_text_location">
          <div className="big_text_location">
            <h1>I can work different hours for different countries.</h1>
          </div>
          <div className="small_text_location">
            <p>
              I currently live in Korea, Incheon, open to work worldwide
            </p>
          </div>
        </div>
        <Btn_page_2/>
      </div>
    </div>
  );
};

export default Location;
