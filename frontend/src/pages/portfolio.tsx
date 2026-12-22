// pages/portfolio.tsx
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Layout from "@/components/Layout";
import { CtaBand, PageHero } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type WorkCategory, workCategories, works } from "@/lib/site";

const PAGE_SIZE = 18;

export default function Portfolio() {
  const [filter, setFilter] = useState<WorkCategory | "all">("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [order, setOrder] = useState(works);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Shuffle once on the client (after hydration) so the order is stable while browsing.
  useEffect(() => {
    setOrder([...works].sort(() => Math.random() - 0.5));
  }, []);

  const filtered = useMemo(
    () => (filter === "all" ? order : order.filter((w) => w.category === filter)),
    [order, filter]
  );
  const shown = filtered.slice(0, visible);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + filtered.length) % filtered.length)),
    [filtered.length]
  );

  // Keyboard navigation + scroll lock while the lightbox is open
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, step]);

  const current = openIndex !== null ? filtered[openIndex] : null;

  return (
    <Layout title="Бүтээлүүд" description="Ноён Дизайны хэрэгжүүлсэн гэрэлт хаяг, хэвлэл, шагнал, жааз, лазер зүсэлтийн төслүүд.">
      <PageHero eyebrow="Бүтээлүүд" title="Хийсэн" accent="ажлуудаас">
        Бидний хийсэн ажлуудаас санамсаргүй байдлаар сонгон оруулсан бүтээлүүд. Хуудсыг шинэчлэх бүрт дараалал
        өөрчлөгдөнө.
      </PageHero>

      <section className="pb-8">
        <div className="container">
          <div role="tablist" aria-label="Ангилал" className="mb-10 flex flex-wrap justify-center gap-2">
            {workCategories.map((c) => {
              const count = c.id === "all" ? works.length : works.filter((w) => w.category === c.id).length;
              const active = filter === c.id;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(c.id);
                    setVisible(PAGE_SIZE);
                  }}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition",
                    active
                      ? "border-transparent bg-brand-gradient text-white shadow-lg shadow-brand-pink/20"
                      : "border-white/10 bg-white/[0.03] text-gray-300 hover:border-white/25 hover:text-white"
                  )}
                >
                  {c.name} <span className={active ? "text-white/70" : "text-gray-500"}>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {shown.map((work, index) => (
                <button
                  key={work.id}
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Бүтээл ${work.id}-г томоор харах`}
                  className="group relative block aspect-square w-full overflow-hidden rounded-2xl bg-ink-800"
                >
                  <img
                    src={work.src}
                    alt={`Ноён Дизайн — бүтээл ${work.id}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-ink-950/70 via-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur">
                      <Expand className="h-4 w-4" />
                    </span>
                  </span>
                </button>
              ))}
          </div>

          {visible < filtered.length && (
            <div className="mt-10 text-center">
              <Button variant="outline" size="lg" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                Цааш үзэх ({filtered.length - visible})
              </Button>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Бүтээл томоор харах"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-950/95 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.src}
                alt={`Ноён Дизайн — бүтээл ${current.id}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
              />
            </AnimatePresence>

            <button
              onClick={close}
              aria-label="Хаах"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            {[
              { dir: -1 as const, label: "Өмнөх", Icon: ChevronLeft, pos: "left-3 md:left-6" },
              { dir: 1 as const, label: "Дараах", Icon: ChevronRight, pos: "right-3 md:right-6" },
            ].map(({ dir, label, Icon, pos }) => (
              <button
                key={label}
                aria-label={label}
                onClick={(e) => {
                  e.stopPropagation();
                  step(dir);
                }}
                className={cn(
                  "absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20",
                  pos
                )}
              >
                <Icon className="h-6 w-6" />
              </button>
            ))}
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-gray-200">
              {(openIndex ?? 0) + 1} / {filtered.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand />
    </Layout>
  );
}
