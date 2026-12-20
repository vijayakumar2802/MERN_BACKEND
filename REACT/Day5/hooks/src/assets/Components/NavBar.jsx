
import Home from '../pages/Home.jsx'
import About from '../pages/About.jsx'
import Students from '../pages/Students.jsx'

import { Routes, Route } from 'react-router-dom'

const NavBar = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/students" element={<Students />} />
      </Routes>
    </>
  )
}

export default NavBar
