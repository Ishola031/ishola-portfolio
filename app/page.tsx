import Image from "next/image";
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import WhatIDo from '../components/WhatIDo';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Journey from '../components/Journey';
import Contact from '../components/Contact';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhatIDo />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
        <FAQ />
        <Footer />
      </main>
    </>
  );
}
