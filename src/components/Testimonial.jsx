import { motion } from "framer-motion";

function Testimonial({ name, text }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-2xl shadow-md text-left"
    >
      <p className="text-gray-700 italic mb-4">“{text}”</p>
      <h4 className="font-semibold">{name}</h4>
    </motion.div>
  );
}

export default Testimonial;
