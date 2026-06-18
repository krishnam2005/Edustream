import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Courses from "../components/Courses";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <section id="features">
        <Features />
      </section>
      <section id="courses">
        <Courses />
      </section>
      <Testimonials />
      <section id="pricing">
        <CTA />
      </section>
      <Footer />
    </>
  );
}