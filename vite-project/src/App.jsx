 import React from 'react';
// import Form from './components/form';
import './App.css'; 
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
// import { BiHome } from 'react-icons/bi';
import Home from './Pages/Home';
import Navbar from './Components/Navbar';
import Movies from './Pages/Movies';
import About from './Pages/About';
import Blog from './Pages/Blog';
import Contact from './Pages/Contact';



function App() {
  return (
    <div>
      {/* <Form /> */}
      
      <BrowserRouter>
      <Navbar />
           <Routes>
            < Route path="/" element={<Home/>} />
            <Route path="About" element={<About/>} />
            <Route path="/Contact" element={<Contact/>} />
            <Route path="/moviesss" element={<Movies />} />
            <Route path="/Blog" element={<Blog/>} />
           </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;



