"use client";

import { Check, Copy, Link2, RotateCcw, Sparkles, X } from "lucide-react";
import { useState } from "react";
import {
  buildShareableUrl,
  DEFAULT_INVITATION,
  InvitationData,
  REQUIRED_WA_DISPLAY,
} from "@/lib/date-options";

interface PersonalizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: InvitationData;
  onApply: (next: InvitationData) => void;
}

export function PersonalizeModal({
  isOpen,
  onClose,
  data,
  onApply,
}: PersonalizeModalProps) {
  const [draft, setDraft] = useState<InvitationData>(data);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://jalan.app";
  const shareUrl = buildShareableUrl(origin, draft);

  async function handleCopyLink() {
    onApply(draft);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  function handleSaveOnly(e: React.FormEvent) {
    e.preventDefault();
    onApply({
      to: draft.to.trim() || DEFAULT_INVITATION.to,
      from: draft.from.trim() || DEFAULT_INVITATION.from,
      note: draft.note.trim() || DEFAULT_INVITATION.note,
      wa: REQUIRED_WA_DISPLAY,
    });
    onClose();
  }

  function handleReset() {
    setDraft(DEFAULT_INVITATION);
    onApply(DEFAULT_INVITATION);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="personalize-title"
    >
      <div className="animate-pop-in relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-rose-200/80 bg-[#FFFDFB] p-5 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal"
          className="absolute top-4 right-4 rounded-full p-2 text-stone-500 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5 flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h2
              id="personalize-title"
              className="font-serif text-2xl text-stone-900"
            >
              Personalisasi Undanganmu
            </h2>
            <p className="text-xs text-stone-500">
              Isi nama dia &amp; kamu, lalu salin link-nya untuk dikirim!
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveOnly} className="space-y-4">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="input-to"
                className="mb-1 block text-xs font-semibold tracking-wide text-stone-700"
              >
                Untuk Siapa (Nama Dia)
              </label>
              <input
                id="input-to"
                type="text"
                maxLength={32}
                placeholder="Misal: Nadya"
                value={draft.to}
                onChange={(e) => setDraft({ ...draft, to: e.target.value })}
                className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-base text-stone-900 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="input-from"
                className="mb-1 block text-xs font-semibold tracking-wide text-stone-700"
              >
                Dari Siapa (Nama Kamu)
              </label>
              <input
                id="input-from"
                type="text"
                maxLength={32}
                placeholder="Misal: Raka"
                value={draft.from}
                onChange={(e) => setDraft({ ...draft, from: e.target.value })}
                className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-base text-stone-900 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="input-note"
              className="mb-1 block text-xs font-semibold tracking-wide text-stone-700"
            >
              Pesan Pembuka
            </label>
            <textarea
              id="input-note"
              rows={3}
              maxLength={180}
              placeholder="Tulis kalimat ajakan versimu..."
              value={draft.note}
              onChange={(e) => setDraft({ ...draft, note: e.target.value })}
              className="w-full resize-none rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-base text-stone-900 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="input-wa"
              className="mb-1 flex items-center justify-between text-xs font-semibold tracking-wide text-stone-700"
            >
              <span>Nomor WhatsApp Tujuan</span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                Terkunci Wajib
              </span>
            </label>
            <input
              id="input-wa"
              type="tel"
              readOnly
              value={REQUIRED_WA_DISPLAY}
              className="w-full cursor-not-allowed rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 font-mono text-sm text-stone-600 outline-none"
            />
          </div>

          <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-3.5">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-rose-800">
              <Link2 className="h-3.5 w-3.5" />
              Link Undangan Siap Kirim
            </div>
            <p className="truncate rounded-lg bg-white/90 px-2.5 py-1.5 font-mono text-xs text-stone-600">
              {shareUrl}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-stone-500 transition hover:bg-stone-100 hover:text-stone-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Default
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    Link Tersalin!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Salin Link
                  </>
                )}
              </button>

              <button
                type="submit"
                className="rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700"
              >
                Terapkan Preview
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
