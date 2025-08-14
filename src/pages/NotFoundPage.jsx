// src/pages/NotFoundPage.jsx
import React, { useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";
import { styled } from "@mui/system";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// ===== Styled Components =====
const Root = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: theme.palette.background.default,
  textAlign: "center",
  padding: theme.spacing(4),
}));

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "6rem",
  color: theme.palette.primary.main,
  [theme.breakpoints.down("sm")]: {
    fontSize: "4rem",
  },
}));

const Subtitle = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  fontSize: "1.5rem",
  marginBottom: theme.spacing(3),
  color: theme.palette.text.secondary,
}));

const StyledButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1, 4),
  fontWeight: 600,
  fontSize: "1rem",
  borderRadius: 12,
}));

// ===== Motion Variants =====
const pageVariants = {
  initial: { opacity: 0, scale: 0.8 },
  in: { opacity: 1, scale: 1 },
  out: { opacity: 0, scale: 0.8 },
};

const pageTransition = {
  type: "spring",
  stiffness: 120,
  damping: 20,
};

// ===== Component =====
export default function NotFoundPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "404 - Page Not Found";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <Root>
        <Title>404</Title>
        <Subtitle>Oops! The page you are looking for does not exist.</Subtitle>
        <StyledButton
          variant="contained"
          color="primary"
          onClick={() => navigate("/home")}
        >
          Go Back Home
        </StyledButton>
      </Root>
    </motion.div>
  );
}
