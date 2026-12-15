import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { CONTACT } from "./homeContent";
import HeroVideo from "./HeroVideo";

export default function Hero() {
   return (
      <section className="relative min-h-[95vh] flex items-center overflow-hidden">
         {/* Background: dark base everywhere; the video is added on desktop only, after the page has loaded */}
         <div className="absolute inset-0 z-0 bg-primary">
            <HeroVideo />
            {/* Overlay for readability */}
            <div className="absolute inset-0 bg-black/60 z-10" />
         </div>

         <div className="relative z-20 max-w-[96vw] lg:max-w-[90vw] mx-auto px-6 py-24 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-10 items-center">
               <div className="text-left hero-fade-in">
                  <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-6xl text-white mb-6 leading-tight">
                     Software Development Company <span className="text-accent">in the UK</span>
                  </h1>
                  <p className="text-gray-200 font-body text-lg md:text-xl max-w-3xl mb-4">
                     Clickmasters is a London-based software development company. We design, build and support bespoke software development UK businesses rely on: web applications, mobile apps, AI-powered tools, system integrations and legacy upgrades, all tailored to your organisation.
                  </p>
                  <p className="text-gray-200 font-body text-lg md:text-xl mb-10 max-w-3xl">
                     You work directly with the engineers writing your code. You own everything we build. And we handle UK GDPR, security and accessibility from the first sprint, not as a fix at the end.
                  </p>
                  <div className="flex flex-wrap gap-4 mb-8">
                     <Link
                        href="/contact"
                        className="px-8 py-4 bg-accent text-white font-body font-bold text-lg rounded-lg hover:bg-accent-hover transition-all transform hover:scale-105 shadow-xl"
                     >
                        Book a free 30-minute discovery call
                     </Link>
                     <Link
                        href="#starting-prices"
                        className="px-8 py-4 border-2 border-white text-white font-body font-bold text-lg rounded-lg hover:bg-white hover:text-primary transition-all transform hover:scale-105 shadow-xl"
                     >
                        Get a ballpark estimate in GBP
                     </Link>
                  </div>
                  <div className="flex flex-wrap gap-x-8 gap-y-3 mb-8 font-body text-white">
                     <a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-accent transition-colors">
                        <Phone className="w-5 h-5 text-accent" />
                        <span>Call: {CONTACT.phoneDisplay}</span>
                     </a>
                     <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-accent transition-colors break-all">
                        <Mail className="w-5 h-5 text-accent shrink-0" />
                        <span>Email: {CONTACT.email}</span>
                     </a>
                  </div>
                  <p className="flex items-start gap-2 text-gray-300 font-body text-sm md:text-base max-w-3xl">
                     <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                     We work with startups, SMEs and mid-market organisations across England, Scotland, Wales and Northern Ireland. Workshops happen in person in London or remotely, whichever suits you.
                  </p>
               </div>

               <div className="hidden lg:flex justify-center relative hero-image-enter">
                  <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full" />
                  <div className="relative z-10 w-full max-w-lg h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] hero-float">
                     <Image
                        src="/landing/hero-home-image-1.webp"
                        alt="Clickmasters software development specialist"
                        width={600}
                        height={467}
                        sizes="512px"
                        // Hidden below lg: lazy so phones never download it; on desktop it is
                        // in the first viewport, so it still loads immediately.
                        loading="lazy"
                        fetchPriority="high"
                        className="w-full h-auto"
                     />
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
