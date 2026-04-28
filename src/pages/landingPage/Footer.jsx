import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Link,
  IconButton,
  Divider,
  TextField,
  Button,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import Logo from "../../components/logo";
import LinkedInIcon from "../../components/icons/LinkedInIcon";
import InstaIcon from "../../components/icons/InstaIcon";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import TwitterIcon from "../../components/icons/twitter";
import YoutubeIcon from "../../components/icons/youtube";
import { useSubscribeToNewsletter } from "../../api/hooks/useNewsletterQueries";
import { useToast } from "../../contexts/ToastContext";
import { useQueryClient } from "@tanstack/react-query";
import { getPrivacyPolicy, getTermsAndConditions } from "../../api/services/legalService";


const RouterLinkStyle = styled(RouterLink)(() => ({
  fontWeight: 400,
  color: "#EFEDFD99",
  fontSize: "14px",
  lineHeight: "20px",
  textDecoration: "none",
  display: "block",
  transition: "all 0.3s ease-in-out",
  position: "relative",
  "&:hover": {
    textDecoration: "none",
    color: "#FFFFFF",
    transform: "translateY(-2px)",
    "&::after": {
      width: "100%",
    },
  },
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-2px",
    left: 0,
    width: "0%",
    height: "2px",
    backgroundColor: "#FFFFFF",
    transition: "width 0.3s ease-in-out",
  },
}));

const NewsletterInput = styled(TextField)(() => ({
  "& .MuiOutlinedInput-root": {
    backgroundColor: "transparent",
    borderRadius: "8px",
    "& fieldset": {
      borderColor: "rgba(255, 255, 255, 0.3)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(255, 255, 255, 0.5)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "rgba(255, 255, 255, 0.7)",
    },
  },
  "& .MuiInputBase-input": {
    color: "#FFFFFF",
    "&::placeholder": {
      color: "rgba(255, 255, 255, 0.7)",
    },
  },
}));


const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "Easy Returns & Refunds", href: "#try-on" },
  { label: "Contact", href: "#contact" },
];

const Footer = React.memo(() => {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  // TanStack Query mutation for newsletter subscription
  const subscribeMutation = useSubscribeToNewsletter();

  // Pre-fetching legal content
  const prefetchPrivacyPolicy = React.useCallback(() => {
    queryClient.prefetchQuery({
      queryKey: ["privacy-policy"],
      queryFn: getPrivacyPolicy,
      staleTime: 600000, // 10 minutes
    });
  }, [queryClient]);

  const prefetchTerms = React.useCallback(() => {
    queryClient.prefetchQuery({
      queryKey: ["terms-and-conditions"],
      queryFn: getTermsAndConditions,
      staleTime: 600000, // 10 minutes
    });
  }, [queryClient]);

  // Handle navigation on page load (for hash links from other pages)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Small delay to ensure the page is fully loaded
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          const navbarHeight = 100;
          const elementPosition = element.offsetTop - navbarHeight;
          window.scrollTo({ top: elementPosition, behavior: "smooth" });
        }
      }, 500);
    }
  }, []);

  const handleNavClick = React.useCallback((href) => {
    const isOnHomePage = window.location.pathname === "/";

    if (isOnHomePage) {
      // Handle the case where href is just "#" - scroll to top
      if (href === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const element = document.querySelector(href);
      if (element) {
        const navbarHeight = 100;
        const elementPosition = element.offsetTop - navbarHeight;
        window.scrollTo({ top: elementPosition, behavior: "smooth" });
      }
    } else {
      navigate(`/${href}`);
    }
  }, [navigate]);

  const handleLogoClick = React.useCallback(() => {
    const isOnHomePage = window.location.pathname === "/";

    if (isOnHomePage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  }, [navigate]);

  const validateEmail = React.useCallback((email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }, []);

  const handleSubscribe = React.useCallback(async () => {
    // Clear previous errors
    setEmailError("");

    // Validate email
    if (!email.trim()) {
      setEmailError("Email is required");
      return;
    }

    if (!validateEmail(email.trim())) {
      setEmailError("Please enter a valid email address");
      return;
    }

    try {
      await subscribeMutation.mutateAsync({ email: email.trim() });
      showSuccess("Successfully subscribed to newsletter!");
      setEmail("");
      setEmailError("");
    } catch (error) {
      showError(error?.message || "Subscription failed. Please try again.");
    }
  }, [email, validateEmail, subscribeMutation, showSuccess, showError]);


  return (
    <>
      <Box
        sx={{
          backgroundColor: "#030014",
          pt: 6,
          pb: 4,
          color: "#EFEDFD99",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {/* Brand Section */}
            <Grid
              size={{ xs: 12, md: 4 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <Box
                onClick={handleLogoClick}
                sx={{ width: "204px", cursor: "pointer", mb: 2 }}
              >
                <Logo />
              </Box>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 400,
                  color: "#EFEDFD99",
                  lineHeight: "20px",
                  mb: 3,
                  maxWidth: "400px",
                }}
              >
                Shop smarter with AR Try-On, live marketplace, real-time tracking
                & effortless returns.
              </Typography>

              {/* Social Media Icons */}
              <Box sx={{ display: "flex", gap: 1 }}>
                <a
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <TwitterIcon sx={{ color: "#1DA1F2", cursor: "pointer" }} />
                </a>
                <a
                  href="https://www.instagram.com/visualize_fashion?igsh=MXcxNTcwZ3Nkazg4eQ%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstaIcon sx={{ color: "#E4405F", cursor: "pointer" }} />
                </a>
                <a
                  href="https://linkedin.com/in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon sx={{ color: "#0077B5", cursor: "pointer" }} />
                </a>
                <a
                  href="https://youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YoutubeIcon sx={{ color: "#FF0000", cursor: "pointer" }} />
                </a>
              </Box>
            </Grid>

            {/* Quick Links Section */}
            <Grid
              size={{ xs: 12, md: 3 }}
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 700,
                  lineHeight: "20px",
                  color: "#F4F0FF",
                  mb: 3,
                }}
              >
                Quick Links
              </Typography>
              <Grid container>
                {quickLinks.map((link, index) => (
                  <Grid key={link.label} size={{ xs: 6, md: 12 }}
                    sx={{
                      order: {
                        xs: index % 2 === 0 ? index : index + 2,
                        md: index,
                      },
                    }}
                  >
                    <Typography
                      onClick={() => handleNavClick(link.href)}
                      sx={{
                        fontWeight: 400,
                        color: "#EFEDFD99",
                        fontSize: "14px",
                        lineHeight: "20px",
                        textDecoration: "none",
                        display: "block",
                        marginBottom: "20px",
                        cursor: "pointer",
                        "&:hover": {
                          textDecoration: "none",
                          color: "rgba(255, 255, 255, 0.8)",
                        },
                      }}
                    >
                      {link.label}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* Newsletter Section */}
            <Grid
              size={{ xs: 12, md: 5 }}
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                sx={{
                  fontSize: "24px",
                  fontWeight: 700,
                  lineHeight: "32px",
                  color: "#FFFFFF",
                  mb: { xs: 1, sm: 2 },
                }}
              >
                Join our newsletter
              </Typography>

              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "20px",
                  color: "#EFEDFDB2",
                  mb: 3,
                }}
              >
                Keep up to date with everything
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 1,
                  width: "100%",
                  maxWidth: "400px",
                }}
              >
                <NewsletterInput
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(""); // Clear error when user types
                  }}
                  variant="outlined"
                  size="small"
                  required
                  error={Boolean(emailError)}
                  helperText={emailError}
                  sx={{ flex: 1, borderRadius: "12px" }}
                />
                <Box>
                  <Button
                    size="medium"
                    fullWidth
                    onClick={handleSubscribe}
                    disabled={subscribeMutation.isPending}
                    variant="outlined"
                    sx={{
                      borderRadius: "12px",
                      border: "2px solid #6759be9e",
                      background: "linear-gradient(180deg, #35298000, #442396)",
                      "&:hover": {
                        transform: "scale(1.05)",
                        background: "linear-gradient(180deg, #352980, #1E0D49)", // stronger gradient on hover
                      },
                      "&:disabled": {
                        opacity: 0.6,
                        transform: "none",
                      },
                      color: "#fff",
                      textTransform: "none",
                      transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    }}
                  >
                    {subscribeMutation.isPending ? "Subscribing..." : "Subscribe"}
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Divider
            sx={{
              borderTop: "1px solid",
              borderImageSlice: 1,
              borderImageSource:
                "linear-gradient(90deg, rgba(38, 34, 59, 0.1) 0%, #26223B 50%, rgba(38, 34, 59, 0.1) 100%)",
              my: 4,
            }}
          />

          {/* Bottom Section */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
              <RouterLinkStyle
                to="/privacy-policy"
                onMouseEnter={prefetchPrivacyPolicy}
                onClick={() =>
                  setTimeout(
                    () => window.scrollTo({ top: 0, behavior: "smooth" }),
                    100
                  )
                }
              >
                Privacy Policy
              </RouterLinkStyle>
              <Typography sx={{ color: "#EFEDFD99" }}>•</Typography>
              <RouterLinkStyle
                to="/terms-and-conditions"
                onMouseEnter={prefetchTerms}
                onClick={() =>
                  setTimeout(
                    () => window.scrollTo({ top: 0, behavior: "smooth" }),
                    100
                  )
                }
              >
                Terms of Conditions
              </RouterLinkStyle>
            </Box>

            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                color: "#EFEDFD99",
              }}
            >
              Visualize @{currentYear}. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  );
});

export default Footer;
