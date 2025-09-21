import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-6 md:px-16 flex justify-between items-center">
      <h2 className="text-xl font-bold text-indigo-600">EduConsultancy</h2>
      <ul className="flex space-x-6">
        <li><Link to="/" className="text-gray-700 hover:text-indigo-600 transition-colors">Home</Link></li>
        <li><Link to="/assistance" className="text-gray-700 hover:text-indigo-600 transition-colors">Assistance</Link></li>
        <li><Link to="/about" className="text-gray-700 hover:text-indigo-600 transition-colors">About</Link></li>
        <li><Link to="/contact" className="text-gray-700 hover:text-indigo-600 transition-colors">Contact</Link></li>
        <li><Link to="/login" className="text-gray-700 hover:text-indigo-600 transition-colors">Login</Link></li>
        <li><Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">Register</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;