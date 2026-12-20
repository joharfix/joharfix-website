"use client";

import { useState } from "react";
import axios from "axios";
import {
  type PendingDeletionInfo,
  submitDeleteAccountRequest,
  undoDeleteAccountRequest,
} from "@/lib/apiClient";

function formatDisplayDate(iso: string | null): string {
  if (!iso) return "recently";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "recently";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function DeleteAccountForm() {
  const [accountType, setAccountType] = useState<"customer" | "partner">("customer");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [undoing, setUndoing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingInfo, setPendingInfo] = useState<PendingDeletionInfo | null>(null);
  const [undoneMessage, setUndoneMessage] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    leadId: number;
    accountType: "customer" | "partner";
    phone: string;
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "").slice(-10);

    if (trimmedName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit registered mobile number.");
      return;
    }
    if (!confirmed) {
      setError("Please confirm that you understand your account and personal data will be deleted.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitDeleteAccountRequest({
        account_type: accountType,
        name: trimmedName,
        phone: cleanPhone,
        email: email.trim() || undefined,
        reason: reason.trim() || undefined,
      });
      setPendingInfo(null);
      setUndoneMessage(null);
      setSuccessData({
        leadId: res.lead_id,
        accountType,
        phone: cleanPhone,
        message: res.message,
      });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const body = err.response?.data as
          | {
              code?: string;
              message?: string;
              data?: {
                lead_id?: number;
                account_type?: "customer" | "partner";
                phone?: string;
                submitted_at?: string | null;
              };
            }
          | undefined;

        if (err.response?.status === 409 && body?.code === "DELETION_ALREADY_PENDING" && body.data) {
          setPendingInfo({
            lead_id: body.data.lead_id ?? 0,
            account_type: body.data.account_type ?? accountType,
            phone: body.data.phone ?? cleanPhone,
            submitted_at: body.data.submitted_at ?? null,
            message:
              body.message ||
              "Your account deletion is under process. If you want to undo it, you can undo it.",
          });
          return;
        }

        const apiMsg =
          body?.message ||
          "Unable to submit your request right now. Please email support@joharfix.com.";
        setError(apiMsg);
      } else {
        setError("Unable to submit your request right now. Please email support@joharfix.com.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUndo(target: {
    account_type: "customer" | "partner";
    phone: string;
    lead_id?: number;
  }) {
    setError(null);
    setUndoing(true);
    try {
      const res = await undoDeleteAccountRequest(target);
      setPendingInfo(null);
      setSuccessData(null);
      setUndoneMessage(res.message);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const apiMsg =
          (err.response?.data as { message?: string } | undefined)?.message ||
          "Unable to undo your request right now. Please contact support@joharfix.com.";
        setError(apiMsg);
      } else {
        setError("Unable to undo your request right now. Please contact support@joharfix.com.");
      }
    } finally {
      setUndoing(false);
    }
  }

  if (undoneMessage) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
          Deletion Cancelled
        </div>
        <h3 className="text-xl font-extrabold text-[#082559]">
          Account Deletion Request Undone
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed">{undoneMessage}</p>
        <button
          type="button"
          onClick={() => {
            setUndoneMessage(null);
            setError(null);
          }}
          className="inline-flex items-center rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-bold text-[#0F3E8C] hover:bg-slate-50 cursor-pointer"
        >
          Back to Form
        </button>
      </div>
    );
  }

  if (pendingInfo) {
    return (
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-3 py-1 text-xs font-bold text-white">
          Under Process &bull; Ref #{pendingInfo.lead_id}
        </div>
        <h3 className="text-xl font-extrabold text-[#082559]">
          Your Account Deletion Is Under Process
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed">
          You submitted this{" "}
          <strong>
            {pendingInfo.account_type === "partner" ? "Partner" : "Customer"}
          </strong>{" "}
          account deletion request on{" "}
          <strong>{formatDisplayDate(pendingInfo.submitted_at)}</strong>. If you want to undo it,
          you can undo it below.
        </p>
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            disabled={undoing}
            onClick={() =>
              handleUndo({
                account_type: pendingInfo.account_type,
                phone: pendingInfo.phone,
                lead_id: pendingInfo.lead_id,
              })
            }
            className="inline-flex items-center rounded-xl bg-[#0F3E8C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#082559] disabled:opacity-60 cursor-pointer"
          >
            {undoing ? "Undoing..." : "Undo Deletion Request"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPendingInfo(null);
              setError(null);
            }}
            className="inline-flex items-center rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Check Another Number
          </button>
        </div>
      </div>
    );
  }

  if (successData) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
          Request Received &bull; Ref #{successData.leadId}
        </div>
        <h3 className="text-xl font-extrabold text-[#082559]">
          Account Deletion Request Submitted
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed">{successData.message}</p>
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={undoing}
            onClick={() =>
              handleUndo({
                account_type: successData.accountType,
                phone: successData.phone,
                lead_id: successData.leadId,
              })
            }
            className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
          >
            {undoing ? "Undoing..." : "Undo Request"}
          </button>
        </div>
        <p className="text-xs text-slate-600">
          Need urgent assistance? Email{" "}
          <a
            href="mailto:support@joharfix.com"
            className="font-semibold text-[#FF6B00] hover:underline"
          >
            support@joharfix.com
          </a>{" "}
          or call{" "}
          <a href="tel:+917004585468" className="font-semibold text-[#FF6B00] hover:underline">
            +91 70045 85468
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="text-lg font-extrabold text-[#082559]">Submit Deletion Request</h3>
        <p className="mt-1 text-xs text-[#64748B]">
          Enter your registered JoharFix account details below. Requests are verified and processed
          within 7 business days.
        </p>
      </div>

      {/* Account Type Selector */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
          Account Type
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { id: "customer", label: "JoharFix Customer App" },
              { id: "partner", label: "JoharFix Partner App" },
            ] as const
          ).map((opt) => {
            const active = accountType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAccountType(opt.id)}
                className={`rounded-xl border px-4 py-3 text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "border-[#0F3E8C] bg-[#0F3E8C] text-white shadow-sm"
                    : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0F3E8C]/40"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="del_name" className="block text-xs font-bold text-[#0F172A]">
            Full Name *
          </label>
          <input
            id="del_name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your registered name"
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#0F3E8C]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="del_phone" className="block text-xs font-bold text-[#0F172A]">
            Registered Mobile Number *
          </label>
          <input
            id="del_phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#0F3E8C]"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="del_email" className="block text-xs font-bold text-[#0F172A]">
          Email Address (Optional)
        </label>
        <input
          id="del_email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#0F3E8C]"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="del_reason" className="block text-xs font-bold text-[#0F172A]">
          Reason for Deletion (Optional)
        </label>
        <textarea
          id="del_reason"
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Let us know why you are leaving..."
          className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#0F3E8C]"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#E2E8F0] accent-[#0F3E8C]"
        />
        <span>
          I confirm that I want to permanently delete my JoharFix account and associated personal
          data, understanding that statutory tax/GST booking invoices are retained as required by law.
        </span>
      </label>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#E05A00] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting ? "Submitting Request..." : "Request Account Deletion"}
      </button>
    </form>
  );
}
