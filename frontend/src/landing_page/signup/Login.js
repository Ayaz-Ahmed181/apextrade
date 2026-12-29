import React from "react";
import AuthForm from "./AuthForm";

// Login page delegating form state and API submission to the shared AuthForm.
function Login() {
  return (
    <AuthForm
      title="Login to ApexTrade"
      subtitle="Access your trading dashboard and portfolio."
      endpoint="/login"
      submitLabel="Login"
      footerText="Don't have an account?"
      footerLinkText="Sign up"
      footerLinkTo="/signup"
    />
  );
}

export default Login;
