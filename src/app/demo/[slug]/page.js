import Link from "next/link";
import { notFound } from "next/navigation";
import { demos } from "../catalog";
import DemoControls from "../DemoControls";

export function generateStaticParams() {
  return demos.map(({ slug }) => ({ slug }));
}

export default async function DemoPage({ params }) {
  const { slug } = await params;
  const demo = demos.find(item => item.slug === slug);
  if (!demo) notFound();
  const Component = demo.Component;
  return <main lang="es" className="mx-auto max-w-2xl px-4 py-10">
    <Link href="/#independientes" className="text-sm underline">Volver al catálogo</Link>
    <h1 className="mb-5 mt-8 text-4xl font-black tracking-tight">{demo.name}</h1>
    <DemoControls><Component /></DemoControls>
  </main>;
}
