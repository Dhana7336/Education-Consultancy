import { motion } from "framer-motion";

const Assistance = () => {
  return (
    <motion.div
      initial={{ rotateY: 90, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="p-10 text-center"
    >
      <h1 className="text-3xl font-bold mb-6">Student Assistance</h1>
      <p className="text-gray-600 max-w-3xl mx-auto">
        From counseling to visa guidance, financial planning to travel assistance,
        our expert team is with you at every step of your journey abroad.
      </p>
    </motion.div>
  );
};

export default Assistance;
