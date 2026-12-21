import { Instrument_Serif, TASA_Orbiter } from "next/font/google";

export const tasaOrbiter = TASA_Orbiter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-tasa",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
