import Hero from "@/components/home/Hero";
import IntroStory from "@/components/home/IntroStory";
import SignatureServices from "@/components/home/SignatureServices";
import CinematicSpa from "@/components/home/CinematicSpa";
import Philosophy from "@/components/home/Philosophy";
import Transformations from "@/components/home/Transformations";
import MembershipHome from "@/components/home/MembershipHome";
import ExpertsShowcase from "@/components/home/ExpertsShowcase";
import TestimonialsHome from "@/components/home/TestimonialsHome";
import JournalHome from "@/components/home/JournalHome";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroStory />
      <SignatureServices />
      <CinematicSpa />
      <Philosophy />
      <Transformations />
      <MembershipHome />
      <ExpertsShowcase />
      <TestimonialsHome />
      <JournalHome />
      <FinalCTA />
    </>
  );
}
