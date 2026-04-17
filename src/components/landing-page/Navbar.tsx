"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { useTheme } from "next-themes";
import Button from "../ui/Button";
import { Menu, X } from "lucide-react";


const Navbar = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoSrc =
    mounted && resolvedTheme === "dark" ? "/logo-dark.svg" : "/logo-light.svg";
  
  const githubLogo = mounted && resolvedTheme === "dark" ? "/github.svg" : "/github-light.svg";

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500  scroll-smooth ${
        scrolled
          ? ` ${isNavOpen ? "bg-white dark:bg-black" : " backdrop-blur-2xl"} border-b border-black/20 dark:border-white/10 py-2`
          : " bg-white/10 dark:bg-black/10 md:bg-transparent py-3"
      } md:px-4 px-6`}
    >
      <div
        className={`flex items-center justify-between mx-auto transition-all duration-500 ${
          scrolled ? "max-w-5xl" : "max-w-7xl"
        }`}
      >
        <div className="flex items-center z-10">
          <Link href="/">
            <Image
              src={logoSrc}
              width={100}
              height={100}
              alt="personal-logo"
              className={`transition-all duration-500 ${
                scrolled ? "md:h-10 h-8" : "md:h-15 h-10"
              }`}
            />
          </Link>
        </div>
        <div className="items-center gap-1 hidden md:flex z-10">
          <ul
            className={`hidden md:flex items-center text-black dark:text-white uppercase font-medium tracking-wide space-x-1 transition-all duration-500 ${
              scrolled ? "text-xs" : "text-sm"
            }`}
          >
            <Link href="#home">
              <li className="px-3 py-2 hover:bg-neutral-500/10 dark:hover:bg-white/10 rounded-full transition-colors">
                Home
              </li>
            </Link>
            <Link href="#about">
              <li className="px-3 py-2 hover:bg-neutral-500/10 dark:hover:bg-white/10 rounded-full transition-colors">
                About me
              </li>
            </Link>
            <Link href="#skills">
              <li className="px-3 py-2 hover:bg-neutral-500/10 dark:hover:bg-white/10 rounded-full transition-colors">
                Skills
              </li>
            </Link>
            <Link href="#projects">
              <li className="px-3 py-2 hover:bg-neutral-500/10 dark:hover:bg-white/10 rounded-full transition-colors">
                Projects
              </li>
            </Link>
            <Link href="#contact">
              <li className="px-3 py-2 hover:bg-neutral-500/10 dark:hover:bg-white/10 rounded-full transition-colors">
                Contact
              </li>
            </Link>
            <Link href={""} className="flex items-center space-x-1 text-xs  hover:bg-neutral-500/10 dark:hover:bg-white/10 px-4 py-2 transition-colors duration-300 rounded-full">
              <Image src={githubLogo} alt="github logo" className="" width={16} height={16} />
              <p className="">46.8k</p>
            </Link>
          </ul>
          <div className="flex items-center gap-4 ml-4">
            <ThemeSwitcher />
            <Button download="praise_d_bulider.pdf" href="/praise_d_bulider.pdf" className={scrolled ? "text-xs py-2 px-4" : "text-sm"}>
              Download CV
            </Button>
          </div>
        </div>
        {/* MOBILE VIEW */}
        <div className="md:hidden block">
          <button
            onClick={() => {
              setIsNavOpen(!isNavOpen);
            }}
            className={`${
              isNavOpen ? "bg-neutral-500/10" : ""
            } p-1 h-10 w-10 dark:hover:bg-neutral-500/10 flex flex-col rounded-full items-center justify-center transition-all`}
          >
            {isNavOpen ? (
              <X className="transition-all" />
            ) : (
              <div className="space-y-2 transition-all">
                <div className="h-0.5 bg-black dark:bg-white w-6 rounded-full" />
                <div className="h-0.5 bg-black dark:bg-white w-3 rounded-full" />
              </div>
            )}
          </button>
        </div>
        <div
          className={`-z-10 gap-1 border-l w-screen border-black/50 dark:border-white/10 absolute top-14 md:hidden ${
            isNavOpen
              ? "right-0 opacity-100 scale-100"
              : "-right-[300px] opacity-0 scale-95"
          } transition-all duration-300 h-screen dark:bg-black bg-white border-t border-white/10 px-6 py-8`}
          onClick={() => setIsNavOpen(false)}
        >
          <ul className="flex flex-col gap-2 text-black dark:text-white uppercase text-sm font-semibold tracking-wide mb-8">
            <Link href="#home">
              <li className="px-3 py-1.5 hover:bg-neutral-500/10 rounded-full transition-colors">
                Home
              </li>
            </Link>
            <Link href="#about">
              <li className="px-3 py-1.5 hover:bg-neutral-500/10 rounded-full transition-colors">
                About me
              </li>
            </Link>
            <Link href="#skills">
              <li className="px-3 py-1.5 hover:bg-neutral-500/10 rounded-full transition-colors">
                Skills
              </li>
            </Link>
            <Link href="#projects">
              <li className="px-3 py-1.5 hover:bg-neutral-500/10 rounded-full transition-colors">
                Projects
              </li>
            </Link>
            <Link href="#contact">
              <li className="px-3 py-1.5 hover:bg-neutral-500/10 rounded-full transition-colors">
                Contact
              </li>
            </Link>
            <Link href={""} className="flex items-center space-x-1 text-xs  hover:bg-neutral-500/10 dark:hover:bg-white/10 px-4 py-2 transition-colors duration-300 rounded-full">
              <Image src={githubLogo} alt="github logo" className="" width={16} height={16} />
              <p className="">46.8k</p>
            </Link>
            <Button className="text-sm text-nowrap">Download CV</Button>
          </ul>

          <ThemeSwitcher />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
