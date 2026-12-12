import type { ReactNode } from "react";

export default function CtaBanner({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-[linear-gradient(135deg,var(--whc-primary),var(--whc-primary-deep))] py-14 text-center text-white">
      <div className="mx-auto w-full max-w-4xl px-4">
        <h2 className="mt-0 text-3xl font-extrabold text-white">{heading}</h2>
        <div className="[&_a]:font-bold [&_a]:text-accent-light">{children}</div>
      </div>
    </section>
  );
}
