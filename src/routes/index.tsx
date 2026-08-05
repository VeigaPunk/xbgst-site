import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { WhatSection } from "@/components/what-section";
import { StackSection } from "@/components/stack-section";
import { ConcurrencySection } from "@/components/concurrency-section";
import { ReposSection } from "@/components/repos-section";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-dvh">
      <SiteNav />
      <main>
        <Hero />
        <WhatSection />
        <StackSection />
        <ConcurrencySection />
        <ReposSection />
      </main>
      <SiteFooter />
    </div>
  );
}
