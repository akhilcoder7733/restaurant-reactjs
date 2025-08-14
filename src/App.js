import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AppWrapper from "./AppWrapper";
import SplashScreen from "./components/SplashScreen";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmationPage from "./pages/OrderConfirmationPage";
import OrderTrackingPage from "./pages/OrderTrackingPage";
import Orders from "./pages/Orders";
import Contact from "./pages/Contact";
import Menu from "./pages/Menu";
import { AnimatePresence } from "framer-motion";
import PageWrapper from "./components/PageWrapper";
import NotFoundPage from "./pages/NotFoundPage";
import HomePage from "./pages/HomePage";
import Services from "./pages/Services";
import Footer from "./components/Footer";

function AppContent() {
  const location = useLocation();
  const hideHeaderPaths = ["/", "/register"];

  const shouldShowHeader = !hideHeaderPaths.includes(location.pathname);

  return (
    <>
      {shouldShowHeader && <Header />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageWrapper>
                <LoginPage />
              </PageWrapper>
            }
          />
          <Route
            path="/*"
            element={
              <PageWrapper>
                <NotFoundPage />
              </PageWrapper>
            }
          />
          <Route
            path="/register"
            element={
              <PageWrapper>
                <RegisterPage />
              </PageWrapper>
            }
          />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <HomePage />
                </PageWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <CheckoutPage />
                </PageWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/order-confirmation"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <OrderConfirmationPage />
                </PageWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/track-order"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <OrderTrackingPage />
                </PageWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <Orders />
                </PageWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/menu"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <Menu />
                </PageWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <Contact />
                </PageWrapper>
              </ProtectedRoute>
            }
          />
          <Route
            path="/services"
            element={
              <ProtectedRoute>
                <PageWrapper>
                  <Services />
                </PageWrapper>
              </ProtectedRoute>
            }
          />
        </Routes>
        <Footer />
      </AnimatePresence>
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }, []);

  const handleSplashFinish = () => {
    setLoading(false);
  };

  return loading ? (
    <SplashScreen onFinish={handleSplashFinish} />
  ) : (
    <AuthProvider>
      <AppWrapper>
        <Router>
          <AppContent />
        </Router>
      </AppWrapper>
    </AuthProvider>
  );
}
