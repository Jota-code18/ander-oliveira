import { ClubCall } from "@/components/home/club-call";
import { Grapes } from "@/components/home/grapes";
import { Hero } from "@/components/home/hero";
import { House } from "@/components/home/house";
import { Manifesto } from "@/components/home/manifesto";
import { Saura } from "@/components/home/saura";
import { Terroir } from "@/components/home/terroir";

export default function Home() {
  return (
    <>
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
