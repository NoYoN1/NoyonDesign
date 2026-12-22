// components/Section.tsx — shared page hero, section heading and call-to-action band
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { site, telHref } from "@/lib/site";
import { Button } from "./ui/button";

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/** Soft brand-colored glows used behind hero areas. */
export function Glow({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-pink/20 blur-[120px]" />
      <div className="absolute -right-40 top-20 h-[26rem] w-[26rem] rounded-full bg-brand-blue/25 blur-[120px]" />
      <div className="grid-bg absolute inset-0" />
    </div>
  );
}

export function PageHero({ eyebrow, title, accent, children }: {
  eyebrow: string;
  title: string;
  accent?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
      <Glow />
      <motion.div initial="hidden" animate="visible" variants={stagger} className="container relative text-center">
        <motion.span variants={fadeUp} className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-pink" />
          {eyebrow}
        </motion.span>
        <motion.h1
          variants={fadeUp}
          className="mx-auto mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          {title} {accent && <span className="text-gradient">{accent}</span>}
        </motion.h1>
        {children && (
          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
            {children}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, accent, children, align = "center", className }: {
  eyebrow?: string;
  title: string;
  accent?: string;
  children?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger}
      className={cn("mb-12 md:mb-16", align === "center" && "mx-auto max-w-3xl text-center", className)}
    >
      {eyebrow && (
        <motion.p variants={fadeUp} className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-pink">
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        className="font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl"
      >
        {title} {accent && <span className="text-gradient">{accent}</span>}
      </motion.h2>
      {children && (
        <motion.p variants={fadeUp} className="mt-4 text-lg leading-relaxed text-gray-400">
          {children}
        </motion.p>
      )}
    </motion.div>
  );
}

export function CtaBand() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-brand-gradient p-10 text-center md:p-16"
        >
          <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight text-white md:text-5xl">
              Дараагийн төслөө бидэнтэй бүтээе
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
              Төслийн санаагаа хуваалцаж, үнийн санал болон мэргэжлийн зөвлөгөө аваарай.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild variant="light" size="lg">
                <a href={telHref(site.phones[0])}>
                  <Phone className="h-5 w-5" /> {site.phones[0]}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">
                  Төсөл эхлүүлэх <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
