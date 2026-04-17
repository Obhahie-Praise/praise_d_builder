"use client";
import { Mail, Phone } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";

const SocialsContainer = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const gitLogo =
    mounted && resolvedTheme === "dark" ? "/github.svg" : "/github-light.svg";
  const tiktokLogo =
    mounted && resolvedTheme === "dark"
      ? "/tiktok-dark.svg"
      : "/tiktok-light.svg";
  const twitterLogo =
    mounted && resolvedTheme === "dark" ? "/twitter.svg" : "/twitter-light.svg";

  return (
    <div className="font-medium text-sm space-y-3 pt-6 pl-5">
      <Link
        href={"https://github.com/Obhahie-Praise"}
        target="_blank"
        className="transition-all rounded-full hover:opacity-50 flex items-center space-x-1"
      >
        <Image src={gitLogo} alt="github link" width={18} height={18} />
        <p>/Obhahie-Praise</p>
      </Link>
      <Link
        href={"mailto:obhahiepraise@gmail.com"}
        className="transition-all rounded-full hover:opacity-50 flex items-center space-x-1"
      >
        <Mail width={18} height={18} className="text-black dark:text-white" />
        <p>obhahiepraise@gmail.com</p>
      </Link>
      <Link
        href={"tel:+2348100000000"}
        className="transition-all rounded-full hover:opacity-50 flex items-center space-x-1"
      >
        <Phone width={18} height={18} fill={mounted && resolvedTheme === "dark" ? "white" : "black"} stroke="" className="text-black dark:text-white" />
        <p>+234 915 331 2182, +234 902 229 6251</p>
      </Link>
      <Link
        href={""}
        className="transition-all rounded-full hover:opacity-50 flex items-center space-x-1"
      >
        <Image src={tiktokLogo} alt="tiktok link" width={18} height={18} />
        <p>/obhahiepraise</p>
      </Link>
      <Link
        href={""}
        className="transition-all rounded-full hover:opacity-50 flex items-center space-x-1"
      >
        <Image src={twitterLogo} alt="twitter link" width={18} height={18} />
        <p>/obhahiepraise</p>
      </Link>
    </div>
  );
};

export default SocialsContainer;
