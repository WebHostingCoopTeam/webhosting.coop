import type { ReactNode } from "react";

export default function Hero({ children }: { children: ReactNode }) {
  return (
    <section id="main" className="mainbg section center">
      {children}
    </section>
  );
}
