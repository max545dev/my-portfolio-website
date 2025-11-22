"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Author = () => {
  const authorRef = useRef(null);
  const animatedRef = useRef(false); // используем ref вместо state

  useEffect(() => {
    const element = authorRef.current;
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
  }, []); // пустой массив зависимостей

  return (
    <div ref={authorRef} className="page_2_author">
      <div className="author">
        <div className="icon">
          <img src="/my_photo.png" alt="Maks" />
        </div>
        <div className="page_2_text">
          <div className="big_text">
            <h1>Hi there, I'm Maks</h1>
          </div>
          <div className="small_text">
            <p>
              I'm a web developer with four years of experience. I create
              modern, user-friendly websites—from concept to finished product.
              I'm passionate about thoughtful design, clean code, and attention
              to detail.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Author;