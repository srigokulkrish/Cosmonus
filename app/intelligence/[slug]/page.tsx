import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AreaPage } from "@/components/research/AreaPage";
import { areaPath, areas, getArea } from "@/content/areas";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => areas.filter((a) => a.section === "intelligence").map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArea("intelligence", (await params).slug);
  return a ? pageMetadata({ title: a.metaTitle ?? a.title, description: a.metaDescription, path: areaPath(a) }) : {};
}

export default async function Page({ params }: Props) {
  const a = getArea("intelligence", (await params).slug);
  if (!a) notFound();
  return <AreaPage area={a} />;
}
