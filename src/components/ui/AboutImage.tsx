"use client"

import { useTheme } from 'next-themes';
import Image from 'next/image'
import React, { useEffect } from 'react'

const AboutImage = () => {
      const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  useEffect(() => {
    setMounted(true);
  });
  const aboutImage =
    mounted && resolvedTheme === "dark"
      ? "/about-dark.svg"
      : "/about-light.svg";
  return (
    <Image src={aboutImage} alt="about image" height={600} width={600} className="" />
  )
}

export default AboutImage