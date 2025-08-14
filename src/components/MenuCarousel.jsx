// src/components/FullMenuPage.jsx
import React from "react";
import { styled } from "@mui/system";
import { Box, Card, CardContent, CardMedia, Typography, Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import fakeMenuData from "../data/fakeMenuData";

// Wrapper for the whole menu page
const PageWrapper = styled(Box)(({ theme }) => ({
  padding: "20px",
  backgroundColor: theme.palette.background.default,
  ".swiper": {
    paddingBottom: "30px",
  },
}));

// Section wrapper for each cuisine
const CuisineSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(6),
}));

// Styled card
const StyledCard = styled(Card)(({ theme }) => ({
  maxWidth: 300,
  borderRadius: "16px",
  boxShadow: theme.shadows[4],
  transition: "transform 0.3s ease",
  "&:hover": {
    transform: "scale(1.05)",
  },
  [theme.breakpoints.down("md")]: {
    maxWidth: 250,
  },
  [theme.breakpoints.down("sm")]: {
    maxWidth: "100%",
  },
}));

// Card image
const StyledCardMedia = styled(CardMedia)(({ theme }) => ({
  height: 180,
  borderTopLeftRadius: "16px",
  borderTopRightRadius: "16px",
  [theme.breakpoints.down("md")]: {
    height: 150,
  },
  [theme.breakpoints.down("sm")]: {
    height: 140,
  },
}));

// Card content
const StyledCardContent = styled(CardContent)(({ theme }) => ({
  padding: "16px",
  "&:last-child": {
    paddingBottom: "16px",
  },
}));

// Typography styles
const ItemName = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: "1rem",
  marginBottom: "8px",
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
  },
}));

const ItemPrice = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  color: theme.palette.primary.main,
  marginBottom: "8px",
}));

const ItemDescription = styled(Typography)(({ theme }) => ({
  fontSize: "0.85rem",
  color: theme.palette.text.secondary,
  marginBottom: "12px",
}));

const OrderButton = styled(Button)(({ theme }) => ({
  textTransform: "none",
  borderRadius: "8px",
  padding: "6px 14px",
  fontWeight: 600,
}));

export default function MenuCarousel() {
  return (
    <PageWrapper>
      {fakeMenuData.map((cuisineBlock) => (
        <CuisineSection key={cuisineBlock.cuisine}>
          {/* Section Header */}
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>
            {cuisineBlock.cuisine} Specials
          </Typography>

          {/* Carousel */}
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={4}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              1200: { slidesPerView: 4 },
              900: { slidesPerView: 3 },
              600: { slidesPerView: 2 },
              0: { slidesPerView: 1 },
            }}
          >
            {cuisineBlock.items.map((item) => (
              <SwiperSlide key={item.id}>
                <StyledCard>
                  <StyledCardMedia image={item.image} title={item.name} />
                  <StyledCardContent>
                    <ItemName>{item.name}</ItemName>
                    <ItemPrice>{item.price}</ItemPrice>
                    <ItemDescription>{item.description}</ItemDescription>
                    <OrderButton variant="contained">Order Now</OrderButton>
                  </StyledCardContent>
                </StyledCard>
              </SwiperSlide>
            ))}
          </Swiper>
        </CuisineSection>
      ))}
    </PageWrapper>
  );
}
