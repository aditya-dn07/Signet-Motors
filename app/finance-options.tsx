"use client";
import FinanceCalculator from "./finance-calculator";
import EnquiryForm from "./enquiry-form";
import SectionLabel from "./section-label";
export function FinanceEstimate() {
  function enquire() {
    document.getElementById("finance-enquiry")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    document.querySelector<HTMLInputElement>('#finance-enquiry input[autocomplete="name"]')?.focus({ preventScroll: true });
  }
  return <FinanceCalculator onEnquire={enquire} />;
}
export default function FinanceOptions() {
  return <section className="inner-section" id="finance-enquiry"><div className="container editorial-layout"><div className="editorial-copy"><SectionLabel lead="Your">Enquiry</SectionLabel><h2>Discuss finance options</h2><p>Our finance team works with established lending providers to help identify finance solutions that may suit your individual circumstances, financial position and budget.</p><p>All finance applications are subject to the relevant lender&apos;s approval and lending criteria.</p><a href="/loan-terms" className="inner-text-link">Loan Application Terms &amp; Conditions</a></div><EnquiryForm kind="finance" /></div></section>;
}
