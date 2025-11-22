"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";

interface ProgressProps {
  width?: string;
  color?: string;
  height?: string;
  bgColor?: string;
  animate?: boolean;
  delay?: number;
}

const Progress = ({
  width = "w-130",
  color = "bg-[#0481ff]",
  height = "h-3",
  bgColor = "bg-gray-300/15",
  animate = false,
  delay = 0,
}: ProgressProps) => {
  const line = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (animate && line.current) {
      gsap.fromTo(
        line.current,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.7,
          ease: "power2.out",
          delay,
        }
      );
    }
  }, [animate, delay]);

  return (
    <div
      className={`${width} ${height} rounded-[20px] overflow-hidden ${bgColor}`}
    >
      <div
        ref={line}
        className={`${height} ${color} rounded`}
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
};

export default Progress;