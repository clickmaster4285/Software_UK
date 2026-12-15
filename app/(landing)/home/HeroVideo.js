"use client";

import { useEffect, useState } from "react";

// The background video files are 7–12 MB. Loading them up front made the hero
// the slowest part of the page (LCP ~10s on mobile), so the video is only
// mounted on large screens, once the page has finished loading, and never for
// users who ask for reduced motion or reduced data.
export default function HeroVideo() {
   const [show, setShow] = useState(false);

   useEffect(() => {
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const saveData = navigator.connection?.saveData === true;
      if (!wide || reducedMotion || saveData) return;

      let timer;
      const start = () => {
         timer = window.setTimeout(() => setShow(true), 1500);
      };
      if (document.readyState === "complete") start();
      else window.addEventListener("load", start, { once: true });

      return () => {
         window.removeEventListener("load", start);
         window.clearTimeout(timer);
      };
   }, []);

   if (!show) return null;

   return (
      <video
         autoPlay
         loop
         muted
         playsInline
         preload="auto"
         aria-hidden="true"
         className="absolute inset-0 w-full h-full object-cover"
      >
         {/* MP4 first: it is the smaller file (7 MB vs 12 MB WebM) and plays everywhere */}
         <source src="/vedios/bg-video-final.mp4" type="video/mp4" />
         <source src="/vedios/bg-video.webm" type="video/webm" />
      </video>
   );
}
