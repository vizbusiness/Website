import React from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Card,
  CardContent,
  FormLabel,
  styled,
  Alert,
  CircularProgress,
} from "@mui/material";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import EmailIcon from "../../components/icons/EmailIcon";
import PhoneIcon from "../../components/icons/PhoneIcon";
import bottomBg from "../../assets/images/bottomBgContact.png";
import topBg from "../../assets/images/topBgContact.png";
import { useSendContactMessage } from "../../api/hooks/useContactQueries";
import { useToast } from "../../contexts/ToastContext";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "../../styles/phone-input.css";

// Validation schema
const contactSchema = Yup.object({
  name: Yup.string()
    .required("Full name is required")
    .min(2, "Full name must be at least 2 characters")
    .matches(
      /^[a-zA-Z\s]+$/,
      "Name can only contain letters and spaces"
    ),
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  mobile_number: Yup.string()
    .required("Phone number is required")
    .min(10, "Phone number must be at least 10 digits"),
  message: Yup.string()
    .required("Message is required")
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message must not exceed 500 characters"),
});

const StyledTextField = styled(TextField)(() => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    backgroundColor: "transparent",
    color: "#FFFFFF",
    "& fieldset": {
      borderColor: "#F3EEFF4D",
      borderWidth: "1px",
    },

    "&.Mui-focused fieldset": {
      borderColor: "rgba(147, 51, 234, 1)",
      boxShadow: "0 0 15px rgba(147, 51, 234, 0.5)",
    },
    "& input::placeholder": {
      fontSize: "14px",
      fontWeight: 400,
      color: "#FFFFFF",
      opacity: 0.7,
    },
  },
  "& .MuiFormHelperText-root": {
    color: "#ff6b6b",
    fontSize: "12px",
  },
}));

const StyledTextArea = styled(TextField)(() => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    backgroundColor: "transparent",
    color: "#FFFFFF",
    "& fieldset": {
      borderColor: "#F3EEFF4D",
      borderWidth: "1px",
    },

    "&.Mui-focused fieldset": {
      borderColor: "rgba(147, 51, 234, 1)",
      boxShadow: "0 0 15px rgba(147, 51, 234, 0.5)",
    },
    "& textarea::placeholder": {
      fontSize: "14px",
      fontWeight: 400,
      color: "#FFFFFF",
      opacity: 0.7,
    },
  },
  "& .MuiFormHelperText-root": {
    color: "#ff6b6b",
    fontSize: "12px",
  },
}));

const ContactSection = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(contactSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      mobile_number: "",
      message: "",
    },
  });

  // TanStack Query mutation
  const sendContactMutation = useSendContactMessage(reset);
  const { showSuccess, showError } = useToast();

  const onSubmit = async (data) => {
    try {
      await sendContactMutation.mutateAsync(data);
      showSuccess("Message sent successfully!");
    } catch (error) {
      showError(error?.message || "Failed to send message. Please try again.");
    }
  };

  return (
    <Box
      id="contact"
      sx={{
        backgroundImage: `url(${bottomBg})`,
        backgroundSize: "cover",
        backgroundPosition: "bottom",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Box sx={{
        backgroundImage: `url(${topBg})`,
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",

      }}>
        <Container maxWidth="lg" sx={{ py: { xs: 10, sm: 20 } }}>
          <Grid container rowSpacing={5} >
            {/* Left Panel - Contact Information */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', alignItems: 'center' }}>
              <Box>
                <Button
                  sx={{
                    fontSize: "12px",
                    fontWeight: 500,
                    borderRadius: "50px",
                    color: "#FFFFFF",
                    px: 5,
                    py: 0.5,
                    background:
                      "linear-gradient(90deg, rgba(229, 156, 255, 0.24) 0.01%, rgba(186, 156, 255, 0.24) 50.01%, rgba(156, 178, 255, 0.24) 100%)",
                  }}
                >
                  Contact Us
                </Button>
                <Typography
                  sx={{
                    fontSize: { xs: "36px", sm: "56px" },
                    lineHeight: { xs: "43.2px", sm: "64px" },
                    fontWeight: 400,
                    color: "#FFFFFF",
                    mt: 3,
                    width: { xs: "300px", sm: "500px" },
                  }}
                >
                  Let's Connect
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "36px", sm: "56px" },
                    lineHeight: { xs: "43.2px", sm: "64px" },
                    fontWeight: 400,
                    color: "#FFFFFF",
                    mb: 4,
                    width: { xs: "300px", sm: "500px" },
                  }}
                >
                  With Us
                </Typography>
                <Box sx={{ mb: 5 }}>
                  <Typography
                    sx={{
                      fontSize: { sm: "18px" },
                      fontWeight: 700,
                      color: "#EFEDFDB2",
                      lineHeight: { sm: "21px" },
                    }}
                    gutterBottom
                  >
                    Email us your query
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "16px",
                      color: "#B0B0B0",
                      fontWeight: 300,
                      lineHeight: "19px",
                      mb: 3,
                    }}
                  >
                    Drop us an email. Our team will get back to you soon!
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <EmailIcon />
                    <Box
                      component="a"
                      href="mailto:business@visualizefashion.com?subject=Inquiry"
                      sx={{
                        fontSize: "18px",
                        color: "#EFEDFD",
                        fontWeight: 600,
                        lineHeight: "21px",
                        textDecoration: "none",
                        cursor: "pointer",
                        "&:hover": {
                          color: "#FFFFFF",
                          textDecoration: "underline",
                        },
                      }}
                    >
                      business@visualizefashion.com
                    </Box>
                  </Box>
                </Box>
                {/* <Box>
              <Typography
                 sx={{
                  fontSize: {sm:"18px"},
                  fontWeight: 700,
                  color: "#EFEDFDB2",
                  lineHeight: {sm:"21px"},
                }}
                gutterBottom
              >
                Call at 24/7 Helpline
              </Typography>
              <Typography
                sx={{
                  fontSize: "16px",
                  color: "#B0B0B0",
                  fontWeight: 300,
                  lineHeight: "19px",
                  mb: 3,
                }}
              >
                Feel free to give us a call with your queries
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <PhoneIcon />
                <Box
                  component="a"
                  href="tel:+91989855669"
                  sx={{
                    fontSize: "18px",
                    color: "#EFEDFD",
                    fontWeight: 600,
                    textDecoration: "none",
                    cursor: "pointer",
                    "&:hover": {
                      color: "#EFEDFDB2",
                      textDecoration: "underline",
                    },
                  }}
                >
                  +91 98985 5669
                </Box>
              </Box>
            </Box> */}
              </Box>

            </Grid>

            {/* Right Panel - Contact Form */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  border: '1px solid #FFFFFF1A', borderRadius: '24px', p: 1, boxShadow: 'inset 0 0 20px #FFFFFF20'
                }}
              >
                <Card
                  sx={{
                    background: "transparent",
                    border: '1px solid #FFFFFF1A', borderRadius: '16px'
                  }}
                >
                  <CardContent sx={{ p: { xs: 2, sm: 5 } }}>
                    <Typography
                      sx={{
                        fontSize: { xs: '24px', sm: "34px" },
                        lineHeight: { xs: '33px', sm: '40px' },
                        fontWeight: 400,
                        color: "#FFFFFF",
                        mb: 4,
                      }}
                    >
                      We value your queries.
                    </Typography>

                    <Box
                      component="form"
                      onSubmit={handleSubmit(onSubmit)}
                      noValidate
                    >
                      <Grid container spacing={3}>
                        {/* Full Name */}
                        <Grid size={{ xs: 12 }}>
                          <FormLabel
                            sx={{
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "#FFFFFF",
                              mb: 1.5,
                              display: "block",
                            }}
                          >
                            Full Name
                          </FormLabel>
                          <Controller
                            name="name"
                            control={control}
                            render={({ field }) => (
                              <StyledTextField
                                {...field}
                                fullWidth
                                variant="outlined"
                                placeholder="Enter your full name"
                                error={!!errors.name}
                                helperText={errors.name?.message}
                                onChange={(e) => {
                                  const value = e.target.value;
                                  // Only allow letters and spaces
                                  const filteredValue = value.replace(/[^a-zA-Z\s]/g, '');
                                  field.onChange(filteredValue);
                                }}
                                sx={{
                                  "& .MuiOutlinedInput-root": {
                                    height: "50px",
                                  },
                                }}
                              />
                            )}
                          />
                        </Grid>

                        {/* Email */}
                        <Grid size={{ xs: 12 }}>
                          <FormLabel
                            sx={{
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "#FFFFFF",
                              mb: 1.5,
                              display: "block",
                            }}
                          >
                            Email Address
                          </FormLabel>
                          <Controller
                            name="email"
                            control={control}
                            render={({ field }) => (
                              <StyledTextField
                                {...field}
                                fullWidth
                                variant="outlined"
                                placeholder="Enter your email"
                                error={!!errors.email}
                                helperText={errors.email?.message}
                                sx={{
                                  "& .MuiOutlinedInput-root": {
                                    height: "50px",
                                  },
                                }}
                              />
                            )}
                          />
                        </Grid>

                        {/* Phone Number */}
                        <Grid size={{ xs: 12 }}>
                          <FormLabel
                            sx={{
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "#FFFFFF",
                              mb: 1.5,
                              display: "block",
                            }}
                          >
                            Phone Number
                          </FormLabel>
                          <Controller
                            name="mobile_number"
                            control={control}
                            render={({ field }) => (
                              <PhoneInput
                                {...field}
                                country="us"
                                placeholder="Enter your phone number"
                                enableSearch={true}
                                disableCountryCode={false}
                                disableDropdown={false}
                                preferredCountries={["us", "ca", "gb", "au"]}
                                onChange={(value) => field.onChange(value)}
                                value={field.value}
                                className={errors.mobile_number ? "error" : ""}
                              />
                            )}
                          />
                          {errors.mobile_number && (
                            <Typography
                              variant="caption"
                              sx={{
                                color: "error.main",
                                mt: 0.5,
                                display: "block",
                              }}
                            >
                              {errors.mobile_number.message}
                            </Typography>
                          )}
                        </Grid>

                        {/* Message */}
                        <Grid size={{ xs: 12 }}>
                          <FormLabel
                            sx={{
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "#FFFFFF",
                              mb: 1.5,
                              display: "block",
                            }}
                          >
                            Message
                          </FormLabel>
                          <Controller
                            name="message"
                            control={control}
                            render={({ field }) => (
                              <StyledTextArea
                                {...field}
                                fullWidth
                                multiline
                                rows={4}
                                variant="outlined"
                                placeholder="Enter Message here..."
                                error={!!errors.message}
                                helperText={errors.message?.message}
                                sx={{
                                  "& .MuiOutlinedInput-root": {
                                    minHeight: "120px",
                                  },
                                }}
                              />
                            )}
                          />
                        </Grid>

                        {/* Submit Button */}
                        <Grid size={{ xs: 12 }}>
                          <Button
                            type="submit"
                            fullWidth
                            size="large"
                            variant="outlined"
                            disabled={sendContactMutation.isPending}
                            sx={{
                              borderRadius: "12px",
                              border: "1px solid #FFFFFF",
                              background: `
                               linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                               linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                               radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
                              color: "#fff",
                              textTransform: "none",
                              transition:
                                "transform 0.2s ease, box-shadow 0.2s ease",
                              "&:hover": {
                                transform: "scale(1.05)",
                                background: `
                                 linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                                 linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                                 radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
                              },
                              "&:disabled": {
                                opacity: 0.6,
                                transform: "none",
                              },
                            }}
                          >
                            {sendContactMutation.isPending ? (
                              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <CircularProgress size={20} color="inherit" />
                                Sending...
                              </Box>
                            ) : (
                              "Send Message"
                            )}
                          </Button>
                        </Grid>
                      </Grid>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

    </Box>
  );
};

export default ContactSection;
