// SplashScreen.jsx
import React, { useRef, useEffect } from "react";
import { Box } from "@mui/material";
import gsap from "gsap";
import FoodiezLogo from "../assets/Logo/Foodiez-logo.png"; // ✅ Logo import

export default function SplashScreen({ onFinish }) {
  const containerRef = useRef();

  useEffect(() => {
    const el = containerRef.current;

    gsap.fromTo(
      el,
      { clipPath: "circle(0% at 50% 50%)" },
      {
        clipPath: "circle(150% at 50% 50%)",
        duration: 1.8,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.to(el, {
            opacity: 0,
            duration: 0.6,
            delay: 0.3,
            ease: "power1.out",
            onComplete: onFinish,
          });
        },
      }
    );
  }, [onFinish]);

  return (
    <Box
      ref={containerRef}
      sx={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg, #44a4e4ff, #0950b9ff)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 2000,
        clipPath: "circle(0% at 50% 50%)",
      }}
    >
      <Box
        component="img"
        src={FoodiezLogo}
        alt="Foodiez Logo"
        sx={{
          width: 350,
          height: "auto",
          filter: "drop-shadow(0px 4px 8px rgba(0,0,0,0.3))",
        }}
      />
    </Box>
  );
}
