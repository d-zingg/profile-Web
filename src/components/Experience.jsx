import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-5 border-top bg-light">
      <div className="container py-4">
        <h2 className="fw-bold text-center mb-5" data-aos="fade-up">Development Core Experience</h2>
        <div className="row justify-content-center">
          <div className="col-lg-9" data-aos="fade-up">
            <div className="vertical-brand-line bg-white p-4 rounded border">
              {portfolioData.experience.map((exp, idx) => (
                <div className="brand-timeline-node" key={idx}>
                  <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                    <div>
                      <h5 className="fw-bold text-dark mb-1">{exp.role}</h5>
                      <span className="text-primary small fw-medium">{exp.company}</span>
                    </div>
                    <span className="badge bg-light text-secondary border font-monospace">{exp.timeline}</span>
                  </div>
                  <p className="text-secondary small mt-3 mb-0 lh-lg">{exp.responsibilities}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}