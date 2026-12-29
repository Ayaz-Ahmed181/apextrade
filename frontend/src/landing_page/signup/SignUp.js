import React from "react";
import AuthForm from "./AuthForm";

// Registration page delegating form state and API submission to the shared AuthForm.
function SignUp() {
  return (
    <AuthForm
      title="Create your ApexTrade account"
      subtitle="Start investing in stocks, mutual funds, and more."
      endpoint="/signup"
      submitLabel="Sign up"
      includeUsername
      footerText="Already have an account?"
      footerLinkText="Login"
      footerLinkTo="/login"
    />
  );
}

export default SignUp;
