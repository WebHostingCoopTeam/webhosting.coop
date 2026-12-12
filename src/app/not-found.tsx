import type { Metadata } from "next";
import Link from "next/link";
import SubBanner from "@/components/SubBanner";

export const metadata: Metadata = {
  title: "Page Not Found - WebHosting.coop",
  description:
    "The page you requested could not be found on WebHosting.coop.",
  robots: { index: false, follow: true },
};

/** Branded 404 (was the default Next.js error page). */
export default function NotFound() {
  return (
    <>
      <SubBanner title="Page Not Found" />
      <section className="section py-[50px]">
        <div className="mx-auto w-full max-w-3xl px-4 text-center">
          <p className="text-lg">
            Sorry, that page doesn&rsquo;t exist (or may have moved when we
            rebuilt the site). Try one of these instead:
          </p>
          <p className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-contrast rounded">
              Home
            </Link>
            <Link href="/website-hosting/" className="btn btn-ghost rounded">
              Website Hosting
            </Link>
            <Link href="/domain-names/" className="btn btn-ghost rounded">
              Domain Names
            </Link>
            <Link href="/contact-us/" className="btn btn-ghost rounded">
              Contact Us
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
