import React from 'react';
import Topbar from './components/topbar/Topbar';
import Header from './components/header/Header';
import About from './components/about/About';
import Experience from './components/experience/Experience';
import Techskill from './components/techskill/Techskill';
import Project from './components/project/Project';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';

const App = () => {
  return (
    <>
      <Topbar />
      <main>
        <Header />
        <About />
        <Experience />
        <Techskill />
        <Project />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
