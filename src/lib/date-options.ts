export interface FoodSpot {
  id: string;
  title: string;
  area: string;
  image?: string;
}

export interface MeetupOption {
  id: "jemput-motor" | "ketemu-di-tempat";
  label: string;
  shortLabel: string;
  badge: string;
  description: string;
}

export interface TimeSlot {
  id: string;
  label: string;
  sublabel: string;
}

export interface InvitationData {
  to: string;
  from: string;
  note: string;
  wa: string;
}

export const REQUIRED_WA_DISPLAY = "082148973607";
export const REQUIRED_WA_E164 = "6282148973607";

export const DEFAULT_INVITATION: InvitationData = {
  to: "Vaness",
  from: "Raymond",
  note: "Sudah lama pengen ngobrol lebih lama tanpa ketahan layar HP. Kali ini kita makan bareng di Gading Serpong, yuk?",
  wa: REQUIRED_WA_DISPLAY,
};

export const FOOD_SPOTS: FoodSpot[] = [
  {
    id: "bakbi",
    title: "BAKBI",
    area: "Gading Serpong",
    image:
      "https://lh3.googleusercontent.com/grass-cs/AABkmLeZzlJ0oz7ar5-lRYzG4sIXhYjv9pBbCZt6b-vXU2x28Tmkn_cFoYATsiHPiOzwtJGIjOqumKua7ZNvTrCCgmNVEV5MrpWmMEnU5DgBj7uIEs-MKGtU6GaylwrKE16QT0O4DfLwElg77MMN=w289-h312-n-k-no",
  },
  {
    id: "pat-ship-jit",
    title: "PAT SHIP JIT",
    area: "Gading Serpong",
    image:
      "https://lh3.googleusercontent.com/grass-cs/AABkmLfjulndrQYmyAqpv-lqgi9DJgWunHJwggyIGKSi7zXyEB1Pd1j0rpHlB7i8zsvcTXefWw8AGL5jVpwR1i0nn6YWM1PhVQUtB0p7ub70cXn3sMgk67b-BeolUuvS_U4mAyyR58E8iNOlOVnX=w289-h312-n-k-no",
  },
  {
    id: "hong-tang",
    title: "HONG TANG",
    area: "Gading Serpong",
    image:
      "https://lh3.googleusercontent.com/grass-cs/AABkmLe0nxtwqFAhFrnSDLvlAjwfSfXJrzOT5Y_GKOze8_Xgv5FDOUzFcsA21ZnE9KF7YbjB4LLZAFRoSPbLcBzabzHNAnrTxqma8lKpe8WmgKWLWJ-s1QgF4uriWaPC9yy-JemJwa6DGp7MfIw=w408-h725-k-no",
  },
  {
    id: "kami-grill-shabu",
    title: "KAMI GRILL & SHABU",
    area: "Gading Serpong",
    image:
      "https://lh3.googleusercontent.com/grass-cs/AABkmLfsIdOYnC3FKu_FpBUcTNH7NuSU2oACnrY_Z9ksk_P_dzt9jAhVleuzkkDYuPd4fOzGfxbACJQq7YubzIOkq16AIDDQQmRrY9EVs7Ixyew-dnW0CFQ-VQhLGEo9fRhgcysIa1nu=w408-h807-k-no",
  },
];

export const MEETUP_OPTIONS: MeetupOption[] = [
  {
    id: "jemput-motor",
    label: "Dijemput (Naik Motor)",
    shortLabel: "Dijemput Motor",
    badge: "Tinggal siap-siap",
    description:
      "Aku jemput ke tempatmu pakai motor, helm bersih & pulang pasti aku antar sampai aman.",
  },
  {
    id: "ketemu-di-tempat",
    label: "Ketemuan di Tempat",
    shortLabel: "Ketemu di Lokasi",
    badge: "Lebih fleksibel",
    description:
      "Kita ketemuan langsung di tempat makan Gading Serpong yang kamu pilih.",
  },
];

export const TIME_SLOTS: TimeSlot[] = [
  { id: "sabtu-sore", label: "Sabtu Sore / Malam", sublabel: "17.00 – selesai" },
  { id: "minggu-santai", label: "Minggu Santai", sublabel: "16.00 – selesai" },
  { id: "jumat-malam", label: "Jumat Malam", sublabel: "19.00 – selesai" },
  { id: "fleksibel", label: "Jadwal Kamu Aja", sublabel: "Aku ngikut!" },
];

export const DODGE_MESSAGES: string[] = [
  "Mikir dulu deh",
  "Yakin nih?",
  "Nanti nyesel lho...",
  "Masa kulineran enak ditolak?",
  "Klik yang sebelah aja yuk",
  "Tombol ini udah pasrah",
];

export function buildConfirmationMessage(params: {
  to: string;
  from: string;
  spotTitle: string;
  meetup: MeetupOption;
  time: TimeSlot;
  customNote: string;
}): string {
  const { to, from, spotTitle, meetup, time, customNote } = params;
  const notePart = customNote.trim()
    ? `\n- Catatan kecil: "${customNote.trim()}"`
    : "";

  return `Hai ${from}! Aku (${to}) udah buka undangannya nih.\n\nAku mau jalan & makan bareng! Pilihanku:\n- Tempat Makan: ${spotTitle} (Gading Serpong)\n- Cara Ketemuan: ${meetup.label}\n- Waktu: ${time.label} (${time.sublabel})${notePart}\n\nKabarin ya kalau udah siap!`;
}

export function buildShareableUrl(origin: string, data: InvitationData): string {
  const search = new URLSearchParams();
  if (data.to.trim() && data.to.trim() !== DEFAULT_INVITATION.to) {
    search.set("to", data.to.trim());
  }
  if (data.from.trim() && data.from.trim() !== DEFAULT_INVITATION.from) {
    search.set("from", data.from.trim());
  }
  if (data.note.trim() && data.note.trim() !== DEFAULT_INVITATION.note) {
    search.set("note", data.note.trim());
  }
  const qs = search.toString();
  return qs ? `${origin}/?${qs}` : origin;
}
