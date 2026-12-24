import { notFound } from "next/navigation";
import DesignCaseClient from "@/app/designs/[slug]/DesignCaseClient";
import { logoItems } from "@/lib/logo-items";
import { logoImages } from "@/lib/logo-showcase";

/* /logos/[slug] — one full page per logo & brand identity project. */
export function generateStaticParams() {
  return logoItems.map((item) => ({ slug: item.id }));
}

export default async function LogoCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = logoItems.findIndex((item) => item.id === slug);
  if (index === -1) notFound();
  const item = logoItems[index];
  const next = logoItems[(index + 1) % logoItems.length];
  return (
    <DesignCaseClient
      item={item}
      next={next}
      number={index + 1}
      images={logoImages}
      galleries={{}}
      backLabel="All Logos"
      eyebrowLabel="Logo"
      nextLabel="Next Logo"
      nextHrefPrefix="/logos"
    />
  );
}
