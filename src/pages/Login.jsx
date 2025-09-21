import { motion } from "framer-motion";

const Login = () => {
  return (
    <motion.div
      initial={{ x: 200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 60 }}
      className="flex items-center justify-center h-screen bg-gradient-to-r from-blue-50 to-blue-100"
    >
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
          />
          <button className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
            Login
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default Login;
