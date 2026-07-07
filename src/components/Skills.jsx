import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="py-5 border-top bg-white">
      <div className="container py-4">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold">Technical Capabilities Matrix</h2>
          <p className="text-muted">Structured technology groups deployed inside my active development stack.</p>
        </div>

        <div className="row g-4 justify-content-center">
          {portfolioData.skills.map((group, idx) => (
            <div className="col-lg-4 col-md-6" key={idx} data-aos="fade-up" data-aos-delay={idx * 50}>
              <div className="custom-brand-card p-4 h-100">
                <h5 className="fw-bold border-bottom pb-2 mb-3 text-dark">{group.category}</h5>
                <div className="d-flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span className="brand-badge" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}