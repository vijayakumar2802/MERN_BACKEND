import logo from '../assets/react.svg'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <>
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="w-10 h-10" />
            <span className="text-xl font-bold">MyApp</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-8">
          <Link to="/" className="hover:text-cyan-400 transition duration-300">Home</Link>

          <Link to="/about" className="hover:text-cyan-400 transition duration-300">About</Link>

          <Link to="/student" className="hover:text-cyan-400 transition duration-300">Student</Link>

          <Link to="/contact" className="hover:text-cyan-400 transition duration-300">Contact</Link>
        </div>

      </div>
    </nav>
    </>
  )
}

export default NavBar