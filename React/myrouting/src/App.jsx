import { Route, Routes } from "react-router-dom"
import Header from "./Components/Header"
import Home from "./Components/Home"
import About from "./Components/About"
import Contact from "./Components/Contact"

export default function App() {
  return(
    <div>
    <h1>Welcome to React</h1>
    <Header />
    <Routes>
      <Route path="/home" element={<Home />}></Route>
      <Route path="/about" element={<About />}></Route>
      <Route path="/contact" element={<Contact />}></Route>
    </Routes>
    </div>
  )
}