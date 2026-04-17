import Button from "../ui/Button";
import HeroImage from "../ui/HeroImage";
import SocialsContainer from "../ui/SocialsContainer";

const Hero = () => {
  return (
    <section id="home" className="pt-20 md:pt-30 relative overflow-hidden">
      <div className="px-4 md:px-0">
        <div className="">
          <div className="w-full">
            <p className="font-medium text-xl md:text-2xl px-2 md:px-4">Hi there,</p>
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-4">
              <h1 className="text-7xl sm:text-9xl md:text-[12rem] changa uppercase bg-linear-to-b dark:from-white dark:to-neutral-500 leading-[0.8] md:leading-[0.7] bg-clip-text text-transparent">
                I'm Praise
              </h1>
              <div className="hidden md:block h-24 md:h-36 w-0.5 bg-black dark:bg-white" />
              <p className="text-xl md:text-2xl leading-tight tracking-tight max-w-xs md:max-w-none">
                Fullstack Mobile & Web Developer. <br className="hidden md:block" /> Based in{" "}
                <span className="bg-linear-to-r from-green-500 via-white to-green-500 bg-clip-text text-transparent font-semibold">
                  Nigeria
                </span>
              </p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-start justify-between px-2 md:pl-5 mt-8 md:mt-0">
            <div className="text-zinc-600 dark:text-zinc-400 text-lg md:text-xl pt-4 md:pt-6 max-w-lg">
              <p className="">
                A software developer passionate about crafting bold and
                memorable full-stack projects 😍. Fullstack web and mobile
                developer
              </p>
              <div className="flex pt-8 md:pt-6 flex-col gap-10 md:gap-20">
                <Button href="#contact" className="w-fit">Contact ME</Button>
              </div>
            </div>
            <div className="relative md:absolute md:top-30 md:-right-30 mt-12 md:mt-0 w-full md:w-auto flex justify-center md:flex-none">
              <HeroImage />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-12 md:mt-0 md:pb-100">
        <SocialsContainer />
      </div>
    </section>
  );
};

export default Hero;
