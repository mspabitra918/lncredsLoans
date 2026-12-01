import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function Page() {
  return (
    <LegalPage
      current="/terms-of-service"
      title="Terms of Service"
      updated="November 30, 2026"
      intro={<p>These Terms of Service (&quot;Terms&quot;) govern your use of the {site.name} website and services. Please read them carefully. By accessing our site or submitting an application, you agree to be bound by these Terms.</p>}
      sections={[
        { id: "eligibility", title: "Eligibility", body: <p>You must be at least 18 years old (or the age of majority in your state), a U.S. resident in a state where we offer loans, and legally able to enter into a binding contract to use our services.</p> },
        { id: "applications", title: "Loan applications", body: (<>
          <p>Submitting an application does not guarantee approval. All loans are subject to identity verification, credit review and underwriting criteria. You agree that all information you provide is true, accurate and complete.</p>
          <p>Each approved loan is governed by its own loan agreement. If anything in these Terms conflicts with your loan agreement, the loan agreement controls.</p>
        </>) },
        { id: "account", title: "Your account", body: <p>You are responsible for keeping your login credentials confidential and for all activity under your account. Notify us immediately of any unauthorized use.</p> },
        { id: "acceptable-use", title: "Acceptable use", body: (<ul>
          <li>Do not provide false information or apply on behalf of another person without authorization.</li>
          <li>Do not attempt to interfere with, disrupt or gain unauthorized access to our systems.</li>
          <li>Do not use our site for any unlawful purpose.</li>
        </ul>) },
        { id: "communications", title: "Communications", body: <p>By providing your phone number and email, you consent to receive calls, texts (including automated messages) and emails related to your application and account. Message and data rates may apply. You may opt out of marketing communications at any time.</p> },
        { id: "ip", title: "Intellectual property", body: <p>All content on this site — including text, graphics, logos and software — is owned by {site.name} or its licensors and protected by law. You may not copy or reuse it without our written permission.</p> },
        { id: "disclaimers", title: "Disclaimers & limitation of liability", body: <p>Our site is provided &quot;as is&quot; without warranties of any kind. To the fullest extent permitted by law, {site.name} is not liable for indirect, incidental or consequential damages arising from your use of the site.</p> },
        { id: "disputes", title: "Governing law & disputes", body: <p>These Terms are governed by federal law and the laws of the state specified in your loan agreement. Disputes may be subject to binding arbitration as described in your loan agreement.</p> },
        { id: "contact", title: "Contact us", body: <p>Questions about these Terms? Email <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}.</p> },
      ]}
    />
  );
}
