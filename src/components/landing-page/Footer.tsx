import React from "react";
import { ThemeSwitcher } from "../ui/ThemeSwitcher";
import Link from "next/link";

const Footer = () => {
  const footerLinks = [
    {
      name: "WhatsApp",
      href: "",
    },
    {
      name: "Twitter",
      href: "",
    },
    {
      name: "Email",
      href: "",
    },
    {
      name: "Github",
      href: "",
    },
  ];

  return (
    <section id="footer" className="py-10 px-4 md:px-0">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between space-y-10 md:space-y-0">
          <div className="flex items-center space-x-4 md:space-x-6">
            <p className="text-3xl md:text-[1.7rem] changa uppercase bg-linear-to-b dark:from-white dark:to-neutral-500 leading-none bg-clip-text text-transparent">
              praise
            </p>
            <div className="h-10 md:h-12 w-0.5 bg-black/30 dark:bg-white/30" />
            <p className="font-medium text-zinc-500 dark:text-zinc-400 leading-tight tracking-tight text-sm md:text-base">
              Fullstack Mobile & Web Developer. <br /> Based in{" "}
              <span className="bg-linear-to-r from-green-500 via-white to-green-500 bg-clip-text text-transparent font-semibold">
                Nigeria
              </span>
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end w-full md:w-auto">
            <div className="md:mb-4">
               <ThemeSwitcher />
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-3 pt-6 md:pt-0">
              {footerLinks.map((item, index) => {
                return (
                  <Link
                    href={item.href}
                    key={index}
                    className="px-4 py-2 rounded-full border border-black/20 dark:border-white/20 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all font-medium text-sm text-zinc-600 dark:text-zinc-400"
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
