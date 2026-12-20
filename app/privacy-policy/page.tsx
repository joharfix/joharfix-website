import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy - JoharFix",
  description: "JoharFix Solutions Pvt. Ltd. Privacy Policy, Location Data, and Account Deletion.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" activeHref="/privacy-policy">
      <div className="space-y-6">
        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">1. Information We Collect</h2>
          <p>
            JoharFix Solutions Pvt. Ltd. collects user and service partner information such as
            name, mobile phone number, service address, profile details, and KYC/identification
            documents to process home service bookings and manage service partner accounts
            efficiently. We also collect device information, IP address, and usage analytics to
            improve our platform.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">
            2. Location Data &amp; Background Location Usage
          </h2>
          <p>
            For service delivery and partner operations, our mobile applications (specifically{" "}
            <strong>JoharFix Partner App</strong>) collect precise location data and{" "}
            <strong>background location data</strong>. Background location is collected even when
            the app is closed or not in active use to:
          </p>
          <ul className="ml-6 mt-2 list-disc space-y-1">
            <li>Assign nearby customer booking requests to service partners in real-time.</li>
            <li>
              Provide customers with live tracking of technicians while en route to a service
              location.
            </li>
            <li>Ensure safety, verify service arrival, and calculate travel route efficiency.</li>
          </ul>
          <p className="mt-2">
            Location tracking can be enabled or disabled at any time through device settings or by
            toggling duty status in the app.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">3. How We Use Your Data</h2>
          <p>
            We use your information exclusively to connect customers with background-verified
            technicians, send real-time SMS/WhatsApp service status updates, process payments, and
            improve overall customer and partner experience.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">
            4. Data Security &amp; Third-Party Sharing
          </h2>
          <p>
            We never sell your personal information to third parties. Payments processed online are
            encrypted via RBI-approved payment gateways (Razorpay / Cashfree). We implement
            industry-standard SSL encryption and access controls to protect your data.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">
            5. Account &amp; Data Deletion Request
          </h2>
          <p>
            Users and Partners have the right to request the deletion of their account and
            associated personal data at any time. To request account deletion, please submit a
            request on our{" "}
            <Link href="/delete-account" className="font-semibold text-[#FF6B00] hover:underline">
              Account &amp; Data Deletion page
            </Link>
            , send an email to{" "}
            <a
              href="mailto:support@joharfix.com"
              className="font-semibold text-[#FF6B00] hover:underline"
            >
              support@joharfix.com
            </a>{" "}
            with your registered phone number, or submit a request directly through the account
            settings menu in the mobile app. Account deletion requests are processed within 7
            business days.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">6. Cookie Policy</h2>
          <p>
            We use cookies and similar technologies to enhance your browsing experience, analyze
            site traffic, and personalize content. You can control cookie preferences through your
            browser settings.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold text-[#082559]">7. Contact Us</h2>
          <p>
            For any privacy-related queries or data deletion requests, please contact us at{" "}
            <a
              href="mailto:support@joharfix.com"
              className="font-semibold text-[#FF6B00] hover:underline"
            >
              support@joharfix.com
            </a>{" "}
            or call{" "}
            <a
              href="tel:+917004585468"
              className="font-semibold text-[#FF6B00] hover:underline"
            >
              +91 70045 85468
            </a>
            .
          </p>
        </div>
      </div>
    </LegalPageLayout>
  );
}
