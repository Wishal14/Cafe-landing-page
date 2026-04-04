import './App.css';
import { Link, Routes, Route } from "react-router-dom";
import Home from './component/Home';
import Menu from './component/Menu';
import About from './component/About';
import Contacts from './component/Contacts';


function App() {
  return(
     <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Menu" element={<Menu />} />
    <Route path="/About" element={<About />} />
    <Route path="/Contacts" element={<Contacts />} />
  </Routes>
  );
 

}

export default App;
