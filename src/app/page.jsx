import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import Products from "@/components/home/Products";
import Application from "@/components/home/Application";
import Statistics from "@/components/home/Statistics";
import Solution from "@/components/home/Solution";
import News from "@/components/home/News";
import ContactActions from "@/components/home/ContactActions";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Products />
      <Application />
      <Statistics />
      <Solution />
      <News />
      <ContactActions />
      <Footer />
    </>
  );
}
