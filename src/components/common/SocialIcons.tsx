import React from "react";

interface SocialIconsProps {
  size?: "sm" | "md";
  className?: string;
}

const getSocialLinks = (isMd: boolean) => {
  const iconDim = isMd ? "w-4 h-4" : "w-3 h-3";
  const ytDim = isMd ? "w-[18px] h-[18px]" : "w-3.5 h-3.5";

  return [
    {
      label: "Facebook",
      href: "https://facebook.com/radiantautism",
      hoverBgClass: "bg-[#1877F2]",
      icon: (
        <svg className={`${iconDim} text-white`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      href: "https://instagram.com/radiantautism",
      hoverBgClass: "bg-[linear-gradient(45deg,#ff9a3c_0%,#fd3a69_50%,#a832db_100%)]",
      icon: (
        <svg
          className={`${iconDim} text-white`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@radiantautism",
      hoverBgClass: "bg-[#FF0000]",
      icon: (
        <svg className={ytDim} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#ffffff"
            d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81z"
          />
          <polygon
            className="fill-[#233F8C] group-hover:fill-[#FF0000] transition-colors duration-200"
            points="10,15.2 15.5,12 10,8.8"
          />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/company/radiantautism",
      hoverBgClass: "bg-[#0A66C2]",
      icon: (
        <svg className={`${iconDim} text-white`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      ),
    },
    {
      label: "X",
      href: "https://x.com/radiantautism",
      hoverBgClass: "bg-black",
      icon: (
        <svg
          className={`${isMd ? "w-3.5 h-3.5" : "w-2.5 h-2.5"} text-white`}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];
};

/**
 * Shared Facebook, Instagram, YouTube, LinkedIn, and X icon buttons: neutral white on `#233F8C`, revealing brand colors on hover.
 */
export default function SocialIcons({ size = "sm", className = "" }: SocialIconsProps) {
  const isMd = size === "md";
  const btnSize = isMd ? "w-8 h-8" : "w-[22px] h-[22px]";
  const links = getSocialLinks(isMd);

  return (
    <div className={`flex items-center ${isMd ? "gap-2.5" : "gap-2"} ${className}`}>
      {links.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          title={social.label}
          className={`group relative overflow-hidden ${btnSize} rounded-full bg-white/15 ring-1 ring-white/25 flex items-center justify-center shadow-xs transition-all duration-200 hover:scale-110 hover:ring-white/40`}
        >
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${social.hoverBgClass}`}
          />
          <span className="relative z-10 flex items-center justify-center">{social.icon}</span>
        </a>
      ))}
    </div>
  );
}
