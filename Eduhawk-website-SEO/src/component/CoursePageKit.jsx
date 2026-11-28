/**



 * CoursePageKit — shared polished UI kit for course "study abroad" pages.



 *



 * Visual language mirrors the reference pages (Dentistry/Nursing/Pharmacy/



 * Physiotherapy/Public-Health/Biotechnology): page-scoped reveal animations,



 * soft card design system, circular check lists, numbered timelines, image



 * university cards and a rounded CTA panel.



 *



 * IMPORTANT: this kit only changes how content is PRESENTED. Every string



 * passed in by the pages is rendered as-is (content is never modified).



 */



import React, { useEffect, useRef, useState } from "react";



import { Link, useLocation } from "react-router-dom";



import SeoHead from "./SeoHead";







/* ------------------------------------------------------------------ */



/*  Shared page CSS (scoped to .ehp-page)                              */



/* ------------------------------------------------------------------ */



export const EHP_CSS = `



  @keyframes ehp-float {



    0%, 100% { transform: translate3d(0, 0, 0); }



    50% { transform: translate3d(0, -18px, 0); }



  }



  @keyframes ehp-image-in {



    from { opacity: 0; transform: translateX(24px) scale(.98); }



    to { opacity: 1; transform: translateX(0) scale(1); }



  }



  @keyframes ehp-zoom-in-out {



    0% { transform: scale(1); }



    50% { transform: scale(1.12); }



    100% { transform: scale(1); }



  }



  .ehp-bg-zoom {



    animation: ehp-zoom-in-out 16s ease-in-out infinite !important;



    will-change: transform;



    transform-origin: center center;



  }



  .ehp-page .ehp-reveal {



    opacity: 0;



    transform: translateY(24px);



    transition: opacity .65s ease, transform .65s cubic-bezier(.2, .7, .2, 1);



  }



  .ehp-page .ehp-reveal.is-visible {



    opacity: 1;



    transform: translateY(0);



  }



  .ehp-page .ehp-card {



    transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;



  }



  .ehp-page .ehp-card:hover {



    transform: translateY(-4px);



    box-shadow: 0 16px 35px rgba(15, 23, 42, .09);



    border-color: rgb(191 219 254); /* blue-200 */



  }



  .ehp-page .ehp-hero-glow {



    animation: ehp-float 8s ease-in-out infinite;



  }



  .ehp-page .ehp-hero-image {



    animation: ehp-image-in .8s ease-out both;



  }



  .ehp-page h2 {



    letter-spacing: -.025em;



  }



  .ehp-page strong {



    font-weight: 700;



  }



  .ehp-page .bg-slate-900 strong,



  .ehp-page [class*="bg-slate-900"] strong,



  .ehp-page [class*="from-slate-900"] strong,



  .ehp-page .text-white strong {



    color: #ffffff !important;



  }



  @media (max-width: 1023px) {



    .ehp-page .ehp-hero-image {



      height: clamp(14rem, 52vw, 24rem);



    }



  }



  @media (max-width: 639px) {



    .ehp-page {



      overflow-x: clip;



    }



    .ehp-page section:not(:first-of-type) {



      padding-top: 3rem;



      padding-bottom: 3rem;



    }



    .ehp-page .max-w-6xl {



      padding-left: 1rem;



      padding-right: 1rem;



    }



    .ehp-page h1 {



      font-size: clamp(2rem, 9vw, 2.5rem);



      letter-spacing: -.035em;



    }



    .ehp-page h2 {



      text-wrap: balance;



    }



    .ehp-page section a {



      min-height: 2.75rem;



    }



    .ehp-page .ehp-hero-glow {



      width: 18rem;



      height: 18rem;



    }



  }



  @media (hover: none) {



    .ehp-page .ehp-card:hover {



      transform: none;



      box-shadow: none;



    }



  }



  @media (prefers-reduced-motion: reduce) {



    .ehp-page .ehp-reveal,



    .ehp-page .ehp-hero-glow,



    .ehp-page .ehp-hero-image {



      animation: none;



      transition: none;



      opacity: 1;



      transform: none;



    }



    .ehp-page .ehp-card {



      transition: none;



    }



  }



`;







/* ------------------------------------------------------------------ */



/*  Page shell: root div + scoped CSS + scroll-reveal wiring           */



/* ------------------------------------------------------------------ */



export const EhpShell = ({ children }) => {



  const pageRef = useRef(null);







  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !pageRef.current) return;
    const sections = pageRef.current?.querySelectorAll("section");
    if (!sections) return;
    if (!("IntersectionObserver" in window)) {
      sections.forEach((s) => s?.classList?.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target?.classList?.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    sections.forEach((s) => {
      s?.classList?.add("ehp-reveal");
      observer.observe(s);
    });
    return () => observer.disconnect();
  }, []);







  return (



    <div



      ref={pageRef}



      className="ehp-page font-sans text-slate-800 bg-white min-h-screen antialiased"



    >



      <style>{EHP_CSS}</style>



      {children}



    </div>



  );



};







/* ------------------------------------------------------------------ */



/*  Rich Text Formatter (Supports **bold**, [text](/url), <strong>)    */



/* ------------------------------------------------------------------ */



export const decodeHtmlEntities = (s) => {
  if (!s || typeof s !== "string") return s;
  return s
    .replace(/&#8377;/g, "₹")
    .replace(/&euro;/gi, "€")
    .replace(/&pound;/gi, "£")
    .replace(/&asymp;/gi, "≈")
    .replace(/&ndash;|&mdash;/gi, "–")
    .replace(/&hellip;/gi, "…")
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;/gi, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/gi, '"')
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&gt;/gi, ">")
    .replace(/&lt;/gi, "<")
    .replace(/&iacute;/gi, "í").replace(/&igrave;/gi, "ì").replace(/&oacute;/gi, "ó").replace(/&uacute;/gi, "ú").replace(/&aacute;/gi, "á")
    .replace(/&agrave;/gi, "à")
    .replace(/&eacute;/gi, "é")
    .replace(/&egrave;/gi, "è")
    .replace(/&ograve;/gi, "ò")
    .replace(/&ugrave;/gi, "ù")
    .replace(/&atilde;/gi, "ã")
    .replace(/&ccedil;/gi, "ç")
    .replace(/&ntilde;/gi, "ñ")
    .replace(/&shy;/gi, "")
    .replace(/&#x([0-9a-f]+);/gi, (m, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (m, dec) => String.fromCharCode(dec));
};

export const cleanMarkdownEscapes = (txt) => {
  if (!txt || typeof txt !== "string") return txt;
  let s = decodeHtmlEntities(txt);
  // Strip Markdown reference-style base64 image definitions (e.g. [image1]: <data:image/png;base64,...>)
  s = s.replace(/\[image\d*\]:\s*<?data:image\/[^>\s]+>?/gi, "");
  s = s.replace(/\[image\d*\]:\s*$/gim, "");
  // Unescape Markdown-escaped punctuation (e.g. \., \:, \-, \*, \#, \(, \))
  s = s.replace(/\\([.!()#*_\-:[\],?~\/])/g, "$1");
  // Remove Google Docs / CMS stray double-or-single backslash wrappers and trailing line-break backslashes
  s = s.replace(/\\{1,2}(?=\s*$|\n)/gm, "");
  s = s.replace(/(^|\s)\\{1,2}(?=[A-Za-z0-9])/g, "$1");
  s = s.replace(/([A-Za-z0-9.,!?;:'")\]])\\{1,2}(?=\s|$|[.,!?;:])/g, "$1");
  s = s.replace(/\\{2,}/g, "");
  return s;
};

export const stripHeadingNumbering = (text) => {
  if (!text || typeof text !== "string") return text;
  let s = cleanMarkdownEscapes(text.trim());
  s = s.replace(/^[#\s*]+/, "").replace(/[*#\s]+$/, "");
  s = s.replace(/^(?:Step\s*\d+\s*[:.\-–]?\s*)+/i, "");
  s = s.replace(/^(?:\d+(?:\.\d+)*[\.\)\:\-–]\s*)+/, "");
  s = s.replace(/^(?:Step\s*\d+\s*[:.\-–]?\s*)+/i, "");
  s = s.replace(/^[*•\-–\s]+/, "").replace(/[*•\-–\s]+$/, "");
  return s.trim();
};

export const formatRichText = (content) => {
  if (!content) return content;
  if (typeof content === "object") {
    if (React.isValidElement(content)) return content;
    const title = content.title || content.t;
    const desc = content.desc || content.text || content.d;
    if (title && desc) {
      return (
        <span>
          <strong className="font-semibold text-slate-900">{formatRichText(title)}: </strong>
          <span>{formatRichText(typeof desc === "string" ? desc.replace(/^[*\-•]\s+/, "") : desc)}</span>
        </span>
      );
    }
    if (title) return formatRichText(title);
    if (desc) return formatRichText(desc);
    return null;
  }
  if (typeof content !== "string") return content;

  const normalizedContent = cleanMarkdownEscapes(content);

  const parts = normalizedContent.split(/(\*\*\[.*?\]\(.*?\)\*\*|<strong>.*?<\/strong>|\*\*.*?\*\*|\*[^*\n]+?\*|\[.*?\]\(.*?\))/g);

  const cleanPartText = (txt) => {
    if (!txt || typeof txt !== "string") return txt;
    return cleanMarkdownEscapes(txt).replace(/\*{1,3}/g, "");
  };

  if (parts.length === 1) {
    const raw = cleanPartText(normalizedContent);
    if (typeof raw === "string") {
      const colonMatch = raw.match(/^([A-Za-z0-9][A-Za-z0-9\s/&–—'().-]{1,35}):\s+(.+)$/);
      if (colonMatch && !/^https?:/i.test(colonMatch[1]) && !/^\d+:\d+$/.test(colonMatch[1])) {
        return (
          <span>
            <strong className="font-bold text-slate-900">{colonMatch[1]}: </strong>
            <span>{colonMatch[2].replace(/^[*\-•]\s+/, "")}</span>
          </span>
        );
      }
    }
    return raw;
  }

  return parts.filter(Boolean).map((part, index) => {
    if (index === 0 && typeof part === "string") {
      const colonMatch = part.match(/^([A-Za-z0-9][A-Za-z0-9\s/&–—'().-]{1,35}):\s*$/);
      if (colonMatch && !/^https?:/i.test(colonMatch[1])) {
        return (
          <strong key={index} className="font-bold text-slate-900">
            {colonMatch[1]}:{" "}
          </strong>
        );
      }
    }



    if (part.startsWith("**[") && part.endsWith(")**")) {



      const match = part.slice(2, -2).match(/^\[(.*?)\]\((.*?)\)$/);



      if (match) {



        const [, label, url] = match;



        if (url.startsWith("#")) {



          return (



            <a key={index} href={url} className="text-blue-600 font-bold hover:underline cursor-pointer">



              <strong>{label}</strong>



            </a>



          );



        }



        return (



          <Link key={index} to={url} className="text-blue-600 font-bold hover:underline">



            <strong>{label}</strong>



          </Link>



        );



      }



    }



    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-bold text-slate-900">
          {cleanPartText(part.slice(2, -2))}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={index} className="italic">
          {cleanPartText(part.slice(1, -1))}
        </em>
      );
    }

    if (part.startsWith("<strong>") && part.endsWith("</strong>")) {
      return (
        <strong key={index} className="font-bold text-inherit">
          {formatRichText(part.slice(8, -9))}
        </strong>
      );
    }



    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);



    if (linkMatch) {



      const [, label, url] = linkMatch;



      if (url.startsWith("#")) {



        return (



          <a key={index} href={url} className="text-blue-600 font-semibold hover:underline cursor-pointer">



            {label}



          </a>



        );



      }



      return (



        <Link key={index} to={url} className="text-blue-600 font-semibold hover:underline">



          {label}



        </Link>



      );



    }



    return cleanPartText(part);



  });



};







/* ------------------------------------------------------------------ */



/*  Hero                                                               */



/* ------------------------------------------------------------------ */



export const EhpHero = ({



  crumb,



  eyebrow,



  lead,



  accent,



  tail,



  paras,



  primary,



  secondary,



  img,



  imgAlt,



  imgDims,



  bgImg,



}) => (



  <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white pt-12 pb-14 sm:pt-16 sm:pb-20 relative overflow-hidden">



    {bgImg && (



      <div className="absolute inset-0 overflow-hidden pointer-events-none">



        <img



          src={bgImg}



          alt="Hero background"



          className="w-full h-full object-cover ehp-bg-zoom opacity-55"



          loading="eager"



        />



        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/55 to-slate-950/75" />



      </div>



    )}



    <div className="ehp-hero-glow absolute top-[-30%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />



    <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">



      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">



        <div>



          <div className="text-sm text-white/50 mb-5">



            Home <span className="mx-1.5">›</span> Study Abroad{" "}



            <span className="mx-1.5">›</span> {crumb}



          </div>



          <div className="text-xs font-semibold tracking-wider uppercase text-blue-300 mb-3">
            {typeof eyebrow === "string" ? cleanMarkdownEscapes(eyebrow) : eyebrow}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
            {typeof lead === "string" ? cleanMarkdownEscapes(lead) : lead}{" "}
            <span className="bg-gradient-to-r from-blue-400 to-amber-300 bg-clip-text text-transparent">
              {typeof accent === "string" ? cleanMarkdownEscapes(accent) : accent}
            </span>{" "}
            {typeof tail === "string" ? cleanMarkdownEscapes(tail) : tail}
          </h1>



          {paras
            .map((p) => (typeof p === "string" ? cleanMarkdownEscapes(p).replace(/^#{1,6}\s+/, "").trim() : p))
            .filter(Boolean)
            .map((p, i) => (
            <p
              key={i}
              className="text-base sm:text-lg text-white/70 max-w-xl mb-5 leading-relaxed [&_strong]:text-white [&_strong]:font-bold [&_a]:text-blue-400 hover:[&_a]:text-blue-300 [&_a]:underline"
            >
              {formatRichText(p)}
            </p>
          ))}



          <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 mt-3">



            <a



              href={primary.href}



              target={primary.external ? "_blank" : undefined}



              rel={primary.external ? "noopener noreferrer" : undefined}



              className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-[10px] font-semibold text-base bg-blue-600 text-white hover:bg-blue-700 transition-all no-underline shadow-lg shadow-blue-600/25"



            >



              {primary.label}



            </a>



            <a



              href={secondary.href}



              className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-[10px] font-semibold text-base border-[1.5px] border-white/30 text-white hover:bg-white/10 hover:border-white transition-all no-underline"



            >



              {secondary.label}



            </a>



          </div>



        </div>



        <div className="relative mt-2 lg:mt-0">



          <img



            src={img}



            width={imgDims?.w ?? 1600}



            height={imgDims?.h ?? 1065}



            alt={imgAlt}



            className="ehp-hero-image rounded-2xl shadow-2xl object-cover w-full h-56 sm:h-72 lg:h-[440px]"



            loading="eager"



                  srcSet={`${img} 1x, ${img} 2x`}



                  sizes="100vw"



                />



          <div className="absolute bottom-5 left-5 bg-white/15 backdrop-blur-md px-4 py-2.5 rounded-xl text-sm font-medium">



            Trusted by 1000+ Indian students



          </div>



        </div>



      </div>



    </div>



  </section>



);







/* ------------------------------------------------------------------ */



/*  Headings                                                           */



/* ------------------------------------------------------------------ */



export const EhpHead = ({ eyebrow, title, desc, descClass, center, as }) => {
  const cleanTitle = stripHeadingNumbering(title);
  const cleanEyebrow = stripHeadingNumbering(eyebrow);
  if (!cleanEyebrow && !cleanTitle && !desc) return null;
  return (
    <div className={(center ? "text-center " : "") + "mb-6"}>
      {cleanEyebrow && (
        <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 mb-1.5">
          {cleanEyebrow}
        </div>
      )}
      {cleanTitle && (
        <h2
          className={
            (as === "h3" ? "text-lg" : "text-2xl sm:text-3xl") +
            " font-bold text-slate-900" +
            (desc ? " mb-4" : "")
          }
        >
          {formatRichText(cleanTitle)}
        </h2>
      )}
      {desc && <Paragraphs items={desc} className={descClass ?? "text-slate-500 text-[15px] leading-relaxed w-full"} />}
    </div>
  );
};







/* ------------------------------------------------------------------ */



/*  Paragraphs / notes                                                 */



/* ------------------------------------------------------------------ */



export const isSubsectionHeading = (str) => {
  if (typeof str !== "string") return false;
  const s = cleanMarkdownEscapes(str).trim();
  if (s.length < 3 || s.length > 110) return false;
  if (/https?:\/\//i.test(s)) return false;

  // Explicit Markdown heading: ## Heading, ### Subheading, #### Heading
  if (/^#{1,6}\s+\S/.test(s)) return true;

  // Explicit markdown bold heading: **Title**
  if (/^\*\*[^*]+\*\*$/.test(s)) return true;

  // Lettered or numbered subsection: "A. Undergraduate Programs", "1. Bachelor Degree"
  if (/^[A-Z]\.\s+[A-Za-z0-9]/.test(s) && !/[.!?]$/.test(s)) return true;
  if (/^\d+\.\s+[A-Za-z0-9]/.test(s) && !/[.!?]$/.test(s)) return true;

  // Ends with colon: "Admission Requirements:", "Key Advantages:" (keep short; skip long lead-in sentences)
  if (/:\s*$/.test(s) && s.length <= 55 && !/^(Note|Please note|Important|Tip|Disclaimer):\s*$/i.test(s)) return true;

  // Specific recognized heading topics
  if (
    /(?:Key Advantages|Career Opportunities|Admission Requirements|Employment Prospects|Eligible Degrees|Specializations|Estimated Cost|Living Costs|Tuition Fees|Program Options|Degree Options|Academic Pathways|Course Highlights|Why Study|How to Apply|Application Process|Job Roles|Work Opportunities)\b/i.test(s) &&
    s.length < 80 &&
    !/[.!?]$/.test(s)
  ) {
    return true;
  }

  // Standalone short title without terminal punctuation (e.g. "Physiotherapy Bachelor of Science (BSc)")
  if (
    s.length <= 60 &&
    /^[A-Z]/.test(s) &&
    !/[.!?]$/.test(s) &&
    !/^(However|Therefore|Moreover|Furthermore|In addition|For example|Note|Please|It is|This|These|They|We|You|Students|As an?)\b/i.test(s) &&
    !s.includes(", and ") &&
    !s.includes("; ")
  ) {
    const words = s.split(/\s+/);
    if (words.length >= 2 && words.length <= 8) {
      return true;
    }
  }

  return false;
};

const renderMarkdownTableBlock = (text, key, tone) => {
  const sepMatch = text.match(/\|(?:\s*[-:]{2,}\s*\|)+/);
  if (!sepMatch) return null;
  const firstPipe = text.indexOf("|");
  const intro = firstPipe > 0 ? text.slice(0, firstPipe).trim() : "";
  const tableStr = text.slice(firstPipe).trim();
  const rawRows = tableStr
    .replace(/\|\s+\|/g, "|\n|")
    .split(/\n+/)
    .map((r) => r.trim())
    .filter((r) => r.startsWith("|"));
  const parsedRows = [];
  for (const r of rawRows) {
    if (/^\|(?:\s*[-:]{2,}\s*\|)+\s*$/.test(r)) continue;
    const cells = r
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());
    if (cells.length >= 2) parsedRows.push(cells);
  }
  if (parsedRows.length < 2) return null;
  const headers = parsedRows[0];
  const rows = parsedRows.slice(1);

  return (
    <div key={key} className="space-y-3 my-3">
      {intro && (
        <p className={tone === "dark" ? "text-white/85 text-[15px] leading-relaxed" : "text-[15px] text-slate-600 leading-relaxed"}>
          {formatRichText(intro)}
        </p>
      )}
      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-100 font-semibold text-slate-800">
            <tr>
              {headers.map((h, k) => (
                <th key={k} className="px-4 py-3 border-b border-slate-200">
                  {formatRichText(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-slate-50/60" : ""}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-4 py-3 text-slate-600">
                    {formatRichText(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const Paragraphs = ({ items, className, tone }) => {
  if (!items) return null;
  const rawList = Array.isArray(items) ? items : (typeof items === 'string' ? [items] : []);
  // Expand multi-line strings that contain embedded markdown bullets or headings
  const list = rawList.flatMap((item) => {
    if (typeof item === "string" && item.includes("\n") && !/\|(?:\s*[-:]{2,}\s*\|)+/.test(item)) {
      return item.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    }
    return [item];
  });
  if (!list.length) return null;
  return (
    <div
      className={
        className ??
        "text-slate-600 text-[15px] leading-relaxed space-y-3 [&_strong]:text-slate-900 [&_strong]:font-bold"
      }
    >
      {list.map((p, i) => {
        if (!p) return null;
        if (typeof p === "object" && !React.isValidElement(p)) {
          const title = p.title || p.t;
          const desc = p.desc || p.text || p.d;
          return (
            <div key={i} className="my-3">
              {title && <h4 className="font-bold text-slate-900 text-base mb-1">{formatRichText(String(title).replace(/^#{1,6}\s+/, ""))}</h4>}
              {desc && <p className="text-[15px] text-slate-600 leading-relaxed">{formatRichText(desc)}</p>}
            </div>
          );
        }
        if (typeof p === "string" && /\|(?:\s*[-:]{2,}\s*\|)+/.test(p)) {
          const tbl = renderMarkdownTableBlock(p, i, tone);
          if (tbl) return tbl;
        }
        const cleanedRaw = typeof p === "string" ? cleanMarkdownEscapes(p).trim() : p;
        const isBullet = typeof cleanedRaw === "string" && /^[*\-•]\s+/.test(cleanedRaw);
        const cleanP = isBullet ? cleanedRaw.replace(/^[*\-•]\s+/, "") : cleanedRaw;
        const isHeading = typeof cleanP === "string" && isSubsectionHeading(cleanP);

        // Detect if item is actually part of a consecutive run of list items rather than a true section heading
        const prevP = i > 0 && typeof list[i - 1] === "string" ? cleanMarkdownEscapes(list[i - 1]).trim() : "";
        const nextP = i < list.length - 1 && typeof list[i + 1] === "string" ? cleanMarkdownEscapes(list[i + 1]).trim() : "";
        const prevEndsWithColon = /:\s*$/.test(prevP) || /(?:include|consist of|such as|following)\s*:?$/i.test(prevP);
        const isConsecutiveItem = isHeading && (prevEndsWithColon || (i > 0 && isSubsectionHeading(prevP)) || (i < list.length - 1 && isSubsectionHeading(nextP))) && !/^#{1,6}\s+/.test(cleanP) && !/:\s*$/.test(cleanP);

        if (isBullet || isConsecutiveItem) {
          return (
            <div key={i} className="flex items-start gap-2.5 my-1.5 pl-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 flex-shrink-0" />
              <div className={tone === "dark" ? "text-white/85 text-[15px] leading-relaxed [&_strong]:text-white [&_strong]:font-bold" : "text-[15px] text-slate-600 leading-relaxed [&_strong]:text-slate-900 [&_strong]:font-bold"}>
                {formatRichText(typeof cleanP === "string" ? cleanP.replace(/^#{1,6}\s+/, "") : cleanP)}
              </div>
            </div>
          );
        }

        if (isHeading) {
          const headingText = cleanP
            .replace(/^#{1,6}\s+/, "")
            .replace(/^\*\*(.*)\*\*$/, "$1")
            .replace(/:\s*$/, "");
          return (
            <h4
              key={i}
              className={
                tone === "dark"
                  ? "font-bold text-white text-base sm:text-lg mt-5 mb-1.5 tracking-tight"
                  : "font-bold text-slate-900 text-base sm:text-lg mt-5 mb-1.5 tracking-tight"
              }
            >
              {formatRichText(headingText)}
            </h4>
          );
        }

        const isCalloutNote = typeof cleanP === "string" && /^(?:Tip:|NOTE\s*[-–:])\s+/i.test(cleanP.trim());
        if (isCalloutNote) {
          return (
            <div
              key={i}
              className={
                tone === "dark"
                  ? "my-3 p-3.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white/90 leading-relaxed [&_strong]:text-white [&_strong]:font-bold"
                  : "my-3 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-sm text-slate-700 leading-relaxed [&_strong]:text-slate-900 [&_strong]:font-bold"
              }
            >
              {formatRichText(cleanP)}
            </div>
          );
        }

        return (
          <p
            key={i}
            className={
              tone === "dark"
                ? "text-white/85 text-[15px] leading-relaxed [&_strong]:text-white [&_strong]:font-bold"
                : "text-[15px] text-slate-600 leading-relaxed [&_strong]:text-slate-900 [&_strong]:font-bold"
            }
          >
            {formatRichText(typeof cleanP === "string" ? cleanP.replace(/^#{1,6}\s+/, "") : cleanP)}
          </p>
        );
      })}



    </div>



  );



};







/* ------------------------------------------------------------------ */



/*  Circular check list                                                */



/* ------------------------------------------------------------------ */



export const CheckIcon = ({ size = 22, inner = 12, stroke = 2.8 }) => (



  <span



    className={`flex-shrink-0 w-[22px] h-[22px] rounded-full bg-blue-50 text-blue-600 grid place-items-center mt-0.5`}



    style={size !== 22 ? { width: size, height: size } : undefined}



  >



    <svg width={inner} height={inner} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke}>



      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />



    </svg>



  </span>



);







export const CheckList = ({ items, cols = 1, tone = "light" }) => {
  const list = Array.isArray(items) ? items : [];
  const hasIntroLead =
    list.length > 1 &&
    typeof list[0] === "string" &&
    list[0].trim().length > 0 &&
    /:\s*$/.test(list[0].trim());
  const leadText = hasIntroLead ? list[0] : null;
  const checkItems = hasIntroLead ? list.slice(1) : list;

  return (
    <div>
      {leadText && (
        <p
          className={
            "text-[15px] leading-relaxed mb-3 font-medium " +
            (tone === "dark" ? "text-white/90" : "text-slate-700")
          }
        >
          {formatRichText(leadText)}
        </p>
      )}
      <div
        className={
          cols === 2
            ? "grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5"
            : "space-y-2.5"
        }
      >
        {checkItems.map((it, i) => {
          let cleanIt = typeof it === "string" ? cleanMarkdownEscapes(it).replace(/^[*\-•]\s+/, "").replace(/^#{1,6}\s+/, "") : it;
          if (typeof cleanIt === "string" && cleanIt.includes("|") && /\|/.test(cleanIt)) {
            const pipeCells = cleanIt.replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim()).filter(Boolean);
            if (pipeCells.length >= 2) {
              cleanIt = `${pipeCells[0]}: ${pipeCells.slice(1).join(" — ")}`;
            }
          }
          return (
            <div key={i} className="flex gap-3 text-[15px] leading-snug">
              {tone === "dark" ? (
                <span className="flex-shrink-0 w-[22px] h-[22px] rounded-full bg-white/10 text-blue-300 grid place-items-center mt-0.5">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              ) : (
                <CheckIcon />
              )}
              <span className={tone === "dark" ? "text-white/85 [&_strong]:text-white [&_strong]:font-bold" : "text-slate-700 [&_strong]:text-slate-900 [&_strong]:font-bold"}>
                {formatRichText(cleanIt)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};







/* ------------------------------------------------------------------ */



/*  Dot-bullet grid (soft chips)                                       */



/* ------------------------------------------------------------------ */



export const DotGrid = ({ items, cols = 3, tone = "light" }) => (



  <div



    className={



      cols === 2



        ? "grid grid-cols-1 sm:grid-cols-2 gap-3"



        : cols === 1



          ? "grid grid-cols-1 gap-3"



          : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"



    }



  >



    {items.map((it, i) => (



      <div



        key={i}



        className={



          tone === "dark"



            ? "flex items-center gap-2.5 text-[15px] text-white/90 bg-white/[.06] border border-white/10 rounded-lg px-3.5 py-2.5"



            : "flex items-start gap-2.5 text-[15px] text-slate-700 bg-slate-50 rounded-lg px-3.5 py-2.5 ehp-card border border-transparent"



        }



      >



        <span



          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2 ${tone === "dark" ? "bg-blue-400" : "bg-blue-500"}`}



        ></span>



        <span className="leading-relaxed">{formatRichText(it)}</span>



      </div>



    ))}



  </div>



);







/* ------------------------------------------------------------------ */



/*  Icon tiles (courses / costs / careers / jobs)                      */



/* ------------------------------------------------------------------ */



const TileItem = (i) => {



  const tones = [



    "bg-blue-50 text-blue-600",



    "bg-teal-50 text-teal-600",



    "bg-indigo-50 text-indigo-600",



    "bg-blue-50 text-blue-600",



    "bg-orange-50 text-orange-600",



    "bg-teal-50 text-teal-600",



  ];



  return tones[i] ?? tones[0];



};







export const TileGrid = ({ items, area = "" }) => (



  <div className={"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 " + area}>



    {items.map((it, i) => (



      <div



        key={i}



        className="ehp-card bg-white border border-slate-200 rounded-xl px-5 py-4 flex items-center gap-3"



      >



        <div



          className={`w-9 h-9 rounded-lg grid place-items-center flex-shrink-0 ${TileItem(i)}`}



        >



          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">



            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />



          </svg>



        </div>



        <span className="text-[15px] font-medium text-slate-800 leading-snug">



          {formatRichText(it)}



        </span>



      </div>



    ))}



  </div>



);







/* ------------------------------------------------------------------ */



/*  Pills (English tests etc.)                                         */



/* ------------------------------------------------------------------ */



export const Pills = ({ items, tone = "blue" }) => (



  <div className="flex flex-wrap gap-2.5">



    {items.map((t, i) => (



      <span



        key={i}



        className={



          (tone === "blue"



            ? "inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-blue-50 border border-blue-200 text-blue-700"



            : "inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium bg-white border border-slate-200 text-slate-800")



        }



      >



        {t}



      </span>



    ))}



  </div>



);







/* ------------------------------------------------------------------ */



/*  Stat cards (at-a-glance / highlights)                              */



/* ------------------------------------------------------------------ */



export const PaperArtCorner = ({ color = "#0284c7" }) => (
  <svg
    viewBox="0 0 80 80"
    className="absolute -top-1 -right-1 w-20 h-20 pointer-events-none select-none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Subtle geometric concentric watermark (clean, non-intrusive) */}
    <circle cx="80" cy="0" r="70" stroke={color} strokeWidth="1" strokeOpacity="0.08" />
    <circle cx="80" cy="0" r="50" stroke={color} strokeWidth="1" strokeOpacity="0.11" />
    <circle cx="80" cy="0" r="30" stroke={color} strokeWidth="1" strokeOpacity="0.14" />
    <circle cx="80" cy="0" r="14" fill={color} fillOpacity="0.03" stroke={color} strokeWidth="1" strokeOpacity="0.18" />
  </svg>
);

export const StatGrid = ({ items = [] }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {(items || []).map((item, i) => (
      <div
        key={i}
        className="ehp-card bg-white rounded-2xl p-5 relative overflow-hidden transition-all duration-300 hover:shadow-md border border-slate-200/90 hover:border-blue-200"
      >
        <PaperArtCorner color={item.artColor || "#0284c7"} />
        <span className="block text-[13px] text-slate-500 font-medium mb-1.5 relative z-10">
          {item.label}
        </span>
        <strong className="text-[15px] text-slate-900 font-semibold leading-snug relative z-10 block">
          {formatRichText(item.value ?? item.val ?? item.n)}
        </strong>
      </div>
    ))}
  </div>
);







/* ------------------------------------------------------------------ */



/*  University cards (solid & artwork)                                 */
/* ------------------------------------------------------------------ */

export const UniversityArtwork = ({ theme = "automotive" }) => {
  if (theme === "automotive" || theme === "auto") {
    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-full object-cover pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="art-auto-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <pattern id="art-auto-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="400" height="180" fill="url(#art-auto-bg)" />
        <rect width="400" height="180" fill="url(#art-auto-grid)" />
        {/* Precision Blueprint Circles & Gear */}
        <circle cx="330" cy="90" r="58" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.45" />
        <circle cx="330" cy="90" r="40" stroke="#60a5fa" strokeWidth="1.5" opacity="0.65" />
        <circle cx="330" cy="90" r="14" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="1.5" />
        <path
          d="M330 42 L330 48 M330 132 L330 138 M282 90 L288 90 M372 90 L378 90 M296 56 L301 61 M359 119 L364 124 M296 124 L301 119 M359 61 L364 56"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.75"
        />
        {/* Aerodynamic vehicle chassis line & speed contours */}
        <path
          d="M35 135 C 75 135, 105 130, 135 118 C 165 106, 192 74, 235 70 C 280 67, 315 84, 355 118 L 375 135"
          stroke="#f59e0b"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
        <path d="M50 144 L 355 144" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.5" />
        <path d="M155 102 C 185 82, 225 80, 255 90" stroke="#38bdf8" strokeWidth="1.8" opacity="0.7" fill="none" />
        {/* Dimension & blueprint labels */}
        <line x1="60" y1="46" x2="160" y2="46" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2 2" opacity="0.45" />
        <circle cx="60" cy="46" r="2.5" fill="#38bdf8" opacity="0.7" />
        <circle cx="160" cy="46" r="2.5" fill="#38bdf8" opacity="0.7" />
        <text x="110" y="42" fill="#93c5fd" fontSize="9" textAnchor="middle" fontFamily="monospace" letterSpacing="1.2" opacity="0.8">
          AUTOMOTIVE BLUEPRINT
        </text>
      </svg>
    );
  }

  if (theme === "innovation") {
    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-full object-cover pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="art-innov-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4338ca" />
            <stop offset="55%" stopColor="#312e81" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <pattern id="art-innov-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1" fill="rgba(255,255,255,0.08)" />
          </pattern>
        </defs>
        <rect width="400" height="180" fill="url(#art-innov-bg)" />
        <rect width="400" height="180" fill="url(#art-innov-dots)" />
        {/* Isometric 3D faceted crystal / architectural nexus */}
        <path d="M305 38 L355 68 L355 128 L305 158 L255 128 L255 68 Z" stroke="#a78bfa" strokeWidth="1.6" fill="#8b5cf6" fillOpacity="0.12" />
        <path d="M305 38 L305 98 L355 128 M305 98 L255 128 M305 98 L355 68 M305 98 L255 68" stroke="#c4b5fd" strokeWidth="1.3" opacity="0.65" />
        <circle cx="305" cy="98" r="4.5" fill="#f59e0b" />
        {/* Constellation & Network nodes */}
        <path d="M45 125 L105 85 L175 115 L235 75" stroke="#67e8f9" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.55" fill="none" />
        <circle cx="45" cy="125" r="3.5" fill="#38bdf8" />
        <circle cx="105" cy="85" r="4.5" fill="#818cf8" />
        <circle cx="175" cy="115" r="3.5" fill="#c084fc" />
        <circle cx="235" cy="75" r="5" fill="#f43f5e" />
        <text x="135" y="42" fill="#c7d2fe" fontSize="9" textAnchor="middle" fontFamily="monospace" letterSpacing="1.2" opacity="0.85">
          INNOVATION & SYSTEMS
        </text>
      </svg>
    );
  }

  if (theme === "automation") {
    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-full object-cover pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="art-auto-sys-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="55%" stopColor="#115e59" />
            <stop offset="100%" stopColor="#042f2e" />
          </linearGradient>
        </defs>
        <rect width="400" height="180" fill="url(#art-auto-sys-bg)" />
        {/* Radar sweep & telemetry circles */}
        <circle cx="315" cy="90" r="68" stroke="#2dd4bf" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
        <circle cx="315" cy="90" r="44" stroke="#5eead4" strokeWidth="1.3" opacity="0.55" />
        <circle cx="315" cy="90" r="20" stroke="#99f6e4" strokeWidth="1.5" opacity="0.75" />
        <line x1="235" y1="90" x2="395" y2="90" stroke="#2dd4bf" strokeWidth="0.8" opacity="0.45" />
        <line x1="315" y1="12" x2="315" y2="168" stroke="#2dd4bf" strokeWidth="0.8" opacity="0.45" />
        {/* Robotic articulation arm vector */}
        <path d="M38 145 L88 120 L148 135 L198 90 L238 95" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="88" cy="120" r="4.5" fill="#14b8a6" stroke="#fff" strokeWidth="1.5" />
        <circle cx="148" cy="135" r="4.5" fill="#14b8a6" stroke="#fff" strokeWidth="1.5" />
        <circle cx="198" cy="90" r="5" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />
        <path d="M233 85 L248 95 L233 105" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="125" y="42" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontFamily="monospace" letterSpacing="1.2" opacity="0.85">
          AUTOMATION & ROBOTICS
        </text>
      </svg>
    );
  }

  // Energy & Sustainable Mobility theme (LUT & default)
  return (
    <svg
      viewBox="0 0 400 180"
      className="w-full h-full object-cover pointer-events-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="art-energy-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#065f46" />
          <stop offset="55%" stopColor="#064e3b" />
          <stop offset="100%" stopColor="#022c22" />
        </linearGradient>
      </defs>
      <rect width="400" height="180" fill="url(#art-energy-bg)" />
      {/* Clean Energy & Turbine dynamics */}
      <circle cx="320" cy="90" r="56" stroke="#34d399" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
      {/* 3-blade turbine rotor */}
      <path d="M320 90 C330 65, 335 45, 320 35 C315 45, 318 65, 320 90 Z" fill="#6ee7b7" opacity="0.8" />
      <path d="M320 90 C345 100, 365 110, 370 98 C360 92, 342 92, 320 90 Z" fill="#6ee7b7" opacity="0.8" />
      <path d="M320 90 C300 110, 280 120, 275 110 C282 100, 300 95, 320 90 Z" fill="#6ee7b7" opacity="0.8" />
      <circle cx="320" cy="90" r="6" fill="#fbbf24" />
      {/* Flow waves & clean energy traces */}
      <path d="M35 112 C85 82, 135 142, 205 102 C235 87, 265 92, 285 107" stroke="#10b981" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.85" />
      <path d="M45 132 C95 102, 145 152, 215 122" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 3" fill="none" opacity="0.65" />
      <text x="130" y="42" fill="#a7f3d0" fontSize="9" textAnchor="middle" fontFamily="monospace" letterSpacing="1.2" opacity="0.85">
        SUSTAINABLE MOBILITY
      </text>
    </svg>
  );
};

export const SolidUniversityCard = ({ uni, index = 0, className = "" }) => {
  const u = uni;
  const rawSrc = u.image || u.img || u.src || (u.img_var && u.img_var !== "null" ? u.img_var : null);
  const imgSrc = (rawSrc && rawSrc !== "null" && rawSrc !== "undefined") ? rawSrc : null;
  const cleanName = u.name ? cleanMarkdownEscapes(u.name).replace(/^(\.?|\d+\.\s*)\s*/, "") : "";
  const rawLocation = u.location || u.city;
  const cleanLocation = rawLocation ? cleanMarkdownEscapes(rawLocation).replace(/^(\.?|\d+\.\s*)\s*/, "") : "";
  const theme =
    u.artTheme ||
    (index % 4 === 0
      ? "automotive"
      : index % 4 === 1
      ? "innovation"
      : index % 4 === 2
      ? "automation"
      : "energy");

  return (
    <div
      className={
        "ehp-card bg-white rounded-2xl border border-slate-200/90 hover:border-blue-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group " +
        className
      }
    >
      {/* Top Artwork Banner or Real Photo */}
      <div className="relative h-44 w-full overflow-hidden flex items-center justify-center bg-slate-900">
        {imgSrc ? (
          <>
            <img
              src={imgSrc}
              alt={cleanName || "University"}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/30 pointer-events-none" />
          </>
        ) : (
          <UniversityArtwork theme={theme} />
        )}

        {/* Official Website External Link Button */}
        {(u.link || u.url || u.website) && (
          <a
            href={u.link || u.url || u.website}
            target="_blank"
            rel="noopener noreferrer"
            title={`Visit ${cleanName} official website`}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 backdrop-blur-md border border-white/25 flex items-center justify-center text-white/90 hover:text-white hover:scale-110 transition-all duration-200 shadow-md"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Visit ${cleanName} official website`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        )}

        {/* Location pill on artwork banner */}
        {cleanLocation && (
          <div className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs text-white/95 font-medium shadow-sm">
            <svg
              className="w-3.5 h-3.5 text-amber-400 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="truncate max-w-[240px]">{cleanLocation}</span>
          </div>
        )}
      </div>

      {/* Solid Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
        <div>
          {/* University Name */}
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
            {cleanName}
          </h3>

          {/* Description */}
          {u.desc && (
            <p className="text-slate-600 text-[13.5px] leading-relaxed mt-2.5">
              {formatRichText(u.desc)}
            </p>
          )}

          {/* Key Metrics / Badges */}
          {Boolean(u.duration || u.fee || u.tuition || u.fees || u.qsRank || u.city || u.programs) && (
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
              {u.qsRank && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 font-medium border border-purple-100">
                  {u.qsRank}
                </span>
              )}
              {u.duration && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 font-medium border border-blue-100">
                  <svg className="w-3.5 h-3.5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {u.duration}
                </span>
              )}
              {(u.fee || u.tuition || u.fees) && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 font-medium border border-amber-200/80">
                  <svg className="w-3.5 h-3.5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {u.fee || u.tuition || u.fees}
                </span>
              )}
              {u.programs && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 text-slate-700 font-medium border border-slate-200">
                  {u.programs}
                </span>
              )}
            </div>
          )}

          {/* Features / Highlights */}
          {(() => {
            const rawHighlights = Array.isArray(u.features) && u.features.length > 0
              ? u.features
              : (Array.isArray(u.highlights) && u.highlights.length > 0
                ? u.highlights
                : (typeof u.highlights === "string" ? [u.highlights] : null));
            if (!rawHighlights || !rawHighlights.length) return null;
            return (
              <div className="mt-4 pt-3 border-t border-slate-100">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Programme Highlights
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {rawHighlights.slice(0, 3).map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold flex-shrink-0 mt-0.5">✓</span>
                      <span className="leading-snug">{formatRichText(f)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })()}
        </div>

        {/* Footer / Official Portal Link */}
        {(u.link || u.url || u.website) && (
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-600 font-medium">Official Portal</span>
            <a
              href={u.link || u.url || u.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 group/btn transition-colors"
            >
              <span>Visit Official Website</span>
              <svg
                className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export const UniversityGrid = ({ unis, alt, className = "" }) => {
  const isFourItems = Array.isArray(unis) && unis.length === 4;
  const isTwoItems = Array.isArray(unis) && unis.length === 2;
  const gridLayout = isFourItems
    ? "grid grid-cols-1 md:grid-cols-2 gap-6 "
    : isTwoItems
    ? "grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 "
    : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ";

  return (
    <div className={gridLayout + className}>
      {Array.isArray(unis) &&
        unis.map((u, i) => {
          const rawSrc = u.image || u.img || u.src || (u.img_var && u.img_var !== "null" ? u.img_var : null);
          const imgSrc = (rawSrc && rawSrc !== "null" && rawSrc !== "undefined") ? rawSrc : null;
          const hasRichContent = Boolean(
            u.fee || u.tuition || u.fees || u.programs || u.highlights || u.features || u.qsRank || u.duration || (u.desc && u.desc.length > 80)
          );

          if (imgSrc && !hasRichContent) {
            const cleanName = u.name ? cleanMarkdownEscapes(u.name).replace(/^(\.?|\d+\.\s*)\s*/, "") : "";
            const rawLocation = u.location || u.city;
            const cleanLocation = rawLocation ? cleanMarkdownEscapes(rawLocation).replace(/^(\.?|\d+\.\s*)\s*/, "") : "";
            return (
              <div
                key={u.name ?? i}
                className="relative rounded-2xl overflow-hidden h-64 group shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={imgSrc}
                  alt={(typeof alt === "function" ? alt(u) : alt) ?? cleanName}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  srcSet={`${imgSrc} 1x, ${imgSrc} 2x`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {(u.link || u.url || u.website) && (
                  <a
                    href={u.link || u.url || u.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Visit ${cleanName} official website`}
                    className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/20 flex items-center justify-center text-white/90 hover:text-white hover:scale-110 transition-all duration-200 shadow-md"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Visit ${cleanName} official website`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end p-5">
                  <div className="transform group-hover:-translate-y-1 transition-transform duration-300">
                    <h3 className="text-white font-semibold text-lg leading-snug">
                      {cleanName}
                    </h3>
                    {(u.desc || cleanLocation) && (
                      <p className="text-white/85 text-sm line-clamp-3 mt-1">
                        {formatRichText(u.desc || cleanLocation)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          }

          // If rich content or no campus image, render solid background card with artwork or photo banner
          return <SolidUniversityCard key={u.name ?? i} uni={u} index={i} />;
        })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Timeline / Steps                                                  */
/* ------------------------------------------------------------------ */

export const StepTimeline = ({ steps = [], center = true }) => (
  <div className="max-w-3xl mx-auto">
    {(steps || []).map((s, i) => {
      const rawStep = (typeof s === "object" && (s?.step || s?.num)) ? (s.step || s.num) : null;
      const numMatch = rawStep ? String(rawStep).match(/\d+/) : null;
      const stepNum = numMatch ? parseInt(numMatch[0], 10) : (rawStep || i + 1);
      const title = typeof s === "object" ? (s.title || s.t) : null;
      const cleanTitle = title ? title.replace(/^Step\s*\d+[:\s.-]*/i, "").trim() : "";
      const desc = typeof s === "object" ? (s.desc || s.text || s.d) : (typeof s === "string" ? s : null);

      return (
        <div key={i} className="flex gap-4 sm:gap-6 pb-7 relative group">
          {i < steps.length - 1 && (
            <div className="absolute left-[20px] top-11 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2" />
          )}
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-base grid place-items-center relative z-10 shadow-md shadow-blue-600/30 ring-4 ring-white">
            {stepNum}
          </div>
          <div className="flex-1 pt-0.5">
            {React.isValidElement(s) ? (
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                {s}
              </div>
            ) : title ? (
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-blue-200 hover:shadow-md transition-all duration-200">
                <h3 className="text-[17px] font-bold text-slate-900 mb-2">
                  {formatRichText(cleanTitle)}
                </h3>
                {desc && (
                  typeof desc === "string" ? (
                    <Paragraphs items={desc} className="text-[15px] text-slate-600 leading-relaxed space-y-2" />
                  ) : (
                    <p className="text-[15px] text-slate-600 leading-relaxed">
                      {formatRichText(desc)}
                    </p>
                  )
                )}
              </div>
            ) : (
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-blue-200 hover:shadow-md transition-all duration-200">
                <p className="text-[15px] text-slate-700 leading-relaxed">
                  {formatRichText(desc || "")}
                </p>
              </div>
            )}
          </div>
        </div>
      );
    })}
  </div>
);







/* ------------------------------------------------------------------ */



/*  Panels                                                             */



/* ------------------------------------------------------------------ */



export const Panel = ({ children, tone = "light", className = "" }) => (



  <div



    className={



      (tone === "dark"



        ? "bg-slate-900 text-white rounded-2xl p-6 sm:p-8 ehp-shadow-none [&_strong]:text-white [&_strong]:font-bold"



        : tone === "soft"



          ? "bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8"



          : "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 ehp-card") +



      " " +



      className



    }



  >



    {children}



  </div>



);







/* ------------------------------------------------------------------ */



/*  FAQ accordion                                                      */



/* ------------------------------------------------------------------ */



export const FaqList = ({ faqs }) => {
  const [open, setOpen] = useState(null);

  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  return (
    <div className="space-y-3.5 w-full">
      {faqs.map((f, i) => {
        const q = f?.q || f?.question;
        const a = f?.a || f?.answer;
        if (!q) return null;
        const isOpen = open === i;

        return (
          <div
            key={i}
            className={
              "rounded-2xl transition-all duration-200 border " +
              (isOpen
                ? "bg-white border-blue-300 shadow-md ring-1 ring-blue-100"
                : "bg-white border-slate-200/80 hover:border-blue-200 hover:shadow-xs")
            }
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 font-bold text-[16px] text-left text-slate-900 flex justify-between items-center gap-4 hover:bg-slate-50/60 transition-colors bg-transparent border-none cursor-pointer font-sans rounded-2xl"
            >
              <span className="leading-snug">{formatRichText(typeof q === "string" ? cleanMarkdownEscapes(q).replace(/^#{1,6}\s+/, "") : q)}</span>
              <span
                className={
                  "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-base font-bold transition-all " +
                  (isOpen
                    ? "bg-blue-600 text-white shadow-xs rotate-180"
                    : "bg-slate-100 text-slate-500 hover:bg-blue-50 hover:text-blue-600")
                }
              >
                <svg className="w-4 h-4 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={isOpen ? "M19 9l-7 7-7-7" : "M9 5l7 7-7 7"} />
                </svg>
              </span>
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-1 text-[15px] text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/40 rounded-b-2xl">
                {a && formatRichText(a)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};







/* ------------------------------------------------------------------ */



/*  CTA band (rounded dark panel inside a light section)               */



/* ------------------------------------------------------------------ */



export const CtaBand = ({ title, desc, bgImg}) => (
  <section className="py-10 sm:py-12" id="consult">
    <div className="max-w-6xl mx-auto px-6">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl px-8 py-14 sm:px-12 text-center text-white relative overflow-hidden">
        {bgImg && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              src={bgImg}
              alt="CTA background"
              className="w-full h-full object-cover ehp-bg-zoom opacity-65"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/45 to-slate-950/70" />
          </div>
        )}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <h2 className="text-2xl sm:text-3xl font-bold mb-3 relative">
          {title}
        </h2>
        <p className="text-white/70 max-w-md mx-auto mb-8 leading-relaxed text-[15px] relative">
          {desc}
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 justify-center relative">
          <a
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-[10px] font-semibold text-base bg-blue-600 text-white hover:bg-blue-700 transition-all no-underline shadow-lg shadow-blue-600/25"
          >
            Book free counselling
          </a>
          <a
            href="tel:+919630736070"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-[10px] font-semibold text-base border-[1.5px] border-white/30 text-white hover:bg-white/10 hover:border-white transition-all no-underline"
          >
            Call +91 96307 36070
          </a>
        </div>
      </div>
    </div>
  </section>
);







/* ------------------------------------------------------------------ */



/*  Eligibility CTA Card (Dark card matching user screenshot)          */



/* ------------------------------------------------------------------ */



export const EligibilityCtaCard = ({



  level = "UG",



  whatsappNumber = "919630736070",



}) => {



  const isPG = /postgraduate|master|mba|msc|pg\b/i.test(level || "");



  return (



    <div className="bg-slate-900 text-white rounded-2xl p-7 sm:p-8 shadow-xl border border-slate-800">



      <h3 className="text-xl sm:text-2xl font-bold mb-2.5 text-white">



        Not sure if you are eligible?



      </h3>



      <p className="text-white/70 text-[15px] leading-relaxed mb-6">



        {isPG



          ? "Share your graduation marks and preferred universities. We will tell you honestly which universities and programs are realistic for your profile and budget."



          : "Share your Class 12 marks and preferred countries. We will tell you honestly which universities and programs are realistic for your profile and budget."}



      </p>



      <a



        href={`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=Hi%2C%20I%20want%20to%20check%20my%20eligibility%20for%20study%20abroad`}



        target="_blank"



        rel="noopener noreferrer"



        className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-[15px] bg-blue-600 text-white hover:bg-blue-700 transition-all no-underline shadow-md shadow-blue-600/30 w-full sm:w-auto"



      >



        Book free eligibility check



      </a>



    </div>



  );



};







/* ================================================================== */



/*  ENGINEERING BRANCH PAGE (UG / PG)                                  */



/* ================================================================== */







/* Canonical list of engineering branches, used to build the internal



   "explore other specialisations" cross-links on every branch page.



   Slugs match the routes registered in src/routes/routes.jsx. */



const ENGINEERING_BRANCHES = [



  { name: "Computer Engineering", slug: "computer-engineering" },



  { name: "Mechanical Engineering", slug: "mechanical-engineering" },



  { name: "Civil Engineering", slug: "civil-engineering" },



  { name: "Electrical Engineering", slug: "electrical-engineering" },



  { name: "Electronics & Communication", slug: "electronics-communication" },



  { name: "Chemical Engineering", slug: "chemical-engineering" },



  { name: "Aerospace Engineering", slug: "aerospace-engineering" },



  { name: "Biomedical Engineering", slug: "biomedical-engineering" },



  { name: "Automobile Engineering", slug: "automobile-engineering" },



];







/* Internal-linking block: links back to the parent engineering landing



   page and across to the sibling specialisations (same level). */



const RelatedBranches = ({ level, currentSlug, country = "USA" }) => {



  const isPG = level === "PG";



  const levelText = isPG ? "Postgraduate" : "Undergraduate";



  const isFinland = country === "Finland";



  const inCountry = country === "USA" ? "the USA" : country;



  const base = isFinland



    ? (isPG ? "/study-abroad/finland/pg" : "/study-abroad/finland/ug")



    : (isPG ? "/courses/pg" : "/courses/ug");



  const siblings = ENGINEERING_BRANCHES.filter((b) => b.slug !== currentSlug);







  return (



    <section className="py-10 sm:py-12 bg-slate-50">



      <div className="max-w-6xl mx-auto px-6">



        <EhpHead



          eyebrow="Explore more"



          title={`Other ${levelText} Engineering Specialisations in ${inCountry}`}



          desc={[



            `Compare ${levelText.toLowerCase()} engineering branches, or return to the full ${levelText.toLowerCase()} engineering in ${inCountry} guide for Indian students.`,



          ]}



          descClass="text-slate-500 text-[15px] leading-relaxed w-full"



        />



        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">



          <Link



            to={`${base}/engineering`}



            className="group ehp-card bg-white border border-blue-200 rounded-xl p-5 no-underline"



          >



            <div className="flex items-center justify-between mb-2">



              <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">



                {levelText} Engineering in {inCountry}



              </h3>



              <span className="text-slate-500 group-hover:text-blue-600 transition-colors">



                →



              </span>



            </div>



            <p className="text-sm text-slate-500 leading-relaxed">



              Browse every {levelText.toLowerCase()} engineering branch, process



              and career pathway in one place.



            </p>



          </Link>



          {siblings.map((b) => (



            <Link



              key={b.slug}



              to={`${base}/${b.slug}`}



              className="group ehp-card bg-white border border-slate-200 rounded-xl p-5 no-underline"



            >



              <div className="flex items-center justify-between mb-2">



                <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">



                  {b.name}



                </h3>



                <span className="text-slate-500 group-hover:text-blue-600 transition-colors">



                  →



                </span>



              </div>



              <p className="text-sm text-slate-500 leading-relaxed">



                {levelText} {b.name} in {inCountry} — eligibility, fees, universities



                and careers.



              </p>



            </Link>



          ))}



        </div>



      </div>



    </section>



  );



};

/* Internal-linking block for AbroadCoursePage: mirrors RelatedBranches
   so every country/course page links cleanly to its sibling courses and parent hub. */
const STUDY_ABROAD_COURSE_GROUPS = [
  {
    id: "healthcare",
    title: "Healthcare & Life Sciences Courses",
    items: [
      { slug: "dentistry", name: "Dentistry" },
      { slug: "nursing", name: "Nursing" },
      { slug: "pharmacy", name: "Pharmacy" },
      { slug: "physiotherapy", name: "Physiotherapy" },
      { slug: "public-health", name: "Public Health" },
      { slug: "biotechnology", name: "Biotechnology" },
    ],
  },
  {
    id: "ug-engineering",
    title: "Undergraduate Engineering Specialisations",
    parentSlug: "ug/engineering",
    parentName: "Undergraduate Engineering",
    items: [
      { slug: "ug/computer-engineering", name: "Computer Engineering" },
      { slug: "ug/mechanical-engineering", name: "Mechanical Engineering" },
      { slug: "ug/civil-engineering", name: "Civil Engineering" },
      { slug: "ug/electrical-engineering", name: "Electrical Engineering" },
      { slug: "ug/electronics-communication", name: "Electronics & Communication" },
      { slug: "ug/chemical-engineering", name: "Chemical Engineering" },
      { slug: "ug/aerospace-engineering", name: "Aerospace Engineering" },
      { slug: "ug/biomedical-engineering", name: "Biomedical Engineering" },
      { slug: "ug/automobile-engineering", name: "Automobile Engineering" },
    ],
  },
  {
    id: "pg-engineering",
    title: "Postgraduate Engineering Specialisations",
    parentSlug: "pg/engineering",
    parentName: "Postgraduate Engineering",
    items: [
      { slug: "pg/computer-engineering", name: "Computer Engineering" },
      { slug: "pg/mechanical-engineering", name: "Mechanical Engineering" },
      { slug: "pg/civil-engineering", name: "Civil Engineering" },
      { slug: "pg/electrical-engineering", name: "Electrical Engineering" },
      { slug: "pg/electronics-communication", name: "Electronics & Communication" },
      { slug: "pg/chemical-engineering", name: "Chemical Engineering" },
      { slug: "pg/aerospace-engineering", name: "Aerospace Engineering" },
      { slug: "pg/biomedical-engineering", name: "Biomedical Engineering" },
      { slug: "pg/automobile-engineering", name: "Automobile Engineering" },
    ],
  },
  {
    id: "tech",
    title: "Computer Science, IT & Engineering Courses",
    items: [
      { slug: "computer-science", name: "Computer Science" },
      { slug: "information-technology", name: "Information Technology" },
      { slug: "ug/computer-engineering", name: "UG Computer Engineering" },
      { slug: "pg/computer-engineering", name: "PG Computer Engineering" },
      { slug: "ug/engineering", name: "UG Engineering" },
      { slug: "pg/engineering", name: "PG Engineering" },
    ],
  },
  {
    id: "business",
    title: "Business & Management Courses",
    parentSlug: "business-management",
    parentName: "Business & Management",
    items: [
      { slug: "mba", name: "MBA" },
      { slug: "executive-mba", name: "Executive MBA" },
      { slug: "bba", name: "BBA" },
      { slug: "bbs", name: "BBS" },
      { slug: "mbs", name: "MBS" },
      { slug: "international-business", name: "International Business" },
      { slug: "marketing-management", name: "Marketing Management" },
      { slug: "hospitality-management", name: "Hospitality Management" },
    ],
  },
  {
    id: "professional",
    title: "Other Popular Courses & Programmes",
    items: [
      { slug: "architecture", name: "Architecture" },
      { slug: "law", name: "Law" },
      { slug: "language-courses", name: "Language Courses" },
      { slug: "summer-courses", name: "Summer Courses" },
      { slug: "winter-courses", name: "Winter Courses" },
    ],
  },
];

export const RelatedStudyAbroadCourses = ({ seoPath = "", country = "" }) => {
  const { pathname } = useLocation();
  const rawPath = (seoPath || pathname || "").replace(/^\/+|\/+$/g, "");
  const match = rawPath.match(/^study-abroad\/([a-z0-9-]+)\/(.+)$/i);
  if (!match) return null;

  const countrySlug = match[1].toLowerCase();
  const courseSlug = match[2].toLowerCase();
  const inCountry = country || (countrySlug === "usa" ? "the USA" : countrySlug === "uk" ? "the UK" : countrySlug.charAt(0).toUpperCase() + countrySlug.slice(1));

  const group = STUDY_ABROAD_COURSE_GROUPS.find(
    (g) =>
      g.parentSlug === courseSlug ||
      g.items.some((item) => item.slug === courseSlug)
  );
  if (!group) return null;

  const isOnParent = group.parentSlug === courseSlug;
  const parentLink = isOnParent || !group.parentSlug
    ? {
        to: "/study-abroad",
        title: "All Study Abroad Destinations",
        desc: `Explore more countries, courses, and admission pathways beyond ${inCountry}.`,
      }
    : {
        to: `/study-abroad/${countrySlug}/${group.parentSlug}`,
        title: `${group.parentName} in ${inCountry}`,
        desc: `Browse ${group.parentName.toLowerCase()} programmes, eligibility, fees, and career pathways in one place.`,
      };

  const siblings = group.items.filter((item) => item.slug !== courseSlug);

  return (
    <section className="py-10 sm:py-12 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <EhpHead
          eyebrow="Explore more"
          title={`Other ${group.title} in ${inCountry}`}
          desc={[
            `Compare related programmes in ${inCountry}, or explore more study abroad options for Indian students.`,
          ]}
          descClass="text-slate-500 text-[15px] leading-relaxed w-full"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            to={parentLink.to}
            className="group ehp-card bg-white border border-blue-200 rounded-xl p-5 no-underline"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                {parentLink.title}
              </h3>
              <span className="text-slate-500 group-hover:text-blue-600 transition-colors">
                →
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              {parentLink.desc}
            </p>
          </Link>

          {siblings.map((item) => (
            <Link
              key={item.slug}
              to={`/study-abroad/${countrySlug}/${item.slug}`}
              className="group ehp-card bg-white border border-slate-200 rounded-xl p-5 no-underline"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {item.name}
                </h3>
                <span className="text-slate-500 group-hover:text-blue-600 transition-colors">
                  →
                </span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                {item.name} in {inCountry} — eligibility, fees, universities and careers.
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};







export const EngineeringBranchPage = ({



  branch,



  level,



  heroImg,



  heroBgImg,



  ctaBgImg,



  seoPath,



  heroAlt,



  coursesTitle,



  unisTitle,



  testsEyebrow,



  testsTitle,



  careersTitle,



  faqTitle,



}) => {



  const isPG = level === "PG";



  const levelText = isPG ? "Postgraduate" : "Undergraduate";



  const country = branch.country || "USA";



  const inCountry = country === "USA" ? "the USA" : country;



  const effectiveCoursesTitle =



    coursesTitle ??



    (isPG



      ? `Postgraduate ${branch.name} Courses in ${inCountry}`



      : `${branch.name} Courses in ${inCountry}`);



  const effectiveUnisTitle =



    unisTitle ??



    `Top Universities for${isPG ? " Postgraduate" : ""} ${branch.name} in ${inCountry}`;



  const effectiveCareersTitle =



    careersTitle ??



    `Career Opportunities After${isPG ? " Postgraduate" : ""} ${branch.name}`;



  const effectiveFaqTitle =



    faqTitle ??



    `Frequently Asked Questions —${isPG ? " Postgraduate" : ""} ${branch.name} in ${inCountry}`;



  const heroAltText = heroAlt ?? `${branch.name} students in the USA`;



  const primary = {
    href: "/contact",
    label: "Book free counselling",
  };



  const secondary = { href: "#faq", label: "Read FAQs" };







  return (



    <EhpShell>



      <SeoHead title={branch.title} description={branch.description} path={seoPath}>



        <script type="application/ld+json">



          {JSON.stringify({



            "@context": "https://schema.org",



            "@type": "FAQPage",



            mainEntity: branch.faqs.map((f) => ({



              "@type": "Question",



              name: f.q,



              acceptedAnswer: { "@type": "Answer", text: f.a },



            })),



          })}



        </script>



      </SeoHead>







      {/* HERO */}



      <EhpHero



        crumb={



          <>



            Engineering <span className="mx-1.5">›</span> {level}{" "}



            <span className="mx-1.5">›</span> {branch.name}



          </>



        }



        eyebrow={`Study ${branch.name} · ${country} · ${levelText}`}



        lead={`${branch.name} in`}



        accent={inCountry}



        tail="for Indian Students"



        paras={[branch.heroIntro, branch.heroSub]}



        primary={primary}



        secondary={secondary}



        img={heroImg}



        imgAlt={heroAltText}



        imgDims={heroImgDims}



        bgImg={heroBgImg ?? branch?.heroBgImg}

      />

      {/* OVERVIEW (when provided) */}
      {Array.isArray(branch.overview) && branch.overview.length > 0 && (
        <section className="py-10 sm:py-12 bg-slate-50 border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-6">
            <EhpHead eyebrow="Overview" title={`${branch.name} in ${inCountry}`} />
            <Paragraphs
              items={branch.overview}
              className="w-full text-slate-600 text-[15px] leading-relaxed space-y-3 [&_strong]:text-slate-900 [&_strong]:font-bold"
            />
          </div>
        </section>
      )}

      {/* WHY STUDY */}



      <section className="py-10 sm:py-12">



        <div className="max-w-6xl mx-auto px-6">



          <EhpHead



            eyebrow={`Why ${inCountry}`}



            title={`Why Study ${branch.name} in ${inCountry}?`}



            desc={branch.whyLead}



          />



          <div className="mb-10">



            <CheckList items={branch.whyPoints} cols={2} />



          </div>



          <Paragraphs items={branch.whyNote} />



        </div>



      </section>







      {/* COURSES */}



      <section className="py-10 sm:py-12 bg-slate-50">



        <div className="max-w-6xl mx-auto px-6">



          <EhpHead



            eyebrow="Programs"



            title={effectiveCoursesTitle}



            desc={branch.coursesLead}



          />



          <TileGrid items={branch.courses} />



          <Paragraphs



            items={branch.coursesNote}



            className="mt-8 w-full text-slate-500 text-[15px] leading-relaxed space-y-4"



          />



        </div>



      </section>







      {/* TOP UNIVERSITIES */}



      <section className="py-10 sm:py-12">



        <div className="max-w-6xl mx-auto px-6">



          <EhpHead



            eyebrow="Where to study"



            title={effectiveUnisTitle}



            desc={branch.universitiesLead}



            descClass="text-slate-500 text-[15px] leading-relaxed w-full space-y-3"



          />



          <UniversityGrid



            unis={branch.universities}



            alt={(u) => `${u.name} campus`}



          />



          <Paragraphs
            items={branch.universitiesNote}
            className="mt-6 w-full text-slate-600 text-[15px] leading-relaxed space-y-2.5 [&_strong]:text-slate-900 [&_strong]:font-bold"
          />



        </div>



      </section>







      {/* DURATION */}



      {branch.duration.length > 0 && (



        <section className="py-10 sm:py-12 bg-slate-50">



          <div className="max-w-6xl mx-auto px-6">



            <EhpHead eyebrow="How long" title="Program Duration" />



            <Panel className="w-full">
              <Paragraphs items={branch.duration} />
            </Panel>



          </div>



        </section>



      )}







      {/* ELIGIBILITY */}



      <section className="py-10 sm:py-12" id="eligibility">



        <div className="max-w-6xl mx-auto px-6">



          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-2">
              <EhpHead
                eyebrow="Who can apply"
                title="Eligibility Requirements for Indian Students"
              />
              <Paragraphs
                items={branch.eligibilityLead}
                className="text-slate-600 text-[15px] leading-relaxed space-y-3"
              />
              {branch.eligibility && branch.eligibility.length > 0 && (
                <div className="mt-5">
                  <CheckList items={branch.eligibility} />
                </div>
              )}
            </div>
            <div className="lg:col-span-1 lg:pt-6 lg:sticky lg:top-24">
              <EligibilityCtaCard level={level} />
            </div>
          </div>



        </div>



      </section>







      {/* ENGLISH + TESTS */}



      <section className="py-10 sm:py-12 bg-slate-50">



        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">



          <div>



            <EhpHead



              eyebrow="English proficiency"



              title="English Language Requirements"



              desc={branch.englishLead}



              descClass="text-slate-500 text-[15px] leading-relaxed space-y-3 mb-5"



            />



            <Pills items={branch.englishTests} />



            <Paragraphs



              items={branch.englishNote}



              className="mt-5 text-slate-500 text-[15px] leading-relaxed space-y-4"



            />



          </div>



          <div>



            <EhpHead



              eyebrow={testsEyebrow ?? "Standardised tests"}



              title={testsTitle ?? (isPG ? "GRE & Other Admission Requirements" : "SAT & Other Admission Tests")}



            />



            {branch.testsNote?.length > 0 && (



              <Panel tone="soft">



                <Paragraphs items={branch.testsNote} />



              </Panel>



            )}



          </div>



        </div>



      </section>







      {/* COSTS */}



      <section className="py-10 sm:py-12">



        <div className="max-w-6xl mx-auto px-6">



          <EhpHead



            eyebrow="Budget"



            title="Tuition Fees and Living Expenses"



            desc={branch.costsLead}



          />



          <TileGrid items={branch.costs} />

          {(() => {
            const leadSet = new Set(
              (Array.isArray(branch.costsLead) ? branch.costsLead : [branch.costsLead])
                .filter(Boolean)
                .map((s) => String(s).trim().toLowerCase())
            );
            const filteredCostsNote = (
              Array.isArray(branch.costsNote)
                ? branch.costsNote
                : branch.costsNote
                ? [branch.costsNote]
                : []
            ).filter((item) => {
              if (typeof item !== "string") return true;
              const norm = item.trim().toLowerCase();
              if (leadSet.has(norm)) return false;
              if (/^(?:\d+\.\s*)?tuition fees and living expenses$/i.test(item.trim())) return false;
              return true;
            });
            return filteredCostsNote.length > 0 ? (
              <Paragraphs
                items={filteredCostsNote}
                className="mt-6 w-full text-slate-600 text-[15px] leading-relaxed space-y-3"
              />
            ) : null;
          })()}



        </div>



      </section>







      {/* SCHOLARSHIPS */}



      <section className="py-10 sm:py-12 bg-slate-50">



        <div className="max-w-6xl mx-auto px-6">



          <EhpHead



            eyebrow="Funding"



            title="Scholarship Opportunities and Financial Aid"



          />



          <Panel className="w-full">
            <Paragraphs
              items={branch.scholarshipsLead}
              className="text-slate-600 text-[15px] leading-relaxed space-y-3 mb-5"
            />
            <CheckList items={branch.scholarships} cols={2} />
            {branch.scholarshipsNote && branch.scholarshipsNote.length > 0 && (
              <div className="mt-6 pt-5 border-t border-slate-100">
                <Paragraphs
                  items={branch.scholarshipsNote}
                  className="text-slate-600 text-sm leading-relaxed space-y-2"
                />
              </div>
            )}
          </Panel>



        </div>



      </section>







      {/* CAREERS */}



      <section className="py-10 sm:py-12">



        <div className="max-w-6xl mx-auto px-6">



          <EhpHead



            eyebrow="After graduation"



            title={effectiveCareersTitle}



            desc={branch.careerIntro ? [branch.careerIntro] : []}



          />



          <Paragraphs



            items={branch.careerLead}



            className="text-slate-500 text-[15px] leading-relaxed w-full mb-5"



          />



          <TileGrid items={branch.careers} />



          <Paragraphs



            items={branch.careerNote}



            className="mt-8 w-full text-slate-500 text-[15px] leading-relaxed space-y-4"



          />



        </div>



      </section>







      {/* VISA PROCESS */}



      <section className="py-10 sm:py-12 bg-slate-50 overflow-hidden">



        <div className="max-w-6xl mx-auto px-6">



          <EhpHead



            eyebrow="Step by step"



            title="Visa & Application Process for Indian Students"



            desc={branch.visaLead}



          />



          <StepTimeline steps={branch.visaSteps} />



          <Paragraphs



            items={branch.visaNote}



            className="mt-4 w-full text-slate-500 text-[15px] leading-relaxed space-y-4"



          />



        </div>



      </section>







      {/* FAQ */}



      <section className="py-10 sm:py-12" id="faq">



        <div className="max-w-6xl mx-auto px-6">



          <div className="text-center mb-10">



            <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 mb-1.5">



              FAQs



            </div>



            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">



              {effectiveFaqTitle}



            </h2>



          </div>



          <div className="max-w-3xl mx-auto">



            <FaqList faqs={branch.faqs} />



          </div>



        </div>



      </section>







      {/* INTERNAL LINKING — related branches */}



      <RelatedBranches level={level} currentSlug={branch.slug} country={country} />







      {/* CTA */}



      <CtaBand



        title={`Plan your ${branch.name} journey to ${inCountry} with Edu Hawk Worldwide`}



        desc={branch?.ctaDesc || "Get expert guidance on university shortlisting, applications, scholarships, visas and pre-departure preparation — all in one place."}



        bgImg={ctaBgImg ?? branch?.ctaBgImg}



      />



    </EhpShell>



  );



};







/* ================================================================== */



/*  GENERIC ABROAD PAGE (sections-based: business, hospitality, law…)  */



/* ================================================================== */



/* Helper to normalize step sequences in page groups into structured timeline items */
const STEP_REGEX = /^Step\s*(\d+)[:\s.-]*(.*)$/i;

const isStepString = (s) => typeof s === "string" && STEP_REGEX.test(s.trim());

const parseStepString = (s) => {
  const m = s.trim().match(STEP_REGEX);
  if (!m) return null;
  return {
    step: m[1],
    title: m[2] ? m[2].trim() : `Step ${m[1]}`
  };
};

const normalizeAbroadGroups = (groups) => {
  if (!Array.isArray(groups) || groups.length === 0) return groups;

  const normalized = [];
  let i = 0;

  const getSingleText = (grp) => {
    if (!grp || !Array.isArray(grp.items) || grp.items.length !== 1) return null;
    return typeof grp.items[0] === "string" ? grp.items[0].trim() : null;
  };

  while (i < groups.length) {
    const g = groups[i];
    if (!g) {
      i++;
      continue;
    }

    // Pattern 1: Multi-group sequence where group i is "Step 1: Title", group i+1 is desc, etc.
    const firstText = getSingleText(g);
    if (firstText && isStepString(firstText)) {
      const stepItems = [];
      let k = i;

      while (k < groups.length) {
        const curr = groups[k];
        const currText = getSingleText(curr);
        if (currText && isStepString(currText)) {
          const parsed = parseStepString(currText);
          let title = parsed.title;
          let desc = "";

          if (k + 1 < groups.length) {
            const nextGrp = groups[k + 1];
            const nextText = getSingleText(nextGrp);
            if (nextText && !isStepString(nextText)) {
              desc = nextText;
              k += 2;
            } else if (Array.isArray(nextGrp?.items) && nextGrp.items.length > 0 && !nextGrp.items.some(isStepString)) {
              desc = nextGrp.items.join(" ");
              k += 2;
            } else {
              k += 1;
            }
          } else {
            k += 1;
          }

          stepItems.push({
            step: parsed.step,
            title: title || `Step ${parsed.step}`,
            desc: desc
          });
          continue;
        }
        break;
      }

      if (stepItems.length >= 2) {
        normalized.push({ t: "steps", items: stepItems });
        i = k;
        continue;
      }
    }

    // Pattern 2: Single group where g.items contains multiple items with Step 1, Step 2, etc.
    if (Array.isArray(g.items) && g.items.some(isStepString)) {
      const stepItems = [];
      let j = 0;
      const raw = g.items;

      while (j < raw.length) {
        const item = raw[j];
        if (isStepString(item)) {
          const parsed = parseStepString(item);
          let title = parsed.title;
          let desc = "";

          if (j + 1 < raw.length && typeof raw[j + 1] === "string" && !isStepString(raw[j + 1])) {
            desc = raw[j + 1].trim();
            j += 2;
          } else {
            const splitMatch = title.match(/^(.*?)\s*[-–—:]\s*(.+)$/);
            if (splitMatch && splitMatch[1].length < 60) {
              title = splitMatch[1].trim();
              desc = splitMatch[2].trim();
            }
            j++;
          }

          stepItems.push({
            step: parsed.step,
            title: title || `Step ${parsed.step}`,
            desc: desc
          });
        } else {
          if (stepItems.length === 0) {
            normalized.push({ t: "p", items: [item] });
          } else {
            normalized.push({ t: "steps", items: [...stepItems] });
            stepItems.length = 0;
            normalized.push({ t: "p", items: [item] });
          }
          j++;
        }
      }

      if (stepItems.length > 0) {
        normalized.push({ t: "steps", items: stepItems });
      }
      i++;
      continue;
    }

    const isPipeRow = (txt) => typeof txt === "string" && txt.includes("|") && txt.split("|").length >= 2;
    const isShortHeaderTitle = (txt) => typeof txt === "string" && txt.length > 0 && txt.length < 60 && !txt.includes("|") && !txt.endsWith(".");

    // Pattern 3: Short title preceding a sequence of pipe rows
    if (firstText && isShortHeaderTitle(firstText) && i + 1 < groups.length) {
      const nextText = getSingleText(groups[i + 1]);
      if (nextText && isPipeRow(nextText)) {
        normalized.push({ t: "h4", text: decodeHtmlEntities(firstText) });
        i++;
        continue;
      }
    }

    // Pattern 4: Consecutive sequence of pipe rows across groups -> structured table
    if (firstText && isPipeRow(firstText)) {
      const tableRows = [];
      let k = i;
      while (k < groups.length) {
        const rowText = getSingleText(groups[k]);
        if (rowText && isPipeRow(rowText)) {
          const cells = rowText.split("|").map(c => decodeHtmlEntities(c.trim()));
          tableRows.push(cells);
          k++;
        } else {
          break;
        }
      }

      if (tableRows.length >= 2) {
        normalized.push({
          t: "table",
          headers: tableRows[0],
          rows: tableRows.slice(1)
        });
        i = k;
        continue;
      }
    }

    // Pattern 5: Single group with multiple pipe rows inside g.items -> structured table
    if (Array.isArray(g.items) && g.items.length >= 2 && g.items.every(isPipeRow)) {
      const tableRows = g.items.map(r => r.split("|").map(c => decodeHtmlEntities(c.trim())));
      normalized.push({
        t: "table",
        headers: tableRows[0],
        rows: tableRows.slice(1)
      });
      i++;
      continue;
    }

    normalized.push(g);
    i++;
  }

  // Clean trailing headings or trailing single-item subheader paragraphs with zero content following them
  while (normalized.length > 0) {
    const last = normalized[normalized.length - 1];
    const isHeading = last && (last.t === "h3" || last.t === "h4" || last.t === "heading");
    const isSingleShortP = last && last.t === "p" && Array.isArray(last.items) && last.items.length === 1 && typeof last.items[0] === "string" && last.items[0].length < 60 && !last.items[0].endsWith(".");
    if (isHeading || isSingleShortP) {
      normalized.pop();
    } else {
      break;
    }
  }

  return normalized;
};

const AbroadGroups = ({ groups, tone = "light" }) => {



  if (!groups || !Array.isArray(groups)) return null;

  const processedGroups = normalizeAbroadGroups(groups);

  return (



    <div className="space-y-6">



      {processedGroups.map((g, i) => {



        if (!g) return null;



        if (g.t === "table")



          return (



            <div key={i} className="overflow-x-auto my-6 rounded-xl border border-slate-200 shadow-sm">



              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">



                {Array.isArray(g.headers) && g.headers.length > 0 && (



                  <thead className="bg-slate-100 font-semibold text-slate-800">



                    <tr>



                      {g.headers.map((h, k) => (



                        <th key={k} className="px-4 py-3 border-b border-slate-200">



                          {formatRichText(h)}



                        </th>



                      ))}



                    </tr>



                  </thead>



                )}



                <tbody className="divide-y divide-slate-200 bg-white">



                  {Array.isArray(g.rows) && g.rows.map((row, rIdx) => (



                    <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-slate-50/60" : ""}>



                      {Array.isArray(row) && row.map((cell, cIdx) => (



                        <td key={cIdx} className="px-4 py-3 text-slate-600">



                          {formatRichText(cell)}



                        </td>



                      ))}



                    </tr>



                  ))}



                </tbody>



              </table>



            </div>



          );



                        if (g.t === "faq" || g.t === "faqs") {
          return (
            <div key={i} className="my-6">
              <FaqList faqs={g.items || []} />
            </div>
          );
        }

        if (g.t === "pills") {
          const items = Array.isArray(g.items) ? g.items : [];
          const hasLongItems = items.some((it) => typeof it === "string" && it.length > 45);
          if (hasLongItems) {
            return (
              <div key={i} className="my-4">
                <CheckList items={items} cols={items.length > 4 ? 2 : 1} tone={tone} />
              </div>
            );
          }
          return (
            <div key={i} className="flex flex-wrap gap-2 my-4">
              {items.map((it, idx) => (
                <span
                  key={idx}
                  className={
                    tone === "dark"
                      ? "inline-flex items-center px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-white/10 text-white border border-white/15"
                      : "inline-flex items-center px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-blue-50/80 text-blue-800 border border-blue-200/60"
                  }
                >
                  {formatRichText(it)}
                </span>
              ))}
            </div>
          );
        }



if (g.t === "ul")



          return (



            <div key={i}>



              <CheckList items={g.items || []} cols={2} tone={tone} />



            </div>



          );



        if (g.t === "dl")
          return (
            <div key={i} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 my-4">
              {Array.isArray(g.pairs) && g.pairs.map((p, j) =>
                p && p.t ? (
                  <div
                    key={j}
                    className={
                      tone === "dark"
                        ? "bg-white/[.06] border border-white/10 rounded-xl p-4"
                        : "bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 hover:border-slate-300 transition-colors"
                    }
                  >
                    <div
                      className={
                        "font-bold text-sm sm:text-[15px] leading-snug mb-1 flex items-center gap-2 " +
                        (tone === "dark" ? "text-white" : "text-slate-900")
                      }
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span>{formatRichText(p.t)}</span>
                    </div>
                    <div
                      className={
                        "text-xs sm:text-sm leading-relaxed " +
                        (tone === "dark" ? "text-white/75" : "text-slate-600")
                      }
                    >
                      {typeof p.d === "string" ? <Paragraphs items={p.d} className="space-y-1.5 text-xs sm:text-sm leading-relaxed" tone={tone} /> : formatRichText(p.d)}
                    </div>
                  </div>
                ) : (
                  <p
                    key={j}
                    className={
                      "sm:col-span-2 lg:col-span-3 text-[15px] leading-relaxed " +
                      (tone === "dark" ? "text-white/80" : "text-slate-600")
                    }
                  >
                    {p ? formatRichText(p.d) : null}
                  </p>
                ),
              )}
            </div>
          );



        if (g.t === "step" || g.t === "steps" || g.t === "timeline") {
          if (Array.isArray(g.items)) {
            return (
              <div key={i} className="my-6">
                <StepTimeline steps={g.items} />
              </div>
            );
          }
          return (
            <div key={i} className="flex gap-4 pb-6 relative">
              <div className="flex-shrink-0 w-9 h-9 rounded-full bg-blue-600 text-white font-bold text-sm grid place-items-center shadow-sm">
                {g.step || i + 1}
              </div>
              <div className="pt-0.5">
                {g.title && (
                  <h3 className="text-[16px] font-semibold text-slate-900 mb-1">
                    {formatRichText(g.title)}
                  </h3>
                )}
                {(g.desc || g.text) && (
                  <p className="text-[15px] text-slate-600 leading-relaxed">
                    {formatRichText(g.desc || g.text)}
                  </p>
                )}
              </div>
            </div>
          );
        }

        if (g.t === "h3" || g.t === "heading") {
          const rawH3 = g.text || g.title || (Array.isArray(g.items) ? g.items[0] : "");
          return (
            <h3
              key={i}
              className={
                "text-2xl sm:text-3xl font-bold tracking-tight mt-8 mb-3 " +
                (tone === "dark" ? "text-white" : "text-slate-900")
              }
            >
              {formatRichText(typeof rawH3 === "string" ? cleanMarkdownEscapes(rawH3).replace(/^#{1,6}\s+/, "") : rawH3)}
            </h3>
          );
        }

        if (g.t === "h4") {
          const rawH4 = g.text || g.title || (Array.isArray(g.items) ? g.items[0] : "");
          return (
            <h4
              key={i}
              className={
                "text-xl sm:text-2xl font-bold tracking-tight mt-6 mb-3 flex items-center gap-2.5 " +
                (tone === "dark" ? "text-white" : "text-slate-900")
              }
            >
              <span className="w-1.5 h-6 rounded-full bg-blue-600 inline-block shrink-0 shadow-xs" />
              <span>{formatRichText(typeof rawH4 === "string" ? cleanMarkdownEscapes(rawH4).replace(/^#{1,6}\s+/, "") : rawH4)}</span>
            </h4>
          );
        }

        if (g.t === "img" || g.t === "image") {
          return (
            <div key={i} className="my-6 rounded-2xl overflow-hidden border border-slate-200/80 shadow-md relative group bg-slate-50">
              <img
                src={g.src}
                alt={g.alt || g.title || g.caption || ((page?.name ? `${page.name} in ${page.country || "Abroad"} - Academic Campus` : "Study Abroad Education Campus"))}
                loading="lazy"
                className="w-full h-auto max-h-[460px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {(g.link || g.url) && (
                <a
                  href={g.link || g.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:scale-110 transition-all shadow-md"
                  title="Visit official website"
                  aria-label="Visit official website"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              )}
              {g.caption && (
                <p className="p-3 text-xs text-slate-500 bg-slate-50 border-t border-slate-100 text-center">
                  {formatRichText(g.caption)}
                </p>
              )}
            </div>
          );
        }

        if (g.t === "split" || g.t === "zigzag" || g.t === "feature" || g.t === "uni_card") {
          const hasImg = Boolean(g.img || g.src);
          const isRight = g.imgPos === "right" || g.imagePosition === "right" || g.reverse;
          return (
            <div
              key={i}
              className={
                hasImg
                  ? "my-8 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
                  : "my-6 p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-xs relative overflow-hidden"
              }
            >
              {hasImg && g.pattern && (
                <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none overflow-hidden opacity-90">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-blue-500/15 fill-current">
                    <path d="M20,0 Q60,10 100,70 L100,0 Z" />
                    <circle cx="80" cy="20" r="14" className="text-orange-400/25 fill-current" />
                    <path d="M50,0 Q75,25 100,95 L100,0 Z" className="text-blue-600/15 fill-current" />
                  </svg>
                </div>
              )}
              {hasImg ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={`lg:col-span-5 ${isRight ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative rounded-2xl overflow-hidden border border-slate-100 shadow-md group aspect-[4/3] bg-slate-50">
                      <img
                        src={g.img || g.src}
                        alt={g.alt || g.title || ""}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {(g.link || g.url) && (
                        <a
                          href={g.link || g.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:scale-110 transition-all shadow-md"
                          title="Visit official website"
                          aria-label="Visit official website"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${isRight ? "lg:order-1" : "lg:order-2"}`}>
                    {g.title && (
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                        {formatRichText(g.title)}
                      </h3>
                    )}
                    {Array.isArray(g.items) && g.items.length > 0 && (
                      <Paragraphs items={g.items} className="space-y-3 text-[15px] text-slate-600 leading-relaxed" />
                    )}
                    {Array.isArray(g.bullets) && g.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm text-slate-600">
                        {g.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="text-[#F48C06] font-bold mt-0.5">•</span>
                            <span>{formatRichText(typeof b === "string" ? cleanMarkdownEscapes(b).replace(/^[*\-•]\s+/, "") : b)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {g.note && (
                      <div className="mt-4 text-xs sm:text-sm text-slate-600 italic bg-amber-50/60 p-3 rounded-xl border border-amber-200/50">
                        {Array.isArray(g.note) ? (
                          g.note.map((n, nIdx) => (
                            <p key={nIdx} className={nIdx > 0 ? "mt-1.5" : ""}>
                              {formatRichText(n)}
                            </p>
                          ))
                        ) : (
                          <p>{formatRichText(g.note)}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    {g.title && (
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                        {formatRichText(g.title)}
                      </h3>
                    )}
                    {(g.link || g.url) && (
                      <a
                        href={g.link || g.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 hover:bg-[#F48C06] text-slate-700 hover:text-white border border-slate-200 transition-colors shadow-sm"
                        title="Visit official website"
                      >
                        <span>Official Website</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                    )}
                  </div>
                  {Array.isArray(g.items) && g.items.length > 0 && (
                    <Paragraphs items={g.items} className="space-y-3 text-[15px] text-slate-600 leading-relaxed" />
                  )}
                  {Array.isArray(g.bullets) && g.bullets.length > 0 && (
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-600">
                      {g.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-2" />
                          <span>{formatRichText(typeof b === "string" ? cleanMarkdownEscapes(b).replace(/^[*\-•]\s+/, "") : b)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {g.note && (
                    <div className="mt-4 text-xs sm:text-sm text-slate-600 italic bg-amber-50/60 p-3 rounded-xl border border-amber-200/50">
                      {Array.isArray(g.note) ? (
                        g.note.map((n, nIdx) => (
                          <p key={nIdx} className={nIdx > 0 ? "mt-1.5" : ""}>
                            {formatRichText(n)}
                          </p>
                        ))
                      ) : (
                        <p>{formatRichText(g.note)}</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        }


        if (g.t === "cards" || g.t === "course_cards") {
          return (
            <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
              {Array.isArray(g.items) && g.items.map((card, j) => (
                <div
                  key={j}
                  className={
                    "rounded-2xl p-6 transition-all border flex flex-col justify-between shadow-xs hover:shadow-md " +
                    (tone === "dark"
                      ? "bg-white/[.06] border-white/10 hover:border-blue-400/40 text-white"
                      : "bg-white border-slate-200/90 hover:border-blue-300 text-slate-800")
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/60 shadow-xs">
                        {card.level || card.badge || "Degree Program"}
                      </span>
                      {card.duration && (
                        <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 text-blue-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{card.duration}</span>
                        </span>
                      )}
                    </div>
                    <h4 className={"text-lg font-bold mb-2 leading-snug " + (tone === "dark" ? "text-white" : "text-slate-900")}>
                      {formatRichText(card.title || card.name || card.t)}
                    </h4>
                    <p className={"text-sm leading-relaxed mb-4 " + (tone === "dark" ? "text-white/70" : "text-slate-600")}>
                      {formatRichText(card.desc || card.d || card.description)}
                    </p>
                  </div>
                  {card.eligibility && (
                    <div className={"pt-3 border-t mt-auto text-xs leading-relaxed " + (tone === "dark" ? "border-white/10 text-white/60" : "border-slate-100 text-slate-500")}>
                      <span className={"font-semibold " + (tone === "dark" ? "text-white/90" : "text-slate-700")}>Eligibility: </span>
                      {formatRichText(card.eligibility)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          );
        }

        if (g.t === "cta" || g.t === "card") {
          return (
            <div key={i} className="my-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 sm:p-8 text-white shadow-xl border border-slate-700/60">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
              {g.badge && (
                <span className="inline-block px-3 py-1 bg-[#F48C06] text-white text-[11px] font-bold rounded-full uppercase tracking-wider mb-3">
                  {g.badge}
                </span>
              )}
              {g.title && (
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white">
                  {formatRichText(g.title)}
                </h3>
              )}
              {g.desc && (
                <p className="text-slate-300 text-[15px] leading-relaxed mb-6 max-w-xl">
                  {formatRichText(g.desc)}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-700/60 text-sm">
                {g.website && (
                  <a
                    href={`https://${g.website.replace(/^https?:\/\//, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-medium transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                    <span>{g.website}</span>
                  </a>
                )}
                {g.email && (
                  <a
                    href={`mailto:${g.email}`}
                    className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-medium transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <span>{g.email}</span>
                  </a>
                )}
                <a
                  href="/contact"
                  className="sm:ml-auto inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-semibold text-sm bg-[#F48C06] text-white hover:bg-[#e07b00] transition-colors shadow-md"
                >
                  Connect With Us →
                </a>
              </div>
            </div>
          );
        }

        if (g.t === "points") {
          const pointItems = Array.isArray(g.items) ? g.items : [];
          return (
            <div key={i} className="my-5">
              {g.title && (
                <h4
                  className={
                    "text-lg sm:text-xl font-bold tracking-tight mb-3 flex items-center gap-2.5 " +
                    (tone === "dark" ? "text-white" : "text-slate-900")
                  }
                >
                  <span className="w-1.5 h-5 rounded-full bg-blue-600 inline-block shrink-0" />
                  <span>{formatRichText(cleanMarkdownEscapes(g.title))}</span>
                </h4>
              )}
              {pointItems.length > 0 && (
                <CheckList items={pointItems} cols={pointItems.length >= 4 ? 2 : 1} tone={tone} />
              )}
            </div>
          );
        }

        return <Paragraphs key={i} items={g.items || []} />;



      })}



    </div>



  );



};







export const AbroadCoursePage = ({



  page,



  heroImg,



  sideImg,



  heroBgImg,



  ctaBgImg,



  seoPath,



  imgDims,



}) => {



  const country = page.country || "USA";



  const inCountry = country === "USA" ? "the USA" : country;



  let courseBase = (page.name || "")
    .replace(new RegExp(`\\s+(in|for)\\s+(the\\s+)?${country}(\\s+for\\s+Indian\\s+Students)?$`, 'i'), '')
    .replace(/\s+for\s+Indian\s+Students$/i, '')
    .replace(new RegExp(`\\s+(in|for)\\s+(the\\s+)?${country}$`, 'i'), '')
    .replace(/^Study\s+/i, '')
    .trim();

  // Generic course recovery: if courseBase is empty or was reduced to generic "Study" / "Study in" (e.g. from cmsData.hero.title "Study in Germany")
  if (!courseBase || /^Study$/i.test(courseBase) || /^(Study\s+in|Courses?\s+in)$/i.test(courseBase)) {
    const slug = page.slug || seoPath || "";
    const slugMatch = slug.match(/([a-zA-Z0-9-]+)\/?$/);
    const countryNames = /^(germany|usa|uk|canada|australia|ireland|denmark|sweden|finland|france|switzerland|mauritius|italy|russia)$/i;
    if (slugMatch && slugMatch[1] && !countryNames.test(slugMatch[1])) {
      courseBase = slugMatch[1]
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    } else if (page.title) {
      const titleMatch = page.title.match(/^([^|•\-–]+?)\s+(?:in|for)\s+/i);
      if (titleMatch && titleMatch[1]) {
        courseBase = titleMatch[1].replace(/^Study\s+/i, '').trim();
      }
    }
  }
  if (!courseBase) courseBase = page.name || "Course";
  courseBase = stripHeadingNumbering(courseBase);



  const primary = {
    href: "/contact",
    label: "Book free counselling",
  };



  const isFaqSection = (s) =>
    Boolean(
      s &&
      (s.slot === "faq" ||
       s.slot === "faqs" ||
       s.id === "faq" ||
       s.id === "faqs" ||
       (typeof s.eyebrow === "string" && /\bfaqs?\b/i.test(s.eyebrow)) ||
       (typeof s.title === "string" && /\bfaqs?\b/i.test(s.title)) ||
       s.groups?.some((g) => g && (g.t === "faq" || g.t === "faqs")))
    );

  const faqSection = page.sections?.find(isFaqSection);
  const sectionFaqs =
    (Array.isArray(faqSection?.faqs) && faqSection.faqs.length > 0)
      ? faqSection.faqs
      : (Array.isArray(faqSection?.items) && faqSection.items.length > 0)
        ? faqSection.items
        : (faqSection?.groups?.find((g) => g && (g.t === "faq" || g.t === "faqs"))?.items || []);
  const effectiveFaqs = (page.faqs && page.faqs.length > 0) ? page.faqs : sectionFaqs;
  const effectiveFaqTitle = page.faqTitle || faqSection?.title || "Frequently Asked Questions";

  const effectiveHeroImg = page?.heroImg || heroImg;
  const effectiveHeroBgImg = page?.heroBgImg || heroBgImg;
  const effectiveSideImg = page?.sideImg || sideImg;
  const effectiveCtaBgImg = page?.ctaBgImg || ctaBgImg;

  const secondary = { href: "#faq", label: "Read FAQs" };

  let locationPath = null;
  try {
    const loc = useLocation();
    if (loc?.pathname && loc.pathname !== "/") {
      locationPath = loc.pathname.replace(/\/+$/, "");
    } else if (loc?.pathname === "/") {
      locationPath = "/";
    }
  } catch {
    // Graceful fallback if rendered outside a router context
  }

  const effectiveSeoPath = seoPath || page?.seoPath || locationPath;

  return (



    <EhpShell>



      <SeoHead title={page.title} description={page.description} path={effectiveSeoPath}>



        {effectiveFaqs?.length > 0 && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: effectiveFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            })}
          </script>
        )}



      </SeoHead>







      {/* HERO */}



      <EhpHero



        crumb={



          <>



            {page.crumb} <span className="mx-1.5">›</span> {courseBase}



          </>



        }



        eyebrow={`Study ${courseBase.replace(/^Study\s+/i, '')} · ${country} · ${page.level}`}



        lead={`${courseBase.replace(/^Study\s+/i, '')} in`}



        accent={inCountry}



        tail="for Indian Students"



        paras={page.heroParas}



        primary={primary}



        secondary={secondary}



        img={effectiveHeroImg}



        imgAlt={`${courseBase} in ${inCountry}`}



        imgDims={imgDims ?? heroImgDims}



        bgImg={effectiveHeroBgImg}



      />







            {/* STATS / AT A GLANCE */}

      {page.stats?.length > 0 && (

        <section className="py-12 bg-white border-b border-slate-100">

          <div className="max-w-6xl mx-auto px-6">

            <div className="text-center mb-8">

              <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 mb-1.5">

                At a glance

              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">

                {courseBase} at a glance

              </h2>

            </div>

            <StatGrid items={page.stats} />

          </div>

        </section>

      )}



{/* OVERVIEW */}



      {page.overview?.length > 0 && (



        <section className="py-10 sm:py-12">



          <div className="max-w-6xl mx-auto px-6">



            <EhpHead eyebrow={page.overviewEyebrow || "Overview"} title={page.introTitle} />

            {effectiveSideImg ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                <Paragraphs
                  items={page.overview}
                  className="text-slate-500 text-[15px] leading-relaxed space-y-4"
                />
                <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[3/2]">
                  <img
                    src={effectiveSideImg}
                    width={1200}
                    height={800}
                    alt={`${page.name} at a university in ${inCountry}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    srcSet={`${effectiveSideImg} 1x, ${effectiveSideImg} 2x`}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 bg-white/15 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-medium text-white">
                    Edu Hawk Worldwide · {inCountry} admissions desk
                  </div>
                </div>
              </div>
            ) : (
              <Paragraphs
                items={page.overview}
                className="w-full text-slate-500 text-[15px] leading-relaxed space-y-4"
              />
            )}

          </div>



        </section>



      )}







      {/* CONTENT SECTIONS */}



      {(() => {
        let renderedUnis = false;
        return page.sections?.filter((s) => !isFaqSection(s))?.map((rawS, idx) => {
        const shade = idx % 2 === 1 ? "bg-slate-50" : "";
        let s = { ...rawS };

        // Safeguard against ghost empty sections (only headings with zero content/lead/groups/cards)
        const hasContent = Boolean(
          (s.groups && s.groups.length > 0) ||
          (s.items && s.items.length > 0) ||
          (s.paras && s.paras.length > 0) ||
          (s.content && s.content.length > 0) ||
          (s.cards && s.cards.length > 0) ||
          (s.unis && s.unis.length > 0) ||
          (s.unis_data && s.unis_data.length > 0) ||
          (s.lead && String(s.lead).trim().length > 0) ||
          (s.desc && String(s.desc).trim().length > 0) ||
          (s.text && String(s.text).trim().length > 0) ||
          (s.subtitle && String(s.subtitle).trim().length > 0) ||
          s.img || s.steps || s.timeline
        );

        if (!hasContent) {
          return null;
        }

        // Normalize cards placed at the section root
        const cardsHasUnis = Array.isArray(s.cards) && s.cards.some((c) => c && (c.name || c.uni || c.university || c.img || c.image));
        const isUniSlot = s.slot === "universities" || s.id === "universities" || s.slot === "unis" || s.id === "unis" || /(?:top\s+)?universit|institutions/i.test(s.title || s.eyebrow || "");

        // If universities have already been rendered on this page and this section has no groups/content of its own, do not re-render a ghost heading
        if (renderedUnis && isUniSlot && (!s.groups || s.groups.length === 0) && (!s.lead || String(s.lead).trim().length === 0)) {
          return null;
        }

        const explicitSecUnis = (Array.isArray(s.unis) && s.unis.length > 0)
          ? s.unis
          : ((Array.isArray(s.unis_data) && s.unis_data.length > 0)
            ? s.unis_data
            : (cardsHasUnis && isUniSlot ? s.cards : null));

        // If section has general cards and no groups, wrap them into groups
        if (Array.isArray(s.cards) && s.cards.length > 0 && !cardsHasUnis && (!s.groups || s.groups.length === 0)) {
          if (!s.lead && (s.text || s.desc || s.subtitle)) {
            s.lead = s.text || s.desc || s.subtitle;
          }
          s.groups = [{ t: "cards", items: s.cards }];
        } else if (Array.isArray(s.cards) && s.cards.length > 0 && !isUniSlot && (!s.groups || s.groups.length === 0)) {
          if (!s.lead && (s.text || s.desc || s.subtitle)) {
            s.lead = s.text || s.desc || s.subtitle;
          }
          s.groups = [{ t: "cards", items: s.cards }];
        }

        const hasExplicitUnis = Boolean(explicitSecUnis);
        const pageUniPool = (Array.isArray(page.universities) && page.universities.length > 0)
          ? page.universities
          : ((Array.isArray(page.unis) && page.unis.length > 0) ? page.unis : null);
        const canRenderUnis =
          !renderedUnis &&
          (hasExplicitUnis ||
            (isUniSlot &&
              (hasExplicitUnis ||
                Boolean(pageUniPool) ||
                s.groups?.find((g) => g && (g.t === "cards" || (Array.isArray(g.items) && g.items.some((it) => it && (it.img || it.image || it.name)))))?.items)));

        if (canRenderUnis) {
          renderedUnis = true;
          const sectionUnis =
            explicitSecUnis ||
            pageUniPool ||
            s.groups?.find((g) => g && (g.t === "cards" || (Array.isArray(g.items) && g.items.some((it) => it && (it.img || it.image || it.name)))))?.items;

          return (
            <section key={idx} className="py-10 sm:py-12 bg-slate-50" id={s.id || s.slot || "universities"}>
              <div className="max-w-6xl mx-auto px-6">
                <EhpHead
                  eyebrow={s.eyebrow || "Top Universities"}
                  title={s.title}
                  desc={s.lead || s.desc || s.text || s.subtitle}
                  descClass="text-slate-500 text-[15px] leading-relaxed w-full space-y-3"
                />
                <UniversityGrid unis={sectionUnis} alt={(u) => (u.name || "University") + " campus"} />
                <Paragraphs
                  items={s.note}
                  className="mt-8 w-full text-slate-500 text-[15px] leading-relaxed space-y-3"
                />
                {s.groups && s.groups.length > 0 && (
                  <div className="mt-10">
                    <AbroadGroups groups={s.groups} />
                  </div>
                )}
              </div>
            </section>
          );
        }







        if (s.steps || s.timeline || (s.slot === "timeline" && (s.steps || s.timeline || page?.timeline)))



          return (



            <section



              key={idx}



              className={"py-10 sm:py-12 " + (shade || "bg-slate-50") + " overflow-hidden"}



            >



              <div className="max-w-6xl mx-auto px-6">



                <EhpHead eyebrow={s.eyebrow} title={s.title} />



                <Paragraphs



                  items={s.lead || s.desc || s.text || s.subtitle}



                  className="text-slate-500 text-[15px] leading-relaxed w-full mb-8"



                />



                <StepTimeline steps={s.steps || s.timeline || page?.timeline || []} />



              </div>



            </section>



          );







        const boxed = s.slot === "duration" || s.slot === "tuition";



        if (s.slot === "eligibility") {
          return (
            <section key={idx} className={"py-10 sm:py-12 " + shade} id="eligibility">
              <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
                  <div className="lg:col-span-2">
                    <EhpHead eyebrow={s.eyebrow} title={s.title} />
                    {s.groups && s.groups.length > 0 && <AbroadGroups groups={s.groups} />}
                  </div>
                  <div className="lg:col-span-1 lg:pt-6 lg:sticky lg:top-24">
                    <EligibilityCtaCard level={page.level} />
                  </div>
                </div>
              </div>
            </section>
          );
        }



        if (s.img) {



          const isLeft = s.imgPosition !== "right";



          return (



            <section key={idx} className={"py-10 sm:py-12 " + shade} id={s.id || s.slot}>



              <div className="max-w-6xl mx-auto px-6">



                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">



                  <div className={isLeft ? "order-1 lg:order-1" : "order-1 lg:order-2"}>



                    <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[4/3] bg-slate-100">



                      <img



                        src={s.img}



                        alt={s.imgAlt || s.title}



                        className="w-full h-full object-cover"



                        loading="lazy"



                        srcSet={`${s.img} 1x, ${s.img} 2x`}



                        sizes="(max-width: 1024px) 100vw, 50vw"



                      />



                      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />



                    </div>



                  </div>



                  <div className={isLeft ? "order-2 lg:order-2" : "order-2 lg:order-1"}>



                    <EhpHead eyebrow={s.eyebrow} title={s.title} />



                    <AbroadGroups groups={s.groups} />



                  </div>



                </div>



              </div>



            </section>



          );



        }







        return (



          <section key={idx} className={"py-10 sm:py-12 " + shade}>



            <div className="max-w-6xl mx-auto px-6">



              <EhpHead eyebrow={s.eyebrow} title={s.title} desc={s.lead || s.desc || s.text || s.subtitle} />
              {(s.items || s.paras || s.content) && (!s.groups || s.groups.length === 0) && (
                (s.slot === "checklist" || s.slot === "documents" || s.checklist || (Array.isArray(s.items) && s.items.length >= 4 && s.items.every((it) => typeof it === "string" && it.length < 180 && !it.includes("\n")))) ? (
                  <div className="mt-4 mb-6">
                    <CheckList items={s.items || s.paras || s.content} cols={2} />
                  </div>
                ) : (
                  <Paragraphs
                    items={s.items || s.paras || s.content}
                    className="w-full text-slate-500 text-[15px] leading-relaxed space-y-4 mb-6"
                  />
                )
              )}
              {s.groups && s.groups.length > 0 && (
                boxed ? (
                  <Panel className="w-full">
                    <AbroadGroups groups={s.groups} />
                  </Panel>
                ) : (
                  <AbroadGroups groups={s.groups} />
                )
              )}



            </div>



          </section>



        );



      });
      })()}







      {/* FAQ */}



      {effectiveFaqs?.length > 0 && (
        <section id="faq" className="py-10 sm:py-12 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-10">
              <div className="text-xs font-semibold tracking-wider uppercase text-blue-600 mb-1.5">
                FAQs
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {effectiveFaqTitle}
              </h2>
            </div>
            <div className="max-w-3xl mx-auto">
              <FaqList faqs={effectiveFaqs} />
              {(page.faqNote || page.faqClosing || faqSection?.note) && (
                <Paragraphs
                  items={page.faqNote || page.faqClosing || faqSection?.note}
                  className="mt-8 text-slate-500 text-[15px] leading-relaxed space-y-3"
                />
              )}
            </div>
          </div>
        </section>
      )}







      {/* INTERNAL LINKING — related courses */}

      <RelatedStudyAbroadCourses seoPath={seoPath} country={inCountry} />

      {/* CTA */}



      <CtaBand



        title={page.ctaTitle || (courseBase.toLowerCase().includes(inCountry.toLowerCase()) ? `Plan your ${courseBase} journey with Edu Hawk Worldwide` : `Plan your ${courseBase} journey to ${inCountry} with Edu Hawk Worldwide`)}



        desc="Get expert guidance on university shortlisting, applications, scholarships, visas and pre-departure preparation — all in one place."



        bgImg={effectiveCtaBgImg}



      />



    </EhpShell>



  );



};







/* Hero image intrinsic sizes are page-agnostic here; pages render the



   image with fixed aspect classes so the hint is optional. */



const heroImgDims = { w: 1600, h: 1065 };




export const withCmsData = (page = {}, cmsData = {}, uniImages = {}) => {
  if (!cmsData || (typeof cmsData === "object" && Object.keys(cmsData).length === 0)) return page;

  // Safeguard 1: Country detection without silent USA defaulting
  const detectCountry = (p, c) => {
    if (p?.country && typeof p.country === "string" && p.country.trim()) {
      return p.country.trim();
    }
    if (c?.country && typeof c.country === "string" && c.country.trim()) {
      return c.country.trim();
    }
    const slug = p?.slug || p?.seoPath || "";
    const match = slug.match(/(?:study-abroad|mbbs-abroad)\/([a-zA-Z-]+)/i);
    if (match && match[1]) {
      const raw = match[1].toLowerCase();
      const countryMap = {
        usa: "USA", uk: "UK", uae: "UAE",
        germany: "Germany", denmark: "Denmark", sweden: "Sweden",
        ireland: "Ireland", australia: "Australia", canada: "Canada",
        france: "France", switzerland: "Switzerland", mauritius: "Mauritius",
        finland: "Finland", italy: "Italy", russia: "Russia",
        kazakhstan: "Kazakhstan", uzbekistan: "Uzbekistan", kyrgyzstan: "Kyrgyzstan",
        georgia: "Georgia", armenia: "Armenia", belarus: "Belarus",
        china: "China", egypt: "Egypt", iran: "Iran", nepal: "Nepal",
        tajikistan: "Tajikistan", vietnam: "Vietnam", bangladesh: "Bangladesh"
      };
      if (countryMap[raw]) return countryMap[raw];
      return raw.charAt(0).toUpperCase() + raw.slice(1);
    }
    return "";
  };

  const country = detectCountry(page, cmsData);

  // Safeguard 5 & Issue 1: Clean course name (never allow hero.title to pollute page.name)
  let cleanName = (page?.name || "").trim();
  if (country) {
    cleanName = cleanName
      .replace(new RegExp(`\\s+(in|for)\\s+(the\\s+)?${country}(\\s+for\\s+Indian\\s+Students)?$`, 'i'), '')
      .replace(/\s+for\s+Indian\s+Students$/i, '')
      .replace(new RegExp(`\\s+(in|for)\\s+(the\\s+)?${country}$`, 'i'), '')
      .replace(/^Study\s+/i, '')
      .trim();
  }
  // Generic course recovery: if cleanName ended up empty or generic "Study" / "Study in [Country]"
  if (!cleanName || /^Study$/i.test(cleanName) || /^(Study\s+in|Courses?\s+in)$/i.test(cleanName)) {
    const slug = page?.slug || page?.seoPath || "";
    const slugMatch = slug.match(/([a-zA-Z0-9-]+)\/?$/);
    const countryNames = /^(germany|usa|uk|canada|australia|ireland|denmark|sweden|finland|france|switzerland|mauritius|italy|russia)$/i;
    if (slugMatch && slugMatch[1] && !countryNames.test(slugMatch[1])) {
      cleanName = slugMatch[1]
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    } else if (page?.title) {
      const titleMatch = page.title.match(/^([^|•\-–]+?)\s+(?:in|for)\s+/i);
      if (titleMatch && titleMatch[1]) {
        cleanName = titleMatch[1].replace(/^Study\s+/i, '').trim();
      }
    }
  }
  if (!cleanName) cleanName = (page?.name || "").trim() || "Course";

  // Safeguard 5 (cont.): IntroTitle flow verification
  const resolvedIntroTitle = cmsData?.introTitle ||
    page?.introTitle ||
    (cmsData?.hero?.title && !/^study\s+in\s+/i.test(cmsData.hero.title) ? cmsData.hero.title : "") ||
    (country ? `Study ${cleanName} in ${country}` : cleanName);

  // Safeguard 7: Safe Overview with full JSX fallback
  let resolvedOverview = page?.overview;
  if (!resolvedOverview || (Array.isArray(resolvedOverview) && resolvedOverview.length === 0)) {
    if (cmsData?.overview) {
      if (Array.isArray(cmsData.overview)) {
        const filtered = cmsData.overview.filter(item => typeof item === "string" ? item.trim().length > 0 : Boolean(item));
        if (filtered.length > 0) resolvedOverview = filtered;
      } else if (typeof cmsData.overview === "string" && cmsData.overview.trim().length > 0) {
        const splitParas = cmsData.overview.split(/\n\n+/).map(p => p.trim()).filter(Boolean);
        if (splitParas.length > 0) resolvedOverview = splitParas;
      }
    }
  }

  // Safeguard 6: Stats normalization preserving numeric values including 0
  const isValidStatVal = (val) => {
    if (val === null || val === undefined) return false;
    if (typeof val === "number") return true;
    if (typeof val === "string") return val.trim().length > 0;
    return false;
  };

  let resolvedStats = page?.stats;
  const rawCmsStats = cmsData?.stats;
  if (Array.isArray(rawCmsStats) && rawCmsStats.length > 0) {
    const normalized = rawCmsStats
      .map((s) => {
        if (!s || typeof s !== "object") return null;
        const rawLabel = (s.l !== undefined ? s.l : s.label);
        const rawVal = (s.n !== undefined ? s.n : (s.val !== undefined ? s.val : s.value));
        const label = typeof rawLabel === "string" ? rawLabel.trim() : (rawLabel !== null && rawLabel !== undefined ? String(rawLabel).trim() : "");
        if (!label || !isValidStatVal(rawVal)) return null;
        const valStr = typeof rawVal === "string" ? rawVal.trim() : String(rawVal);
        return {
          label,
          value: valStr,
          val: valStr,
          l: label,
          n: valStr,
        };
      })
      .filter(Boolean);
    if (normalized.length >= 2) {
      resolvedStats = normalized;
    }
  }

  // Issue 2: Stable University Matching using Name/ID Lookup (Never attach unrelated image)
  const normalizeUniName = (name) => {
    if (!name || typeof name !== "string") return "";
    return name
      .toLowerCase()
      .replace(/\s*\([^)]*\)/g, "") // remove parenthetical abbreviations e.g. (TUM), (UCD), (MIT)
      .replace(/[^a-z0-9]/g, "") // remove punctuation and whitespace
      .trim();
  };

  const getPageUnisPool = () => {
    if (Array.isArray(page?.universities) && page.universities.length > 0) return page.universities;
    if (Array.isArray(page?.unis) && page.unis.length > 0) return page.unis;
    if (Array.isArray(page?.sections)) {
      const uSec = page.sections.find((s) => s && (
        (Array.isArray(s.unis) && s.unis.length > 0) ||
        (Array.isArray(s.unis_data) && s.unis_data.length > 0)
      ));
      if (uSec) return uSec.unis || uSec.unis_data;
    }
    return [];
  };

  const fallbackUnis = getPageUnisPool();
  const cmsUnis = Array.isArray(cmsData?.universities) && cmsData.universities.length > 0
    ? cmsData.universities
    : [];

  const buildUniLookup = (unis) => {
    const byId = new Map();
    const byNorm = new Map();
    unis.forEach((u) => {
      if (u.id) byId.set(String(u.id).trim().toLowerCase(), u);
      const norm = normalizeUniName(u.name);
      if (norm) byNorm.set(norm, u);
    });
    return {
      find: (target) => {
        if (!target || typeof target !== "object") return null;
        if (target.id) {
          const match = byId.get(String(target.id).trim().toLowerCase());
          if (match) return match;
        }
        const norm = normalizeUniName(target.name);
        if (norm) {
          if (byNorm.has(norm)) return byNorm.get(norm);
          for (const [key, val] of byNorm.entries()) {
            if (norm.length >= 6 && key.length >= 6 && (norm.includes(key) || key.includes(norm))) {
              return val;
            }
          }
        }
        return null;
      }
    };
  };

  const resolveUniImage = (cmsItem = {}, fallback = {}) => {
    const cItem = cmsItem || {};
    const fb = fallback || {};
    const rawImg = cItem.image || cItem.img || cItem.src || fb.image || fb.img || fb.src;
    const name = cItem.name || fb.name || "";
    let mappedImg = null;
    if (uniImages && typeof uniImages === "object") {
      mappedImg = uniImages[name] ||
        (rawImg && uniImages[rawImg]) ||
        (fallback.name && uniImages[fallback.name]);
    }
    return mappedImg || rawImg || fallback.image || fallback.img || fallback.src;
  };

  const mergeSingleUni = (cmsItem, fallback = {}) => {
    const merged = { ...fallback };
    if (cmsItem && typeof cmsItem === "object") {
      for (const [k, v] of Object.entries(cmsItem)) {
        if (v !== null && v !== undefined && v !== "") {
          merged[k] = v;
        }
      }
    }
    const finalImg = resolveUniImage(cmsItem, fallback);
    return {
      ...merged,
      image: finalImg,
      img: finalImg,
      src: finalImg,
    };
  };

  let resolvedUnis = [];
  if (cmsUnis.length > 0) {
    const fallbackLookup = buildUniLookup(fallbackUnis);
    const matchedFallbacks = new Set();
    cmsUnis.forEach((cmsItem) => {
      const matchedFallback = fallbackLookup.find(cmsItem);
      if (matchedFallback) {
        matchedFallbacks.add(matchedFallback);
        resolvedUnis.push(mergeSingleUni(cmsItem, matchedFallback));
      } else {
        // Unmatched CMS university - never attach an unrelated fallback's image
        resolvedUnis.push(mergeSingleUni(cmsItem, {}));
      }
    });
    // Retain any fallback universities not mentioned in CMS
    fallbackUnis.forEach((fb) => {
      if (!matchedFallbacks.has(fb)) {
        resolvedUnis.push(mergeSingleUni(null, fb));
      }
    });
  } else {
    fallbackUnis.forEach((fb) => {
      resolvedUnis.push(mergeSingleUni(null, fb));
    });
  }

  // Issue 4: Section Merge Fallback (An empty CMS property must not overwrite a populated JSX property)
  const isUniSec = (sec) => Boolean(
    sec && (
      sec.slot === "universities" ||
      sec.id === "universities" ||
      sec.slot === "unis" ||
      sec.id === "unis" ||
      /universit/i.test(sec.eyebrow || sec.title || "")
    )
  );

  const attachUnis = (sec) => {
    if (isUniSec(sec) && resolvedUnis && resolvedUnis.length > 0) {
      const explicit = (Array.isArray(sec.unis) && sec.unis.length > 0)
        ? sec.unis
        : ((Array.isArray(sec.unis_data) && sec.unis_data.length > 0) ? sec.unis_data : null);
      return {
        ...sec,
        unis: explicit ? explicit.map((u) => {
          const raw = u.image || u.img || u.src;
          if (!raw || raw === "null") {
            const matched = resolvedUnis.find((ru) => normalizeUniName(ru.name) === normalizeUniName(u.name));
            if (matched && (matched.image || matched.img || matched.src)) {
              return { ...u, image: matched.image || matched.img || matched.src };
            }
          }
          return u;
        }) : resolvedUnis,
      };
    }
    return sec;
  };

  const mergeSectionProps = (pageSec = {}, cmsSec = {}) => {
    const merged = { ...pageSec };
    if (!cmsSec || typeof cmsSec !== "object") return merged;
    for (const [k, v] of Object.entries(cmsSec)) {
      if (v === null || v === undefined) continue;
      // Preserve JSX authored groups if pageSec already provides rich structured groups
      if (k === "groups" && Array.isArray(pageSec.groups) && pageSec.groups.length > 0) {
        continue;
      }
      if (typeof v === "string") {
        if (v.trim().length > 0) merged[k] = v.trim();
      } else if (Array.isArray(v)) {
        if (v.length > 0) merged[k] = v;
      } else if (typeof v === "object") {
        if (Object.keys(v).length > 0) merged[k] = v;
      } else {
        merged[k] = v;
      }
    }
    return merged;
  };

  const validPageSecs = Array.isArray(page?.sections) ? page.sections.filter(Boolean) : [];
  const validCmsSecs = Array.isArray(cmsData?.sections) ? cmsData.sections.filter(Boolean) : [];

  let resolvedSections = [];
  if (validPageSecs.length === 0 && validCmsSecs.length === 0) {
    resolvedSections = [];
  } else if (validCmsSecs.length === 0) {
    resolvedSections = validPageSecs.map(attachUnis);
  } else if (validPageSecs.length === 0) {
    resolvedSections = validCmsSecs.map(attachUnis);
  } else {
    // Merge matching sections sequentially to handle duplicate slots and preserve all JSX sections
    const usedCmsIndices = new Set();
    resolvedSections = validPageSecs.map((pageSec) => {
      const pKey = pageSec.slot || pageSec.id;
      let matchedCmsIdx = -1;
      if (pKey) {
        matchedCmsIdx = validCmsSecs.findIndex((cSec, cIdx) => {
          if (usedCmsIndices.has(cIdx)) return false;
          if (cSec.slot === pKey || cSec.id === pKey) return true;
          if ((pKey === "unis" || pKey === "universities") && (cSec.slot === "unis" || cSec.slot === "universities" || cSec.id === "unis" || cSec.id === "universities")) {
            return true;
          }
          return false;
        });
      }
      if (matchedCmsIdx === -1 && isUniSec(pageSec)) {
        matchedCmsIdx = validCmsSecs.findIndex((cSec, cIdx) =>
          !usedCmsIndices.has(cIdx) && isUniSec(cSec)
        );
      }
      if (matchedCmsIdx === -1 && pageSec.title) {
        const pTitleNorm = pageSec.title.trim().toLowerCase();
        matchedCmsIdx = validCmsSecs.findIndex((cSec, cIdx) =>
          !usedCmsIndices.has(cIdx) && cSec.title && cSec.title.trim().toLowerCase() === pTitleNorm
        );
      }
      if (matchedCmsIdx !== -1) {
        usedCmsIndices.add(matchedCmsIdx);
        return attachUnis(mergeSectionProps(pageSec, validCmsSecs[matchedCmsIdx]));
      }
      return attachUnis(pageSec);
    });

    // Append any CMS sections that were not matched to a JSX slot
    validCmsSecs.forEach((cSec, cIdx) => {
      if (!usedCmsIndices.has(cIdx)) {
        resolvedSections.push(attachUnis(cSec));
      }
    });
  }

  // Issue 3: Fix FAQ source selection (Independently sanitize both arrays, select first non-empty, preserve page.faqs)
  const sanitizeFaqs = (list) => {
    if (!Array.isArray(list)) return [];
    return list
      .map((item) => {
        if (!item || typeof item !== "object") return null;
        const rawQ = item.question !== undefined ? item.question : item.q;
        const rawA = item.answer !== undefined ? item.answer : item.a;
        const q = typeof rawQ === "string" ? rawQ.trim() : (rawQ !== null && rawQ !== undefined ? String(rawQ).trim() : "");
        const a = typeof rawA === "string" ? rawA.trim() : (rawA !== null && rawA !== undefined ? String(rawA).trim() : "");
        if (!q || !a) return null;
        return { q, a, question: q, answer: a };
      })
      .filter(Boolean);
  };

  const validCmsFaq = sanitizeFaqs(cmsData?.faq);
  const validCmsFaqs = sanitizeFaqs(cmsData?.faqs);
  const validPageFaqs = sanitizeFaqs(page?.faqs);

  let resolvedFaqs = validPageFaqs;
  if (validCmsFaq.length > 0) {
    resolvedFaqs = validCmsFaq;
  } else if (validCmsFaqs.length > 0) {
    resolvedFaqs = validCmsFaqs;
  }

  // Safeguard 7 (cont.): Missing or empty CMS data strictly retains existing JSX content
  return {
    ...page,
    name: cleanName,
    country: country || page?.country,
    title: cmsData?.seo?.title || page?.title,
    description: cmsData?.seo?.description || page?.description,
    keywords: cmsData?.seo?.keywords || page?.keywords,
    introTitle: resolvedIntroTitle,
    overviewEyebrow: cmsData?.overviewEyebrow || page?.overviewEyebrow || "Overview",
    heroParas: (cmsData?.hero?.subtitle && typeof cmsData.hero.subtitle === "string" && cmsData.hero.subtitle.trim().length > 0)
      ? [cmsData.hero.subtitle.trim()]
      : page?.heroParas,
    heroImg: cmsData?.hero?.image || cmsData?.heroImg || page?.heroImg,
    heroBgImg: cmsData?.hero?.bgImage || cmsData?.heroBgImg || page?.heroBgImg,
    sideImg: cmsData?.sideImg || page?.sideImg,
    ctaBgImg: cmsData?.ctaBgImg || page?.ctaBgImg,
    overview: resolvedOverview,
    stats: resolvedStats,
    highlights: (Array.isArray(cmsData?.highlights) && cmsData.highlights.length > 0) ? cmsData.highlights : page?.highlights,
    universities: resolvedUnis,
    unis: resolvedUnis,
    sections: resolvedSections,
    faqs: resolvedFaqs,
    faqClosing: cmsData?.faqClosing || page?.faqClosing || page?.faqNote,
    faqNote: cmsData?.faqClosing || page?.faqNote || page?.faqClosing,
    seo: {
      title: cmsData?.seo?.title || page?.title,
      description: cmsData?.seo?.description || page?.description,
      keywords: cmsData?.seo?.keywords || page?.keywords,
    },
  };
};
