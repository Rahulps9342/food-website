import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

import Blog from "./blogs";
import Blogdel from "./blogsdel";
import Pasta from "./pasta";
import Fried from "./Fried";
import Burger from "./Burger";
import Chicken from "./Chicken";
import IceCream from "./IceCream";
import Login from "./Login";
import Sign from "./Sign";
import Reservations from "./Reservations";
import Footer from "./Footer";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/reservations" element={<Reservations />} />

        <Route path="/blogs" element={<Blog />} />
        <Route path="/blog-details" element={<Blogdel />} />
        <Route path="/blog-pasta" element={<Pasta />} />
        <Route path="/blog-fried" element={<Fried />} />
        <Route path="/blog-burger" element={<Burger />} />
        <Route path="/blog-chicken" element={<Chicken />} />
        <Route path="/blog-icecream" element={<IceCream />} />

        <Route path="/login" element={<Login />} />
        <Route path="/sign" element={<Sign />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
