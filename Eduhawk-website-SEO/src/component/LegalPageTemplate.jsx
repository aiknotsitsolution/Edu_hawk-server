import React from "react";
import { Facebook, Youtube, Instagram, Linkedin } from "lucide-react";
import SeoHead from "./SeoHead.jsx";

// Helper to format text with **bold** and [label](url)
const renderFormattedText = (text) => {
  if (!text) return null;
  const regex = /(\*\*.*?\*\*|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const content = part.slice(2, -2);
      const isBrand = content.toLowerCase().includes("eduhawk");
      return (
        <span
          key={idx}
          className={isBrand ? "font-semibold text-indigo-600" : "font-semibold text-gray-800"}
        >
          {content}
        </span>
      );
    }
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          className="text-blue-600 underline hover:text-blue-800"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
};

const LegalPageTemplate = ({ data, path }) => {
  if (!data) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <SeoHead
        title={data.seo?.title || `${data.title} | Edu-Hawk Worldwide`}
        description={data.seo?.description || ""}
        path={path}
      />
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-8 text-center">
          <h1 className="text-4xl font-bold mb-3">{data.title}</h1>
          <p className="text-blue-100 text-lg">Last Updated: {data.lastUpdated}</p>
        </div>

        <div className="p-8 md:p-12 space-y-10 text-gray-700 leading-relaxed">
          {data.sections?.map((sec, idx) => (
            <section key={idx}>
              {sec.heading && (
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  {sec.heading}
                </h2>
              )}

              {/* Multiline paragraphs */}
              {sec.content &&
                sec.content.split("\n\n").map((para, pIdx) => (
                  <p key={pIdx} className="mb-4">
                    {renderFormattedText(para)}
                  </p>
                ))}

              {/* Bullet points */}
              {Array.isArray(sec.bullets) && sec.bullets.length > 0 && (
                <ul
                  className={`list-disc pl-6 space-y-2 ${
                    sec.alertType === "danger" ? "text-red-700" : ""
                  }`}
                >
                  {sec.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{renderFormattedText(bullet)}</li>
                  ))}
                </ul>
              )}

              {/* Optional subtext / note */}
              {sec.note && (
                <p className="mt-4 text-sm text-gray-600">
                  {renderFormattedText(sec.note)}
                </p>
              )}

              {/* Alert Note */}
              {sec.alertNote && (
                <p
                  className={`mt-4 font-medium ${
                    sec.alertType === "danger"
                      ? "text-red-600"
                      : sec.alertType === "warning"
                      ? "text-amber-700 text-sm"
                      : sec.alertType === "success"
                      ? "text-green-700"
                      : "text-gray-700"
                  }`}
                >
                  {renderFormattedText(sec.alertNote)}
                </p>
              )}

              {/* Social Media icons if flagged */}
              {sec.showSocial && (
                <div className="mt-4">
                  <div className="flex gap-4 text-3xl justify-center md:justify-start">
                    <a
                      href="https://www.facebook.com/eduhawkglobal"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 transition-colors duration-200 hover:scale-110"
                      aria-label="Facebook"
                    >
                      <Facebook />
                    </a>
                    <a
                      href="https://www.youtube.com/@Eduhawkteam"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-600 hover:text-red-700 transition-colors duration-200 hover:scale-110"
                      aria-label="YouTube"
                    >
                      <Youtube />
                    </a>
                    <a
                      href="https://www.instagram.com/eduhawk_global/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-600 hover:text-pink-700 transition-colors duration-200 hover:scale-110"
                      aria-label="Instagram"
                    >
                      <Instagram />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/edu-hawk-worldwide/?viewAsMember=true"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:text-blue-800 transition-colors duration-200 hover:scale-110"
                      aria-label="LinkedIn"
                    >
                      <Linkedin />
                    </a>
                  </div>
                  {sec.socialNote && (
                    <p className="text-sm text-gray-500 mt-4 text-center md:text-left">
                      {sec.socialNote}
                    </p>
                  )}
                </div>
              )}
            </section>
          ))}

          {/* Contact Us Box */}
          {data.contact && (
            <section className="bg-gray-50 border border-gray-200 rounded-xl p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                {data.contactTitle || "Contact Information"}
              </h2>
              {data.contactIntro && (
                <p className="mb-4 text-gray-600">{data.contactIntro}</p>
              )}
              <div className="space-y-3 text-sm">
                {data.contact.phone && (
                  <p>
                    <span className="font-medium">Phone:</span>{" "}
                    <a
                      href={`tel:${data.contact.phone.replace(/\s+/g, "")}`}
                      className="text-blue-600 hover:underline"
                    >
                      {data.contact.phone}
                    </a>
                  </p>
                )}
                {data.contact.email && (
                  <p>
                    <span className="font-medium">Email:</span>{" "}
                    <a
                      href={`mailto:${data.contact.email}`}
                      className="text-blue-600 hover:underline"
                    >
                      {data.contact.email}
                    </a>
                  </p>
                )}
                {data.contact.website && (
                  <p>
                    <span className="font-medium">Website:</span>{" "}
                    <a
                      href={`https://${data.contact.website}`}
                      className="text-blue-600 hover:underline"
                    >
                      {data.contact.website}
                    </a>
                  </p>
                )}
              </div>
            </section>
          )}

          {/* Consent / Disclaimer */}
          {data.consentText && (
            <section className="text-sm text-gray-600 border-t pt-8">
              {data.consentText.split("\n\n").map((cPara, cIdx) => (
                <p key={cIdx} className="font-medium mb-3 last:mb-0">
                  {renderFormattedText(cPara)}
                </p>
              ))}
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-100 py-6 px-8 text-center text-xs text-gray-500 border-t">
          {data.copyright || "© 2026 EduHawk Worldwide. All Rights Reserved."}
        </div>
      </div>
    </div>
  );
};

export default LegalPageTemplate;
