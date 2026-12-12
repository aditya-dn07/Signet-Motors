import LandingPage from "./landing-page";

const business = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  name: "Signet Motors",
  url: "https://signetmotors.co.nz",
  image: "https://signetmotors.co.nz/images/signet-logo.png",
  telephone: "+6498139772",
  email: "signetnz2011@gmail.com",
  address: { "@type": "PostalAddress", streetAddress: "4135 Great North Road", addressLocality: "Glen Eden, Auckland", postalCode: "0602", addressCountry: "NZ" },
  sameAs: ["https://www.facebook.com/SignetMotors/", "https://www.instagram.com/signetmotors", "https://www.tiktok.com/@signet_motors", "https://www.youtube.com/@signet_motors/shorts"],
};

export default function Home() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} /><LandingPage /></>;
}
