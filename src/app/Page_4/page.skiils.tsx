"use client";
import React, { useRef, useEffect, useState } from "react";
import Progress from "./page.progress";
import gsap from "gsap";

const Skills = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [startAnimation, setStartAnimation] = useState(false);

  const skills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind"];

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setStartAnimation(true);

            // Анимация заголовка: сначала невидим, потом появляется
            if (titleRef.current) {
              gsap.fromTo(
                titleRef.current,
                { y: -50, opacity: 0 }, // изначально невидим
                { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
              );
            }

            // Анимация всего текстового блока
            if (textRef.current) {
              gsap.fromTo(
                textRef.current,
                { x: -100, opacity: 0 },
                { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
              );
            }

            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page_4" ref={containerRef}>
      {/* Заголовок изначально невидим */}
      <div>
        <h1
          className="skill_big_text pb-25"
          ref={titleRef}
          style={{ opacity: 0 }}
        >
          My Skills
        </h1>
      </div>

      <div className="page_skills">
        {/* Весь текстовый блок анимируется вместе */}
        <div className="skill_page_text" ref={textRef}>
          <p>
            A web developer with experience creating modern, interactive, and
            responsive websites. Working with HTML, CSS, JavaScript, React,
            Next.js, and Tailwind, I create user-friendly interfaces and fast
            web applications.
          </p>
          <p className="pt-7 pb-3">My strengths:</p>
          <ul>
            <li className="py-2">Developing SPA and SSR applications.</li>
            <li className="py-2">Responsive and cross-browser layout.</li>
            <li className="py-2">API integration and data management.</li>
            <li className="py-2">Performance and UX optimization.</li>
          </ul>
          <p className="pt-7">
            I strive to create clean, modern code and an impressive user
            experience.
          </p>
        </div>

        <div className="skills_page_text_small">
          {skills.map((skill, i) => (
            <div className="skill_text" key={skill}>
              <p className="py-2">{skill}</p>
              <Progress animate={startAnimation} delay={i * 0.2} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;

