import { styled } from "@mui/system";
import bgImage from "./assets/fullsvg.svg";

const AppWrapper = styled("div")(({ theme }) => ({
  minHeight: "100vh",
  backgroundImage: `url(${bgImage})`,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundColor: theme.palette.background.default, // theme-aware background
  color: theme.palette.text.primary, // so text also changes color
  transition: "background-color 0.3s ease, color 0.3s ease", // smooth transition
}));

export default AppWrapper;
