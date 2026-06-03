import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Products from "@/components/Products";
import Calendar from "@/components/Calendar";
import Locations from "@/components/Locations";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Story />
        <Products />
        <Calendar />
        <Locations />
        <Testimonials />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
