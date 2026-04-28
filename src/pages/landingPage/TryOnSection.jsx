import React from "react";
import { Box, Typography } from "@mui/material";
import TryOnSectionMobileImage from "../../assets/images/tryOnMobileImg.png";
import TryOnBgImg from "../../assets/images/tryOnBgImg.png";
import Movie from "../../assets/video/movie.mp4";
import Frame from "../../assets/images/framebg.png";
import Pocket from "../../assets/images/Pocket.png";

const TryOnSection = () => {
  return (
    <>
      <Box
        id="try-on"
        sx={{
          backgroundImage: `url(${TryOnBgImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          py: 12,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Headings */}
          <Typography
            sx={{
              fontSize: { xs: "42px", sm: "80px", md: "106px" },
              fontWeight: 300,
              color: "#fff",
              lineHeight: { xs: "50.4px", sm: "100.8px", md: "127.2px" },
            }}
            gutterBottom
          >
            A mall at your 
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: "80px", sm: "100px", md: "156px" },
              fontWeight: 700,
              color: "#fff",
              fontStyle: "italic",
              lineHeight: 0.7,
              marginBottom: 5,
            }}
          >
            Fingertips
          </Typography>
          <Box
            sx={{
              mb: 4,
              width: { xs: "200px", sm: "300px", md: "400px", lg: "500px" },
            }}
          >
            <img src={Pocket} alt="Pocket" style={{height:'100%',width:'100%'}} />
          </Box>

          {/* Mobile Phone Layout for Small Screens */}
          {/* <Box
            sx={{
              display: { xs: "block", sm: "none" },
              position: "relative",
              width: "100%",
              maxWidth: "280px",
              mx: "auto",
              transform: "perspective(1000px) rotateY(0deg) rotateX(0deg)",
              filter: "drop-shadow(0px 20px 40px rgba(0, 0, 0, 0.3)) drop-shadow(0px 6px 12px rgba(0, 0, 0, 0.2))",
              transition: "transform 0.4s ease",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "9/19.5", // iPhone aspect ratio
                background: "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 30%, #1a1a1a 70%, #000000 100%)",
                borderRadius: "45px",
                padding: "6px",
                boxShadow: `
                  inset 0 0 0 1px rgba(255, 255, 255, 0.03),
                  inset 0 0 15px rgba(255, 255, 255, 0.02),
                  0 20px 60px rgba(0, 0, 0, 0.6),
                  0 8px 32px rgba(0, 0, 0, 0.4),
                  0 4px 16px rgba(0, 0, 0, 0.2)
                `,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: "45px",
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.01) 50%, rgba(0, 0, 0, 0.05) 100%)",
                  pointerEvents: "none",
                },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  left: "0px",
                  top: "18%",
                  width: "3px",
                  height: "28px",
                  background: "linear-gradient(90deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)",
                  borderRadius: "1.5px",
                  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.8), 0 1px 2px rgba(255, 255, 255, 0.1)",
                  zIndex: 5,
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  left: "0px",
                  top: "28%",
                  width: "3px",
                  height: "20px",
                  background: "linear-gradient(90deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)",
                  borderRadius: "1.5px",
                  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.8), 0 1px 2px rgba(255, 255, 255, 0.1)",
                  zIndex: 5,
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  left: "0px",
                  top: "36%",
                  width: "3px",
                  height: "20px",
                  background: "linear-gradient(90deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)",
                  borderRadius: "1.5px",
                  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.8), 0 1px 2px rgba(255, 255, 255, 0.1)",
                  zIndex: 5,
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  right: "0px",
                  top: "22%",
                  width: "3px",
                  height: "36px",
                  background: "linear-gradient(90deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)",
                  borderRadius: "1.5px",
                  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.8), 0 1px 2px rgba(255, 255, 255, 0.1)",
                  zIndex: 5,
                }}
              />
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#000",
                  borderRadius: "39px",
                  padding: "8px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: "14px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "126px",
                    height: "30px",
                    backgroundColor: "#000",
                    borderRadius: "15px",
                    zIndex: 10,
                    boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.1)",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: "6px",
                      height: "6px",
                      backgroundColor: "#1a1a1a",
                      borderRadius: "50%",
                      boxShadow: "inset 0 1px 2px rgba(0, 0, 0, 0.8)",
                    },
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      top: "50%",
                      right: "14px",
                      transform: "translateY(-50%)",
                      width: "4px",
                      height: "4px",
                      backgroundColor: "#1a1a1a",
                      borderRadius: "50%",
                      boxShadow: "inset 0 1px 2px rgba(0, 0, 0, 0.8)",
                    },
                  }}
                />

                <Box
                  sx={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "31px",
                    overflow: "hidden",
                    position: "relative",
                    backgroundColor: "#000",
                    boxShadow: "inset 0 0 10px rgba(0, 0, 0, 0.3)",
                  }}
                >
                  <video
                    src={Movie}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 40%, rgba(0, 0, 0, 0.1) 70%, rgba(0, 0, 0, 0.2) 100%)",
                      pointerEvents: "none",
                      borderRadius: "14px",
                    }}
                  />

                  <Box
                    sx={{
                      position: "absolute",
                      top: "6px",
                      left: "12px",
                      right: "12px",
                      height: "16px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      zIndex: 5,
                      pointerEvents: "none",
                    }}
                  >
                    <Box
                      sx={{
                        fontSize: "10px",
                        color: "rgba(255, 255, 255, 0.8)",
                        fontWeight: 600,
                      }}
                    >
                      9:41
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "3px",
                      }}
                    >
                      <Box
                        sx={{
                          width: "14px",
                          height: "8px",
                          border: "1px solid rgba(255, 255, 255, 0.6)",
                          borderRadius: "2px",
                          position: "relative",
                          "&::after": {
                            content: '""',
                            position: "absolute",
                            top: "1px",
                            left: "1px",
                            width: "10px",
                            height: "5px",
                            backgroundColor: "rgba(255, 255, 255, 0.8)",
                            borderRadius: "1px",
                          },
                        }}
                      />
                      <Box
                        sx={{
                          width: "2px",
                          height: "2px",
                          backgroundColor: "rgba(255, 255, 255, 0.6)",
                          borderRadius: "50%",
                        }}
                      />
                      <Box
                        sx={{
                          width: "2px",
                          height: "2px",
                          backgroundColor: "rgba(255, 255, 255, 0.4)",
                          borderRadius: "50%",
                        }}
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box> */}

          {/* Custom Mobile Phone Layout */}
          {/* <Box
            sx={{
              display: { xs: "none", sm: "block" },
              position: "relative",
              width: "100%",
              maxWidth: { sm: "320px", md: "380px", lg: "420px" },
              mx: "auto",
              transform: "perspective(1000px) rotateY(0deg) rotateX(0deg)",
              filter: "drop-shadow(0px 25px 50px rgba(0, 0, 0, 0.3)) drop-shadow(0px 8px 16px rgba(0, 0, 0, 0.2))",
              transition: "transform 0.4s ease",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "9/19.5", // iPhone aspect ratio
                background: "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 30%, #1a1a1a 70%, #000000 100%)",
                borderRadius: "55px",
                padding: "8px",
                boxShadow: `
                  inset 0 0 0 1px rgba(255, 255, 255, 0.03),
                  inset 0 0 20px rgba(255, 255, 255, 0.02),
                  0 25px 80px rgba(0, 0, 0, 0.6),
                  0 12px 48px rgba(0, 0, 0, 0.4),
                  0 6px 24px rgba(0, 0, 0, 0.2)
                `,
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: "55px",
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.01) 50%, rgba(0, 0, 0, 0.05) 100%)",
                  pointerEvents: "none",
                },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  left: "0px",
                  top: "18%",
                  width: "4px",
                  height: "36px",
                  background: "linear-gradient(90deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)",
                  borderRadius: "2px",
                  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.8), 0 1px 2px rgba(255, 255, 255, 0.1)",
                  zIndex: 5,
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  left: "0px",
                  top: "28%",
                  width: "4px",
                  height: "24px",
                  background: "linear-gradient(90deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)",
                  borderRadius: "2px",
                  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.8), 0 1px 2px rgba(255, 255, 255, 0.1)",
                  zIndex: 5,
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  left: "0px",
                  top: "36%",
                  width: "4px",
                  height: "24px",
                  background: "linear-gradient(90deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)",
                  borderRadius: "2px",
                  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.8), 0 1px 2px rgba(255, 255, 255, 0.1)",
                  zIndex: 5,
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  right: "0px",
                  top: "22%",
                  width: "4px",
                  height: "44px",
                  background: "linear-gradient(90deg, #1a1a1a 0%, #2a2a2a 50%, #1a1a1a 100%)",
                  borderRadius: "2px",
                  boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.8), 0 1px 2px rgba(255, 255, 255, 0.1)",
                  zIndex: 5,
                }}
              />
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#000",
                  borderRadius: "47px",
                  padding: "10px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: "18px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "150px",
                    height: "36px",
                    backgroundColor: "#000",
                    borderRadius: "18px",
                    zIndex: 10,
                    boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.1)",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: "8px",
                      height: "8px",
                      backgroundColor: "#1a1a1a",
                      borderRadius: "50%",
                      boxShadow: "inset 0 1px 2px rgba(0, 0, 0, 0.8)",
                    },
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      top: "50%",
                      right: "18px",
                      transform: "translateY(-50%)",
                      width: "6px",
                      height: "6px",
                      backgroundColor: "#1a1a1a",
                      borderRadius: "50%",
                      boxShadow: "inset 0 1px 2px rgba(0, 0, 0, 0.8)",
                    },
                  }}
                />

                <Box
                  sx={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "37px",
                    overflow: "hidden",
                    position: "relative",
                    backgroundColor: "#000",
                    boxShadow: "inset 0 0 15px rgba(0, 0, 0, 0.3)",
                  }}
                >
                  <video
                    src={Movie}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 40%, rgba(0, 0, 0, 0.1) 70%, rgba(0, 0, 0, 0.2) 100%)",
                      pointerEvents: "none",
                      borderRadius: "16px",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: "8px",
                      left: "16px",
                      right: "16px",
                      height: "20px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      zIndex: 5,
                      pointerEvents: "none",
                    }}
                  >
                    <Box
                      sx={{
                        fontSize: "12px",
                        color: "rgba(255, 255, 255, 0.8)",
                        fontWeight: 600,
                      }}
                    >
                      9:41
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Box
                        sx={{
                          width: "16px",
                          height: "10px",
                          border: "1px solid rgba(255, 255, 255, 0.6)",
                          borderRadius: "2px",
                          position: "relative",
                          "&::after": {
                            content: '""',
                            position: "absolute",
                            top: "1px",
                            left: "1px",
                            width: "12px",
                            height: "6px",
                            backgroundColor: "rgba(255, 255, 255, 0.8)",
                            borderRadius: "1px",
                          },
                        }}
                      />
                      <Box
                        sx={{
                          width: "2px",
                          height: "2px",
                          backgroundColor: "rgba(255, 255, 255, 0.6)",
                          borderRadius: "50%",
                        }}
                      />
                      <Box
                        sx={{
                          width: "2px",
                          height: "2px",
                          backgroundColor: "rgba(255, 255, 255, 0.4)",
                          borderRadius: "50%",
                        }}
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box> */}
        </Box>
      </Box>
    </>
  );
};

export default TryOnSection;
