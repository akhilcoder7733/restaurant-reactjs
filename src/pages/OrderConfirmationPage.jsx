// src/pages/OrderConfirmationPage.jsx
import React, { useEffect } from "react";
import { Box, Typography, Button, Paper, Stack } from "@mui/material";
import { styled } from "@mui/system";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

const Wrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  // background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
}));

const Card = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(5),
  textAlign: "center",
  borderRadius: theme.shape.borderRadius * 3,
  maxWidth: 500,
  background: theme.palette.background.paper,
  boxShadow: theme.shadows[8],
}));

export default function OrderConfirmationPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);

    const duration = 1500;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ff0", "#ff4081", "#3f51b5", "#4caf50"],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ff0", "#ff4081", "#3f51b5", "#4caf50"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  useEffect(() => {
    document.title = "Confirm order - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <Wrapper>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 10 }}
      >
        <Card>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            🎉 Thank You for Your Order!
          </Typography>
          <Typography variant="body1" color="text.secondary" mb={3}>
            Your order has been placed successfully.
            <br /> We’ll notify you once it’s shipped.
          </Typography>

          <Stack spacing={2} mt={2}>
            <Button
              variant="contained"
              size="large"
              sx={{ borderRadius: 3, px: 4, py: 1, fontWeight: 600 }}
              onClick={() => navigate("/home")}
            >
              Continue Shopping
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{ borderRadius: 3, px: 4, py: 1, fontWeight: 600 }}
              onClick={() => navigate("/track-order")}
            >
              Track Order
            </Button>
          </Stack>
        </Card>
      </motion.div>
    </Wrapper>
  );
}
