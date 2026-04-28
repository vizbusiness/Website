import React from "react";
import { Box, Button, Container, Grid, Typography } from "@mui/material";
import GetAppBgImg from "../../assets/images/getAppBgImg.png";
import PlayStore from "../../assets/images/playStore.png";
import AppStore from "../../assets/images/appStore.png";
import mobile1 from "../../assets/images/mobile1.png";

const GetTheAppSection = () => {

  const handleNavigate = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <>
      <Box
        sx={{
          backgroundImage: `url(${GetAppBgImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          py: 12,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              border: "1px solid #FFFFFF1A",
              borderRadius: "24px",
              p: 1,
              boxShadow: "inset 0 0 20px #FFFFFF20",
            }}
          >
            <Grid
              container
              rowSpacing={5}
              sx={{
                border: "1px solid #FFFFFF1A",
                borderRadius: "16px",
                p: { md: 5 },
                backdropFilter: "blur(5px)",
                backgroundColor: "rgba(255,255,255,0.03)",
              }}
            >
              <Grid
                size={{ xs: 12, md: 6 }}
                sx={{
                  p: { xs: 5, md: 0 },
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Button
                    variant="contained"
                    size="medium"
                    sx={{
                      background:
                        "linear-gradient(90deg, #E59CFF3D 0%, #BA9CFF3D 50%, #9CB2FF3D 100%)",
                      color: "#fff",
                      border: "none",
                      borderRadius: "50px",
                      textTransform: "none",
                      px: { md: 5 },
                      "&:hover": {
                        background:
                          "linear-gradient(90deg, #E59CFF4D 0%, #BA9CFF4D 50%, #9CB2FF4D 100%)",
                      },
                    }}
                  >
                    Download Our App
                  </Button>
                  <Box
                    sx={{
                      width: { md: "350px" },
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: { xs: "36px", sm: "56px" },
                        fontWeight: 400,
                        color: "#fff",
                        lineHeight: { xs: "43.2px", sm: "64px" },
                        textAlign: { xs: "center", md: "left" },
                      }}
                    >
                      Get the App Today
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { sm: "18px" },
                        fontWeight: 400,
                        color: "#EFEDFDB2",
                        lineHeight: { xs: "24px", sm: "28px" },
                        textAlign: { xs: "center", md: "left" },
                      }}
                    >
                      Join thousands of early shoppers already using
                      DigitalShop.
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", gap: 2, mt: 3, flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "center", md: "flex-start" } }}>
                    <Box
                      component="img"
                      src={PlayStore}
                      alt="Play Store"
                      sx={{
                        height: 50,
                        cursor: "pointer",
                        transition: "transform 0.2s ease",
                        "&:hover": { transform: "scale(1.05)" },
                      }}
                      onClick={() =>
                        handleNavigate(
                          "https://play.google.com/store/games?hl=en"
                        )
                      }
                    />
                    <Box
                      component="img"
                      src={AppStore}
                      alt="App Store"
                      sx={{
                        height: 50,
                        cursor: "pointer",
                        transition: "transform 0.2s ease",
                        "&:hover": { transform: "scale(1.05)" },
                      }}
                      onClick={() =>
                        handleNavigate("https://www.apple.com/in/")
                      }
                    />
                  </Box>
                </Box>
              </Grid>
              <Grid size={6} sx={{ display: { xs: "none", md: "block" } }}>
                <Box sx={{ position: "relative" }}>
                  <img
                    src={mobile1}
                    alt="Mobile 1"
                    style={{ width: "100%", height: "100%" }}
                  />
                </Box>
              </Grid>
              <Grid size={12} sx={{ display: { xs: "block", md: "none" } }}>
                <Box sx={{ width: "100%", height: "100%" }}>
                  <img
                    src={mobile1}
                    alt="Mobile Xs"
                    style={{ width: "100%", height: "100%" }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default GetTheAppSection;
