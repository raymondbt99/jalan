"use client";

import confetti from "canvas-confetti";
import {
  ArrowRight,
  Check,
  Clock,
  MailOpen,
  MapPin,
  Navigation,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { useState, useRef } from "react";
import {
  DODGE_MESSAGES,
  FOOD_SPOTS,
  InvitationData,
  MEETUP_OPTIONS,
  TIME_SLOTS,
} from "@/lib/date-options";
import { DatePassTicket } from "./DatePassTicket";
import { SpotImage } from "./SpotImage";

type Stage = "envelope" | "ask" | "plan" | "accepted";

interface DodgeOffset {
  x: number;
  y: number;
}

export function InvitationExperience({
  initialData,
}: {
  initialData: InvitationData;
}) {
  const data = initialData;
  const [stage, setStage] = useState<Stage>("envelope");
  const [selectedSpotId, setSelectedSpotId] = useState<string>(FOOD_SPOTS[0].id);
  const [customSpotName, setCustomSpotName] = useState<string>("");
  const [selectedMeetupId, setSelectedMeetupId] = useState<string>(
    MEETUP_OPTIONS[1].id
  );
  const [selectedTimeId, setSelectedTimeId] = useState<string>(TIME_SLOTS[0].id);
  const [customNote, setCustomNote] = useState<string>("");
  const [dodgeCount, setDodgeCount] = useState<number>(0);
  const [dodgeOffset, setDodgeOffset] = useState<DodgeOffset>({ x: 0, y: 0 });

  const noButtonRef = useRef<HTMLButtonElement>(null);
  const dodgeContainerRef = useRef<HTMLDivElement>(null);
  const lastDodgeAtRef = useRef<number>(0);

  const triggerDodge = (clientX?: number, clientY?: number) => {
    const now = Date.now();
    if (now - lastDodgeAtRef.current < 90) return;
    lastDodgeAtRef.current = now;

    const containerWidth = dodgeContainerRef.current?.clientWidth ?? 320;
    const maxX = Math.min(130, Math.max(64, Math.floor(containerWidth * 0.28)));
    const maxY = 52;

    let angle = Math.random() * Math.PI * 2;
    if (
      typeof clientX === "number" &&
      typeof clientY === "number" &&
      noButtonRef.current
    ) {
      const rect = noButtonRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      if (Math.hypot(dx, dy) > 8) {
        angle = Math.atan2(-dy, -dx) + (Math.random() - 0.5) * 0.9;
      }
    }

    const strength = 85 + Math.random() * 65;
    let nextX = Math.max(-maxX, Math.min(maxX, Math.cos(angle) * strength));
    let nextY = Math.max(-maxY, Math.min(maxY, Math.sin(angle) * strength));

    setDodgeOffset((prev) => {
      // Ensure visible jump on mobile taps even if clamped near edge
      if (Math.hypot(nextX - prev.x, nextY - prev.y) < 55) {
        nextX = prev.x >= 0 ? -maxX : maxX;
        nextY = prev.y >= 0 ? -Math.round(maxY * 0.75) : Math.round(maxY * 0.75);
      }
      return { x: nextX, y: nextY };
    });
    setDodgeCount((prev) => prev + 1);
  };

  const handleContainerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (!noButtonRef.current || !dodgeContainerRef.current) return;
    const rect = noButtonRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);

    if (dist < 100) {
      triggerDodge(e.clientX, e.clientY);
    }
  };

  const isOtherSpot = selectedSpotId === "other";
  const matchedSpot = FOOD_SPOTS.find((s) => s.id === selectedSpotId);
  const resolvedSpotTitle = isOtherSpot
    ? customSpotName.trim() || "Pilihan Lainnya"
    : matchedSpot?.title ?? FOOD_SPOTS[0].title;
  const resolvedSpotImage = isOtherSpot ? undefined : matchedSpot?.image;

  const selectedMeetup =
    MEETUP_OPTIONS.find((m) => m.id === selectedMeetupId) ?? MEETUP_OPTIONS[0];
  const selectedTime =
    TIME_SLOTS.find((t) => t.id === selectedTimeId) ?? TIME_SLOTS[0];

  function fireCelebrationConfetti() {
    const colors = ["#e14b68", "#fb7185", "#fda4af", "#f59e0b", "#fff1f2"];
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.62 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.65 },
        colors,
      });
    }, 220);
  }

  function handleSayYes() {
    fireCelebrationConfetti();
    setStage("plan");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleConfirmPlan() {
    setStage("accepted");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const dodgeText =
    DODGE_MESSAGES[Math.min(dodgeCount, DODGE_MESSAGES.length - 1)];
  const yesScale = Math.min(1 + dodgeCount * 0.055, 1.28);
  const noScale = Math.max(1 - dodgeCount * 0.05, 0.78);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-5 py-8 sm:py-12">
        {stage === "envelope" && (
          <section className="animate-pop-in mx-auto w-full max-w-lg text-center">
            <div className="relative rounded-[2rem] border border-rose-200/90 bg-[#FFFDFB] p-8 shadow-[0_24px_60px_-18px_rgba(225,75,104,0.22)] sm:p-11">
              <span
                aria-hidden="true"
                className="animate-float-slow pointer-events-none absolute -top-4 -left-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 text-amber-700 shadow-sm"
              >
                <UtensilsCrossed className="h-4 w-4" />
              </span>
              <span
                aria-hidden="true"
                className="animate-float-reverse pointer-events-none absolute -right-3 -bottom-4 flex h-10 w-10 items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 text-rose-600 shadow-sm"
              >
                <Sparkles className="h-4 w-4" />
              </span>

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 shadow-inner">
                <MailOpen className="h-8 w-8" />
              </div>

              <p className="font-hand text-2xl text-rose-600">
                Hai {data.to}, ada pesan singkat buatmu...
              </p>

              <h1 className="mt-2 font-serif text-4xl leading-tight text-stone-900 sm:text-5xl">
                Boleh minta waktumu{" "}
                <span className="italic text-rose-600">sebentar?</span>
              </h1>

              <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-stone-600">
                Nggak panjang kok, cuma ada satu ajakan makan bareng dari{" "}
                <span className="font-semibold text-stone-800">
                  {data.from}
                </span>{" "}
                di Gading Serpong yang sayang kalau cuma lewat chat.
              </p>

              <button
                type="button"
                onClick={() => setStage("ask")}
                className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-rose-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-rose-200 transition hover:-translate-y-0.5 hover:bg-rose-700 active:translate-y-0"
              >
                <span>Buka Undangan</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <p className="mt-4 text-[11px] text-stone-400">
                Dijamin 100% santai &amp; tanpa tekanan
              </p>
            </div>
          </section>
        )}

        {stage === "ask" && (
          <div className="animate-pop-in space-y-10">
            {/* Hero Intro Card */}
            <section className="relative overflow-hidden rounded-[2rem] border border-rose-200/80 bg-[#FFFDFB] p-7 shadow-[0_20px_50px_-20px_rgba(225,75,104,0.18)] sm:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                <Sparkles className="h-3.5 w-3.5" />
                Kulineran Gading Serpong
              </span>

              <h1 className="mt-4 font-serif text-4xl leading-[1.12] text-stone-900 sm:text-5xl">
                Hai {data.to}, kita{" "}
                <span className="italic text-rose-600">makan bareng</span> yuk?
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600">
                {data.note}
              </p>

              <div className="mt-5 font-hand text-2xl text-rose-600">
                — dari {data.from}
              </div>
            </section>

            {/* The Big Ask CTA Section right after opening invitation */}
            <section className="relative overflow-hidden rounded-[2rem] border border-rose-200 bg-gradient-to-b from-rose-50/90 to-[#FFFDFB] px-6 py-9 text-center shadow-sm sm:px-10">
              <h2 className="font-serif text-4xl text-stone-900 sm:text-5xl">
                Jadi, gimana{" "}
                <span className="italic text-rose-600">{data.to}</span>?
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">
                Kalau kamu klik <strong>Gas, Ayo Jalan!</strong>, habis ini kamu
                bisa langsung pilih tempat makan dan cara ketemuannya.
              </p>

              <div
                ref={dodgeContainerRef}
                onPointerMove={handleContainerPointerMove}
                className="relative mt-7 flex min-h-[140px] flex-wrap items-center justify-center gap-4 py-2"
              >
                <button
                  type="button"
                  onClick={handleSayYes}
                  style={{ transform: `scale(${yesScale})` }}
                  className="z-10 inline-flex items-center gap-2 rounded-full bg-rose-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-300/60 transition-all duration-200 hover:bg-rose-700"
                >
                  <span>Gas, Ayo Jalan!</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  ref={noButtonRef}
                  type="button"
                  onPointerDown={(e) => {
                    if (e.pointerType !== "mouse") {
                      triggerDodge(e.clientX, e.clientY);
                    }
                  }}
                  onClick={(e) => triggerDodge(e.clientX, e.clientY)}
                  style={{
                    transform: `translate(${dodgeOffset.x}px, ${dodgeOffset.y}px) scale(${noScale})`,
                    transition: "transform 80ms linear",
                  }}
                  className="inline-flex touch-manipulation items-center rounded-full border border-stone-200 bg-white px-5 py-3 text-xs font-semibold text-stone-600 shadow-xs hover:border-rose-200"
                >
                  {dodgeText}
                </button>
              </div>

              {dodgeCount >= 3 && (
                <p className="animate-pop-in mt-3 font-hand text-xl text-rose-600">
                  Hehe tombol sebelah kanan emang agak pemalu, klik yang pink
                  aja ya
                </p>
              )}
            </section>
          </div>
        )}

        {stage === "plan" && (
          <div className="animate-pop-in space-y-8">
            {/* Compact Top Banner + Live Polaroid Preview */}
            <section className="relative overflow-hidden rounded-[2rem] border border-rose-200/80 bg-[#FFFDFB] p-6 shadow-sm sm:p-8">
              <div className="grid items-center gap-6 md:grid-cols-[1.35fr_0.9fr]">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <Check className="h-3.5 w-3.5" />
                    Asyik, Deal!
                  </span>
                  <h1 className="mt-3 font-serif text-3xl leading-tight text-stone-900 sm:text-4xl">
                    Sekarang pilih detail jalan kita,{" "}
                    <span className="italic text-rose-600">{data.to}</span>
                  </h1>
                  <p className="mt-2 text-sm text-stone-600">
                    Tentukan tempat makan di Gading Serpong, mau dijemput motor
                    atau ketemuan di tempat, dan waktunya.
                  </p>
                </div>

                {/* Live Polaroid Summary Card */}
                <div className="mx-auto w-full max-w-[240px] rotate-1 rounded-2xl border border-stone-200/80 bg-white p-3 shadow-md">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-rose-50">
                    <SpotImage
                      src={resolvedSpotImage}
                      alt={resolvedSpotTitle}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-3 pt-6 pb-2.5 text-white">
                      <p className="truncate text-sm font-bold tracking-wide">
                        {resolvedSpotTitle}
                      </p>
                      <p className="text-[11px] text-rose-100">
                        {selectedMeetup.shortLabel} • {selectedTime.label}
                      </p>
                    </div>
                  </div>
                  <div className="pt-2.5 pb-0.5 text-center font-hand text-xl text-stone-700">
                    {data.from} + {data.to}
                  </div>
                </div>
              </div>
            </section>

            {/* Interactive Food Spot & Meetup Picker */}
            <section className="space-y-7 rounded-[2rem] border border-stone-200/80 bg-[#FFFDFB] p-6 shadow-sm sm:p-8">
              <div>
                <p className="text-xs font-bold tracking-wider text-rose-600 uppercase">
                  Langkah 1 • Pilihan Tempat Makan
                </p>
                <h2 className="mt-1 font-serif text-3xl text-stone-900">
                  Pilih tempat makan di Gading Serpong
                </h2>
              </div>

              {/* Photo-first 2x2 Grid */}
              <div className="grid grid-cols-2 gap-3.5">
                {FOOD_SPOTS.map((spot) => {
                  const isSelected = spot.id === selectedSpotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedSpotId(spot.id)}
                      className={`group relative overflow-hidden rounded-2xl border bg-white text-left transition ${
                        isSelected
                          ? "border-rose-500 ring-2 ring-rose-500 ring-offset-2 ring-offset-[#FFFDFB] shadow-md"
                          : "border-stone-200/90 hover:border-rose-300 hover:shadow-sm"
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                        <SpotImage
                          src={spot.image}
                          alt={spot.title}
                          className="transition-transform duration-300 group-hover:scale-105"
                        />
                        <span
                          className={`absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full border shadow-xs transition ${
                            isSelected
                              ? "border-rose-500 bg-rose-500 text-white"
                              : "border-white/80 bg-white/85 text-transparent"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <div className="px-3 py-2.5 sm:px-3.5 sm:py-3">
                        <h3 className="text-xs leading-snug font-bold tracking-wide text-stone-900 sm:text-sm">
                          {spot.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-stone-500">
                          {spot.area}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Pilihan Lainnya */}
              <div
                onClick={() => setSelectedSpotId("other")}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  isOtherSpot
                    ? "border-rose-500 bg-rose-50/70 ring-1 ring-rose-500"
                    : "border-dashed border-stone-300 bg-white hover:border-rose-300"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                      <UtensilsCrossed className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-stone-900">
                        Pilihan Lainnya
                      </p>
                      <p className="text-xs text-stone-500">
                        Punya tempat makan favorit lain? Tulis aja di sini
                      </p>
                    </div>
                  </div>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                      isOtherSpot
                        ? "border-rose-500 bg-rose-500 text-white"
                        : "border-stone-300 bg-white text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="mt-3">
                  <input
                    type="text"
                    maxLength={80}
                    value={customSpotName}
                    onFocus={() => setSelectedSpotId("other")}
                    onChange={(e) => {
                      setSelectedSpotId("other");
                      setCustomSpotName(e.target.value);
                    }}
                    placeholder="Tulis nama tempat makan pilihanmu..."
                    className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-base text-stone-900 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100 sm:text-sm"
                  />
                </div>
              </div>

              {/* Meetup Mode Picker: Dijemput Motor vs Ketemuan di Tempat */}
              <div className="pt-1">
                <div className="mb-3 flex items-center gap-2">
                  <Navigation className="h-4 w-4 text-rose-600" />
                  <h3 className="text-sm font-bold text-stone-900">
                    Langkah 2 • Mau dijemput (motor) atau ketemuan di tempat?
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {MEETUP_OPTIONS.map((option) => {
                    const active = option.id === selectedMeetupId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedMeetupId(option.id)}
                        className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                          active
                            ? "border-rose-500 bg-rose-50/90 text-rose-950 shadow-xs ring-1 ring-rose-500"
                            : "border-stone-200 bg-white text-stone-700 hover:border-rose-200"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-stone-900">
                            {option.id === "jemput-motor" ? (
                              <Navigation className="h-4 w-4 text-rose-600" />
                            ) : (
                              <MapPin className="h-4 w-4 text-rose-600" />
                            )}
                            {option.label}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              active
                                ? "bg-rose-600 text-white"
                                : "bg-stone-100 text-stone-600"
                            }`}
                          >
                            {option.badge}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-stone-600">
                          {option.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Picker */}
              <div className="pt-1">
                <div className="mb-3 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-rose-600" />
                  <h3 className="text-sm font-bold text-stone-900">
                    Langkah 3 • Kapan bisanya?
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {TIME_SLOTS.map((slot) => {
                    const active = slot.id === selectedTimeId;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedTimeId(slot.id)}
                        className={`rounded-xl border px-3.5 py-3 text-left transition ${
                          active
                            ? "border-rose-500 bg-rose-50/90 text-rose-900 shadow-xs"
                            : "border-stone-200 bg-white text-stone-700 hover:border-rose-200"
                        }`}
                      >
                        <p className="text-xs font-bold">{slot.label}</p>
                        <p className="mt-0.5 text-[11px] text-stone-500">
                          {slot.sublabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Request Note */}
              <div>
                <label
                  htmlFor="custom-note"
                  className="mb-1.5 block text-xs font-bold text-stone-800"
                >
                  Catatan tambahan{" "}
                  <span className="font-normal text-stone-400">(opsional)</span>
                </label>
                <input
                  id="custom-note"
                  type="text"
                  maxLength={120}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Misal: jam 5 sore ya, atau titik jemputnya di..."
                  className="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-base text-stone-900 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100 sm:text-sm"
                />
              </div>

              {/* Finalize Plan CTA */}
              <div className="flex flex-col items-center justify-between gap-4 border-t border-stone-100 pt-5 sm:flex-row">
                <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs text-stone-600">
                  <span>Ringkasan:</span>
                  <strong className="text-rose-600">{resolvedSpotTitle}</strong>
                  <span>•</span>
                  <span>{selectedMeetup.shortLabel}</span>
                  <span>•</span>
                  <span>{selectedTime.label}</span>
                </p>

                <button
                  type="button"
                  onClick={handleConfirmPlan}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose-600 px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-rose-200 transition hover:bg-rose-700 sm:w-auto"
                >
                  <span>Lanjut ke Tiket &amp; Kirim WA</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </section>
          </div>
        )}

        {stage === "accepted" && (
          <DatePassTicket
            to={data.to}
            from={data.from}
            spotTitle={resolvedSpotTitle}
            meetup={selectedMeetup}
            time={selectedTime}
            customNote={customNote}
            onEditChoice={() => setStage("plan")}
          />
        )}
      </main>
    </div>
  );
}
