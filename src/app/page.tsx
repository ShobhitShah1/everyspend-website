import { EverySpendLanding } from "@/components/EverySpendLanding";
import { APP_DOWNLOAD_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: SITE_DESCRIPTION,
      },
      {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        operatingSystem: "Android",
        applicationCategory: "FinanceApplication",
        description: SITE_DESCRIPTION,
        url: `${SITE_URL}/`,
        downloadUrl: APP_DOWNLOAD_URL,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EverySpendLanding />
    </>
  );
}
