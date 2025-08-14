import React, { useContext, useEffect, useState } from "react";
import { styled } from "@mui/system";
import {
  Box,
  Typography,
  IconButton,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { LightMode, DarkMode } from "@mui/icons-material";
import waveImage from "../assets/loginsvg.svg";
import waveImageMobView from "../assets/loginmobview.svg";
import CustomButton from "../components/CustomButton";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import StyledTextField from "../components/StyledTextField";
import { useAuth } from "../context/AuthContext";
import { useLoading } from "../context/LoadingContext";
import { useToast } from "../context/ToastContext";
import { useForm } from "react-hook-form";
import { useConfirmDialog } from "../context/ConfirmDialogContext";
import { motion } from "framer-motion";

// ===== Motion Variants =====
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerChildren = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

// ===== Styled Components (same as before) =====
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
  [theme.breakpoints.down("sm")]: { backgroundPosition: "bottom" },
}));

const LeftSection = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: theme.spacing(4),
  [theme.breakpoints.down("md")]: { flex: "none", padding: theme.spacing(3) },
  [theme.breakpoints.down("sm")]: { padding: theme.spacing(2) },
}));

const FormContainer = styled(Box)(({ theme }) => ({
  maxWidth: "400px",
  width: "100%",
  [theme.breakpoints.down("sm")]: { maxWidth: "100%", marginTop: theme.spacing("30%") },
}));

const Subtitle = styled(Typography)({ color: "#7d8da1", fontWeight: 600, marginBottom: 8 });
const Title = styled(Typography)({ fontWeight: 700, marginBottom: 8, span: { color: "#2d9cdb" } });
const Description = styled(Typography)({ marginBottom: 24, color: "#7d8da1" });

const ButtonGroup = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    width: "100%",
    "& > button": { width: "100%" },
  },
}));

const StyledLinkText = styled(Typography)({
  color: "#2d9cdb",
  fontWeight: 500,
  cursor: "pointer",
  display: "inline-block",
  transition: "color 0.3s ease",
  "&:hover": { color: "#238ac7", textDecoration: "underline" },
});

const RightSection = styled(Box)(({ theme }) => ({
  flex: 1,
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "flex-start",
  padding: theme.spacing(2),
  [theme.breakpoints.down("md")]: { display: "none" },
}));

// ===== LoginPage Component =====
export default function LoginPage() {
  const navigate = useNavigate();
  const { mode, toggleTheme } = useContext(ThemeContext);
  const { login } = useAuth();
  const { setLoading } = useLoading();
  const { showToast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const { showDialog } = useConfirmDialog();
  const { 
  register, 
  handleSubmit, 
  reset, 
  watch, 
  formState: { errors } 
} = useForm({
  defaultValues: {
    email: "test1@example.com",
    password: "dAGDS6fdwf87n"
  }
});


  const onSubmit = (data) => {
    setLoading(true);
    setTimeout(() => {
      login(data.email, data.password);
      setLoading(false);
      showToast("Login successful!", "success");
      navigate("/home");
    }, 2000);
  };

  const onError = () => showToast("Please fix the errors and try again", "error");

  const handleReset = () => {
    const isFormEmpty = !watch("email") && !watch("password");
    if (isFormEmpty) {
      reset();
      setShowPassword(false);
      return;
    }
    showDialog("Are you sure you want to reset?", () => {
      reset();  
      setShowPassword(false);
      showToast("Form reset successfully", "info");
    });
  };

  useEffect(() => {
    document.title = "Login - Terminal Wizard";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <Root>
      {/* Left Section */}
      <LeftSection>
        <motion.div initial="hidden" animate="visible" variants={staggerChildren}>
          <FormContainer>
            <motion.div variants={fadeUp}>
              <Subtitle variant="body2">WELCOME BACK</Subtitle>
            </motion.div>
            <motion.div variants={fadeUp}>
              <Title variant="h4">Log into your account<span>.</span></Title>
            </motion.div>
            <motion.div variants={fadeUp}>
              <Description variant="body2">
                New here?{" "}
                <StyledLinkText onClick={() => navigate("/register")}>
                  Create an account
                </StyledLinkText>
              </Description>
            </motion.div>

            {/* Form Start */}
            <motion.form variants={fadeUp} onSubmit={handleSubmit(onSubmit, onError)}>
              <motion.div variants={fadeUp}>
                <StyledTextField
                  label="Email"
                  fullWidth
                  size="small"
                  sx={{ mb: 2 }}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                  })}
                />
              </motion.div>

              <motion.div variants={fadeUp}>
                <StyledTextField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  fullWidth
                  size="small"
                  sx={{ mb: 1 }}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 6, message: "Password must be at least 6 characters" },
                  })}
                />
              </motion.div>

              <motion.div variants={fadeUp}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={showPassword}
                      onChange={(e) => setShowPassword(e.target.checked)}
                      sx={{ color: "#2d9cdb", "&.Mui-checked": { color: "#2d9cdb" } }}
                    />
                  }
                  label="Show password"
                  sx={{ mb: 3, color: "text.secondary", userSelect: "none" }}
                />
              </motion.div>

              <motion.div variants={fadeUp}>
                <ButtonGroup>
                  <CustomButton
                    type="button"
                    variant="outlined"
                    fullWidth
                    onClick={handleReset}
                    sx={{ backgroundColor: "background.paper", color: "text.secondary", "&:hover": { backgroundColor: "action.hover" } }}
                  >
                    Reset
                  </CustomButton>

                  <CustomButton
                    variant="contained"
                    type="submit"
                    sx={{ backgroundColor: "#2d9cdb", color: "#fff", "&:hover": { backgroundColor: "#238ac7" } }}
                  >
                    Login
                  </CustomButton>
                </ButtonGroup>
              </motion.div>
            </motion.form>
          </FormContainer>
        </motion.div>
      </LeftSection>

      {/* Right Section (Theme Toggle) */}
      <RightSection>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <IconButton
            onClick={toggleTheme}
            sx={{ border: "1px solid", borderColor: "divider", color: "text.primary", backgroundColor: "background.paper", borderRadius: "10px", "&:hover": { backgroundColor: "action.hover" } }}
          >
            {mode === "light" ? <DarkMode /> : <LightMode />}
          </IconButton>
        </motion.div>
      </RightSection>
    </Root>
  );
}
