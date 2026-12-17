import type { Metadata } from "next";
import { DeleteAccountForm } from "@/components/DeleteAccountForm";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Account & Data Deletion - JoharFix",
  description:
    "Request permanent deletion of your JoharFix Customer or Partner account and personal data.",
};

export default function DeleteAccountPage() {
  return (
    <LegalPageLayout title="Account & Data Deletion" activeHref="/delete-account">
      <div className="space-y-8">
        <div className="space-y-3">
          <h2 className="text-xl font-extrabold text-[#082559]">
            How Account &amp; Data Deletion Works
          </h2>
          <p>
            Users and Partners have the right to request the deletion of their JoharFix account and
            associated personal data at any time. Submit the form below with your registered phone
            number, or email{" "}
            <a
              href="mailto:support@joharfix.com"
              className="font-semibold text-[#FF6B00] hover:underline"
            >
              support@joharfix.com
            </a>{" "}
            directly. Account deletion requests are processed within{" "}
            <strong>7 business days</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#EAF1FB]/60 p-5">
            <h3 className="text-sm font-extrabold text-[#0F3E8C]">Data Permanently Deleted</h3>
            <ul className="mt-2 list-disc ml-5 space-y-1 text-xs sm:text-sm text-slate-700">
              <li>Profile name, avatar, email &amp; saved addresses</li>
              <li>Active login sessions &amp; push notification tokens</li>
              <li>Partner KYC uploads &amp; live location history</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <h3 className="text-sm font-extrabold text-[#082559]">
              Data Retained for Legal Compliance
            </h3>
            <ul className="mt-2 list-disc ml-5 space-y-1 text-xs sm:text-sm text-slate-700">
              <li>Completed booking invoices &amp; GST tax records</li>
              <li>Financial payout &amp; settlement audit logs</li>
              <li>Active dispute or fraud prevention records (if any)</li>
            </ul>
          </div>
        </div>

        <DeleteAccountForm />
      </div>
    </LegalPageLayout>
  );
}
