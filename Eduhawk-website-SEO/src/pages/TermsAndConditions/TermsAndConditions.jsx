import React from "react";
import LegalPageTemplate from "../../component/LegalPageTemplate.jsx";
import termsData from "../../data/legal/terms.json";

const TermsAndConditions = () => {
  return <LegalPageTemplate data={termsData} path="/terms-conditions" />;
};

export default TermsAndConditions;
