import type { Metadata } from "next";
import { ClubCall } from "@/components/home/club-call";
import { Grapes } from "@/components/home/grapes";
import { Hero } from "@/components/home/hero";
import { House } from "@/components/home/house";
import { Manifesto } from "@/components/home/manifesto";
import { Saura } from "@/components/home/saura";
import { Terroir } from "@/components/home/terroir";
import { JsonLd } from "@/components/seo/json-ld";
import { websiteJsonLd, wineryJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={[wineryJsonLd(), websiteJsonLd()]} />
      <Hero />
      <Manifesto />
      <Saura />
      <Terroir />
      <Grapes />
      <House />
      <ClubCall />
    </>
  );
}
