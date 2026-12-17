import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms And Conditions - JoharFix",
  description: "Terms and Conditions for using the JoharFix website and mobile applications.",
};

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout title="Terms And Conditions" activeHref="/terms-and-conditions">
      <div className="space-y-6">
        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">1. Acceptance of Terms</h2>
          <p>
            By using the JoharFix website or mobile app, you agree to comply with and be bound by
            these Terms &amp; Conditions. If you do not agree with any part of these terms, please
            do not use our services.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">
            2. Service Delivery &amp; Inspection
          </h2>
          <p>
            Customers must inspect the service completed by the technician before completing payment.
            Any pre-existing damage to appliances should be disclosed prior to service initiation.
            JoharFix is not liable for pre-existing conditions.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">3. User Responsibilities</h2>
          <p>
            Users must provide accurate information during booking, ensure access to the service
            location, and be present or have a designated representative during the service window.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">
            4. Limitation of Liability
          </h2>
          <p>
            JoharFix acts as a platform connecting customers with service professionals. While we
            verify all technicians, we are not liable for damages arising from misuse of services or
            failure to follow technician recommendations.
          </p>
        </div>
      </div>
    </LegalPageLayout>
  );
}
