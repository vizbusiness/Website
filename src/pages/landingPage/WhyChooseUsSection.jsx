import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import WhyChooseUSIcon1 from "../../components/icons/WhyChooseUsIcon1";
import WhyChooseUSIcon2 from "../../components/icons/WhyChooseUsIcon2";
import WhyChooseUSIcon3 from "../../components/icons/WhyChooseUsIcon3";
import WhyChooseUSIcon4 from "../../components/icons/WhyChooseUsIcon4";
import WhyChooseUSIcon5 from "../../components/icons/WhyChooseUsIcon5";

const WhyChooseUsSection = () => {
  const benefits = [
    {
      icon: <WhyChooseUSIcon1 />,
      title: "Better Returns Than Savings",
      description:
        "Earn up to 25% projected annual ROI, beating traditional savings and fixed deposits.",
    },
    {
      icon: <WhyChooseUSIcon2 />,
      title: "Invest in the Future of Farming",
      description:
        "Support eco-friendly livestock and agriculture projects that promote food security and green impact.",
    },
    {
      icon: <WhyChooseUSIcon3 />,
      title: "100% Transparency & Security",
      description: "100% transparency and traceability of funds.",
    },
    {
      icon: <WhyChooseUSIcon4 />,
      title: "Join a Thriving Investor Network",
      description:
        "Be part of a growing global community of like-minded investors and farmers.",
    },
    {
      icon: <WhyChooseUSIcon5 />,
      title: "Real-Time Monitoring",
      description:
        "Track your investment’s performance anytime with live dashboards — no hidden surprises.",
    },
  ];

  return (
    <Box
      sx={{
        py: 12,
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            border: "1px solid #DEDEDE",
            borderRadius: "136px",
            my: "20px",
            width: "198px",
            height: "37px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 500,
              color: "#000000",
              letterSpacing: "0.5em",
              
            }}
          >
            Why Choose Us
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexDirection: { xs: 'column', md: 'row' }
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: "24px", sm: "50px" },
                fontWeight: 400,
                color: "#000000",
               lineHeight: { xs: "40px", sm: "62px" },
              }}
            >
              Your Trusted Path to{" "}
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "24px", sm: "50px" },
                fontWeight: 600,
                color: "#000000",
                lineHeight: { xs: "40px", sm: "62px" },
              }}
            >
              Profitable & Sustainable Growth
            </Typography>
          </Box>
          <Button
            sx={{
              backgroundColor: "#158443",
              textTransform: "none",
              borderRadius: "136px",
              py: "10px",
              px: "20px",

              "&:hover": {
                backgroundColor: "#158443",
              },
            }}
          >
            <Typography
              variant="fm-p2"
              sx={{
                color: "#FFFFFF",
                fontWeight: 500,
                
              }}
            >
              Start Investing Today
            </Typography>
          </Button>
        </Box>

        {/* Benefit Cards */}
        <Grid container spacing={4}>
          {benefits.map((benefit, index) => (
            <Grid size={{ xs: 12, sm: 4, md: 3, lg: 2.4 }} key={index}>
              <Card
                sx={{
                  height: "100%",
                  backgroundColor: "#FCFAF5",
                  borderRadius: "20px",
                  mt: '40px'
                }}
              >
                <CardContent>
                  <Box
                    sx={{
                      mb: "40px",
                    }}
                  >
                    {benefit.icon}
                  </Box>
                  <Typography
                    variant="fm-p5"
                    sx={{
                      fontWeight: 500,
                      color: "#000000",
                      
                    }}
                  >
                    {benefit.title}
                  </Typography>
                  <Box sx={{ mt: "20px" }}>
                    <Typography
                      variant="fm-p2"
                      sx={{
                        fontWeight: 400,
                        color: "#000000",
                        
                      }}
                    >
                      {benefit.description}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default WhyChooseUsSection;
