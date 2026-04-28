import React, { useState, useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useJoinBetaProgram } from "../api/hooks/useBetaQueries.js";
import { useToast } from "../contexts/ToastContext.jsx";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
  TextField,
  Button,
  LinearProgress,
  FormControl,
  FormLabel,
  FormHelperText,
  Select,
  MenuItem,
  Link,
  Grid,
  CircularProgress,
  Backdrop,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import StepFourIcon from "../assets/images/stepFourIcon.svg";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "../styles/phone-input.css";

const JoinBetaDialog = ({ open, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const joinBetaMutation = useJoinBetaProgram();
  const isSubmittingRef = useRef(false);

  const validationSchema = yup.object({
    // Personal Information
    // fullName: yup
    //   .string()
    //   .required("Full name is required")
    //   .min(2, "Name must be at least 2 characters")
    //   .max(50, "Name must be less than 50 characters"),
    fullName: yup.string()
      .required("Full name is required")
      .min(2, "Full name must be at least 2 characters")
      .matches(
        /^[a-zA-Z\s]+$/,
        "Name can only contain letters and spaces"
      ),
    email: yup
      .string()
      .required("Email is required")
      .email("Invalid email address"),

    phoneNumber: yup
      .string()
      .required("Phone number is required")
      .min(10, "Phone number must be at least 10 digits"),

    currency: yup
      .string()
      .required("Currency is required")
      .oneOf(
        ["USD", "EUR", "GBP", "INR", "CAD", "AUD"],
        "Please select a valid currency"
      ),

    // Body Measurements - height as foot and inches
    height: yup.object().shape({
      foot: yup
        .number()
        .required("Feet is required")
        .min(0, "Feet cannot be negative")
        .max(8, "Feet must be 8 or less")
        .typeError("Feet must be a number"),
      inches: yup
        .number()
        .required("Inches is required")
        .min(0, "Inches cannot be negative")
        .max(11, "Inches must be 11 or less")
        .typeError("Inches must be a number"),
    }),

    // Body Measurements
    // height (legacy single field): yup
    //   .number()
    //   .required("Height is required")
    //   .min(0, "Height cannot be negative")
    //   .min(50, "Height must be at least 50")
    //   .max(96, "Height must be less than 96 inches")
    //   .typeError("Height must be a number"),

    // weight: yup
    //   .number()
    //   .required("Weight is required")
    //   .min(0, "Weight cannot be negative")
    //   .min(50, "Weight must be at least 50 pounds")
    //   .max(1000, "Weight must be less than 1000 pounds")
    //   .typeError("Weight must be a number"),

    // gender: yup
    //   .string()
    //   .required("Gender is required")
    //   .oneOf(["male", "female", "other"], "Please select a valid gender"),

    // age: yup
    //   .number()
    //   .required("Age is required")
    //   .min(0, "Age cannot be negative")
    //   .min(13, "Must be at least 13 years old")
    //   .max(120, "Invalid age")
    //   .typeError("Age must be a number"),

    // bodyType: yup
    //   .string()
    //   .required("Body type is required")
    //   .oneOf(
    //     ["slim", "athletic", "average", "curvy", "plus"],
    //     "Please select a valid body type"
    //   ),

    // Detailed Measurements (Required fields)
    // waist: yup
    //   .number()
    //   .required("Waist is required")
    //   .min(0, "Waist cannot be negative")
    //   .typeError("Waist must be a number"),
    // chest: yup
    //   .number()
    //   .required("Chest/Bust is required")
    //   .min(0, "Chest/Bust cannot be negative")
    //   .typeError("Chest/Bust must be a number"),
    // shoulders: yup
    //   .number()
    //   .required("Shoulders is required")
    //   .min(0, "Shoulders cannot be negative")
    //   .typeError("Shoulders must be a number"),
    // inseam: yup
    //   .number()
    //   .required("Inseam is required")
    //   .min(0, "Inseam cannot be negative")
    //   .typeError("Inseam must be a number"),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    trigger,
    setFocus,
    setValue,
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      currency: "USD",
      height: { foot: "", inches: "" },
      weight: "",
      gender: "",
      age: "",
      bodyType: "",
      waist: "",
      chest: "",
      shoulders: "",
      inseam: "",
    },
    mode: "onChange",
    resolver: yupResolver(validationSchema),
  });

  const formData = watch();
  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  // Clear height and weight fields when entering step 2 to prevent auto-fill issues
  useEffect(() => {
    if (currentStep === 2) {
      const heightObj = formData.height;
      const weightValue = formData.weight;
      // Clear height foot/inches if they contain invalid values
      if (heightObj && typeof heightObj === "object") {
        const footVal = heightObj.foot;
        const inchesVal = heightObj.inches;
        if (footVal !== "" && footVal != null && (typeof footVal === "string" && (isNaN(parseFloat(footVal)) || /[a-zA-Z@]/.test(footVal)))) {
          setValue("height.foot", "");
        }
        if (inchesVal !== "" && inchesVal != null && (typeof inchesVal === "string" && (isNaN(parseFloat(inchesVal)) || /[a-zA-Z@]/.test(inchesVal)))) {
          setValue("height.inches", "");
        }
      }
      if (weightValue && typeof weightValue === "string" && (isNaN(parseFloat(weightValue)) || weightValue.includes("@") || /[a-zA-Z]/.test(weightValue))) {
        setValue("weight", "");
      }
    }
  }, [currentStep, formData.height, formData.weight, setValue]);

  // Synchronous validation for UI state (button disabled)
  // const canProceedStep1 = () => {
  //   return (
  //     formData.fullName &&
  //     formData.email &&
  //     formData.phoneNumber &&
  //     formData.currency
  //   );
  // };

  // const canProceedStep2 = () => {
  //   const canProceed =
  //     formData.height &&
  //     formData.weight &&
  //     formData.gender &&
  //     formData.age &&
  //     formData.bodyType;
  //   return canProceed;
  // };

  // Asynchronous validation for form validation
  const validateStep1 = async () => {
    const fields = ["fullName", "email", "phoneNumber", "currency"];
    const isValid = await trigger(fields);

    // Focus on first field if validation fails (errors will be shown)
    if (!isValid) {
      setTimeout(() => {
        setFocus(fields[0]);
      }, 100);
    }

    return isValid;
  };

  const validateStep2 = async () => {
    const fields = ["height.foot", "height.inches", "weight", "gender", "age", "bodyType", "waist", "chest", "shoulders", "inseam"];
    const isValid = await trigger(fields);

    // Focus on first field if validation fails (errors will be shown)
    if (!isValid) {
      setTimeout(() => {
        setFocus(fields[0]);
      }, 100);
    }

    return isValid;
  };

  const handleNext = async () => {
    if (currentStep === 1) {
      const isValid = await validateStep1();
      if (!isValid) {
        return;
      }
    }

    if (currentStep === 2) {
      const isValid = await validateStep2();
      if (!isValid) {
        return;
      }
    }

    if (currentStep < totalSteps) {
      // Skip step 3 (photo capture) - go directly from step 2 to step 4 (now step 3)
      if (currentStep === 2) {
        setCurrentStep(3);
      } else {
        setCurrentStep((prev) => prev + 1);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      // Skip step 3 (photo capture) - go directly from step 4 (now step 3) to step 2
      if (currentStep === 3) {
        setCurrentStep(2);
      } else {
        setCurrentStep((prev) => prev - 1);
      }
    }
  };

  const handleClose = () => {
    setCurrentStep(1);
    reset();
    isSubmittingRef.current = false;
    onClose();
  };

  const { showSuccess, showError } = useToast();
  const onSubmit = (data) => {
    if (joinBetaMutation.isPending || isSubmittingRef.current) {
      return;
    }
    isSubmittingRef.current = true;
    const transformedData = {
      ...data,
      height:
        data.height?.foot !== "" && data.height?.foot != null && data.height?.inches !== "" && data.height?.inches != null
          ? { foot: parseInt(data.height.foot, 10), inches: parseInt(data.height.inches, 10) }
          : null,
      weight: data.weight ? parseFloat(data.weight) : null,
      age: data.age ? parseInt(data.age) : null,
    };
    joinBetaMutation.mutate(transformedData, {
      onSuccess: () => {
        isSubmittingRef.current = false;
        showSuccess("Successfully joined the beta program!");
        handleClose();
      },
      onError: (error) => {
        isSubmittingRef.current = false;
        showError(error?.message || "Failed to join beta program. Please try again.");
      },
    });
  };

  const fieldStyles = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "transparent",
      color: "#FFFFFF",
      borderRadius: "8px",
      "& fieldset": {
        borderColor: "rgba(255, 255, 255, 0.2)",
      },
      "&:hover fieldset": {
        borderColor: "rgba(255, 255, 255, 0.3)",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#B566FF",
      },
    },
    "& .MuiInputLabel-root": {
      color: "#FFFFFF",
    },
    "& .MuiInputBase-input::placeholder": {
      color: "rgba(255, 255, 255, 0.6)",
    },
  };

  const selectStyles = {
    color: "#FFFFFF",
    borderRadius: "8px",
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "rgba(255, 255, 255, 0.2)",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "rgba(255, 255, 255, 0.3)",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#B566FF",
    },
    "& .MuiSvgIcon-root": {
      color: "#EFEDFD99",
    },
  };

  const menuProps = {
    PaperProps: {
      sx: {
        backgroundColor: "#000000",
        color: "#FFFFFF",
        "& .MuiMenuItem-root": {
          color: "#FFFFFF",
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.1)",
          },
          "&.Mui-selected": {
            backgroundColor: "rgba(181, 102, 255, 0.2)",
            "&:hover": {
              backgroundColor: "rgba(181, 102, 255, 0.3)",
            },
          },
        },
      },
    },
  };

  const renderStep1 = () => (
    <Box sx={{ py: 2 }}>
      <Typography
        sx={{
          color: "#FFFFFF",
          fontSize: { xs: "30px", md: "34px" },
          lineHeight: { xs: "36px", md: "40.8px" },
          mb: 2,
          fontWeight: 400,
          textAlign: "center",
        }}
      >
        Let's get to know you
      </Typography>
      <Typography
        sx={{
          color: "#FFFFFF",
          fontSize: { xs: "16px", md: "18px" },
          lineHeight: { xs: "24px", md: "27px" },
          mb: 4,
          opacity: 0.8,
          textAlign: "center",
        }}
      >
        Create your Visualize account to start your fashion journey
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
          mx: "auto",
        }}
      >
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="fullName" sx={{ color: "#FFFFFF", mb: 1 }}>
                Full Name
              </FormLabel>
              <Controller
                name="fullName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    size="small"
                    placeholder="Enter your full name"
                    error={Boolean(errors.fullName)}
                    sx={fieldStyles}
                  />
                )}
              />
              {errors.fullName && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.fullName.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="email" sx={{ color: "#FFFFFF", mb: 1 }}>
                Email Address
              </FormLabel>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="email"
                    size="small"
                    placeholder="Enter your email"
                    error={Boolean(errors.email)}
                    sx={fieldStyles}
                  />
                )}
              />
              {errors.email && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.email.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="phoneNumber" sx={{ color: "#FFFFFF", mb: 1 }}>
                Phone Number
              </FormLabel>
              <Controller
                name="phoneNumber"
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
                    className={errors.phoneNumber ? "error" : ""}
                  />
                )}
              />
              {errors.phoneNumber && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.phoneNumber.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="currency" sx={{ color: "#FFFFFF", mb: 1 }}>
                Currency
              </FormLabel>
              <Controller
                name="currency"
                control={control}
                render={({ field }) => (
                  <Select
                    size="small"
                    {...field}
                    error={Boolean(errors.currency)}
                    sx={selectStyles}
                    MenuProps={menuProps}
                    displayEmpty
                  >
                    <MenuItem value="USD">USD - US Dollar</MenuItem>
                    <MenuItem value="EUR">EUR - Euro</MenuItem>
                    <MenuItem value="GBP">GBP - British Pound</MenuItem>
                    <MenuItem value="INR">INR - Indian Rupee</MenuItem>
                    <MenuItem value="CAD">CAD - Canadian Dollar</MenuItem>
                    <MenuItem value="AUD">AUD - Australian Dollar</MenuItem>
                  </Select>
                )}
              />
              {errors.currency && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.currency.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        </Grid>
      </Box>

      <Button
        fullWidth
        onClick={handleNext}
        size="large"
        variant="outlined"
        sx={{
          mt: 3,
          borderRadius: "12px",
          border: "1px solid #FFFFFF !important",
          background: `
                       linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                       linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                       radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
          color: "#FFFFFF !important",
          textTransform: "none",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            transform: "scale(1.05)",
            border: "1px solid #FFFFFF !important",
            color: "#FFFFFF !important",
            background: `
                         linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                         linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                         radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
          },
        }}
      >
        Continue
      </Button>
      {/* <Box sx={{ mt: 3, textAlign: "center" }}>
        <Typography variant="body2" sx={{ color: "#FFFFFF", opacity: 0.7 }}>
          Already have an account?{" "}
          <Link href="#" sx={{ color: "#B566FF", textDecoration: "none" }}>
            Sign in here
          </Link>
        </Typography>
      </Box> */}
    </Box>
  );

  const renderStep2 = () => (
    <Box sx={{ py: 0 }}>
      <Typography
        sx={{
          color: "#FFFFFF",

          fontSize: { xs: "30px", md: "34px" },
          lineHeight: { xs: "36px", md: "40.8px" },
          mb: 2,
          fontWeight: 400,
          textAlign: "center",
        }}
      >
        Body Measurements
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: "#FFFFFF",
          fontSize: { xs: "16px", md: "18px" },
          lineHeight: { xs: "24px", md: "27px" },
          mb: 2,
          opacity: 0.8,
          textAlign: "center",
        }}
      >
        Help us create your perfect virtual fit model
      </Typography>

      <Box sx={{ maxWidth: 600, mx: "auto" }}>
        {/* <Typography
          variant="h6"
          sx={{ color: "#FFFFFF", mb: 3, textAlign: "left" }}
        >
          Basic Measurements
        </Typography> */}

        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormLabel sx={{ color: "#FFFFFF", mb: 1, display: "block" }}>
              Height
            </FormLabel>
            <Grid container spacing={1}>
              <Grid size={{ xs: 6 }}>
                <FormControl fullWidth>
                  <Controller
                    name="height.foot"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        size="small"
                        type="number"
                        placeholder="Feet"
                        value={field.value === undefined || field.value === null ? "" : field.value}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (value === "" || (!value.includes("-") && !isNaN(value) && parseFloat(value) >= 0)) {
                            field.onChange(value === "" ? "" : parseInt(value, 10));
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") e.preventDefault();
                        }}
                        error={Boolean(errors.height?.foot)}
                        autoComplete="off"
                        inputProps={{ autoComplete: "off", "data-form-type": "other", min: 0, max: 8 }}
                        sx={fieldStyles}
                      />
                    )}
                  />
                  {errors.height?.foot && (
                    <FormHelperText sx={{ color: "#FF0000" }}>{errors.height.foot.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <FormControl fullWidth>
                  <Controller
                    name="height.inches"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        size="small"
                        type="number"
                        placeholder="Inches"
                        value={field.value === undefined || field.value === null ? "" : field.value}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (value === "" || (!value.includes("-") && !isNaN(value) && parseFloat(value) >= 0)) {
                            field.onChange(value === "" ? "" : parseInt(value, 10));
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") e.preventDefault();
                        }}
                        error={Boolean(errors.height?.inches)}
                        autoComplete="off"
                        inputProps={{ autoComplete: "off", "data-form-type": "other", min: 0, max: 11 }}
                        sx={fieldStyles}
                      />
                    )}
                  />
                  {errors.height?.inches && (
                    <FormHelperText sx={{ color: "#FF0000" }}>{errors.height.inches.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="weight" sx={{ color: "#FFFFFF", mb: 1 }}>
                Weight
              </FormLabel>
              <Controller
                name="weight"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    size="small"
                    type="number"
                    placeholder="Enter weight in pounds"
                    value={field.value || ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Prevent negative numbers and minus sign
                      if (value === "" || (!value.includes("-") && !isNaN(value) && parseFloat(value) >= 0)) {
                        field.onChange(value === "" ? "" : parseFloat(value));
                      }
                    }}
                    onKeyDown={(e) => {
                      // Prevent minus sign, 'e', 'E', and '+' keys
                      if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") {
                        e.preventDefault();
                      }
                    }}
                    error={Boolean(errors.weight)}
                    autoComplete="off"
                    inputProps={{
                      autoComplete: "off",
                      "data-form-type": "other",
                      min: 0,
                    }}
                    sx={fieldStyles}
                  />
                )}
              />
              {errors.weight && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.weight.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="gender" sx={{ color: "#FFFFFF", mb: 1 }}>
                Gender
              </FormLabel>
              <Controller
                name="gender"
                control={control}
                render={({ field }) => {
                  const validGenders = ["male", "female", "other"];
                  const isValidGender = field.value && validGenders.includes(String(field.value).toLowerCase());
                  const displayValue = isValidGender ? field.value : "";

                  return (
                    <Select
                      size="small"
                      {...field}
                      error={Boolean(errors.gender)}
                      sx={{
                        ...selectStyles,
                        "& .MuiSelect-select": {
                          color: isValidGender ? "#FFFFFF" : "rgba(255, 255, 255, 0.6)",
                        },
                      }}
                      MenuProps={menuProps}
                      displayEmpty
                      value={displayValue}
                      onChange={(e) => {
                        field.onChange(e.target.value);
                      }}
                      renderValue={(selected) => {
                        if (!selected || selected === "" || !validGenders.includes(String(selected).toLowerCase())) {
                          return <span style={{ color: "rgba(255, 255, 255, 0.6)" }}>Select Gender</span>;
                        }
                        return String(selected).charAt(0).toUpperCase() + String(selected).slice(1);
                      }}
                    >
                      <MenuItem value="" disabled>
                        Select Gender
                      </MenuItem>
                      <MenuItem value="male">Male</MenuItem>
                      <MenuItem value="female">Female</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  );
                }}
              />
              {errors.gender && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.gender.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="age" sx={{ color: "#FFFFFF", mb: 1 }}>
                Age
              </FormLabel>
              <Controller
                name="age"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    size="small"
                    type="number"
                    placeholder="Enter Age"
                    value={field.value || ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Prevent negative numbers and minus sign
                      if (value === "" || (!value.includes("-") && !isNaN(value) && parseFloat(value) >= 0)) {
                        field.onChange(value === "" ? "" : parseFloat(value));
                      }
                    }}
                    onKeyDown={(e) => {
                      // Prevent minus sign, 'e', 'E', and '+' keys
                      if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") {
                        e.preventDefault();
                      }
                    }}
                    error={Boolean(errors.age)}
                    inputProps={{
                      min: 0,
                    }}
                    sx={fieldStyles}
                  />
                )}
              />
              {errors.age && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.age.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="bodyType" sx={{ color: "#FFFFFF", mb: 1 }}>
                Body Type
              </FormLabel>
              <Controller
                name="bodyType"
                control={control}
                render={({ field }) => (
                  <Select
                    size="small"
                    {...field}
                    error={Boolean(errors.bodyType)}
                    sx={selectStyles}
                    MenuProps={menuProps}
                    displayEmpty
                  >
                    <MenuItem value="" disabled>
                      Select your body type
                    </MenuItem>
                    <MenuItem value="slim">Slim</MenuItem>
                    <MenuItem value="athletic">Athletic</MenuItem>
                    <MenuItem value="average">Average</MenuItem>
                    <MenuItem value="curvy">Curvy</MenuItem>
                    <MenuItem value="plus">Plus Size</MenuItem>
                  </Select>
                )}
              />
              {errors.bodyType && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.bodyType.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        </Grid>

        <Typography
          variant="h6"
          sx={{ color: "#FFFFFF", mb: 3, textAlign: "left" }}
        >
          Detailed Measurements
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="waist" sx={{ color: "#FFFFFF", mb: 1 }}>
                Waist
              </FormLabel>
              <Controller
                name="waist"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    size="small"
                    type="number"
                    placeholder="Enter Waist"
                    value={field.value || ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Prevent negative numbers and minus sign
                      if (value === "" || (!value.includes("-") && !isNaN(value) && parseFloat(value) >= 0)) {
                        field.onChange(value === "" ? "" : parseFloat(value));
                      }
                    }}
                    onKeyDown={(e) => {
                      // Prevent minus sign, 'e', 'E', and '+' keys
                      if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") {
                        e.preventDefault();
                      }
                    }}
                    error={Boolean(errors.waist)}
                    inputProps={{
                      min: 0,
                    }}
                    sx={fieldStyles}
                  />
                )}
              />
              {errors.waist && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.waist.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="chest" sx={{ color: "#FFFFFF", mb: 1 }}>
                Chest/Bust
              </FormLabel>
              <Controller
                name="chest"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    size="small"
                    type="number"
                    placeholder="Enter Chest/Bust"
                    value={field.value || ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Prevent negative numbers and minus sign
                      if (value === "" || (!value.includes("-") && !isNaN(value) && parseFloat(value) >= 0)) {
                        field.onChange(value === "" ? "" : parseFloat(value));
                      }
                    }}
                    onKeyDown={(e) => {
                      // Prevent minus sign, 'e', 'E', and '+' keys
                      if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") {
                        e.preventDefault();
                      }
                    }}
                    error={Boolean(errors.chest)}
                    inputProps={{
                      min: 0,
                    }}
                    sx={fieldStyles}
                  />
                )}
              />
              {errors.chest && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.chest.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="shoulders" sx={{ color: "#FFFFFF", mb: 1 }}>
                Shoulders
              </FormLabel>
              <Controller
                name="shoulders"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    size="small"
                    type="number"
                    placeholder="Enter Shoulders"
                    value={field.value || ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Prevent negative numbers and minus sign
                      if (value === "" || (!value.includes("-") && !isNaN(value) && parseFloat(value) >= 0)) {
                        field.onChange(value === "" ? "" : parseFloat(value));
                      }
                    }}
                    onKeyDown={(e) => {
                      // Prevent minus sign, 'e', 'E', and '+' keys
                      if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") {
                        e.preventDefault();
                      }
                    }}
                    error={Boolean(errors.shoulders)}
                    inputProps={{
                      min: 0,
                    }}
                    sx={fieldStyles}
                  />
                )}
              />
              {errors.shoulders && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.shoulders.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <FormLabel htmlFor="inseam" sx={{ color: "#FFFFFF", mb: 1 }}>
                Inseam
              </FormLabel>
              <Controller
                name="inseam"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    size="small"
                    type="number"
                    placeholder="Enter Inseam"
                    value={field.value || ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Prevent negative numbers and minus sign
                      if (value === "" || (!value.includes("-") && !isNaN(value) && parseFloat(value) >= 0)) {
                        field.onChange(value === "" ? "" : parseFloat(value));
                      }
                    }}
                    onKeyDown={(e) => {
                      // Prevent minus sign, 'e', 'E', and '+' keys
                      if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") {
                        e.preventDefault();
                      }
                    }}
                    error={Boolean(errors.inseam)}
                    inputProps={{
                      min: 0,
                    }}
                    sx={fieldStyles}
                  />
                )}
              />
              {errors.inseam && (
                <FormHelperText sx={{ color: "#FF0000" }}>
                  {errors.inseam.message}
                </FormHelperText>
              )}
            </FormControl>
          </Grid>
        </Grid>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          justifyContent: "center",
          mt: 4,
        }}
      >
        <Button
          fullWidth
          size="large"
          variant="outlined"
          onClick={handleBack}
          sx={{
            borderColor: "#FFFFFF",
            color: "#FFFFFF",
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 400,
            "&:hover": {
              borderColor: "#B566FF",
              color: "#B566FF",
            },
          }}
        >
          Back
        </Button>

        <Button
          fullWidth
          onClick={handleNext}
          size="large"
          variant="outlined"
          sx={{
            borderRadius: "12px",
            border: "1px solid #FFFFFF !important",
            background: `
                 linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                 linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                 radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
            color: "#FFFFFF !important",
            textTransform: "none",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            "&:hover": {
              transform: "scale(1.05)",
              border: "1px solid #FFFFFF !important",
              color: "#FFFFFF !important",
              background: `
                   linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                   linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                   radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
            },
          }}
        >
          Continue
        </Button>
      </Box>
    </Box>
  );

  // const renderStep3 = () => (
  //   <Box sx={{ py: 4 }}>
  //     <Box
  //       sx={{
  //         width: 80,
  //         height: 80,
  //         borderRadius: "50%",
  //         backgroundColor: "#B566FF",
  //         display: "flex",
  //         alignItems: "center",
  //         justifyContent: "center",
  //         mx: "auto",
  //         mb: 3,
  //       }}
  //     >
  //       <CameraAltIcon sx={{ fontSize: 40, color: "#FFFFFF" }} />
  //     </Box>

  //     <Typography
  //       sx={{
  //         color: "#FFFFFF",
  //         fontSize: { xs: "30px", md: "34px" },
  //         lineHeight: { xs: "36px", md: "40.8px" },
  //         mb: 2,
  //         fontWeight: 400,
  //         textAlign: "center",
  //       }}
  //     >
  //       Create Your 3D Avatar
  //     </Typography>
  //     <Typography
  //       variant="body1"
  //       sx={{
  //         color: "#FFFFFF",
  //         fontSize: { xs: "16px", md: "18px" },
  //         lineHeight: { xs: "24px", md: "27px" },
  //         mb: 4,
  //         opacity: 0.8,
  //         textAlign: "center",
  //       }}
  //     >
  //       Take a quick photo to generate your virtual try-on model
  //     </Typography>

  //     <Box
  //       sx={{
  //         display: "flex",
  //         flexDirection: { xs: "column", sm: "row" },
  //         gap: 2,
  //         justifyContent: "center",
  //         mt: 4,
  //       }}
  //     >
  //       <Button
  //         variant="outlined"
  //         fullWidth
  //         size="large"
  //         onClick={handleNext}
  //         sx={{
  //           borderColor: "#FFFFFF",
  //           color: "#FFFFFF",
  //           borderRadius: "12px",
  //           textTransform: "none",
  //           "&:hover": {
  //             borderColor: "#B566FF",
  //             color: "#B566FF",
  //           },
  //         }}
  //       >
  //         Skip For Now
  //       </Button>

  //       <Button
  //         fullWidth
  //         onClick={handleNext}
  //         size="large"
  //         variant="outlined"
  //         sx={{
  //           borderRadius: "12px",
  //           border: "1px solid #FFFFFF !important",
  //           background: `
  //                        linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
  //                        linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
  //                        radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
  //           color: "#FFFFFF !important",
  //           textTransform: "none",
  //           transition: "transform 0.2s ease, box-shadow 0.2s ease",
  //           "&:hover": {
  //             transform: "scale(1.05)",
  //             border: "1px solid #FFFFFF !important",
  //             color: "#FFFFFF !important",
  //             background: `
  //                          linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
  //                          linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
  //                          radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
  //           },
  //           "&:disabled": {
  //             border: "1px solid rgba(255, 255, 255, 0.3) !important",
  //             color: "rgba(255, 255, 255, 0.5) !important",
  //           },
  //         }}
  //       >
  //         Take Photo Now
  //       </Button>
  //     </Box>
  //   </Box>
  // );

  const renderStep4 = () => (
    <Box sx={{ pb: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
        <img src={StepFourIcon} alt="Step Four Icon" />
      </Box>

      <Typography
        sx={{
          color: "#FFFFFF",
          fontSize: { xs: "30px", md: "34px" },
          lineHeight: { xs: "36px", md: "40.8px" },
          mb: 2,
          fontWeight: 400,
          textAlign: "center",
        }}
      >
        Welcome to Visualize, {formData.fullName || "John"}!
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: "#FFFFFF",
          fontSize: { xs: "16px", md: "18px" },
          lineHeight: { xs: "24px", md: "27px" },
          mb: 4,
          opacity: 0.8,
          textAlign: "center",
        }}
      >
        Your fashion journey starts now
      </Typography>

      <Box
        sx={{
          border: "1px solid #FFFFFF4D",
          borderRadius: "20px",
          p: 2,
          mb: 4,
          maxWidth: 500,
          mx: "auto",
        }}
      >
        <Typography
          sx={{
            color: "#714DFF",
            mb: 1,
            fontWeight: 400,
            fontSize: { xs: "18px", md: "20px" },
            lineHeight: { xs: "21px", md: "24px" },
          }}
        >
          Beta Access Granted
        </Typography>
        <Typography
          sx={{
            color: "#EFEDFDB2",
            fontSize: { xs: "12px", md: "14px" },
            lineHeight: { xs: "16px", md: "19px" },
          }}
        >
          You're now part of our exclusive beta program! Help us shape the
          future of fashion shopping with your feedback and early access to
          cutting-edge features.
        </Typography>
      </Box>

      <Typography
        sx={{
          color: "#EFEDFDB2",
          mb: 1,
          fontWeight: 700,
          fontSize: "18px",
          lineHeight: "28px",
        }}
      >
        What's Next?
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          maxWidth: 500,
          mx: "auto",
          mb: 4,
        }}
      >
        <Box
          sx={{
            border: "1px solid #FFFFFF4D",
            borderRadius: "20px",
            p: 2,
            textAlign: "left",
          }}
        >
          <Typography
            sx={{
              color: "#FFFFFF",
              fontWeight: 400,
              mb: 1,
              fontSize: { xs: "18px", md: "20px" },
              lineHeight: { xs: "21px", md: "24px" },
            }}
          >
            Virtual Try-On
          </Typography>
          <Typography
            sx={{
              color: "#EFEDFDB2",
              fontSize: { xs: "12px", md: "14px" },
              lineHeight: { xs: "16px", md: "19px" },
            }}
          >
            See how clothes look on your 3D avatar before buying
          </Typography>
        </Box>

        <Box
          sx={{
            border: "1px solid #FFFFFF4D",
            borderRadius: "20px",
            p: 2,
            textAlign: "left",
          }}
        >
          <Typography
            sx={{
              color: "#FFFFFF",
              fontWeight: 400,
              mb: 1,
              fontSize: { xs: "18px", md: "20px" },
              lineHeight: { xs: "21px", md: "24px" },
            }}
          >
            Premium Brands
          </Typography>
          <Typography
            sx={{
              color: "#EFEDFDB2",
              fontSize: { xs: "12px", md: "14px" },
              lineHeight: { xs: "16px", md: "19px" },
            }}
          >
            Shop from curated collections by top fashion brands
          </Typography>
        </Box>

        <Box
          sx={{
            border: "1px solid #FFFFFF4D",
            borderRadius: "20px",
            p: 2,
            textAlign: "left",
          }}
        >
          <Typography
            sx={{
              color: "#FFFFFF",
              fontWeight: 400,
              mb: 1,
              fontSize: { xs: "18px", md: "20px" },
              lineHeight: { xs: "21px", md: "24px" },
            }}
          >
            Beta Community
          </Typography>
          <Typography
            sx={{
              color: "#EFEDFDB2",
              fontSize: { xs: "12px", md: "14px" },
              lineHeight: { xs: "16px", md: "19px" },
            }}
          >
            Join 1000+ early adopters testing the future of fashion
          </Typography>
        </Box>
      </Box>

      <Button
        fullWidth
        onClick={handleSubmit(onSubmit)}
        disabled={joinBetaMutation.isPending || isSubmittingRef.current}
        size="large"
        variant="outlined"
        sx={{
          mt: 3,
          borderRadius: "12px",
          border: "1px solid #FFFFFF !important",
          background: `
                       linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                       linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                       radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
          color: "#FFFFFF !important",
          textTransform: "none",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            transform: "scale(1.05)",
            border: "1px solid #FFFFFF !important",
            color: "#FFFFFF !important",
            background: `
                         linear-gradient(0deg, rgba(147, 130, 255, 0.01), rgba(147, 130, 255, 0.01)),
                         linear-gradient(180deg, rgba(243, 238, 255, 0) 0%, rgba(243, 238, 255, 0.04) 100%),
                         radial-gradient(231.94% 231.94% at 50% 100%, #1E0D49 0%, rgba(53, 41, 128, 0) 25.24%)`,
          },
          "&:disabled": {
            border: "1px solid rgba(255, 255, 255, 0.3) !important",
            color: "rgba(255, 255, 255, 0.5) !important",
          },
        }}
      >
        {joinBetaMutation.isPending
          ? "Joining Beta Program..."
          : "Start Shopping"}
      </Button>

      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Typography
          sx={{
            color: "#EFEDFDB2",
            fontSize: { xs: "12px", md: "14px" },
            lineHeight: { xs: "16px", md: "19px" },
          }}
        >
          By continuing, you agree to our{" "}
          <Link href="#" sx={{ color: "#EFEDFDB2", textDecoration: "none" }}>
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="#" sx={{ color: "#EFEDFDB2", textDecoration: "none" }}>
            Privacy Policy
          </Link>
        </Typography>
      </Box>
    </Box>
  );

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return "Personal Info";
      case 2:
        return "Body Details";
      // case 3:
      //   return "Photo Capture";
      case 3:
        return "Welcome";
      default:
        return "Join Beta";
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      // case 3:
      //   return renderStep3();
      case 3:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              py: { xs: 2, sm: 0 },
              p: { sm: 3, md: 1, lg: 3 },
              maxHeight: '80vh',
              mt: 15,
              backgroundColor: "#030014",
              borderRadius: { xs: "20px", sm: "57px" },
              // minHeight: "600px",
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
            alignItems: "start",
            pb: 1,
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "#FFFFFFB2",
                fontSize: "24px",
                lineHeight: "28px",
                fontWeight: 400,
              }}
              gutterBottom
            >
              {getStepTitle()}
            </Typography>
            <Typography variant="body2" sx={{ color: "#EFEDFD99" }}>
              Step {currentStep} of {totalSteps}
            </Typography>
          </Box>
          <IconButton
            onClick={handleClose}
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

        <Box sx={{ px: 3, py: 1 }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 4,
              borderRadius: 2,
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "#B566FF",
                borderRadius: 2,
              },
            }}
          />
        </Box>

        <DialogContent
          sx={{
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-track": {
              background: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "rgba(255, 255, 255, 0.3)",
              borderRadius: "3px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              background: "rgba(255, 255, 255, 0.5)",
            },
            // Firefox scrollbar
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(255, 255, 255, 0.3) transparent",
          }}
        >
          {renderCurrentStep()}
        </DialogContent>

        {/* Loading Backdrop */}
        <Backdrop
          sx={{
            color: "#FFFFFF",
            zIndex: (theme) => theme.zIndex.drawer + 1,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
          }}
          open={joinBetaMutation.isPending}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <CircularProgress
              size={60}
              sx={{
                color: "#B566FF",
              }}
            />
            <Typography
              sx={{
                color: "#FFFFFF",
                fontSize: "18px",
                fontWeight: 400,
              }}
            >
              Joining Beta Program...
            </Typography>
          </Box>
        </Backdrop>
      </Dialog>
    </>
  );
};

export default JoinBetaDialog;
