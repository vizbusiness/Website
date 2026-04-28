// App.jsx
import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FallbackSpinner from "./components/spinner";

// Lazy loaded components
const LandingPage = lazy(() => import("./pages/landingPage"));
const TermsAndConditionsPage = lazy(() => import("./pages/termsAndConditions"));
const ReturnPolicyPage = lazy(() => import("./pages/returnPolicyPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/privacyPolicyPage"));
const ResetPassword = lazy(() => import("./pages/resetPassword"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<FallbackSpinner />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/return-policy" element={<ReturnPolicyPage />} />
        {/* Public reset password route */}
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </Suspense>
  );
};

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
