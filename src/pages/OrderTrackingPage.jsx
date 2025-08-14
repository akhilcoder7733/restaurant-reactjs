// src/pages/OrderTrackingPage.jsx
import React, { useEffect, useState } from "react";
import { styled } from "@mui/system";
import { Box, Typography, useTheme } from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import HomeIcon from "@mui/icons-material/Home";

const Container = styled(Box)(({ theme }) => ({
  // backgroundColor: theme.palette.background.default,
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
  transition: "background-color 0.3s ease",
}));

const Card = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: "12px",
  boxShadow: theme.shadows[4],
  padding: "24px",
  maxWidth: "700px",
  width: "100%",
  transition: "background-color 0.3s ease",
  [theme.breakpoints.down("md")]: {
    padding: "20px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "16px",
  },
}));

const HeaderRow = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "8px",
}));

const ProgressBar = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginTop: "30px",
  position: "relative",
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
}));

const ProgressStep = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  flex: 1,
  position: "relative",
  [theme.breakpoints.down("sm")]: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: "30px",
  },
}));

const StepCircle = styled(Box)(({ theme, active }) => ({
  width: "28px",
  height: "28px",
  borderRadius: "50%",
  backgroundColor: active ? "green" : theme.palette.grey[400],
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: theme.palette.common.white,
  zIndex: 1,
  transition: "background-color 0.5s ease",
}));

const StepLine = styled(Box)(({ theme, progress, vertical }) => ({
  position: "absolute",
  background: vertical
    ? `linear-gradient(to bottom, ${theme.palette.primary.main} ${progress}%, ${theme.palette.grey[400]} ${progress}%)`
    : `linear-gradient(to right, green ${progress}%, ${theme.palette.grey[400]} ${progress}%)`,
  transition: "background 0.4s ease",
  zIndex: 0,
  ...(vertical
    ? {
        top: "28px",
        left: "14px",
        width: "4px",
        height: "calc(100% - 28px)",
      }
    : {
        top: "14px",
        left: "50%",
        height: "4px",
        width: "100%",
      }),
  [theme.breakpoints.down("sm")]: {
    ...(vertical && { left: "14px" }),
  },
}));

const StepLabel = styled(Typography)(({ theme }) => ({
  marginTop: "8px",
  fontSize: "14px",
  textAlign: "center",
  color: theme.palette.text.primary,
  [theme.breakpoints.down("sm")]: {
    marginTop: 0,
    marginLeft: "12px",
    textAlign: "left",
  },
}));

const order = {
  id: "Y34XDHR",
  arrivalDate: "08/18/2025",
  trackingNumber: "24339482904809482",
  steps: [
    { label: "Order Processed", icon: <AssignmentTurnedInIcon /> },
    { label: "Order Shipped", icon: <Inventory2Icon /> },
    { label: "Order En Route", icon: <LocalShippingIcon /> },
    { label: "Order Arrived", icon: <HomeIcon /> },
  ],
};
export default function OrderTrackingPage() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isVertical, setIsVertical] = useState(false);

  useEffect(() => {
    document.title = "Track order - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Detect vertical layout on small screens
  useEffect(() => {
    const handleResize = () =>
      setIsVertical(window.innerWidth < theme.breakpoints.values.sm);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [theme.breakpoints.values.sm]);

  // Simulate step-by-step progress
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < order.steps.length) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Animate line progress smoothly
  useEffect(() => {
    if (activeStep > 0 && activeStep <= order.steps.length) {
      let p = 0;
      const timer = setInterval(() => {
        p += 2; // smoother smaller increments
        if (p <= 100) {
          setProgress(p);
        } else {
          clearInterval(timer);
          setProgress(0);
        }
      }, 16); // ~60fps
      return () => clearInterval(timer);
    }
  }, [activeStep]);

  return (
    <Container>
      <Card>
        <HeaderRow>
          <Typography variant="subtitle1">
            ORDER{" "}
            <Typography component="span" color="primary" fontWeight="bold">
              #{order.id}
            </Typography>
          </Typography>
          <Box textAlign="right">
            <Typography variant="body2">
              Expected Arrival: {order.arrivalDate}
            </Typography>
            <Typography variant="body2">
              USPS{" "}
              <Typography component="span" fontWeight="bold">
                {order.trackingNumber}
              </Typography>
            </Typography>
          </Box>
        </HeaderRow>

        {/* Progress Steps */}
        <ProgressBar>
          {order.steps.map((step, index) => (
            <ProgressStep key={index}>
              <StepCircle active={index < activeStep}>{step.icon}</StepCircle>
              {index < order.steps.length - 1 && (
                <StepLine
                  vertical={isVertical}
                  progress={
                    index < activeStep - 1
                      ? 100
                      : index === activeStep - 1
                      ? progress
                      : 0
                  }
                />
              )}
              <StepLabel>{step.label}</StepLabel>
            </ProgressStep>
          ))}
        </ProgressBar>
      </Card>
    </Container>
  );
}
