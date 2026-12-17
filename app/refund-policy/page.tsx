import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Refund Policy - JoharFix",
  description: "JoharFix 30-Day Service Warranty and Refund Policy.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout title="Refund Policy" activeHref="/refund-policy">
      <div className="space-y-6">
        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">
            1. 30-Day Service Warranty
          </h2>
          <p>
            JoharFix offers a 30-day warranty on AC repairs, electrical work, and plumbing
            services. If the same issue recurs within 30 days, we revisit and fix it free of
            charge. This warranty covers the specific repair or service performed.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">2. Refund Processing</h2>
          <p>
            If a service is cancelled or failed due to technician unavailability, refunds are
            credited back to your original payment source or JoharFix wallet within 3-5 business
            days. Partial refunds may apply for partially completed services.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">
            3. Eligibility for Full Refund
          </h2>
          <p>
            Full refunds are issued if: the technician does not arrive within the scheduled window
            (after 30 minutes grace period), the service quality is significantly below standard, or
            the wrong service was performed.
          </p>
        </div>
      </div>
    </LegalPageLayout>
  );
}
