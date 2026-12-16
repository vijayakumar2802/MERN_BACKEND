import { Routes, Route } from 'react-router-dom';
import NavBar from "../components/NavBar"
import Home from "../pages/Home"
import Student from "../pages/Student"
import About from "../pages/About"
import Contact from "../pages/Contact"

const LinkPage = () => {
  return (
    <>
    <NavBar/>
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/student" element={<Student/>}/>
        <Route path="/about" element={<About/>}/>
        <Route  path="/contact" element={<Contact/>}/>
    </Routes>
    
    
    </>
  )
}

export default LinkPage