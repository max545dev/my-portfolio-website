"use client";
import React, { useEffect, useRef } from "react";
import Button_3 from "./page_button_3";
import { playVideoOnHover } from "@/app/helpers/helpers_3";
import gsap from "gsap";

// Создаем тип для ключей анимаций
type AnimationKey = 'title' | 'project1' | 'project2' | 'project3';

const Project = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const project1Ref = useRef<HTMLDivElement>(null);
  const project2Ref = useRef<HTMLDivElement>(null);
  const project3Ref = useRef<HTMLDivElement>(null);
  const animatedRefs = useRef<Record<AnimationKey, boolean>>({
    title: false,
    project1: false,
    project2: false,
    project3: false
  });

  useEffect(() => {
    playVideoOnHover();

    const titleElement = titleRef.current;
    if (titleElement && !animatedRefs.current.title) {
      gsap.set(titleElement, { opacity: 0, y: 30 });

      const titleObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !animatedRefs.current.title) {
              animatedRefs.current.title = true;
              
              gsap.to(titleElement, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
              });
              
              titleObserver.disconnect();
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
      );

      titleObserver.observe(titleElement);
    }

   
    const animateProject = (element: HTMLDivElement | null, refKey: AnimationKey, delay: number) => {
      if (!element || animatedRefs.current[refKey]) return;

      gsap.set(element, { opacity: 0, y: 80, scale: 0.95 });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !animatedRefs.current[refKey]) {
              animatedRefs.current[refKey] = true;

              // Анимация контейнера проекта
              gsap.to(element, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                delay: delay,
                ease: "power3.out",
              });

              // Анимация видео
              const video = element.querySelector('.project_video');
              if (video) {
                gsap.from(video, {
                  scale: 0.9,
                  opacity: 0,
                  duration: 0.8,
                  delay: delay + 0.2,
                  ease: "back.out(1.2)",
                });
              }

              // Анимация текста
              const textElements = element.querySelectorAll('.project_text_page > *');
              gsap.from(textElements, {
                opacity: 0,
                x: -30,
                duration: 0.6,
                delay: delay + 0.3,
                stagger: 0.1,
                ease: "power2.out",
              });

              observer.disconnect();
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -100px 0px" }
      );

      observer.observe(element);
    };

    // Запускаем анимации для каждого проекта
    animateProject(project1Ref.current, 'project1', 0);
    animateProject(project2Ref.current, 'project2', 0);
    animateProject(project3Ref.current, 'project3', 0);

  }, []);

  return (
    <div className="page_3">
      <div ref={titleRef} className="project_text">
        <h1>My Projects</h1>
      </div>
      <div className="project_list">
        <div ref={project1Ref} className="project_1">
          <div className="project_video">
            <video
              id="project_video_1"
              className="project_video_one"
              src="/My Website 1.mp4"
              muted
            ></video>
          </div>
          <div className="project_text_page">
            <div className="project_big_text">
              <h2>
                Animated <span className="text_color">Tourist</span> Website
              </h2>
            </div>
            <div className="project_small_text">
              <p>
                An animated website that inspires travel and discovery. Smooth
                transitions, modern effects, and a lightweight design create an
                atmosphere of adventure. Built using React, Motion, and Tailwind
                CSS.
              </p>
            </div>
            <Button_3 />
          </div>
        </div>
        <div ref={project2Ref} className="project_2">
          <div className="project_video">
            <video
              id="project_video_2"
              className="project_video_one"
              src="/Website_1.mp4"
              muted
            ></video>
          </div>
          <div className="project_text_page">
            <div className="project_big_text">
              <h2>
                Animated <span className="text_color">Store</span> Website
              </h2>
            </div>
            <div className="project_small_text">
              <p>
                An interactive 3D website for the Nike Journey Run with smooth
                animation and a modern, minimalist design. Created using React,
                Three.js, Tailwind CSS and GSAP, it reflects the movement,
                lightness, and style of Nike.
              </p>
            </div>
            <Button_3 />
          </div>
        </div>
        <div ref={project3Ref} className="project_2">
          <div className="project_video">
            <video
              id="project_video_3"
              className="project_video_one"
              src="/Website_2.mp4"
              muted
            ></video>
          </div>
          <div className="project_text_page">
            <div className="project_big_text">
              <h2>
                <span className="text_color">Game</span> Website
              </h2>
            </div>
            <div className="project_small_text">
              <p>
                A game catalog of six popular titles, created for a portfolio.
                Developed in Next.js using Tailwind CSS and GSAP, it provides a
                modern design, responsiveness, and smooth animations.
              </p>
            </div>
            <Button_3 />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;