import type { Metadata } from "next";
import { Caveat, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "Ada Undangan Kecil Buat Vaness | Jalan Bareng Yuk",
  description:
    "Undangan santai buat ngajak Vaness jalan dan makan bareng di Gading Serpong.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${instrument.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-rose-200 selection:text-rose-950">
        {children}
      </body>
    </html>
  );
}
