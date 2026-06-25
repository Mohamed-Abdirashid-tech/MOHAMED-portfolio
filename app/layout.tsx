import type { Metadata } from "next";

import { Geist, Geist_Mono } from "next/font/google";

import { Github, Linkedin } from "lucide-react";

import { SectionLink } from "@/components/SectionLink";

import "./globals.css";



const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });



export const metadata: Metadata = {

  title: "Mohamed | Portfolio",

  description: "Professional portfolio website built with Next.js",

};



export default function RootLayout({ children }: { children: React.ReactNode }) {

  return (

    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>

      <body className="h-screen flex flex-col bg-[#020617] text-white overflow-hidden">

        <header className="border-b border-slate-800 shrink-0 bg-[#020617]/80 backdrop-blur-md z-50">

          <nav className="max-w-5xl mx-auto flex items-center justify-between px-4 py-4 md:p-6">

            <SectionLink href="#home" className="font-bold text-lg md:text-xl hover:text-blue-400 transition">

              MOHAMED&apos;s portfolio

            </SectionLink>

            <div className="flex gap-4 md:gap-8 text-xs sm:text-sm font-medium text-slate-300">

              <SectionLink href="#home" className="hover:text-blue-400 transition">Home</SectionLink>

              <SectionLink href="#skills" className="hover:text-blue-400 transition">Skills</SectionLink>

              <SectionLink href="#projects" className="hover:text-blue-400 transition">Projects</SectionLink>

              <SectionLink href="#services" className="hover:text-blue-400 transition">Services</SectionLink>

              <SectionLink href="#contact" className="hover:text-blue-400 transition">Contact</SectionLink>

            </div>

          </nav>

        </header>

        <main className="flex-1 min-h-0 overflow-y-auto snap-y snap-mandatory snap-scroll w-full">

          {children}

        </main>

        <footer className="border-t border-slate-800 shrink-0 px-4 py-3 md:py-4 text-center text-xs sm:text-sm text-slate-500">

          <div className="flex justify-center gap-6 mb-1 md:mb-2">

            <a

              href="https://github.com/Mohamed-Abdirashid-tech"

              target="_blank"

              rel="noopener noreferrer"

              className="hover:text-blue-400 transition"

            >

              <Github size={18} />

            </a>

            <a

              href="https://www.linkedin.com/in/mohamed-abdirashid-66543140b"

              target="_blank"

              rel="noopener noreferrer"

              className="hover:text-blue-400 transition"

            >

              <Linkedin size={18} />

            </a>

          </div>

          <p>© {new Date().getFullYear()} Mohamed. Built with Next.js</p>

        </footer>



      </body>

    </html>

  );

}

