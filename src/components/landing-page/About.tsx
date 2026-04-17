import React from "react";
import Button from "../ui/Button";
import Image from "next/image";
import AboutImage from "../ui/AboutImage";
import { Briefcase, Clock, Folder } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="pt-20 md:pt-30 px-4 md:px-0">
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-12 md:space-y-0 md:space-x-12">
        <div className="w-full md:w-auto flex justify-center md:block">
           <AboutImage />
        </div>
        
        <div className="flex-1">
          <h2 className="text-6xl sm:text-8xl md:text-[10rem] changa uppercase text-center md:text-right leading-none mb-8 md:mb-0">
            About Me
          </h2>
          
          <div className="flex flex-row items-center md:justify-between space-x-8 w-fit mx-auto space-y-8 sm:space-y-0 sm:space-x-10 my-10 md:my-6">
            <div className="text-xl md:text-2xl space-y-4 group text-center sm:text-left">
              <Clock className="mx-auto sm:mx-0 group-hover:text-orange-500 transition-colors" />
              <div className=" flex items-center justify-between space-x-6 text-orange-500">
                <p className="serif font-semibold tracking-wide">Experience</p>
                <p className="serif font-semibold italic text-2xl md:text-3xl">2+<span className="text-sm text-zinc-400">years</span></p>
              </div>
            </div>
            <div className="block w-0.5 h-20 md:h-30 bg-black/50 dark:bg-white/50" />
            <div className="text-xl md:text-2xl space-y-4 group text-center sm:text-left">
              <Briefcase className="mx-auto sm:mx-0 group-hover:text-green-500 transition-colors" />
              <div className=" flex items-center justify-between space-x-6 text-green-500">
                <p className="serif font-semibold tracking-wide">Work</p>
                <p className="serif font-semibold italic text-2xl md:text-3xl">2</p>
              </div>
            </div>
          </div>
          <p className="text-lg md:text-2xl text-justify py-4 md:py-2 text-zinc-700 dark:text-zinc-300 leading-relaxed">
            I’m a product-focused software developer who enjoys turning ideas
            into working systems. I’m not just interested in building products,
            but in understanding how they create value — how they scale,
            generate revenue, and move beyond simple ideas. This has led me to
            work on systems around startup discovery and monetization, where
            both execution and product thinking matter. I tend to think in terms
            of systems, flows, and outcomes rather than just features, with a
            growing focus on building scalable, high-leverage software.
          </p>
          <div className="flex justify-center w-full mt-6">
            <Button href="#contact">Contact me</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
