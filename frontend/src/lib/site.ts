// lib/site.ts — single source for contact info, navigation and services
export const site = {
  name: "Ноён Дизайн",
  phones: ["+976 8981-9988", "+976 9102-0302"],
  email: "bg_0830@yahoo.com",
  address: "Өмнөговь, Даланзадгад, EGG tower 1 давхар",
  facebook: "https://www.facebook.com/noyonungu",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2978.1455071225124!2d104.429529!3d43.5717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3627048af79a4025%3A0xeae859d245681e2c!2sNoyon%20Design%20Khevlel%20Khayag%20Reklam!5e0!3m2!1sen!2smn!4v1717071234567",
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const navLinks = [
  { path: "/", name: "Нүүр" },
  { path: "/about", name: "Бидний тухай" },
  { path: "/services", name: "Үйлчилгээ" },
  { path: "/portfolio", name: "Бүтээлүүд" },
  { path: "/contact", name: "Холбоо барих" },
];

export type Service = {
  id: string;
  name: string;
  short: string;
  items: string[];
  image: string;
};

export const services: Service[] = [
  {
    id: "hevlel",
    name: "Хэвлэл ба брэнд материал",
    short:
      "Өргөн форматын хэвлэлээс нэрийн хуудас хүртэл брэндийн өнгө, загварыг нэг мөр хадгалсан өндөр чанартай хэвлэл.",
    items: ["Өргөн форматын хэвлэл, баннер", "Наалт, стикер", "Даавуун хэвлэл", "Нэрийн хуудас, каталог, брошур"],
    image: "/images/work24.jpg",
  },
  {
    id: "hayag",
    name: "Гэрэлт ба 3D хаяг",
    short: "Барилгын гадна болон дотор талд зориулсан LED гэрэлтүүлэгтэй хаяг, эзэлхүүнт үсэг, чиглүүлэх самбарын цогц шийдэл.",
    items: ["LED гэрэлтүүлэгтэй хаяг", "3D эзэлхүүнт үсэг, лого", "Дотор самбар, чиглүүлэх тэмдэг", "Угсралт, суурилуулалт"],
    image: "/images/work43.jpg",
  },
  {
    id: "jaaz",
    name: "Жааз ба хүрээ",
    short: "Батламж, өргөмжлөл, уран зураг, гэрэл зургийн үнэ цэнийг тодотгох олон загвар, материал, өнгөний сонголт.",
    items: ["Батламж, өргөмжлөлийн жааз", "Уран зураг, гэрэл зургийн хүрээ", "Загвар, материалын өргөн сонголт"],
    image: "/images/work28.jpg",
  },
  {
    id: "siilber",
    name: "Модон сийлбэр",
    short: "Үндэсний хээ угалз, лого, бичвэрийг модон гадаргуу дээр нарийн гүйцэтгэлээр буулгасан бүтээл.",
    items: ["Үндэсний хээ угалзтай сийлбэр", "Байгууллагын бэлэг дурсгал", "Дотор засалын модон чимэглэл"],
    image: "/images/work44.jpg",
  },
  {
    id: "laser",
    name: "Лазер зүсэлт ба сийлбэр",
    short: "Акрил, мод зэрэг материалыг өндөр нарийвчлалтай зүсэж, шагнал, самбар, чимэглэл болгон бүтээнэ.",
    items: ["Акрил ба модон зүсэлт", "Давхарласан 3D лазер самбар", "Шагнал, цом, медалийн дизайн"],
    image: "/images/work63.jpg",
  },
];

export type WorkCategory = "hayag" | "shagnal" | "hevlel" | "jaaz" | "laser";

export const workCategories: { id: WorkCategory | "all"; name: string }[] = [
  { id: "all", name: "Бүгд" },
  { id: "hayag", name: "Хаяг" },
  { id: "hevlel", name: "Хэвлэл" },
  { id: "shagnal", name: "Шагнал" },
  { id: "jaaz", name: "Жааз" },
  { id: "laser", name: "Мод ба лазер" },
];

const categoryOf: Record<WorkCategory, number[]> = {
  hayag: [2, 9, 13, 16, 25, 26, 29, 31, 32, 35, 37, 43, 54, 59, 61, 65, 68, 69],
  shagnal: [1, 5, 7, 20, 36, 38, 48, 51, 58, 62],
  hevlel: [6, 8, 10, 11, 15, 18, 21, 23, 24, 30, 33, 34, 39, 41, 42, 45, 50, 52, 53, 55, 57, 67],
  jaaz: [4, 12, 19, 22, 27, 28, 46, 60, 64],
  laser: [3, 14, 17, 40, 44, 47, 49, 56, 63, 66, 70, 71],
};

export type Work = { id: number; src: string; category: WorkCategory };

export const works: Work[] = Array.from({ length: 71 }, (_, i) => {
  const id = i + 1;
  const category =
    (Object.keys(categoryOf) as WorkCategory[]).find((c) => categoryOf[c].includes(id)) ?? "hevlel";
  return { id, src: `/images/work${id}.jpg`, category };
});

export const featuredWorks = [26, 44, 65, 20, 29, 60, 37, 63].map((id) => works[id - 1]);
