import { Bio } from "@/components/Bio";
import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Label } from "@/components/Label";
import { Residencies } from "@/components/Residencies";
import { SetsSection } from "@/components/SetsSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SetsSection />
        <Bio />
        <Residencies />
        <Label />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
