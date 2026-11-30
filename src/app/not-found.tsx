import Link from "next/link";
import { ArrowRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink-900 text-white">
      <div className="bg-grid absolute inset-0" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-32 text-center">
        <p className="font-display text-8xl font-bold text-gradient">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">This page took an unexpected detour.</h1>
        <p className="mt-3 text-slate-300">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 font-semibold hover:bg-brand-400">
          Back to home <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
