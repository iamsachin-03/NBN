import { notFound } from "next/navigation";
import { ART_FORMS, getArtForm } from "@/data/culture-atlas";
import { ArtFormView } from "@/components/culture/ArtFormView";

export function generateStaticParams() {
  return ART_FORMS.map((a) => ({ form: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ form: string }> }) {
  const art = getArtForm((await params).form);
  return art ? { title: `${art.name.en} — Culture`, description: art.summary.en } : {};
}

export default async function ArtFormPage({ params }: { params: Promise<{ form: string }> }) {
  const art = getArtForm((await params).form);
  if (!art) notFound();
  return <ArtFormView art={art} />;
}
