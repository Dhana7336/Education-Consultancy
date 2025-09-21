import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="p-10 max-w-4xl mx-auto text-center"
    >
      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <p className="text-lg text-gray-600 leading-relaxed">
        We are a professional consultancy guiding students toward their dream education abroad.
        With years of expertise, we offer personalized assistance in university selection,
        admissions, visa processing, and career counseling.
      </p>
    </motion.div>
  );
};

export default About;
