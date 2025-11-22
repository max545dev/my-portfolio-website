"use client"
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";

const Home = () => {
    const bigRef = useRef(null);
    const pathname = usePathname();

    useEffect(() => {
        // Сбросить состояние перед анимацией
        gsap.set(bigRef.current, {
            x: -100,
            opacity: 0
        });

        // Запустить анимацию
        gsap.to(bigRef.current, {
            x: 0,
            opacity: 1,     
            duration: 0.8,
            delay: 0.1,
            ease: "power3.out", 
        });
    }, [pathname]); // Перезапускать при изменении пути

    return (
        <>
            <div ref={bigRef} className='home_page relative py-40 px-10 flex justify-between'>
                <div>
                    <div className='small_text_home'>
                        <div className='btn-front '>
                            <a className='flex items-center gap-2 px-1' href='#'>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19.4668 
                                8.69379L19.7134 8.12811C20.1529 7.11947 20.9445 6.31641 21.9323 5.87708L22.6919 5.53922C23.1027 5.35653 23.1027 4.75881 
                                22.6919 4.57612L21.9748 4.25714C20.9616 3.80651 20.1558 2.97373 19.7238 1.93083L19.4706 1.31953C19.2942 0.893489 18.7058 
                                0.893489 18.5293 1.31953L18.2761 1.93083C17.8442 2.97373 17.0384 3.80651 16.0252 4.25714L15.308 4.57612C14.8973 4.75881 
                                14.8973 5.35653 15.308 5.53922L16.0677 5.87708C17.0555 6.31641 17.8471 7.11947 18.2866 8.12811L18.5331 8.69379C18.7136 
                                9.10792 19.2864 9.10792 19.4668 8.69379ZM13.3869 6.33879C13.661 6.77254 14.0357 7.09305 14.5111 7.30032L15.0764 
                                7.54679C15.6466 7.79534 16.054 8.19476 16.2987 8.74505L16.6365 9.5047C17.364 11.1416 19.5284 11.3993 20.709 10.2787L20.8 
                                10.4C21.0867 10.7822 21.0629 11.3138 20.7433 11.669L11.7433 21.669C11.5537 21.8797 11.2835 22 11 22C10.7165 22 10.4464 
                                21.8797 10.2567 21.669L1.25671 11.669C0.937093 11.3138 0.913337 10.7822 1.2 10.4L4.2 6.4C4.38886 6.14819 4.68525 6 5 
                                6H13.2063C13.2571 6.1157 13.3173 6.22863 13.3869 6.33879Z"></path></svg>
                                <p>Web Developer</p>
                            </a>
                        </div>
                    </div>
                    <div className='text-front text-8xl font-medium text-white bg-clip-text py-5'>
                        <h1>
                            Ensuring <span className='text_color'>the best</span> <br/>
                            Project <span className='text_color'>Experience</span>
                            
                        </h1>
                    </div>
                    <div>
                        <p className='text-2xl text-white px-2'>
                            I'm a web developer with experience creating modern websites.<br/>
                            Explore my skills and projects.
                        </p>
                    </div>
                    <div className='small-btn-front'>
                        <button className='btn-front-1'>
                            <a className='flex items-center text-white gap-2' href="#">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16.3944 
                            12.0001L10 7.7371V16.263L16.3944 12.0001ZM19.376 12.4161L8.77735 19.4818C8.54759 19.635 8.23715 19.5729 8.08397 
                            19.3432C8.02922 19.261 8 19.1645 8 19.0658V4.93433C8 4.65818 8.22386 4.43433 8.5 4.43433C8.59871 4.43433 8.69522 4.46355 
                            8.77735 4.5183L19.376 11.584C19.6057 11.7372 19.6678 12.0477 19.5146 12.2774C19.478 12.3323 19.4309 12.3795 19.376 
                            12.4161Z"></path></svg>
                                
                                    Contact Me
                               
                            </a>
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home