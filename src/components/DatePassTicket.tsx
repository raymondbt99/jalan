"use client";

import {
  ArrowLeft,
  CalendarCheck,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  Send,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import {
  buildConfirmationMessage,
  MeetupOption,
  REQUIRED_WA_DISPLAY,
  REQUIRED_WA_E164,
  TimeSlot,
} from "@/lib/date-options";

interface DatePassTicketProps {
  to: string;
  from: string;
  spotTitle: string;
  meetup: MeetupOption;
  time: TimeSlot;
  customNote: string;
  onEditChoice: () => void;
}

export function DatePassTicket({
  to,
  from,
  spotTitle,
  meetup,
  time,
  customNote,
  onEditChoice,
}: DatePassTicketProps) {
  const [copied, setCopied] = useState(false);
  const [waClicked, setWaClicked] = useState(false);

  const message = buildConfirmationMessage({
    to,
    from,
    spotTitle,
    meetup,
    time,
    customNote,
  });

  const waHref = `https://wa.me/${REQUIRED_WA_E164}?text=${encodeURIComponent(
    message
  )}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore if clipboard unavailable
    }
  }

  return (
    <section className="animate-pop-in mx-auto w-full max-w-xl py-4">
      <div className="mb-6 text-center">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${
            waClicked
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-amber-200 bg-amber-50 text-amber-800"
          }`}
        >
          {waClicked ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              Konfirmasi WhatsApp Sudah Dibuka
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5" />
              Langkah Terakhir (Wajib): Kirim via WhatsApp
            </>
          )}
        </span>
        <h1 className="mt-3 font-serif text-4xl text-stone-900 sm:text-5xl">
          Tinggal satu klik lagi,{" "}
          <span className="italic text-rose-600">{to}</span>!
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          {waClicked ? (
            <>
              Jangan lupa tekan tombol{" "}
              <strong className="text-stone-800">Kirim</strong> di WhatsApp ke{" "}
              <span className="font-semibold text-stone-800">
                {REQUIRED_WA_DISPLAY}
              </span>{" "}
              ya!
            </>
          ) : (
            <>
              Untuk mengunci jadwal makan bareng{" "}
              <span className="font-semibold text-stone-800">{from}</span>, kamu{" "}
              <strong className="text-rose-700">
                wajib kirim pesan WhatsApp
              </strong>{" "}
              di bawah ini dulu.
            </>
          )}
        </p>
      </div>

      {/* Perforated Boarding Pass Ticket */}
      <div className="relative overflow-hidden rounded-3xl border border-rose-200/90 bg-[#FFFDFB] shadow-[0_20px_50px_-15px_rgba(225,75,104,0.2)]">
        {/* Top Banner */}
        <div className="flex items-center justify-between bg-gradient-to-r from-rose-500 via-rose-500 to-pink-500 px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-5 w-5" />
            <span className="text-xs font-bold tracking-[0.18em] uppercase">
              Official Date Pass
            </span>
          </div>
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-xs font-semibold backdrop-blur-sm">
            #PDKT-GS
          </span>
        </div>

        {/* Ticket Body */}
        <div className="space-y-5 px-6 py-6">
          <div className="grid grid-cols-2 gap-4 rounded-2xl bg-rose-50/70 p-4">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-stone-400 uppercase">
                Untuk
              </p>
              <p className="mt-0.5 font-serif text-2xl text-stone-900">{to}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-stone-400 uppercase">
                Bersama
              </p>
              <p className="mt-0.5 font-serif text-2xl text-stone-900">
                {from}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3 border-b border-dashed border-stone-200 pb-3">
              <div>
                <p className="text-xs font-medium text-stone-400">
                  Tempat Makan (Gading Serpong)
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-base font-bold text-stone-900">
                  <UtensilsCrossed className="h-4 w-4 text-rose-500" />
                  {spotTitle}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  waClicked
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {waClicked ? "WA Terbuka" : "Menunggu WA"}
              </span>
            </div>

            <div className="flex items-start justify-between gap-3 border-b border-dashed border-stone-200 pb-3">
              <div>
                <p className="text-xs font-medium text-stone-400">
                  Cara Ketemuan
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900">
                  {meetup.id === "jemput-motor" ? (
                    <Navigation className="h-3.5 w-3.5 text-rose-500" />
                  ) : (
                    <MapPin className="h-3.5 w-3.5 text-rose-500" />
                  )}
                  {meetup.label}
                </p>
                <p className="text-xs text-stone-500">{meetup.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-b border-dashed border-stone-200 pb-3">
              <div>
                <p className="text-xs font-medium text-stone-400">
                  Waktu Ideal
                </p>
                <p className="mt-0.5 text-sm font-semibold text-stone-900">
                  {time.label}{" "}
                  <span className="font-normal text-stone-500">
                    ({time.sublabel})
                  </span>
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-stone-400">
                Catatan / Request
              </p>
              <p className="mt-0.5 font-hand text-xl text-rose-700">
                {customNote.trim()
                  ? `"${customNote.trim()}"`
                  : '"Yang penting makan enak & ngobrol santai!"'}
              </p>
            </div>
          </div>
        </div>

        {/* Perforated Divider */}
        <div className="relative flex items-center">
          <div className="-ml-3 h-6 w-6 rounded-full border border-rose-200 bg-[#FFF9F5]" />
          <div className="flex-1 border-t-2 border-dashed border-rose-200" />
          <div className="-mr-3 h-6 w-6 rounded-full border border-rose-200 bg-[#FFF9F5]" />
        </div>

        {/* Ticket Footer Actions */}
        <div className="space-y-3 bg-rose-50/40 px-6 py-5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setWaClicked(true)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-emerald-200/70 transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-5 w-5 shrink-0" />
            <span>Kirim Pesan WA ke {REQUIRED_WA_DISPLAY} (Wajib)</span>
          </a>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={onEditChoice}
              className="inline-flex items-center gap-1.5 py-1.5 text-xs font-medium text-stone-500 transition hover:text-rose-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Ubah pilihan
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-600 transition hover:bg-stone-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Pesan Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Salin Teks Cadangan
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
