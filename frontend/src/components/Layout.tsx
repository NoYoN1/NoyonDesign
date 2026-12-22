// components/Layout.tsx
import Head from "next/head";
import Header from "./Header";
import Footer from "./Footer";

type LayoutProps = {
  children: React.ReactNode;
  /** Page title; the site name is appended. */
  title?: string;
  description?: string;
};

export default function Layout({ children, title, description }: LayoutProps) {
  const fullTitle = title ? `${title} | Ноён Дизайн` : "Ноён Дизайн — Дизайн, хэвлэл, гэрэлт хаяг";
  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        {description && <meta name="description" content={description} />}
        <meta property="og:title" content={fullTitle} />
      </Head>
      <div className="flex min-h-screen flex-col bg-ink-950">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950"
        >
          Үндсэн агуулга руу шилжих
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
