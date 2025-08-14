import React, { useState, useContext, useEffect } from "react";
import { styled } from "@mui/system";
import {
  Box,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Avatar,
  Divider,
  Button,
  Fade,
  useMediaQuery,
  Badge,
  Typography,
  ListItem,
  Zoom,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LogoutIcon from "@mui/icons-material/Logout";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { ThemeContext } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import Logo from "../assets/Logo/logo-transparent.png";
import { useLoading } from "../context/LoadingContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { useConfirmDialog } from "../context/ConfirmDialogContext";
import { useCart } from "../context/CartContext";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import HomeIcon from "@mui/icons-material/Home";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import ListAltIcon from "@mui/icons-material/ListAlt";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import BuildIcon from "@mui/icons-material/Build"; // for Services

// ===== Styled Components =====
const HeaderContainer = styled(Box)(({ theme, hidden }) => ({
  height: "70px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0 20px",
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  position: "fixed",
  top: hidden ? "-80px" : 0, // hide when scrolling down
  left: 0,
  right: 0,
  zIndex: 1100,
  transition: "top 0.3s ease",
}));

const LeftSection = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "15px",
});

const RightSection = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "12px",
});

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  borderRadius: "5px",
  border: `1px solid ${theme.palette.divider}`,
  color: theme.palette.text.primary,
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
}));

const LogoImg = styled("img")({
  height: "40px",
  objectFit: "contain",
  cursor: "pointer",
});

const DrawerContent = styled(Box)(({ theme }) => ({
  width: 260,
  height: "100%",
  display: "flex",
  flexDirection: "column",
  padding: theme.spacing(2, 0),
  backgroundColor: theme.palette.background.default,
}));

const DrawerLogo = styled("img")({
  margin: "0 auto",
  display: "block",
  objectFit: "contain",
  height: 60,
});

const DrawerLink = styled(ListItemButton)(({ theme }) => ({
  padding: theme.spacing(1.5, 3),
  borderRadius: "8px",
  margin: theme.spacing(0.5, 1),
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
    transform: "translateX(4px)",
  },
}));

const HoverCard = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: "60px",
  right: "20px",
  width: "250px",
  background:
    theme.palette.mode === "light"
      ? "rgba(255,255,255,0.8)"
      : "rgba(30,30,30,0.8)",
  backdropFilter: "blur(10px)",
  borderRadius: "12px",
  boxShadow: theme.shadows[4],
  padding: theme.spacing(2),
  zIndex: 2000,
  transformOrigin: "top right",
}));

const LogoutButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  borderRadius: "8px",
  padding: theme.spacing(1),
  background: "linear-gradient(135deg, #ff5f6d, #ffc371)",
  color: "#fff",
  fontWeight: "bold",
  textTransform: "none",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  "&:hover": {
    background: "linear-gradient(135deg, #ff4b2b, #ff416c)",
    boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
  },
}));

export default function Header() {
  const { toggleTheme, mode } = useContext(ThemeContext);
  const { logout, user } = useAuth();
  const { setLoading } = useLoading();
  const { showToast } = useToast();
  const { showDialog } = useConfirmDialog();
  const { cartItems, removeFromCart, clearCart } = useCart();

  const navigate = useNavigate();
  const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down("md"));
  const navLinks = [
    { text: "Home", icon: <HomeIcon /> },
    { text: "Menu", icon: <MenuBookIcon /> },
    { text: "Orders", icon: <ListAltIcon /> },
    { text: "Contact", icon: <ContactMailIcon /> },
    { text: "Services", icon: <BuildIcon /> },
  ];

  const [showScroll, setShowScroll] = useState(false);
  const [drawer, setDrawer] = useState(null); // 'left' | 'right' | 'cart'
  const [hoverOpen, setHoverOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Track scroll direction to hide/show header
  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setHidden(true); // scrolling down
      } else {
        setHidden(false); // scrolling up
      }
      lastScrollY = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    showDialog("Are you sure you want to log out?", () => {
      setLoading(true);
      setTimeout(() => {
        logout();
        setLoading(false);
        showToast("Logout successful!", "success");
        navigate("/");
      }, 2000);
    });
  };
  
  React.useEffect(() => {
  const handleScroll = () => {
    const scrollY = window.scrollY;
    setShowScroll(scrollY > 200); // show button after scrolling 200px
  };
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const profileContent = (
    <Box flexGrow={1} display="flex" flexDirection="column">
      <Box display="flex" alignItems="center" gap={2} p={2}>
        <Avatar src={user?.avatar || "https://i.pravatar.cc/100"} />
        <Box>
          <Box fontWeight="bold">{user?.name || "Guest User"}</Box>
          <Box fontSize="0.85rem" color="text.secondary">
            {user?.email || "No email"}
          </Box>
        </Box>
      </Box>
      <Divider sx={{ my: 1.5 }} />
    </Box>
  );

  const NavDrawer = (
    <DrawerContent>
      <DrawerLogo src={Logo} alt="Drawer Logo" />
      <Divider sx={{ my: 2 }} />
      <List sx={{ flexGrow: 1 }}>
        {navLinks.map((link) => (
          <DrawerLink
            key={link.text}
            onClick={() => {
              navigate(`/${link.text.toLowerCase()}`);
              setDrawer(null);
            }}
          >
            <Box display="flex" alignItems="center" gap={2}>
              {link.icon}
              <ListItemText
                primary={link.text}
                primaryTypographyProps={{
                  fontSize: 16,
                  fontWeight: 500,
                }}
              />
            </Box>
          </DrawerLink>
        ))}
      </List>
    </DrawerContent>
  );

  const ProfileDrawer = (
    <DrawerContent>
      {profileContent}
      <Box mt="auto" p={2}>
        <LogoutButton
          fullWidth
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
        >
          Logout
        </LogoutButton>
      </Box>
    </DrawerContent>
  );

  const CartDrawer = (
    <DrawerContent>
      <Typography variant="h6" align="center" fontWeight={700}>
        Your Cart
      </Typography>
      <Divider sx={{ my: 1 }} />

      {cartItems.length === 0 ? (
        <Typography sx={{ p: 2, textAlign: "center" }}>
          Your cart is empty
        </Typography>
      ) : (
        <List sx={{ flex: 1, overflowY: "auto" }}>
          {cartItems.map((item) => (
            <ListItem
              key={item.id}
              sx={{
                borderRadius: 2,
                mb: 1,
                bgcolor: "background.paper",
                boxShadow: 1,
              }}
              secondaryAction={
                <IconButton
                  edge="end"
                  color="error"
                  onClick={() =>
                    showDialog("Remove this item from cart?", () => {
                      removeFromCart(item.id);
                      showToast("Removed from cart", "error");
                    })
                  }
                >
                  <DeleteIcon />
                </IconButton>
              }
            >
              <Avatar
                src={item.image}
                variant="rounded"
                sx={{ width: 48, height: 48, mr: 1 }}
              />
              <ListItemText
                primary={item.name}
                secondary={`$${item.price}  × ${item.qty}`}
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItem>
          ))}
        </List>
      )}

      {cartItems.length > 0 && (
        <Box p={2} display="flex" flexDirection="column" gap={1}>
          <Button
            variant="contained"
            startIcon={<ShoppingBagIcon />}
            color="primary"
            fullWidth
            sx={{ borderRadius: 2, fontWeight: 600 }}
            onClick={() => {
              setDrawer(null);
              navigate("/checkout");
            }}
          >
            Place Order
          </Button>

          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            fullWidth
            sx={{ borderRadius: 2, fontWeight: 600 }}
            onClick={() => {
              setDrawer(null);
              navigate("/home");
            }}
          >
            Continue Shopping
          </Button>

          <Button
            variant="text"
            color="error"
            fullWidth
            sx={{
              mt: 1,
              fontWeight: 500,
              "&:hover": { bgcolor: "error.lighter" },
            }}
            onClick={() =>
              showDialog("Clear your entire cart?", () => {
                clearCart();
                showToast("Cart cleared", "error");
                navigate("/home");
                setDrawer(null);
              })
            }
          >
            Clear Cart
          </Button>
        </Box>
      )}
    </DrawerContent>
  );
  return (
    <>
      <HeaderContainer hidden={hidden}>
        <LeftSection>
          <StyledIconButton
            aria-label="Open navigation menu"
            onClick={() => setDrawer("left")}
          >
            <MenuIcon />
          </StyledIconButton>
          <LogoImg src={Logo} alt="Logo" onClick={() => navigate("/home")} />
        </LeftSection>

        <RightSection>
          <StyledIconButton aria-label="Toggle theme" onClick={toggleTheme}>
            {mode === "light" ? <DarkModeIcon /> : <Brightness7Icon />}
          </StyledIconButton>

          <IconButton aria-label="View cart" onClick={() => setDrawer("cart")}>
            <Badge badgeContent={cartItems.length} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          {isSmallScreen ? (
            <Avatar
              src={user?.avatar || "https://i.pravatar.cc/40"}
              sx={{
                width: 40,
                height: 40,
                cursor: "pointer",
                transition: "transform 0.2s ease",
                "&:hover": { transform: "scale(1.05)" },
              }}
              onClick={() => setDrawer("right")}
            />
          ) : (
            <Box
              position="relative"
              onMouseEnter={() => setHoverOpen(true)}
              onMouseLeave={() => setHoverOpen(false)}
            >
              <Avatar
                src={user?.avatar || "https://i.pravatar.cc/40"}
                sx={{
                  width: 40,
                  height: 40,
                  cursor: "pointer",
                  transition: "transform 0.2s ease",
                  "&:hover": { transform: "scale(1.05)" },
                }}
              />
              <Fade in={hoverOpen} timeout={250}>
                <HoverCard>
                  {profileContent}
                  <LogoutButton
                    startIcon={<LogoutIcon />}
                    onClick={handleLogout}
                  >
                    Logout
                  </LogoutButton>
                </HoverCard>
              </Fade>
            </Box>
          )}
        </RightSection>
      </HeaderContainer>

      {/* Drawers */}
      <Drawer
        anchor="left"
        open={drawer === "left"}
        onClose={() => setDrawer(null)}
        disableScrollLock
        PaperProps={{
          sx: { borderTopRightRadius: "32px", borderBottomRightRadius: "32px" },
        }}
      >
        {NavDrawer}
      </Drawer>

      <Drawer
        anchor="right"
        open={drawer === "right"}
        onClose={() => setDrawer(null)}
        PaperProps={{
          sx: { borderTopLeftRadius: "32px", borderBottomLeftRadius: "32px" },
        }}
      >
        {ProfileDrawer}
      </Drawer>

      <Drawer
        anchor="right"
        open={drawer === "cart"}
        onClose={() => setDrawer(null)}
        PaperProps={{
          sx: { borderTopLeftRadius: "32px", borderBottomLeftRadius: "32px" },
        }}
      >
        {CartDrawer}
      </Drawer>

      {/* Back to Top Button */}
      <Zoom in={showScroll}>
        <IconButton
          onClick={scrollToTop}
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
            bgcolor: "primary.main",
            color: "#fff",
            zIndex: 9999,
            boxShadow: 3,
            "&:hover": { bgcolor: "primary.dark" },
          }}
        >
          <ArrowUpwardIcon />
        </IconButton>
      </Zoom>
    </>
  );
}
