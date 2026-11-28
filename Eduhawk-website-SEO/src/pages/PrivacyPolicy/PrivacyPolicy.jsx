import React from "react";
import LegalPageTemplate from "../../component/LegalPageTemplate.jsx";
import privacyData from "../../data/legal/privacy.json";

const PrivacyPolicy = () => {
  return <LegalPageTemplate data={privacyData} path="/privacy-policy" />;
};

export default PrivacyPolicy;
