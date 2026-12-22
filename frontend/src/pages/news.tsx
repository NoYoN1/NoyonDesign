// pages/news.tsx
import Link from "next/link";
import Layout from "@/components/Layout";
import { PageHero } from "@/components/Section";
import { Button } from "@/components/ui/button";

export default function News() {
  return (
    <Layout title="Мэдээ">
      <PageHero eyebrow="Мэдээ" title="Удахгүй" accent="нэмэгдэнэ">
        Шинэ төслүүд, үйлдвэрлэлийн технологи болон салбарын мэдээллийг удахгүй хүргэнэ.
      </PageHero>
      <div className="pb-24 text-center">
        <Button asChild variant="outline">
          <Link href="/portfolio">Бүтээлүүд үзэх</Link>
        </Button>
      </div>
    </Layout>
  );
}
