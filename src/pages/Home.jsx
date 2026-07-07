import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import TechStack from '../components/TechStack';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Certificates from '../components/Certificates';
import Services from '../components/Services';
import Process from '../components/Process';
import GithubStats from '../components/GithubStats';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main className="w-100 block">
      <Hero />
      <About />
      <Skills />
      <TechStack />
      <Projects />
      <Experience />
      <Education />
      <Certificates />
      <Services />
      <Process />
      <GithubStats />
      <Contact />
    </main>
  );
}