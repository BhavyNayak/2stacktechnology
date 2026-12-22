import Link from "next/link";
import { HeroBackdrop } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-32">
      <HeroBackdrop />
      <div className="container-x relative text-center">
        <p className="text-gradient font-display text-[clamp(6rem,18vw,12rem)] font-bold leading-none">404</p>
        <h1 className="text-h2 mt-4">This page isn&apos;t in our stack.</h1>
        <p className="text-lead mx-auto mt-4 max-w-md">It may have moved, or the link may be wrong. Try one of these instead.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Go home</Link>
          <Link href="/services" className="btn-ghost">Our services</Link>
          <Link href="/contact" className="btn-ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
