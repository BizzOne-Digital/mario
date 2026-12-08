"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import { Loader2 } from "lucide-react";
import { AdminPage } from "@/components/admin/AdminPage";
import { useToast } from "@/components/admin/Toast";
import { adminFetch } from "@/lib/admin-client";

const input =
  "mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-500";

export default function AdminAccountPage() {
  const toast = useToast();
  const [current, setCurrent] = useState("");
  const [email, setEmail] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (next && next !== confirm) {
      toast.error("New password and confirmation do not match");
      return;
    }
    if (!next && !email.trim()) {
      toast.error("Enter a new password or a new email");
      return;
    }
    setSaving(true);
    try {
      await adminFetch("/api/admin/account", {
        method: "PUT",
        body: JSON.stringify({
          currentPassword: current,
          ...(next ? { newPassword: next } : {}),
          ...(email.trim() ? { newEmail: email.trim() } : {}),
        }),
      });
      toast.success("Account updated. Please sign in again.");
      setTimeout(() => void signOut({ callbackUrl: "/admin/login" }), 1200);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminPage title="Account">
      <form onSubmit={submit} className="max-w-md space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <p className="text-sm text-slate-400">
          Change your login password or email. Your current password is required. New passwords need at least 12
          characters.
        </p>
        <label className="block text-sm text-slate-300">
          Current password
          <input type="password" autoComplete="current-password" required value={current} onChange={(e) => setCurrent(e.target.value)} className={input} />
        </label>
        <label className="block text-sm text-slate-300">
          New password
          <input type="password" autoComplete="new-password" minLength={12} value={next} onChange={(e) => setNext(e.target.value)} className={input} />
        </label>
        <label className="block text-sm text-slate-300">
          Confirm new password
          <input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={input} />
        </label>
        <label className="block text-sm text-slate-300">
          New login email (optional)
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
        </label>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Update account
        </button>
      </form>
    </AdminPage>
  );
}
