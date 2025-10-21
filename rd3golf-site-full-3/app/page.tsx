import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Phone, Mail } from "lucide-react";
import Logo from "../public/RD3LogoME.png";
import PGALogo from "../public/PGAA_MSTR_RGB_FIN.jpg";
import RobertHeadshot from "../public/RobertDavisHeadshot.png";

export const metadata = {
  title: "RD3 Golf Teaching & Performance Center | Lessons • Coaching • Tech",
  description: "Personalized golf instruction with tour-level technology in a welcoming, results-driven environment.",
  icons: [{ rel: "icon", url: Logo.src }],
};

const bookingUrl = "https://calendly.com/rd3golf/intro-eval";
const brand = { name: "RD3 Golf Teaching & Performance Center", short: "RD3 Golf", primaryBg: "bg-[#0E5ACB]", primaryText: "text-[#0E5ACB]", primaryRing: "focus:outline-none focus:ring-2 focus:ring-[#4D85FF] focus:ring-offset-2" };

const Section = ({ id, className = "", children }: React.PropsWithChildren<{ id?: string; className?: string }>) => (
  <section id={id} className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>
);

export default function Page() {
  return (
    <div className="min-h-screen antialiased text-gray-900">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b">
        <Section className="py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <img src={Logo.src} alt="RD3 Golf Logo" className="w-12 h-12 object-contain" />
            <span className="font-semibold">{brand.name}</span>
          </a>
        </Section>
      </header>

      <Section id="home" className="relative py-24 text-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div className="relative w-full h-full">
            <div className="absolute inset-0 bg-[url('../public/RD3LogoME.png')] bg-center bg-contain bg-no-repeat" />
            <div className="absolute inset-0 bg-[url('../public/PGAA_MSTR_RGB_FIN.jpg')] bg-center bg-contain bg-no-repeat opacity-70 mix-blend-overlay" />
          </div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="relative z-10">
          <img src={Logo.src} alt="RD3 Golf Logo" className="mx-auto w-48 mb-6" />
          <h1 className="text-5xl font-bold mb-4">Welcome to RD3 Golf Teaching & Performance Center</h1>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto mb-6">Personalized instruction, cutting-edge golf technology, and performance programs for every golfer.</p>
          <a href={bookingUrl}><Button size="lg" className={`${brand.primaryRing}`}><Calendar className="mr-2 w-5 h-5" /> Book a Lesson</Button></a>
          <div className="mt-8 flex items-center justify-center gap-3 text-sm text-gray-600">
            <span>Credentialed:</span><img src={PGALogo.src} alt="PGA of America Master Professional" className="h-10 w-auto object-contain" /><span className="sr-only">PGA of America Master Professional</span>
          </div>
        </motion.div>
      </Section>

      <Section id="coach-robert" className="py-16 text-center">
        <h2 className="text-3xl font-bold mb-8">Meet Robert Davis</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-10">
          <img src={RobertHeadshot.src} alt="Robert Davis PGA Master Professional" className="w-48 h-48 rounded-full object-cover shadow-lg" />
          <div className="max-w-xl text-left">
            <p className="text-gray-700 mb-6">Robert Davis, PGA Master Professional and founder of RD3 Golf, has over 40 years of teaching and playing experience. He developed the RD3 “G.A.S.” Foundation (Grip, Aim, Setup) method—helping players of all levels build consistency and confidence.</p>
            <p className="text-gray-600 text-sm mt-4">The <strong>PGA Master Professional</strong> designation is the highest educational honor awarded by the Professional Golfers’ Association of America. It recognizes instructors who have demonstrated exceptional expertise, leadership, and lifelong commitment to advancing the game of golf.</p>
            <div className="flex items-center gap-2 mt-4"><img src={PGALogo.src} alt="PGA of America Master Professional" className="h-10 w-auto object-contain" /><span className="text-xs text-gray-600">PGA of America • Master Professional</span></div>
          </div>
        </div>
      </Section>

      <Section id="contact" className="py-16">
        <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>
        <div className="text-center text-gray-700 space-y-2">
          <p><Phone className="inline w-5 h-5 mr-1" /> (214) 473-6801</p>
          <p><Mail className="inline w-5 h-5 mr-1" /> <a href="mailto:robertdavisiii@pga.com" className="underline">robertdavisiii@pga.com</a></p>
          <p><MapPin className="inline w-5 h-5 mr-1" /> Dallas, TX</p>
        </div>
      </Section>

      <footer className={`py-8 ${brand.primaryBg} text-white`}>
        <Section className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={Logo.src} alt="RD3 Golf Logo" className="w-10 h-auto" />
            <span className="text-sm">© {new Date().getFullYear()} RD3 Golf Teaching & Performance Center. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm opacity-90">Professional Credential:</span>
            <img src={PGALogo.src} alt="PGA of America Master Professional" className="h-8 w-auto object-contain bg-white/0" />
          </div>
        </Section>
      </footer>
    </div>
  );
}
