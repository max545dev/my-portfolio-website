"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const backBtnRef = useRef<HTMLButtonElement | null>(null);

  const projects = [
    {
      title: "Tourist Website",
      stack: "React, Tailwind, Motion",
      video: "/My Website 1.mp4",
    },
    {
      title: "Store Website",
      stack: "React, Tailwind, Three.js, GSAP",
      video: "/Website_1.mp4",
    },
    {
      title: "Game Website",
      stack: "Next.js, Tailwind, GSAP",
      video: "/Website_2.mp4",
    },
  ];

  // Entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate back button
       gsap.fromTo(backBtnRef.current,
        {
          opacity: 0,
          x: -100,
          scale: 0.8,
          rotate: -10,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          rotate: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        }
      );
      // Animate title
      gsap.from(titleRef.current, {
        opacity: 0,
        y: -50,
        duration: 1,
        ease: "power3.out",
        delay: 0.2,
      });

      // Animate only first project card
      const projectCards = containerRef.current?.querySelectorAll(".project-card");
      if (projectCards && projectCards[0]) {
        const card = projectCards[0];
        
        gsap.fromTo(card, 
          {
            opacity: 0,
            y: 100,
            x: -100,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            delay: 0.4,
          }
        );

        // Animate video within card
        const video = card.querySelector("video");
        gsap.fromTo(video, 
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: 0.6,
          }
        );

        // Animate content within card
        const content = card.querySelector(".project-content");
        gsap.fromTo(content,
          {
            x: 100,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: 0.6,
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Scroll-triggered animations
  useEffect(() => {
    if (!containerRef.current) return;

    const projectCards = containerRef.current.querySelectorAll(".project-card");

    projectCards.forEach((card, index) => {
      const video = card.querySelector("video") as HTMLVideoElement;
      const content = card.querySelector(".project-content");

      // Store base scale state for scroll animation
      let scrollScale = 1;
      let isHovering = false;

      // Scroll-triggered entrance animation (для 2-го и 3-го проекта)
      if (index > 0) {
        ScrollTrigger.create({
          trigger: card,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.fromTo(card, 
              {
                opacity: 0,
                y: 100,
                x: -100,
                scale: 0.9,
              },
              {
                opacity: 1,
                y: 0,
                x: 0,
                scale: 1,
                duration: 1,
                ease: "power3.out",
              }
            );

            gsap.fromTo(video, 
              {
                opacity: 0,
              },
              {
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                delay: 0.2,
              }
            );

            gsap.fromTo(content,
              {
                x: 100,
                opacity: 0,
              },
              {
                x: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                delay: 0.2,
              }
            );
          }
        });
      }

      ScrollTrigger.create({
        trigger: card,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => {
          scrollScale = 1.05;
          if (!isHovering) {
            gsap.to(video, {
              scale: 1.05,
              duration: 0.5,
              ease: "power2.out",
            });
          }
        },
        onLeave: () => {
          scrollScale = 1;
          if (!isHovering) {
            gsap.to(video, {
              scale: 1,
              duration: 0.5,
              ease: "power2.out",
            });
          }
        },
        onEnterBack: () => {
          scrollScale = 1.05;
          if (!isHovering) {
            gsap.to(video, {
              scale: 1.05,
              duration: 0.5,
              ease: "power2.out",
            });
          }
        },
        onLeaveBack: () => {
          scrollScale = 1;
          if (!isHovering) {
            gsap.to(video, {
              scale: 1,
              duration: 0.5,
              ease: "power2.out",
            });
          }
        },
      });

      // Hover handlers that respect scroll state
      const play = () => {
        isHovering = true;
        video.play();
        gsap.to(video, {
          scale: 1.1,
          duration: 0.3,
          ease: "power2.out",
        });
      };
      
      const stop = () => {
        isHovering = false;
        video.pause();
        gsap.to(video, {
          scale: scrollScale,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      video.addEventListener("mouseover", play);
      video.addEventListener("mouseout", stop);

      // Parallax effect for content
      gsap.to(content, {
        y: -30,
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="project_page text-white min-h-screen px-6 md:px-20 pt-30"
    >
      <button
        ref={backBtnRef}
        onClick={() => router.back()}
        className="btn_back opacity-0"
      >
        Back
      </button>

      <h1
        ref={titleRef}
        className="text-5xl md:text-6xl font-bold text-center mb-16 pt-5"
      >
        My Project
      </h1>

      <div className="grid gap-20 mb-1 ">
        {projects.map((proj, idx) => (
          <div
            key={idx}
            className={`project-card flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16 pb-35 ${idx > 0 ? 'opacity-0' : ''}`}
          >
            {/* VIDEO */}
            <video
              src={proj.video}
              muted
              loop
              playsInline
              className="page_project_video w-full md:w-1/2 rounded-2xl shadow-xl transition-transform duration-500"
            ></video>

            {/* TEXT */}
            <div className="project-content flex flex-col gap-4 pt-5 md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold">{proj.title}</h2>
              <p className="text-gray-300 text-lg">
                Technologies: {proj.stack}
              </p>

              <div className="mt-4 flex gap-4 flex-wrap">
                <a
                  href="#"
                  className="look_prj px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold text-white hover:scale-105 transition-transform"
                >
                  Watch the project
                </a>
                <a
                  href="#"
                  className="link_gt px-6 py-3 border border-white rounded-full font-semibold text-white hover:bg-white hover:text-black transition-all"
                >
                  Code on GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}