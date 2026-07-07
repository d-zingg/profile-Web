import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';

export default function Process() {
  return (
    <section id="process" className="py-5 border-top bg-light">
      <div className="container py-4">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold">System Engineering Lifecycle</h2>
          <p className="text-muted">Sequential architectural checkpoints followed to build software components.</p>
        </div>

        <div className="row row-cols-2 row-cols-lg-4 g-3 justify-content-center">
          {portfolioData.process.map((step, idx) => (
            <div className="col" key={idx} data-aos="fade-up" data-aos-delay={idx * 50}>
              <motion.div 
                className="bg-white border rounded p-3 h-100 d-flex flex-column align-items-center justify-content-center shadow-sm text-center"
                whileHover={{ scale: 1.03 }}
              >
                <span className="badge bg-primary rounded-circle mb-2 d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px' }}>
                  {idx + 1}
                </span>
                <p className="fw-semibold text-dark m-0 small">{step}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}