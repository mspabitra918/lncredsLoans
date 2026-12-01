import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "State Licenses & Disclosures" };

// Replace with your actual license data before launch.
const licenses = [
  { state: "California", type: "California Financing Law License", number: "Pending" },
  { state: "Texas", type: "Regulated Lender License", number: "Pending" },
  { state: "Florida", type: "Consumer Finance License", number: "Pending" },
  { state: "Ohio", type: "Short-Term Loan Act License", number: "Pending" },
  { state: "Arizona", type: "Consumer Lender License", number: "Pending" },
  { state: "Illinois", type: "Consumer Installment Loan License", number: "Pending" },
];

export default function Page() {
  return (
    <LegalPage
      current="/state-licenses"
      title="State Licenses & Disclosures"
      updated="November 30, 2026"
      intro={<p>{site.name} is licensed or authorized to lend in the states listed below. Loans are not available in all states, and loan amounts, rates and terms vary by state.</p>}
      sections={[
        { id: "licenses", title: "Licenses", body: (
          <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-slate-50 text-ink-900">
                <tr><th className="px-5 py-3 font-semibold">State</th><th className="px-5 py-3 font-semibold">License type</th><th className="px-5 py-3 font-semibold">License #</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-600">
                {licenses.map((l) => (
                  <tr key={l.state}><td className="px-5 py-3 font-medium text-ink-900">{l.state}</td><td className="px-5 py-3">{l.type}</td><td className="px-5 py-3">{l.number}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ) },
        { id: "california", title: "California residents", body: <p>Loans made or arranged pursuant to a California Financing Law license. You may contact the Department of Financial Protection and Innovation at dfpi.ca.gov.</p> },
        { id: "texas", title: "Texas residents", body: <p>Complaints may be directed to the Office of Consumer Credit Commissioner, 2601 N. Lamar Blvd., Austin, TX 78705, (800) 538-1579, occc.texas.gov.</p> },
        { id: "other-states", title: "Other state disclosures", body: <p>Additional state-specific disclosures will be provided in your loan agreement. If your state is not listed above, we are not currently able to offer loans in your state.</p> },
        { id: "nmls", title: "NMLS", body: <p>NMLS ID: [Your NMLS ID]. Verify our licensing at nmlsconsumeraccess.org.</p> },
      ]}
    />
  );
}
