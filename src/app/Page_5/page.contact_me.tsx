"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import Button_5 from "./page.btn_5";

const Contact_me = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || animatedRef.current) return;

    // Собираем элементы, но фильтруем null
    const header = element.querySelector(".page_5_big_text");
    const text = element.querySelector(".page_5_text");
    const inputs = element.querySelectorAll(".registration > div");
    // универсальный селектор для кнопки: ищем элемент с классом btn_5 или любой <button> внутри .page_5
    const button =
      element.querySelector(".btn_5") ||
      element.querySelector("button") ||
      element.querySelector("a"); // на всякий случай, если это ссылка

    // Устанавливаем начальное состояние — только для найденных элементов
    const toHide: Element[] = [];
    if (header) toHide.push(header);
    if (text) toHide.push(text);
    inputs.forEach((n) => toHide.push(n));
    if (button) toHide.push(button);

    if (toHide.length) {
      gsap.set(toHide, { opacity: 0, y: 50 });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animatedRef.current) {
            animatedRef.current = true;

            const tl = gsap.timeline();

            if (header)
              tl.to(header, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
            if (text)
              tl.to(
                text,
                { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
                header ? "-=0.3" : undefined
              );

            if (inputs && inputs.length)
              tl.to(
                Array.from(inputs),
                { opacity: 1, y: 0, duration: 0.6, stagger: 0.18, ease: "power3.out" },
                "-=0.2"
              );

            if (button)
              tl.to(
                button,
                { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" },
                "-=0.15"
              );

            observer.disconnect();
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      // лишняя очистка gsap не нужна здесь, но можно:
      gsap.killTweensOf(toHide);
    };
  }, []);

  return (
    <div ref={sectionRef} className="page_5 min-h-screen">
      <div className="page_5_big_text">
        <h1>Contact Me</h1>
      </div>

      <div>
        <div className="page_5_text">
          <p>
            I create modern websites and web applications using React, Next.js,
            and Tailwind. My goal is to combine design, speed, and usability to
            ensure every project looks stylish and functions flawlessly.
          </p>
        </div>

        <div className="registration">
          <div className="registration_1">
            <p>Full Name</p>
            <input className="page_5_input" type="text" placeholder="Your Full Name" />
          </div>
          <div className="registration_2">
            <p>Email Address</p>
            <input className="page_5_input" type="email" placeholder="Your Email" />
          </div>
          <div className="registration_3 registration_3_big">
            <p>Full Message</p>
            <textarea className="page_5_input_big" placeholder="Your Message" />
          </div>
        </div>
      </div>

      {/* Важно: дать классу btn_5 внутри компонента Button_5 */}
      <Button_5 />
    </div>
  );
};

export default Contact_me;
