"use client";
import { useTheme } from "next-themes";
import Image from "next/image";
import React, { useEffect } from "react";

const HeroImage = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  useEffect(() => {
    setMounted(true);
  });
  const heroImage =
    mounted && resolvedTheme === "dark"
      ? "/hero-img-2.svg"
      : "/hero-img-dark.svg";
  return (
    <div className="">
      <Image
        src={heroImage}
        height={800}
        width={800}
        alt="my-profile-picture"
        className=""
      />
    </div>
  );
};

export default HeroImage;
