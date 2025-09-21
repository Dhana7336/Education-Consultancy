import { motion } from "framer-motion";

function CountryCard({ country }) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="bg-gradient-to-br from-indigo-100 to-white p-6 rounded-2xl shadow-md text-center cursor-pointer"
    >
      <h3 className="text-lg font-bold">{country}</h3>
    </motion.div>
  );
}

export default CountryCard;
