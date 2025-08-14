// src/pages/Contact.jsx
import React, { useEffect } from "react";
import { styled } from "@mui/system";
import { Box, Typography, Container } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import { motion } from "framer-motion";
import contactBg from "../assets/contcatbgone.svg";

// ===== Styled Components =====
const ContactWrapper = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  backgroundImage: `url(${contactBg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: theme.spacing(8, 2),
  [theme.breakpoints.down("md")]: { padding: theme.spacing(6, 2) },
  [theme.breakpoints.down("sm")]: { padding: theme.spacing(4, 1) },
}));

const Overlay = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.6)",
  zIndex: 1,
}));

const ContentContainer = styled(Container)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  textAlign: "center",
  color: "#fff",
}));

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "2.5rem",
  marginBottom: theme.spacing(2),
  color: "#FF5722",
  [theme.breakpoints.down("md")]: { fontSize: "2rem" },
  [theme.breakpoints.down("sm")]: { fontSize: "1.8rem" },
}));

const Subtitle = styled(Typography)(({ theme }) => ({
  maxWidth: "600px",
  margin: "0 auto",
  marginBottom: theme.spacing(6),
  fontSize: "1.1rem",
  [theme.breakpoints.down("sm")]: { fontSize: "1rem", marginBottom: theme.spacing(4) },
}));

const InfoSection = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: theme.spacing(4),
  backgroundColor: "#fff",
  color: "#333",
  padding: theme.spacing(6),
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  [theme.breakpoints.down("md")]: { gridTemplateColumns: "1fr", padding: theme.spacing(4) },
}));

const InfoCard = styled(Box)(({ theme }) => ({
  textAlign: "center",
  "& svg": { fontSize: "2.5rem", color: "#FF5722", marginBottom: theme.spacing(2) },
  "& h6": { fontWeight: 600, marginBottom: theme.spacing(1) },
  "& p": { color: "#555", marginBottom: theme.spacing(1) },
  "& a": {
    color: "#FF5722",
    fontWeight: 500,
    textDecoration: "none",
    "&:hover": { textDecoration: "underline" },
  },
}));

// ===== Motion Variants =====
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const fadeUpDelay = (delay = 0) => ({
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
});

// ===== Component =====
const Contact = () => {
  useEffect(() => {
    document.title = "Contact - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <Box position="relative">
      <ContactWrapper>
        <Overlay />
        <ContentContainer>
          {/* Title and Subtitle */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <Title>CONTACT US</Title>
            <Subtitle>
              Need an expert? You are more than welcome to leave your contact info and we will be in touch shortly.
            </Subtitle>
          </motion.div>

          {/* Info Section */}
          <InfoSection>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpDelay(0.1)}
            >
              <InfoCard>
                <HomeIcon />
                <Typography variant="h6">VISIT US</Typography>
                <Typography variant="body2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </Typography>
                <a href="https://maps.google.com" target="_blank" rel="noreferrer">
                  2 Elizabeth St, London, UK
                </a>
              </InfoCard>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpDelay(0.2)}
            >
              <InfoCard>
                <CallIcon />
                <Typography variant="h6">CALL US</Typography>
                <Typography variant="body2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </Typography>
                <a href="tel:+442081167771">+44 (0) 208 116 7771</a>
              </InfoCard>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUpDelay(0.3)}
            >
              <InfoCard>
                <EmailIcon />
                <Typography variant="h6">CONTACT US</Typography>
                <Typography variant="body2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </Typography>
                <a href="mailto:example@domain.com">example@domain.com</a>
              </InfoCard>
            </motion.div>
          </InfoSection>
        </ContentContainer>
      </ContactWrapper>
    </Box>
  );
};

export default Contact;
