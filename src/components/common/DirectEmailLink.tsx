"use client";

import React, { useState, useEffect } from "react";

interface DirectEmailLinkProps {
  email: string;
  subject?: string;
  body?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Renders an email link that opens Gmail Web Compose directly on desktop browsers
 * (avoiding broken OS `mailto:` handlers) and native `mailto:` on mobile devices.
 */
export default function DirectEmailLink({
  email,
  subject = "Consultation Inquiry - Radiant Autism Center",
  body = "",
  className = "",
  children,
}: DirectEmailLinkProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    }
  }, []);

  const encodedTo = encodeURIComponent(email.trim());
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}${
    subject ? `&su=${encodedSubject}` : ""
  }${body ? `&body=${encodedBody}` : ""}`;

  const mailtoUrl = `mailto:${email.trim()}${
    subject || body
      ? `?${[subject ? `subject=${encodedSubject}` : "", body ? `body=${encodedBody}` : ""]
          .filter(Boolean)
          .join("&")}`
      : ""
  }`;

  return (
    <a
      href={isMobile ? mailtoUrl : gmailUrl}
      target={isMobile ? undefined : "_blank"}
      rel={isMobile ? undefined : "noopener noreferrer"}
      className={className}
      title={`Send direct email to ${email}`}
    >
      {children || email}
    </a>
  );
}
