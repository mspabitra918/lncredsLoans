import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <LegalPage
      current="/privacy-policy"
      title="Privacy Policy"
      updated="November 30, 2026"
      intro={<p>Your privacy matters to us. This policy explains what personal information {site.name} collects, how we use and share it, and the choices you have. By using our website or applying for a loan, you agree to the practices described here.</p>}
      sections={[
        { id: "information-we-collect", title: "Information we collect", body: (<>
          <p>We collect information you provide directly and information gathered automatically when you use our services, including:</p>
          <ul>
            <li><strong>Identity and contact details</strong> — name, address, email, phone number, date of birth and Social Security number.</li>
            <li><strong>Financial information</strong> — income, employment, bank account details and transaction history obtained with your authorization.</li>
            <li><strong>Credit information</strong> — credit reports and scores from consumer reporting agencies.</li>
            <li><strong>Device and usage data</strong> — IP address, browser type, pages visited and cookies.</li>
          </ul>
        </>) },
        { id: "how-we-use", title: "How we use your information", body: (<ul>
          <li>To verify your identity and prevent fraud.</li>
          <li>To evaluate your application, determine eligibility and service your loan.</li>
          <li>To communicate with you about your account, payments and offers.</li>
          <li>To comply with legal and regulatory obligations.</li>
          <li>To improve our website, products and customer experience.</li>
        </ul>) },
        { id: "sharing", title: "How we share information", body: (<>
          <p>We do not sell your personal information. We share it only as needed with:</p>
          <ul>
            <li>Service providers that help us operate (e.g., bank verification, payment processing, identity verification).</li>
            <li>Consumer reporting agencies, for credit checks and to report payment history.</li>
            <li>Government authorities, when required by law or to protect our rights.</li>
          </ul>
        </>) },
        { id: "security", title: "Data security", body: <p>We protect your information with 256-bit encryption, secure data centers, access controls and regular security reviews. No method of transmission over the internet is 100% secure, but we work hard to safeguard your data.</p> },
        { id: "cookies", title: "Cookies & tracking", body: <p>We use cookies and similar technologies to keep you signed in, remember preferences and understand how our site is used. You can control cookies through your browser settings; disabling them may affect site functionality.</p> },
        { id: "your-rights", title: "Your privacy rights", body: (<>
          <p>Depending on where you live, you may have the right to access, correct or delete your personal information, and to opt out of certain sharing. California residents may have additional rights under the CCPA/CPRA.</p>
          <p>To make a request, email <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}. We will verify your identity before fulfilling the request.</p>
        </>) },
        { id: "retention", title: "Data retention", body: <p>We retain personal information for as long as needed to provide our services and to meet legal, regulatory and record-keeping requirements.</p> },
        { id: "changes", title: "Changes to this policy", body: <p>We may update this policy from time to time. We will post the revised version on this page and update the &quot;Last updated&quot; date above.</p> },
      ]}
    />
  );
}
