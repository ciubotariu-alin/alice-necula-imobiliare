import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HoodGuide from "@/components/HoodGuide";
import { guides } from "@/data/guides";

// Bucureștii Noi are pagina ei, în ../bucurestii-noi. Celelalte zone folosesc același șablon.
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = await find(params);
  return {
    title: `${g.name}: ghidul zonei, prețuri și transport`,
    description: g.description,
    alternates: { canonical: `/cartiere/${g.slug}` },
  };
}

export default async function Page({ params }: Props) {
  return <HoodGuide guide={await find(params)} />;
}
