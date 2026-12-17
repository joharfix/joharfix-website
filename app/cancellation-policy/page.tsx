import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Cancellation Policy - JoharFix",
  description: "JoharFix Booking Cancellation and No-Show Policy.",
};

export default function CancellationPolicyPage() {
  return (
    <LegalPageLayout title="Cancellation Policy" activeHref="/cancellation-policy">
      <div className="space-y-6">
        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">
            1. Free Cancellation Window
          </h2>
          <p>
            You can cancel any scheduled booking free of charge up to 2 hours before the scheduled
            appointment time. No questions asked, no fees applied.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">2. Late Cancellation Fee</h2>
          <p>
            Cancellations made within 2 hours of the scheduled time or after the technician has
            arrived at your doorstep may incur a nominal visiting charge of ₹99 to compensate for
            the technician&apos;s time and travel.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">3. No-Show Policy</h2>
          <p>
            If a customer is not available at the scheduled time without prior cancellation, a
            visiting charge may apply. We recommend cancelling or rescheduling at least 2 hours in
            advance to avoid any charges.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">4. How to Cancel</h2>
          <p>
            Cancellations can be made through the JoharFix website or app, by calling{" "}
            <a
              href="tel:+917004585468"
              className="font-semibold text-[#FF6B00] hover:underline"
            >
              +91 70045 85468
            </a>
            , or by emailing{" "}
            <a
              href="mailto:support@joharfix.com"
              className="font-semibold text-[#FF6B00] hover:underline"
            >
              support@joharfix.com
            </a>
            .
          </p>
        </div>
      </div>
    </LegalPageLayout>
  );
}
