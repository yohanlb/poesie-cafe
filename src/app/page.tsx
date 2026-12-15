import { pageMetadata, SITE_TITLE, SITE_URL, SOCIAL_IMAGE } from "@lib/metadata";
import Footer from "@components/Footer";
import Link from "next/link";
import "./homepage.css";

export const metadata = pageMetadata("/");

const cafe = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: SITE_TITLE,
  url: SITE_URL,
  image: SOCIAL_IMAGE,
  sameAs: ["https://instagram.com/poesiecoffee"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "10 passage Thiéré",
    postalCode: "75011",
    addressLocality: "Paris",
    addressCountry: "FR",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-white flex flex-col max-w-screen-2xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cafe).replace(/</gu, "\\u003c") }}
      />
      <div className="flex-1 flex flex-col spacing-section">
        {/* Header: Title and Address */}
        <header className="flex justify-between items-start spacing-hero mt-2">
          <h1 className="text-title -mt-4 animate-fade-in-2">Poésie</h1>
          <div className="text-address text-right animate-fade-in-3">
            <p>10 Passage Thiéré</p>
            <p>75011, Paris</p>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col justify-center min-h-0">
          <p className="text-hero w-full sm:max-w-[85%] animate-fade-in-1">
            <span className="line-break-1">Poésie est un coffee shop,</span>{" "}
            <span className="line-break-2">et un lieu de rencontres</span>{" "}
            <span className="line-break-3">
              artistiques.{" "}
              <Link
                href="/agenda"
                className="text-link decoration-1 underline underline-offset-4 hover:decoration-2 animate-fade-in-4 no-break"
              >
                agenda
              </Link>
            </span>
          </p>
        </div>

        {/* Bottom Text */}
        <p className="text-subtitle mt-auto animate-fade-in-5">
          Expositions, Ateliers Créatifs & Upcycling
        </p>
      </div>

      <Footer />
    </main>
  );
}
