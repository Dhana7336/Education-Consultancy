import { motion } from "framer-motion";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import CountryCard from "../components/CountryCard";
import Testimonial from "../components/Testimonial";

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="space-y-16"
    >
      <Hero />
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        <ServiceCard title="Evaluation" desc="Get expert evaluation of your profile" />
        <ServiceCard title="Admission Processing" desc="End-to-end support for universities" />
        <ServiceCard title="Finance & Loan" desc="Education loan & funding options" />
      </section>
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
        <CountryCard name="USA" />
        <CountryCard name="Canada" />
        <CountryCard name="UK" />
        <CountryCard name="Australia" />
      </section>
      <section className="p-6">
        <Testimonial />
      </section>
    </motion.div>
  );
};

export default Home;
