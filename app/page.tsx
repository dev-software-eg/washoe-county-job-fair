import Hero from "@/components/Hero";
import SpringHero from "@/components/SpringHero";
import Highlights from "@/components/Highlights";
import WhatToExpect, { FAQ_ITEMS } from "@/components/WhatToExpect";
import EmployerGrid from "@/components/EmployerGrid";
import EmployerTable from "@/components/EmployerTable";
import Footer from "@/components/Footer";

// The Spring 2027 fair has no date or venue yet. Google's Event markup requires
// both startDate and location, so until they're confirmed the page is described
// as a save-the-date announcement. Once they're set, restore an Event node here
// (the fall 2026 Event is in git history as a template).
const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Washoe County No-Cost Career Fair: Coming Spring 2027",
  description:
    "Save the date: Northern Nevada's largest no-cost career fair returns in spring 2027. Date and venue announced soon. Our fall fair connected job seekers with 90+ employers and 3,600+ openings. This spring, we're back with employers hiring on the spot.",
  publisher: {
    "@type": "GovernmentOrganization",
    name: "Washoe County",
    url: "https://www.washoecounty.gov/",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-775-284-9660",
      email: "biz-hub@detr.nv.gov",
      contactType: "customer service",
    },
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      {/* FAQ markup must match visible content: re-enable with <WhatToExpect />
          once its FAQ answers are updated for spring (they cite fall 2026 dates). */}
      {/* <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      /> */}
      {/* <Hero /> */}
      <SpringHero />
      <Highlights />
      {/* <EmployerGrid /> */}
      {/* <WhatToExpect /> */}
      {/* <EmployerTable /> */}
      <Footer />
    </main>
  );
}
