"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import StarBackground from "./../Bg_animated/page";
import Navigation from "../(home)/Home/page.navigation";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    // Отключаем автоматическое восстановление позиции скролла
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Скроллим вверх ТОЛЬКО при РЕАЛЬНОЙ смене маршрута
    if (previousPathname.current !== pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
      previousPathname.current = pathname;
    }
  }, [pathname]);

  return (
    <>
      <StarBackground />
      <Navigation />
      <main>{children}</main>
    </>
  );
}