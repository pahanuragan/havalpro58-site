import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="shell min-h-screen">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
