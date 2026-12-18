import { ViewTransition } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { BackToTop } from "@/components/layout/BackToTop";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <ViewTransition default="page">{children}</ViewTransition>
      </main>
      <Footer />
      <BackToTop />
      <RevealObserver />
      <ScrollToTop />
    </>
  );
}
