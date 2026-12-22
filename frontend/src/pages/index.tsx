// pages/index.tsx
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Frame, Lightbulb, PenTool, Printer, Scissors, TreePine } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { CtaBand, fadeUp, Glow, SectionHeading, stagger } from "@/components/Section";
import { featuredWorks, services } from "@/lib/site";

const serviceIcons: Record<string, React.ReactNode> = {
  hevlel: <Printer className="h-6 w-6" />,
  hayag: <Lightbulb className="h-6 w-6" />,
  jaaz: <Frame className="h-6 w-6" />,
  siilber: <TreePine className="h-6 w-6" />,
  laser: <Scissors className="h-6 w-6" />,
};

const stats = [
  { value: "2010", label: "оноос хойш" },
  { value: "10+", label: "жилийн туршлага" },
  { value: "5", label: "үйлчилгээний чиглэл" },
];

const steps = [
  {
    title: "Захиалга ба зөвлөгөө",
    text: "Төслийн зорилго, зорилтот хэрэглэгч, төсөв, хугацааг тодорхойлж, шийдлийн чиглэлийг гаргана.",
  },
  {
    title: "Санаа ба дизайн",
    text: "Эскиз, 3D дүрслэлээр санааг тодорхой харагдуулж, таны санал хүсэлтээр баталгаажуулна.",
  },
  {
    title: "Үйлдвэрлэл",
    text: "Материал, технологийг зөв сонгож, орчин үеийн тоног төхөөрөмжөөр чанарын хяналттай үйлдвэрлэнэ.",
  },
  {
    title: "Угсралт ба хүлээлгэн өгөх",
    text: "Бүтээлийг газар дээр нь суурилуулж, эцсийн үр дүнг хамтдаа шалган хүлээлгэн өгнө.",
  },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
        <Glow />
        <div className="container relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="eyebrow">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-pink" />
              Дизайн · Хэвлэл · Гэрэлт хаяг
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl"
            >
              Өнгө дизайн <span className="text-gradient">өөдрөг амьралыг тань</span> гэрэлтүүлэг
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
              Брэндийн дизайн, өргөн форматын хэвлэл, гэрэлт 3D хаяг, модон сийлбэр, лазер зүсэлт — бид таны
              санааг анхны эскизээс эцсийн бүтээл хүртэл нэг цэгээс хэрэгжүүлнэ.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/portfolio">
                  Бүтээлүүдийг үзэх
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Төсөл эхлүүлэх</Link>
              </Button>
            </motion.div>
            <motion.dl variants={fadeUp} className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl font-bold text-white sm:text-3xl">{s.value}</dd>
                  <dd className="mt-1 text-xs text-gray-500 sm:text-sm">{s.label}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-brand-gradient opacity-30 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl">
              <img
                src="/images/noyondesign.png"
                alt="Ноён Дизайн — 3D гэрэлтдэг хаяг"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="card absolute -bottom-6 -left-4 hidden items-center gap-3 p-3 pr-5 shadow-2xl backdrop-blur-xl sm:flex">
              <img src="/images/work26.jpg" alt="" className="h-12 w-12 rounded-xl object-cover" />
              <div>
                <p className="text-sm font-semibold text-white">Гэрэлт хаяг</p>
                <p className="text-xs text-gray-400">Захиалгат дизайнаар</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="Үйлчилгээ" title="Брэндийн тань" accent="цогц шийдэл">
            Санаа, дизайнаас үйлдвэрлэл, угсралт хүртэлх бүх шатыг нэг багаар
          </SectionHeading>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6"
          >
            {services.map((service, i) => (
              <motion.div key={service.id} variants={fadeUp} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <Link
                  href={`/services#${service.id}`}
                  className="card group relative flex h-full flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-white/20"
                >
                  <div
                    aria-hidden
                    className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-gradient opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
                  />
                  <div className="mb-6 flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-white shadow-lg shadow-brand-pink/20">
                      {serviceIcons[service.id] ?? <PenTool className="h-6 w-6" />}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-gray-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{service.name}</h3>
                  <p className="mt-2 leading-relaxed text-gray-400">{service.short}</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured works */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading align="left" eyebrow="Бүтээлүүд" title="Хийсэн" accent="ажлуудаас" className="mb-0 md:mb-0" />
            <Button asChild variant="outline">
              <Link href="/portfolio">
                Бүх бүтээл <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4"
          >
            {featuredWorks.map((work, i) => (
              <motion.div
                key={work.id}
                variants={fadeUp}
                className={i === 0 ? "col-span-2 row-span-2" : i === 7 ? "col-span-2" : ""}
              >
                <Link href="/portfolio" className="group relative block h-full overflow-hidden rounded-2xl bg-ink-800">
                  <img
                    src={work.src}
                    alt={`Ноён Дизайн — бүтээл ${work.id}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="Ажлын үе шат" title="Санаанаас" accent="бодит бүтээл хүртэл" />
          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((step, i) => (
              <motion.li key={step.title} variants={fadeUp} className="card relative p-7">
                <span className="font-display text-5xl font-bold text-white/[0.06]">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{step.text}</p>
                <span className="absolute left-7 top-0 h-px w-12 bg-brand-gradient" aria-hidden />
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
