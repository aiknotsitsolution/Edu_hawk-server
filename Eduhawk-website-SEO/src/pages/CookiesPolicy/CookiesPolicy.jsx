import React from "react";
import LegalPageTemplate from "../../component/LegalPageTemplate.jsx";
import cookiesData from "../../data/legal/cookies.json";

const CookiesPolicy = () => {
  return <LegalPageTemplate data={cookiesData} path="/cookies-policy" />;
};

export default CookiesPolicy;
