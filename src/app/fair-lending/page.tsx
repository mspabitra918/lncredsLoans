import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Fair Lending Statement" };

export default function Page() {
  return (
    <LegalPage
      current="/fair-lending"
      title="Fair Lending Statement"
      updated="November 30, 2026"
      intro={
        <p>
          {site.name} is committed to fair and responsible lending. We treat
          every applicant equally and make credit decisions based solely on
          objective, creditworthiness-related factors.
        </p>
      }
      sections={[
        {
          id: "commitment",
          title: "Our commitment",
          body: (
            <p>
              We comply with the Equal Credit Opportunity Act (ECOA), the Fair
              Housing Act where applicable, and all related federal and state
              fair lending laws. Fair lending is built into our policies,
              underwriting models, training and oversight.
            </p>
          ),
        },
        {
          id: "non-discrimination",
          title: "Non-discrimination",
          body: (
            <>
              <p>
                We do not discriminate against any applicant on the basis of:
              </p>
              <ul>
                <li>Race, color, religion or national origin</li>
                <li>Sex, sexual orientation or gender identity</li>
                <li>
                  Marital status or age (provided the applicant can legally
                  contract)
                </li>
                <li>Receipt of income from any public assistance program</li>
                <li>
                  The good-faith exercise of any right under the Consumer Credit
                  Protection Act
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "practices",
          title: "How we ensure fairness",
          body: (
            <ul>
              <li>
                Regular testing of underwriting models for disparate impact.
              </li>
              <li>Ongoing fair lending training for all employees.</li>
              <li>
                Independent compliance reviews and monitoring of complaints.
              </li>
            </ul>
          ),
        },
        {
          id: "adverse-action",
          title: "Adverse action notices",
          body: (
            <p>
              If your application is declined or approved on different terms
              than requested, you will receive a notice explaining the principal
              reasons and your right to obtain a free copy of your credit
              report.
            </p>
          ),
        },
        {
          id: "concerns",
          title: "Reporting a concern",
          body: (
            <p>
              If you believe you have been treated unfairly, contact us at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>. You may also
              contact the Consumer Financial Protection Bureau at
              consumerfinance.gov or the Federal Trade Commission at ftc.gov.
            </p>
          ),
        },
      ]}
    />
  );
}
