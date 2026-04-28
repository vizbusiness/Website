import React, { useEffect, useState } from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import HeroSectionImage from "../../assets/images/homebg.png";
import HeroSectionImg from "/src/assets/images/Slider.png";
import HeroSectionImg2 from "/src/assets/images/Slider1.png";
import HeroSectionImg3 from "/src/assets/images/Slider2.png";
import HeroSectionImg4 from "/src/assets/images/Slider3.png";
import HeroSectionImg5 from "/src/assets/images/Slider4.png";
import HeroSectionImg6 from "/src/assets/images/Slider5.png";

const sliderImages = [
  HeroSectionImg,
  HeroSectionImg2,
  HeroSectionImg4,
  HeroSectionImg3,
  HeroSectionImg5,
  HeroSectionImg6,
];

const HeroSection = React.memo(() => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <Box sx={{pt:{xs:9,md:5,xl:10}}}>
      <Box
        id="home"
        sx={{
          backgroundImage: `url(${HeroSectionImage})`,
          backgroundSize: {xs:"cover",lg:"contain"},
          backgroundPosition: "center",
          height: "100%",
          backgroundRepeat: "no-repeat",
          textAlign: "center",
          color: "#FFFFFF",
        }}
      >
        <Container
          maxWidth="lg"
        >
          <Box  sx={{ pt: { xs: 10,sm:18}, pb: { xs: 5, md: 10 } }}>
          <Button
            sx={{
              fontSize: "12px",
              fontWeight: 500,
              borderRadius: "50px",
              textTransform: "none",
              color: "#FFFFFF",
              px: 3,
              background:
                "linear-gradient(90deg, rgba(229, 156, 255, 0.24) 0.01%, rgba(186, 156, 255, 0.24) 50.01%, rgba(156, 178, 255, 0.24) 100%)",
            }}
          >
            Try, Buy & Enjoy Anywhere
          </Button>
          <Typography
            sx={{
              fontSize: { xs: "44px", sm: "72px" },
              fontWeight: 400,
              color: "#FFFFFF",
              lineHeight: { xs: "52px", sm: "80px" },
            }}
            gutterBottom
          >
            Experience Shopping in 3D
          </Typography>
          <Typography
            sx={{
              fontSize: { sm: "18px" },
              fontWeight: 500,
              color: "#EFEDFDB2",
              lineHeight: { sm: "28px" },
            }}
          >
            AR-Powered Virtual Try-On for Streetwear Brands
          </Typography>

          <Box
            sx={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mt: { xs: 4, md: 6 },
              height: { xs: 250, sm: 300, md: 350 },
              overflow: "hidden",
            }}
          >
            {sliderImages.map((src, index) => {
              const offset =
                (index - currentSlide + sliderImages.length) %
                sliderImages.length;

              let transform = "scale(0.6) translateX(0)";
              let zIndex = 0;
              let opacity = 0;

              if (offset === 0) {
                // Center image
                transform = "scale(1) translateX(0) translateY(0)";
                zIndex = 5;
                opacity = 1;
              } else if (offset === 1) {
                // First right image
                transform = "scale(1.0) translateX(40px) translateY(-3px)";
                zIndex = 4;
                opacity = 0.1;
              } else if (offset === 2) {
                // Second right image
                transform = "scale(0.95) translateX(80px) translateY(-6px)";
                zIndex = 3;
                opacity = 0.1;
              } else if (offset === sliderImages.length - 1) {
                // First left image
                transform = "scale(1.0) translateX(-40px) translateY(-3px)";
                zIndex = 4;
                opacity = 0.1;
              } else if (offset === sliderImages.length - 2) {
                // Second left image
                transform = "scale(0.95) translateX(-80px) translateY(-6px)";
                zIndex = 3;
                opacity = 0.1;
              }

              return (
                <Box
                  key={index}
                  sx={{
                    position: "absolute",
                    transition: "all 0.6s ease",
                    transform:
                      offset === 0 ? transform : `${transform} scaleY(0.9)`,
                    zIndex,
                    opacity,
                    borderRadius: { xs: 6, sm: 6, md: 3 },
                    overflow: "hidden",
                    width: { xs: "240px", sm: "350px", md: "auto" },
                    height: { xs: "150px", sm: "220px", md: "auto" },
                  }}
                >
                  <img
                    src={src}
                    alt={`slide-${index}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50px",
                      display: "block",
                      objectFit: "cover",
                      filter: "none",
                    }}
                  />
                </Box>
              );
            })}
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mt: { xs: 3, md: 4 },
              gap: 1,
            }}
          >
            {sliderImages.map((_, index) => (
              <Box
                key={index}
                sx={{
                  width: { xs: "10px", md: "8px" },
                  height: { xs: "10px", md: "8px" },
                  borderRadius: "50%",
                  backgroundColor:
                    index === currentSlide
                      ? "transparent"
                      : "rgba(255, 255, 255, 0.3)",
                  border: index === currentSlide ? "2px solid #FFFFFF" : "none",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                }}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </Box>
          </Box>
        </Container>
      </Box>
      </Box>
    </>
  );
});

export default HeroSection;
