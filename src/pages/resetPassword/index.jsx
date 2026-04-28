import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    IconButton,
    InputAdornment,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useResetPassword } from "../../api/hooks/usePasswordQueries";
import Logo from "../../components/logo";
import SeoHead from "../../components/SeoHead";

const StyledTextField = styled(TextField)(() => ({
    "& .MuiOutlinedInput-root": {
        backgroundColor: "transparent",
        color: "#FFFFFF",
        borderRadius: "12px",
        "& fieldset": {
            borderColor: "rgba(255, 255, 255, 0.2)",
            borderWidth: "1px",
        },
        "&:hover fieldset": {
            borderColor: "rgba(255, 255, 255, 0.3)",
        },
        "&.Mui-focused fieldset": {
            borderColor: "#B566FF",
            borderWidth: "1px",
        },
    },
    "& .MuiInputBase-input": {
        color: "#FFFFFF",
        "&::placeholder": {
            color: "rgba(255, 255, 255, 0.6)",
        },
    },
    "& .MuiInputLabel-root": {
        color: "#FFFFFF",
    },
}));

const ResetPassword = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const user_id = searchParams.get("user_id") || ""; // user_id from backend link
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [passwordError, setPasswordError] = useState("");
    const [confirmPasswordError, setConfirmPasswordError] = useState("");
    const [idError, setIdError] = useState("");
    const resetPasswordMutation = useResetPassword();

    const validatePassword = (pwd) => {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(pwd);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setPasswordError("");
        setConfirmPasswordError("");
        setIdError("");

        // Validate user_id from backend link
        if (!user_id) {
            setIdError("Invalid reset link. Please use the link sent to your email.");
            return;
        }

        // Validate password
        if (!password.trim()) {
            setPasswordError("Password is required");
            return;
        }

        if (!validatePassword(password)) {
            setPasswordError(
                "Password must be at least 8 characters with uppercase, lowercase, and number"
            );
            return;
        }

        // Validate confirm password
        if (!confirmPassword.trim()) {
            setConfirmPasswordError("Please confirm your password");
            return;
        }

        if (password !== confirmPassword) {
            setConfirmPasswordError("Passwords do not match");
            return;
        }

        try {
            const payload = {
                user_id: user_id,
                password: password.trim(),
            };

            await resetPasswordMutation.mutateAsync(payload);
            // Navigate to home after successful reset
            setTimeout(() => {
                navigate("/");
            }, 2000);
        } catch {
            // Error is handled by the hook
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                background: "linear-gradient(180deg, #030014 0%, #1E0D49 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                py: 4,
                px: 2,
            }}
        >
            <SeoHead title="Reset Password" path="/reset-password" noindex />
            <Container maxWidth="sm">
                <Box sx={{ mb: 6, alignItems: "center", display: "flex", justifyContent: "center" }}>
                    <Box sx={{ mb: 2 }}>
                        <Logo />
                    </Box>
                </Box>

                <Box
                    sx={{
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        borderRadius: "24px",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        p: 4,
                        backdropFilter: "blur(10px)",
                    }}
                >
                    <Typography
                        sx={{
                            color: "#FFFFFF",
                            fontSize: "32px",
                            fontWeight: 600,
                            mb: 2,
                            textAlign: "center",
                        }}
                    >
                        Reset Password
                    </Typography>

                    <Typography
                        sx={{
                            color: "#EFEDFDB2",
                            fontSize: "16px",
                            mb: 4,
                            textAlign: "center",
                        }}
                    >
                        Enter your new password below to reset your account password.
                    </Typography>

                    {idError && (
                        <Box
                            sx={{
                                mb: 3,
                                p: 2,
                                borderRadius: "8px",
                                backgroundColor: "rgba(244, 67, 54, 0.1)",
                                border: "1px solid rgba(244, 67, 54, 0.3)",
                            }}
                        >
                            <Typography
                                sx={{
                                    color: "#f44336",
                                    fontSize: "14px",
                                    textAlign: "center",
                                }}
                            >
                                {idError}
                            </Typography>
                        </Box>
                    )}

                    <Box component="form" onSubmit={handleSubmit}>
                        <Box sx={{ mb: 3 }}>
                            <Typography
                                sx={{
                                    color: "#FFFFFF",
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    mb: 1.5,
                                }}
                            >
                                New Password
                            </Typography>
                            <StyledTextField
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter New Password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (passwordError) setPasswordError("");
                                }}
                                error={Boolean(passwordError)}
                                fullWidth
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    edge="end"
                                                    sx={{ color: "#FFFFFF" }}
                                                >
                                                    {showPassword ? (
                                                        <VisibilityOff />
                                                    ) : (
                                                        <Visibility />
                                                    )}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                            {passwordError && (
                                <Typography
                                    sx={{
                                        color: "#f44336",
                                        fontSize: "12px",
                                        mt: 1,
                                    }}
                                >
                                    {passwordError}
                                </Typography>
                            )}
                        </Box>

                        <Box sx={{ mb: 4 }}>
                            <Typography
                                sx={{
                                    color: "#FFFFFF",
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    mb: 1.5,
                                }}
                            >
                                Confirm Password
                            </Typography>
                            <StyledTextField
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Re-enter new password"
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    if (confirmPasswordError) setConfirmPasswordError("");
                                }}
                                error={Boolean(confirmPasswordError)}
                                fullWidth
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={() =>
                                                        setShowConfirmPassword(!showConfirmPassword)
                                                    }
                                                    edge="end"
                                                    sx={{ color: "#FFFFFF" }}
                                                >
                                                    {showConfirmPassword ? (
                                                        <VisibilityOff />
                                                    ) : (
                                                        <Visibility />
                                                    )}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                            {confirmPasswordError && (
                                <Typography
                                    sx={{
                                        color: "#f44336",
                                        fontSize: "12px",
                                        mt: 1,
                                    }}
                                >
                                    {confirmPasswordError}
                                </Typography>
                            )}
                        </Box>

                        <Button
                            type="submit"
                            fullWidth
                            size="large"
                            variant="contained"
                            disabled={resetPasswordMutation.isPending}
                            sx={{
                                borderRadius: "12px",
                                background: "linear-gradient(90deg, #9B41EF 0%, #B566FF 100%)",
                                color: "#FFFFFF",
                                textTransform: "none",
                                fontSize: "16px",
                                fontWeight: 600,
                                py: 1.5,
                                boxShadow: "0 4px 15px rgba(181, 102, 255, 0.3)",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    background: "linear-gradient(90deg, #8B31DF 0%, #A556EF 100%)",
                                    boxShadow: "0 6px 20px rgba(181, 102, 255, 0.4)",
                                    transform: "translateY(-2px)",
                                },
                                "&:disabled": {
                                    opacity: 0.6,
                                    transform: "none",
                                },
                            }}
                        >
                            {resetPasswordMutation.isPending
                                ? "Resetting Password..."
                                : "Reset Password"}
                        </Button>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default ResetPassword;

