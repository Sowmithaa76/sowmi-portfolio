import { Routes, Route } from "react-router";
import Layout from "./components/layout";
import Hero from "./components/hero";
import About from "./components/about";
import Skills from "./components/skills";
import Education from "./components/education";
import Contact from "./components/contact";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/education" element={<Education />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
