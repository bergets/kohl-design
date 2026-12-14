import { Caveat, DM_Sans } from "next/font/google";
import localFont from "next/font/local";

export const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-dm-sans",
});

export const cooper = localFont({
    src: "./fonts/Cooper-Regular.otf",
    variable: "--font-cooper",
    weight: "400",
});

export const handwriting = Caveat({
    subsets: ["latin"],
    weight: ["500"],
    variable: "--font-handwriting",
});
