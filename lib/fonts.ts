import localFont from "next/font/local";

// Las fuentes viven en el proyecto para que el build no dependa de Google Fonts.
// Son archivos variables (un solo .woff2 cubre todo el rango de pesos), subconjunto latin.
// Sora: títulos. Manrope: textos e interfaz.
const sora = localFont({
  src: "./fonts-files/sora.woff2",
  variable: "--font-sora",
  weight: "500 800",
});

const manrope = localFont({
  src: "./fonts-files/manrope.woff2",
  variable: "--font-manrope",
  weight: "400 800",
});

const jetbrains = localFont({
  src: "./fonts-files/jetbrains-mono.woff2",
  variable: "--font-jetbrains",
  weight: "500",
});

export const fontVariables = `${sora.variable} ${manrope.variable} ${jetbrains.variable}`;
