import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Projects = () => {
  const projects = [{
    name: "Kiwiko",
    stack: "Saas, AI",
    image: "/kiwiko-image.png",
    href: "https://kiwiko.vercel.app/"
  }, {
    name: "Whop",
    stack: "Waitlist, Analytics",
    image: "/whop-image.svg",
    href: "https://whop-psi.vercel.app/"
  }, {
    name: "Inventory Management",
    stack: "Inventory, CMS",
    image: "/inventory-image.png",
    href: "https://praise-inventory-stum.vercel.app/"
  }, ]
  return (
    <section id="projects" className="pt-20 md:pt-50 px-4 md:px-0">
      <div>
        <div>
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between space-y-4 md:space-y-0 text-center md:text-left">
            <div className="order-2 md:order-1 text-zinc-400 font-semibold text-xl md:text-2xl flex items-center space-x-2 pb-2 md:pb-4">
              <p className="serif italic">Cool stuff I've built.</p>{" "}
              <div className="hidden sm:block h-0.5 w-12 md:w-20 bg-zinc-400" />
            </div>
            <h2 className="order-1 md:order-2 text-7xl sm:text-9xl md:text-[10rem] changa uppercase dark:text-white text-black leading-none">
              Projects
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 pt-10 md:pt-6">
            {projects.map((item, index) => {
              return <Link href={item.href} key={index} className="rounded-xl group block">
                  <div className="p-2 md:p-4 flex items-center justify-between mb-4">
                    <div className="">
                      <p className="text-xl md:text-2xl serif font-medium tracking-tight">{item.name}</p>
                      <p className="text-zinc-400 text-sm">{item.stack}</p>
                    </div>
                    <div className="">
                      <div className="bg-black dark:bg-white p-3 md:p-4 rounded-full text-white dark:text-black group-hover:rotate-45 transition-transform">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                  </div>
                  <div className="rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-black/5 dark:border-white/5">
                    <Image alt={item.name} src={item.image} height={1800} width={1800} className="w-full h-auto group-hover:scale-105 duration-500 transition-all object-cover" />
                  </div>
              </Link>
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
