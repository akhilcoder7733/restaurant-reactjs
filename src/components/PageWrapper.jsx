// src/components/PageWrapper.jsx
import React from "react";
import { motion } from "framer-motion";

const pageVariants = {
  initial: {
    opacity: 0,
    rotateY: 90,
    transformOrigin: "left center",
    boxShadow: "0 0 0 rgba(0,0,0,0)",
  },
  in: {
    opacity: 1,
    rotateY: 0,
    transformOrigin: "left center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
  },
  out: {
    opacity: 0,
    rotateY: -90,
    transformOrigin: "right center",
    boxShadow: "0 0 0 rgba(0,0,0,0)",
  },
};

const pageTransition = {
  type: "tween",
  ease: [0.77, 0, 0.175, 1], // smooth cubic easing
  duration: 0.6,
};

export default function PageWrapper({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      style={{
        minHeight: "100%",
        width: "100%",
        position: "relative",
        transformStyle: "preserve-3d",
        perspective: "1200px", // important for 3D effect
        background: "inherit",
      }}
    >
      {children}
    </motion.div>
  );
}
