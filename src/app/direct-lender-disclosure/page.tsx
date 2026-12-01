import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Direct Lender Disclosure" };

export default function Page() {
  return (
    <LegalPage
      current="/direct-lender-disclosure"
      title="Direct Lender Disclosure"
      updated="November 30, 2026"
      intro={<p>{site.name} is a direct lender. When you apply with us, your application is reviewed, approved and funded by us — not sold or passed along to a network of third-party lenders.</p>}
      sections={[
        { id: "what-it-means", title: "What being a direct lender means", body: (<ul>
          <li>We make our own credit decisions and set your loan terms.</li>
          <li>We fund your loan directly to your bank account.</li>
          <li>We service your loan from start to finish.</li>
          <li>We do not sell your application to lead generators or brokers.</li>
        </ul>) },
        { id: "no-guarantee", title: "No guarantee of approval", body: <p>Submitting an application does not guarantee approval. Loan amounts, rates and terms depend on your credit history, income, state of residence and other underwriting factors.</p> },
        { id: "service-providers", title: "Service providers", body: <p>We work with trusted service providers for functions such as identity verification, bank account verification and payment processing. These providers act on our behalf and are contractually required to protect your information.</p> },
        { id: "cost", title: "Cost of credit", body: <p>Personal loans are intended for short- to medium-term financial needs and are not a long-term financial solution. Your loan agreement will disclose your APR, finance charge, amount financed and total of payments before you sign.</p> },
        { id: "questions", title: "Questions", body: <p>Contact us anytime at <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.</p> },
      ]}
    />
  );
}
