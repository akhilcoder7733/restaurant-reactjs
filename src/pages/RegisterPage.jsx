import React, { useEffect, useState } from "react";
import { styled } from "@mui/system";
import {
  Box,
  Typography,
  IconButton,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import waveImage from "../assets/loginsvg.svg"; // Full-page background
import waveImageMobView from "../assets/loginmobview.svg"; // Full-page background
import CustomButton from "../components/CustomButton";
import { useNavigate } from "react-router-dom";
import { LightMode, DarkMode } from "@mui/icons-material";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import StyledTextField from "../components/StyledTextField";

// Root wrapper with background
const Root = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  minHeight: "100vh",
  backgroundImage: `url(${waveImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    backgroundImage: `url(${waveImageMobView})`,
  },
  [theme.breakpoints.down("sm")]: {},
}));

// Left Form Section
const LeftSection = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: theme.spacing(4),
  [theme.breakpoints.down("md")]: {
    flex: "none",
    padding: theme.spacing(3),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2),
  },
}));

// Inner Form Container
const FormContainer = styled(Box)(({ theme }) => ({
  maxWidth: "400px",
  width: "100%",
  [theme.breakpoints.down("sm")]: {
    maxWidth: "100%",
    marginTop: theme.spacing("30%"),
  },
}));

// Styled Text
const Subtitle = styled(Typography)(({ theme }) => ({
  color: "#7d8da1",
  fontWeight: 600,
  marginBottom: theme.spacing(1),
}));

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  marginBottom: theme.spacing(1),
  span: {
    color: "#2d9cdb",
  },
}));

const Description = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  color: "#7d8da1",
}));

// Button Group
const ButtonGroup = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),

  // small screen: stack buttons vertically
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    width: "100%", // full width container
    "& > button": {
      width: "100%", // each button full width
    },
  },
}));

// Right Side placeholder
const RightSection = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "flex-start",
  padding: theme.spacing(2),
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

const StyledLinkText = styled(Typography)(({ theme }) => ({
  color: "#2d9cdb",
  fontWeight: 500,
  cursor: "pointer",
  display: "inline-block",
  transition: "color 0.3s ease",
  "&:hover": {
    color: "#238ac7",
    textDecoration: "underline",
  },
}));

export default function RegisterPage() {
  const navigate = useNavigate();
  const { mode, toggleTheme } = useContext(ThemeContext);

  const [showPassword, setShowPassword] = useState(false);
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleReset = () => {
    setFname("");
    setLname("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
  };
  useEffect(() => {
    document.title = "Register - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  return (
    <Root>
      <LeftSection>
        <FormContainer data-aos="fade-up">
          <Subtitle variant="body2">START FOR FREE</Subtitle>

          <Title variant="h4">
            Create new account<span>.</span>
          </Title>

          <Description variant="body2">
            Already a Member?{" "}
            <StyledLinkText onClick={() => navigate("/")}>
              Log In
            </StyledLinkText>
          </Description>

          {/* Name Fields */}
          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <StyledTextField
              label="First name"
              fullWidth
              size="small"
              value={fname}
              onChange={(e) => setFname(e.target.value)}
            />
            <StyledTextField
              label="Last name"
              fullWidth
              size="small"
              value={lname}
              onChange={(e) => setLname(e.target.value)}
            />
          </Box>

          {/* Email */}
          <StyledTextField
            label="Email"
            fullWidth
            size="small"
            sx={{ mb: 2 }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <StyledTextField
            label="Password"
            type={showPassword ? "text" : "password"}
            fullWidth
            size="small"
            sx={{ mb: 3 }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                sx={{
                  color: "#2d9cdb",
                  "&.Mui-checked": {
                    color: "#2d9cdb",
                  },
                }}
              />
            }
            label="Show password"
            sx={{
              mb: 3,
              color: "text.secondary",
              userSelect: "none",
            }}
          />

          {/* Buttons */}
          <ButtonGroup>
            <CustomButton
              variant="outlined"
              fullWidth
              sx={{
                backgroundColor: "background.paper",
                color: "text.secondary",
                "&:hover": { backgroundColor: "action.hover" },
              }}
              onClick={handleReset}
            >
              Reset
            </CustomButton>

            <CustomButton
              variant="contained"
              sx={{
                backgroundColor: "#2d9cdb",
                color: "#fff",
                "&:hover": { backgroundColor: "#238ac7" },
              }}
            >
              Register
            </CustomButton>
          </ButtonGroup>
        </FormContainer>
      </LeftSection>

      <RightSection>
        <IconButton
          onClick={toggleTheme}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            color: "text.primary",
            backgroundColor: "background.paper",
            borderRadius: "10px",
            "&:hover": {
              backgroundColor: "action.hover",
            },
          }}
        >
          {mode === "light" ? <DarkMode /> : <LightMode />}
        </IconButton>
      </RightSection>
    </Root>
  );
}
