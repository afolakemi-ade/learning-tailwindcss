import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import {Routes, Route, BrowserRouter} from 'react-router-dom'
import './App.css'
import Login from './components/Login/Login.jsx'
import Register from './components/Register/Register.jsx'

function App() {
  

  return (
    <>
      
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/navbar" element={<Navbar />} />
          <Route path="/hero" element={<Hero />} />
        </Routes>
     
    </>
  );
}

export default App 
