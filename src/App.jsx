import {BrowserRouter,Routes,Route} from "React-router-dom"
// import Footer from "./components/Footer"
// import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Offers from "./pages/Offers"
import Dining from "./pages/Dining"
import ArqByLeela from "./pages/ArqByLeela"
import Book from "./pages/Book"

function App() {
  

  return (
    <>
    <BrowserRouter>
    {/* <Navbar/> */}
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/offers" element={<Offers />} />
      <Route path="/dining" element={<Dining />} />
      <Route path="/arq" element={<ArqByLeela />} />
      <Route path="/book" element={<Book />} />
    </Routes>
    {/* <Footer/> */}
    </BrowserRouter>
    </>
  )
}

export default App
