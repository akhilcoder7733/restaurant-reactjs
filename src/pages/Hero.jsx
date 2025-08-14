// src/pages/Hero.jsx
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { styled, useTheme } from "@mui/system";
import heroImage from "../assets/bghero.svg";
import heroBgImageLight from "../assets/contcatbgone.svg";
import heroBgImageDark from "../assets/loginsvg.svg"; // create dark version if needed

// ----- Styled Components -----
const HeroContainer = styled(Box)(({ theme, bgImage }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(10, 8),
  paddingTop: `calc(${theme.spacing(6)} + 64px)`,
  backgroundImage: `url(${bgImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  minHeight: "80vh",
  color: theme.palette.text.primary,

  [theme.breakpoints.down("md")]: {
    flexDirection: "column-reverse",
    textAlign: "center",
    padding: theme.spacing(8, 4),
  },
  [theme.breakpoints.down("sm")]: {
    paddingTop: `calc(${theme.spacing(6)} + 64px)`,
  },
}));

const HeroText = styled(Box)(({ theme }) => ({
  maxWidth: "600px",
  [theme.breakpoints.down("md")]: { maxWidth: "100%", marginTop: theme.spacing(4) },
}));

const HeroTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 800,
  fontSize: "3rem",
  marginBottom: theme.spacing(3),
  lineHeight: 1.2,
  color: theme.palette.text.primary,
  [theme.breakpoints.down("md")]: { fontSize: "2.5rem" },
  [theme.breakpoints.down("sm")]: { fontSize: "2rem" },
}));

const HeroSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.2rem",
  marginBottom: theme.spacing(4),
  color: theme.palette.text.secondary,
  [theme.breakpoints.down("md")]: { fontSize: "1.1rem" },
  [theme.breakpoints.down("sm")]: { fontSize: "1rem" },
}));

const HeroButtons = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(3),
  [theme.breakpoints.down("sm")]: { flexDirection: "column", gap: theme.spacing(2) },
}));

const HeroButtonPrimary = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontWeight: 700,
  padding: theme.spacing(1.5, 4),
  borderRadius: "12px",
}));

const HeroButtonSecondary = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontWeight: 700,
  padding: theme.spacing(1.5, 4),
  borderRadius: "12px",
  backgroundColor: theme.palette.action.hover,
  color: theme.palette.text.primary,
  borderColor: theme.palette.divider,
  "&:hover": { backgroundColor: theme.palette.action.selected },
}));

const HeroImage = styled("img")(({ theme }) => ({
  maxWidth: "500px",
  width: "100%",
  borderRadius: "20px",
  [theme.breakpoints.down("md")]: { maxWidth: "400px", marginBottom: theme.spacing(4) },
  [theme.breakpoints.down("sm")]: { maxWidth: "300px" },
}));

// ----- Hero Component -----
export default function Hero() {
  const theme = useTheme();
  const bgImage =
    theme.palette.mode === "dark" ? heroBgImageDark : heroBgImageLight;

  return (
    <HeroContainer bgImage={bgImage}>
      <HeroText>
        <HeroTitle>Delicious Meals Delivered to Your Doorstep</HeroTitle>
        <HeroSubtitle>
          Explore our menu and enjoy fresh, tasty food from the comfort of your home. Fast,
          reliable, and satisfying.
        </HeroSubtitle>
        <HeroButtons>
          <HeroButtonPrimary variant="contained" color="primary">
            Order Now
          </HeroButtonPrimary>
          <HeroButtonSecondary variant="outlined">View Menu</HeroButtonSecondary>
        </HeroButtons>
      </HeroText>
      <HeroImage src={heroImage} alt="Delicious Food" />
    </HeroContainer>
  );
}
