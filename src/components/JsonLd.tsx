import React from "react";

export default function JsonLd() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://radiant-autism.vercel.app";

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${baseUrl}/#clinic`,
        "name": "Radiant Autism Center",
        "alternateName": "RADIANT AUTISM CENTER",
        "url": baseUrl,
        "logo": `${baseUrl}/hero_child_therapy.jpg`,
        "image": `${baseUrl}/hero_child_therapy.jpg`,
        "description": "OAP Covered & RBA Supervised ABA Therapy, Speech Therapy, Occupational Therapy, and Early Intervention Programs.",
        "telephone": "+1-437-410-8237",
        "email": "akz.can@gmail.com",
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+1-437-410-8237",
            "email": "akz.can@gmail.com",
            "contactType": "customer support"
          },
          {
            "@type": "ContactPoint",
            "telephone": "+1-437-410-8237",
            "email": "shhameed11@gmail.com",
            "contactType": "customer support"
          }
        ],
        "priceRange": "$$",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Courtice",
          "addressRegion": "ON",
          "addressCountry": "CA"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 43.9117,
          "longitude": -78.7950
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "08:00",
            "closes": "18:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Saturday"],
            "opens": "09:00",
            "closes": "15:00"
          }
        ],
        "medicalSpecialty": [
          "Behavioral Therapy",
          "Speech Therapy",
          "Occupational Therapy",
          "Pediatric Rehabilitation"
        ],
        "availableService": [
          {
            "@type": "MedicalProcedure",
            "name": "ABA / IBI Therapy",
            "description": "Evidence-based Applied Behavior Analysis for autism skill development."
          },
          {
            "@type": "MedicalProcedure",
            "name": "Speech & Language Therapy",
            "description": "Strengthening communication, articulation, and oral motor skills."
          },
          {
            "@type": "MedicalProcedure",
            "name": "Occupational Therapy",
            "description": "Sensory integration, fine motor skills, and self-regulation."
          },
          {
            "@type": "MedicalProcedure",
            "name": "Buddy Steps Group Programs",
            "description": "Early intervention social groups and peer play readiness."
          },
          {
            "@type": "MedicalProcedure",
            "name": "Behaviour Consultation",
            "description": "Functional behavior assessments and parent coaching."
          },
          {
            "@type": "MedicalProcedure",
            "name": "Psychoeducational Assessments",
            "description": "Comprehensive cognitive and learning style diagnostic evaluations."
          }
        ],
        "sameAs": [
          "https://facebook.com/radiantautism",
          "https://instagram.com/radiantautism",
          "https://linkedin.com/company/radiantautism"
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        "url": baseUrl,
        "name": "Radiant Autism Center",
        "description": "Empowering children with autism through RBA supervised clinical therapy.",
        "publisher": {
          "@id": `${baseUrl}/#clinic`
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
