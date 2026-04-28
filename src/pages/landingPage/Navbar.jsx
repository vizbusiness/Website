import React, { useState, useEffect, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  Dialog,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Logo from "../../components/logo";
import { useNavigate } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import JoinBetaDialog from "../../components/JoinBetaDialog";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [joinBetaOpen, setJoinBetaOpen] = useState(false);
  const [comingSoonOpen, setComingSoonOpen] = useState(false);
  const navbarRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));
  const navigate = useNavigate();

  const navItems = [
    { label: "Home", href: "#home", id: "home" },
    { label: "Features", href: "#features", id: "features" },
    { label: "Easy Returns & Refunds", href: "#try-on", id: "try-on" },
    { label: "Contact Us", href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "features",
        "try-on",
        "get-app",
        "join-beta",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      let currentSection = "home";

      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            currentSection = sectionId;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          // Get the actual navbar height dynamically
          const navbarHeight = navbarRef.current?.offsetHeight || 100;

          // Align section exactly beneath the fixed navbar (no extra gap)
          const rect = element.getBoundingClientRect();
          const elementPosition = window.pageYOffset + rect.top - navbarHeight;
          window.scrollTo({ top: elementPosition, behavior: "smooth" });

          const sectionId = hash.replace("#", "");
          setActiveSection(sectionId);
        }
      }, 500);
    }
  }, []);

  const handleNavClick = (href, id) => {
    const isOnHomePage = window.location.pathname === "/";

    if (isOnHomePage) {
      const element = document.querySelector(href);
      if (element) {
        // Get the actual navbar height dynamically
        const navbarHeight = navbarRef.current?.offsetHeight || 100;

        // Align section exactly beneath the fixed navbar (no extra gap)
        const rect = element.getBoundingClientRect();
        const elementPosition = window.pageYOffset + rect.top - navbarHeight;

        const startPosition = window.pageYOffset;
        const distance = Math.abs(elementPosition - startPosition);

        const baseSpeed = 0.3;
        const minDuration = 300;
        const maxDuration = 800;

        const duration = Math.min(
          maxDuration,
          Math.max(minDuration, distance * baseSpeed)
        );

        let startTime = null;

        const animation = (currentTime) => {
          if (startTime === null) startTime = currentTime;
          const timeElapsed = currentTime - startTime;
          const progress = Math.min(timeElapsed / duration, 1);
          const run =
            easeInOutCubic(progress) * (elementPosition - startPosition) +
            startPosition;

          window.scrollTo(0, run);

          if (progress < 1) {
            requestAnimationFrame(animation);
          }
        };

        const easeInOutCubic = (t) => {
          return t < 0.5
            ? 4 * t * t * t
            : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        };

        requestAnimationFrame(animation);

        setTimeout(() => setActiveSection(id), 100);
      }
    } else {
      navigate(`/${href}`);
    }

    setMobileOpen(false);
  };

  const toggleDrawer = () => {
    setMobileOpen(!mobileOpen);
  };

  const isActive = (id) => {
    return activeSection === id;
  };

  return (
    <>
      <AppBar
        ref={navbarRef}
        position="fixed"
        sx={{
          backgroundColor: "rgba(3, 0, 20, 0.8)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
          width: "100%",
          top: 0,
          zIndex: 1500,
          transition: "all 0.3s ease-in-out",
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "1px",
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.08) 20%, rgba(255, 255, 255, 0.2) 50%, rgba(255, 255, 255, 0.08) 80%, transparent 100%)",
          },
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: "space-between", py: 2 }}>
            <Box
              onClick={() => handleNavClick("#home", "home")}
              sx={{ cursor: "pointer" }}
            >
              <Logo />
            </Box>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: { xs: "8px", lg: "16px", xl: "24px" },
                  justifyContent: "center",
                  border: "1px solid #FFFFFF14",
                  borderRadius: "999px",
                  px: 1,
                }}
              >
                {navItems.map((item) =>
                  item.label === "Home" ? (
                    <Button
                      key={item.label}
                      onClick={() => handleNavClick(item.href, item.id)}
                      variant="contained"
                      size="small"
                      sx={{
                        background:
                          "linear-gradient(90deg, #E59CFF3D 0%, #BA9CFF3D 50%, #9CB2FF3D 100%)",
                        color: "#fff",
                        border: "none",
                        borderRadius: "50px",
                        textTransform: "none",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #E59CFF4D 0%, #BA9CFF4D 50%, #9CB2FF4D 100%)",
                        },
                      }}
                    >
                      {item.label}
                    </Button>
                  ) : (
                    <Typography
                      key={item.label}
                      onClick={() => handleNavClick(item.href, item.id)}
                      sx={{
                        color: isActive(item.id) ? "#B566FF" : "#FFFFFF",
                        fontSize: { xs: "14px", lg: "15px", xl: "16px" },
                        fontWeight: isActive(item.id) ? 600 : 400,
                        cursor: "pointer",
                        padding: "10px",
                        borderRadius: "8px",
                        transition: "all 0.2s ease",
                        whiteSpace: "nowrap",
                        "&:hover": {
                          backgroundColor: "#B566FF1A",
                          color: "#B566FF",
                        },
                      }}
                    >
                      {item.label}
                    </Typography>
                  )
                )}
              </Box>
            )}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: "10px", sm: "6px", lg: "12px" },
                flexShrink: 0,
              }}
            >
              <Button
                variant="outlined"
                sx={{
                  backgroundColor: "transparent",
                  color: "#FFFFFF",
                  borderRadius: "12px",
                  fontSize: { xs: "12px", sm: "14px" },
                  textTransform: "none",
                  border: "1px solid #CFB8FF52",
                  minWidth: "auto",
                  whiteSpace: "nowrap",
                  "&:hover": {
                    backgroundColor: "#FFFFFF",
                    color: "#030014",
                    border: "1px solid #CFB8FF52",
                  },
                }}
                onClick={() => setJoinBetaOpen(true)}
              >
                Join Beta
              </Button>

              <Button
                variant="outlined"
                onClick={() => setComingSoonOpen(true)}
                sx={{
                  borderRadius: "12px",
                  fontSize: { xs: "12px", sm: "14px" },
                  border: "1px solid #6759be9e",
                  background: `
                       linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                       linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                       radial-gradient(231.94% 231.94% at 50% 100%, #482996 0%, rgba(53, 41, 128, 0) 25.24%)`,
                  color: "#fff",
                  textTransform: "none",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "scale(1.05)",
                    background: `
                         linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                         linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                         radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
                  },
                }}
              >
                Download
              </Button>

              <IconButton
                sx={{
                  display: { lg: "none" },
                  border: "none",
                  color: "#FFFFFF",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
                onClick={toggleDrawer}
              >
                <MenuIcon sx={{ fontSize: "24px" }} />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer}
        slotProps={{
          paper: {
            sx: { width: 280, p: 2, mt: 10 },
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <IconButton
            onClick={toggleDrawer}
            sx={{
              border: "1px solid #AAA7A1",
              borderRadius: "5px",
              width: "30px",
              height: "30px",
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <List>
          {navItems.map((item) => (
            <ListItem key={item.label} sx={{ py: 1 }}>
              <ListItemText
                primary={item.label}
                onClick={() => handleNavClick(item.href, item.id)}
                sx={{
                  cursor: "pointer",
                  "& .MuiTypography-root": {
                    color: isActive(item.id) ? "#B566FF" : "#000000",
                    fontWeight: isActive(item.id) ? 600 : 400,
                  },
                }}
              />
            </ListItem>
          ))}
        </List>
      </Drawer>

      <JoinBetaDialog
        open={joinBetaOpen}
        onClose={() => setJoinBetaOpen(false)}
      />

      <Dialog
        open={comingSoonOpen}
        onClose={() => setComingSoonOpen(false)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              py: { xs: 2, sm: 0 },
              p: { sm: 3 },
              backgroundColor: "#030014",
              borderRadius: { xs: "20px", sm: "57px" },
              border: "1.2px solid transparent",
              background:
                "linear-gradient(#030014, #030014) padding-box, linear-gradient(90deg, #9B41EF, #FFFFFF) border-box",
              boxShadow:
                "inset 36.15px -36.15px 60.24px #A5A5A510, inset -36.15px 36.15px 60.24px #A5A5A510, inset 36.15px 36.15px 60.24px #A5A5A510, inset -36.15px -36.15px 60.24px #A5A5A510",
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pb: 1,
          }}
        >
          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: "24px", md: "28px" },
              fontWeight: 400,
            }}
          >
            Coming Soon
          </Typography>
          <IconButton
            onClick={() => setComingSoonOpen(false)}
            size="small"
            sx={{
              color: "#FFFFFF",
              border: "1px solid #FFFFFF",
              backgroundColor: "transparent",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: 4,
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: "18px", md: "20px" },
              lineHeight: { xs: "24px", md: "28px" },
              mb: 2,
              opacity: 0.9,
            }}
          >
            The download feature will be available soon!
          </Typography>
          <Typography
            sx={{
              color: "#EFEDFDB2",
              fontSize: { xs: "14px", md: "16px" },
              lineHeight: { xs: "20px", md: "24px" },
              opacity: 0.8,
            }}
          >
            Stay tuned for updates and be the first to know when our app is
            ready.
          </Typography>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Navbar;
