import localFont from "next/font/local";

export const iranyekanRegular = localFont({
  src: "../../public/fonts/iranyekan/BYekan+.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-iranyekan-regular",
});

export const iranyekanBold = localFont({
  src: "../../public/fonts/iranyekan/BYekan+ Bold.ttf",
  weight: "700",
  style: "normal",
  variable: "--font-iranyekan-bold",
});

export const iranSans = localFont({
  src: "../../public/fonts/iransans/Iranian Sans.ttf",
  variable: "--font-iransans",
});
