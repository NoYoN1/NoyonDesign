// pages/about.tsx
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Clock, Lightbulb, Users } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { CtaBand, fadeUp, PageHero, SectionHeading, stagger } from "@/components/Section";

const values = [
  {
    icon: <Award className="h-6 w-6" />,
    title: "Салбарын туршлага",
    description: "Хэвлэл, хаяг, рекламын салбарт 10 гаруй жил тасралтгүй ажилласан туршлага.",
  },
  {
    icon: <Lightbulb className="h-6 w-6" />,
    title: "Бүтээлч шийдэл",
    description: "Брэндийн өвөрмөц байдлыг тодотгох, чиг хандлагад нийцсэн дизайн шийдэл.",
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Мэргэжлийн баг",
    description: "Дизайнаас үйлдвэрлэл, угсралт хүртэлх бүх шатыг хариуцах туршлагатай мэргэжилтнүүд.",
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Хугацааны баталгаа",
    description: "Тохиролцсон хугацаандаа чанарын хяналттайгаар хүлээлгэн өгнө.",
  },
];

export default function About() {
  return (
    <Layout title="Бидний тухай" description="Ноён Дизайн — 2010 оноос хойш дизайн, хэвлэл, гэрэлт хаягийн чиглэлээр ажиллаж буй мэргэжлийн баг.">
      <PageHero eyebrow="Бидний тухай" title="Брэндийг тань" accent="гэрэлтүүлэх баг">
        Ноён Дизайн нь 2010 оноос хойш графикийн дизайн, хэвлэл, гэрэлт хаягийн чиглэлээр үйл ажиллагаа
        явуулж буй бүтээлч баг юм.
      </PageHero>

      <section className="py-16 md:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img src="/images/work68.jpg" alt="Өмнөговь аймгийн 3D хаяг" className="aspect-[3/4] w-full rounded-2xl object-cover" />
              <div className="space-y-4 pt-10">
                <img src="/images/work44.jpg" alt="Модон сийлбэр" className="aspect-square w-full rounded-2xl object-cover" />
                <img src="/images/work20.jpg" alt="Шагнал, цом" className="aspect-square w-full rounded-2xl object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-brand-gradient px-6 py-4 shadow-2xl shadow-brand-pink/30">
              <p className="font-display text-3xl font-bold text-white">2010</p>
              <p className="text-sm text-white/80">оноос хойш</p>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.p variants={fadeUp} className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-pink">
              Бидний түүх
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-3xl font-bold leading-tight text-white md:text-4xl">
              Түүх ба <span className="text-gradient">үнэт зүйлс</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-gray-400">
              2010 оноос хойш бид олон зуун байгууллага, хувь хүний брэндийг дизайн, хэвлэл, хаягаар илэрхийлж, итгэлийг
              нь хүлээсээр ирсэн. Бидний зорилго бол гоо зүй, чанар, үйлдвэрлэлийн нарийвчлалыг нэгтгэсэн
              шийдлээр үйлчлүүлэгчийнхээ брэндийн үнэ цэнийг өсгөх явдал юм.
            </motion.p>
            <motion.p variants={fadeUp} className="mt-4 text-lg leading-relaxed text-gray-400">
              Манай баг салбартаа туршлагатай дизайнер, үйлдвэрлэлийн мэргэжилтнүүдээс бүрдэх бөгөөд бүтээл
              бүрт бүтээлч сэтгэлгээ, техникийн нарийвчлалыг хослуулдаг.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8">
              <Button asChild size="lg">
                <Link href="/contact">
                  Төсөл эхлүүлэх <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          <SectionHeading eyebrow="Яагаад Ноён Дизайн" title="Бидний" accent="давуу тал" />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="card p-7 transition duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-white">{v.icon}</span>
                <h3 className="mt-6 text-lg font-bold text-white">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
}
