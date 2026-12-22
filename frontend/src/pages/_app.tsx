// pages/_app.tsx
import Head from "next/head";
import type { AppProps } from "next/app";
import { Montserrat_Alternates, Onest } from "next/font/google";
import "../styles/globals.css";

// cyrillic-ext is needed for the Mongolian letters Ө and Ү.
const sans = Onest({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-sans", display: "swap" });
const display = Montserrat_Alternates({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Ноён Дизайн — брэндийн дизайн, өргөн форматын хэвлэл, гэрэлт 3D хаяг, модон сийлбэр, лазер зүсэлтийн үйлчилгээ. Өмнөговь, Даланзадгад." />
        <meta name="theme-color" content="#07080C" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={`${sans.variable} ${display.variable} font-sans`}>
        <Component {...pageProps} />
      </div>
    </>
  );
}

export default MyApp;
