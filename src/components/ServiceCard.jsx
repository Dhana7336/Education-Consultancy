import { motion } from "framer-motion";

function ServiceCard({ title, description }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
    >
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}

export default ServiceCard;
