import { motion } from "framer-motion";

const Contact = () => {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 50 }}
      className="p-10 max-w-2xl mx-auto"
    >
      <h1 className="text-3xl font-bold text-center mb-6">Contact Us</h1>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
        />
        <textarea
          placeholder="Message"
          className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
        />
        <button className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
          Send
        </button>
      </form>
    </motion.div>
  );
};

export default Contact;
