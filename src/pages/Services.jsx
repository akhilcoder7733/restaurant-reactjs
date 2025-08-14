// src/pages/Services.jsx
import React, { useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";
import { styled } from "@mui/system";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import TakeoutDiningIcon from "@mui/icons-material/TakeoutDining";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

// ----- Styled Components -----
const PageContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(6),
  paddingTop: `calc(${theme.spacing(6)} + 64px)`,
  paddingBottom: theme.spacing(8), // extra space so last card is visible
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(4),
    paddingTop: `calc(${theme.spacing(4)} + 64px)`,
    paddingBottom: theme.spacing(6),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
    paddingTop: `calc(${theme.spacing(2)} + 56px)`,
    paddingBottom: theme.spacing(4),
  },
}));



const Header = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: theme.spacing(6),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    gap: theme.spacing(2),
  },
}));

const ServicesGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: theme.spacing(4),
  [theme.breakpoints.down("md")]: { gridTemplateColumns: "repeat(2, 1fr)" },
  [theme.breakpoints.down("sm")]: { gridTemplateColumns: "1fr" },
}));

const ServiceCard = styled(Box)(({ theme }) => ({
  borderRadius: "16px",
  padding: theme.spacing(4),
  background: theme.palette.mode === "dark" ? "#1e1e1e" : "#fff",
  textAlign: "center",
  boxShadow: theme.shadows[3],
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: theme.shadows[6],
  },
}));

const ServiceIconWrapper = styled(Box)(({ theme }) => ({
  fontSize: 60,
  color: theme.palette.primary.main,
  marginBottom: theme.spacing(2),
}));

const ServiceTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "1.2rem",
  marginBottom: theme.spacing(1),
}));

const ServiceDesc = styled(Typography)(({ theme }) => ({
  fontSize: "0.95rem",
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(2),
}));

const LearnMoreButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  fontWeight: 600,
  color: theme.palette.primary.main,
}));


// ----- Component -----
export default function Services() {
  const services = [
    {
      id: 1,
      title: "Dine-In Experience",
      description:
        "Enjoy a cozy and delightful dining experience at our restaurant with a wide variety of dishes.",
      icon: <RestaurantIcon fontSize="inherit" />,
    },
    {
      id: 2,
      title: "Takeaway Orders",
      description:
        "Order your favorite meals online and pick them up easily from our restaurant.",
      icon: <TakeoutDiningIcon fontSize="inherit" />,
    },
    {
      id: 3,
      title: "Home Delivery",
      description:
        "Get your food delivered fresh and hot to your doorstep, fast and reliable.",
      icon: <LocalShippingIcon fontSize="inherit" />,
    },
  ];

  useEffect(() => {
      document.title = "Services - Terminal Wizard";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

  return (
    <PageContainer>

        <Header>
          <Box data-aos="fade-up" data-aos-delay="100">
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Our Services
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Explore the services we provide to make your dining experience perfect.
            </Typography>
          </Box>
          <Button variant="contained" color="primary">
            Book a Table
          </Button>
        </Header>

      <ServicesGrid>
        {services.map((service, index) => (

            <ServiceCard data-aos="fade-up" data-aos-delay="200">
              <ServiceIconWrapper>{service.icon}</ServiceIconWrapper>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDesc>{service.description}</ServiceDesc>
              <LearnMoreButton>Learn More</LearnMoreButton>
            </ServiceCard>
        ))}
      </ServicesGrid>
    </PageContainer>
  );
}
