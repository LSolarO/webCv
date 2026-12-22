import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Services from "@/components/Services";
import Values from "@/components/Values";
import Experience from "@/components/Experience";
import BookingChatbot from "@/components/BookingChatbot";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <Services />
        <Values />
        <Experience />
        <BookingChatbot />
      </main>
      <Footer />
    </>
  );
}
