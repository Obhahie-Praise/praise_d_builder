import React from "react";

const Skills = () => {
  const skills = [
    "JavaScript",
    "TypeScript",
    "React Js",
    "React Native",
    "Expo",
    "Next Js",
    "Node Js",
    "Postgres SQL",
    "Python",
    "Tailwind CSS",
    "Git",
    "Vercel",
    "Polar",
    "Modal",
    "Rest APIs",
    "Prisma",
    "Drizzle"
  ];
  return (
    <section id="skills" className="pt-20 md:pt-50 px-4 md:px-0">
      <div>
        <div>
          <div className="flex flex-col md:flex-row items-center md:items-end justify-between space-y-4 md:space-y-0 text-center md:text-left">
            <h2 className="text-7xl sm:text-9xl md:text-[10rem] changa uppercase dark:text-white text-black leading-none">
              Skills
            </h2>
            <div className="text-zinc-400 font-semibold text-xl md:text-2xl flex items-center space-x-2 pb-2 md:pb-4">
              <div className="hidden sm:block h-0.5 w-12 md:w-20 bg-zinc-400" />
              <p className="serif italic">My Stack & Technologies.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-8 md:pt-6 justify-center md:justify-start">
            {skills.map((item, index) => {
              return (
                <div
                  key={index}
                  className="px-4 py-2 md:p-3 rounded-full border-black border dark:border-white/50 cursor-pointer hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors font-medium text-sm md:text-base"
                >
                  {item}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
