import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';

export default function TechStack() {
  return (
    <section className="py-5 border-top bg-light">
      <div className="container py-4">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold">Ecosystem Technology Grid</h2>
          <p className="text-muted">A beautiful display of framework systems used to build components.</p>
        </div>

        <div className="row row-cols-2 row-cols-md-4 g-3 justify-content-center">
          {portfolioData.techStack.map((tech, i) => (
            <div className="col" key={i} data-aos="zoom-in" data-aos-delay={i * 50}>
              <motion.div 
                className={`custom-brand-card p-4 text-center bg-white h-100 d-flex flex-column align-items-center justify-content-center ${tech.upcoming ? 'opacity-50' : ''}`}
                whileHover={{ y: -4 }}
              >
                <div className="fs-3 mb-2 text-primary">⚙️</div>
                <h6 className="fw-bold mb-1 m-0 text-dark">{tech.name}</h6>
                <small className="text-muted small">{tech.type}</small>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}