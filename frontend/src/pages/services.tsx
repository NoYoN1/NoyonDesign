// pages/services.tsx
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Layout from "@/components/Layout";
import { CtaBand, PageHero } from "@/components/Section";
import { cn } from "@/lib/utils";
import { services } from "@/lib/site";

export default function Services() {
  return (
    <Layout title="Үйлчилгээ" description="Брэндийн дизайн, өргөн форматын хэвлэл, гэрэлт 3D хаяг, жааз, модон сийлбэр, лазер зүсэлт.">
      <PageHero eyebrow="Үйлчилгээ" title="Цогц" accent="шийдлүүд">
        Санаа, дизайнаас эхлээд үйлдвэрлэл, угсралт хүртэл — брэндийн тань бүх хэрэгцээг нэг дороос
        шийдвэрлэнэ.
      </PageHero>

      <section className="pb-8">
        <div className="container">
          {/* Quick jump */}
          <nav aria-label="Үйлчилгээний жагсаалт" className="mb-16 flex flex-wrap justify-center gap-2">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300 transition hover:border-brand-pink/60 hover:text-white"
              >
                {s.name}
              </a>
            ))}
          </nav>

          <div className="space-y-8 md:space-y-12">
            {services.map((service, i) => (
              <motion.article
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="card grid scroll-mt-28 overflow-hidden md:grid-cols-2"
              >
                <div className={cn("relative min-h-[260px] overflow-hidden", i % 2 === 1 && "md:order-2")}>
                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12">
                  <span className="font-display text-sm font-bold text-brand-pink">0{i + 1}</span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">{service.name}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-gray-400">{service.short}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-gray-200">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-gradient">
                          <Check className="h-3 w-3 text-white" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
