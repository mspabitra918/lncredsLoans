import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "E-Sign Consent" };

export default function Page() {
  return (
    <LegalPage
      current="/e-sign-consent"
      title="E-Sign Consent"
      updated="November 30, 2026"
      intro={<p>This Consent to Electronic Records and Signatures explains how {site.name} will deliver documents to you electronically, in accordance with the federal Electronic Signatures in Global and National Commerce Act (E-SIGN Act).</p>}
      sections={[
        { id: "scope", title: "Scope of consent", body: <p>By agreeing, you consent to receive electronically all disclosures, notices, loan agreements, statements and other communications related to your application and loan (&quot;Records&quot;), and to sign documents electronically.</p> },
        { id: "delivery", title: "How Records are delivered", body: <p>We may deliver Records by email, by posting them to your online account, or by displaying them on our website during your application. Electronic signatures have the same legal effect as handwritten signatures.</p> },
        { id: "requirements", title: "Hardware & software requirements", body: (<ul>
          <li>A computer or mobile device with internet access.</li>
          <li>A current version of Chrome, Safari, Firefox or Edge.</li>
          <li>Software capable of viewing PDF files.</li>
          <li>A valid email address and sufficient storage to save Records, or a printer.</li>
        </ul>) },
        { id: "paper-copies", title: "Requesting paper copies", body: <p>You may request a paper copy of any Record at no charge by emailing <a href={`mailto:${site.email}`}>{site.email}</a> or calling {site.phone}.</p> },
        { id: "withdraw", title: "Withdrawing consent", body: <p>You may withdraw your consent at any time by contacting us. Withdrawal does not affect the validity of Records previously delivered and may prevent us from completing your application.</p> },
        { id: "update-info", title: "Updating your contact information", body: <p>You agree to keep your email address current and to notify us promptly of any change.</p> },
      ]}
    />
  );
}
