import { motion } from "framer-motion";

const Register = () => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="flex items-center justify-center h-screen bg-gradient-to-r from-pink-50 to-purple-100"
    >
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-purple-400"
          />
          <button className="w-full py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition">
            Register
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default Register;
