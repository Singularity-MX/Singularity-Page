
import './index.css'
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import 'katex/dist/katex.min.css';

const root = document.getElementById("root");

//pages
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Tools from './pages/Tools';
import Allies from './pages/Alies';
import Contact from './pages/Contact';

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/tools" element={<Tools />} />
      <Route path="/allies" element={<Allies />} />
      <Route path="/contact" element={<Contact />} />
      
    </Routes>
  </BrowserRouter>,
);
