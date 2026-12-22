import { notFound } from "next/navigation";
import DesignCaseClient from "./DesignCaseClient";
import { designItems } from "@/lib/design-items";

/* /designs/[slug] — one full page per graphic-design showcase item. */
export function generateStaticParams() {
  return designItems.map((item) => ({ slug: item.id }));
}

export default async function DesignCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = designItems.findIndex((item) => item.id === slug);
  if (index === -1) notFound();
  const item = designItems[index];
  const next = designItems[(index + 1) % designItems.length];
  return <DesignCaseClient item={item} next={next} number={index + 1} />;
}
