import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  return (
    <section className="py-5 border-top bg-white">
      <div className="container py-4">
        <h2 className="fw-bold text-center mb-5" data-aos="fade-up">Academic Trajectory</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8" data-aos="fade-up">
            <div className="custom-brand-card p-4 bg-light">
              <div className="vertical-brand-line m-0">
                {portfolioData.education.map((edu, idx) => (
                  <div className="brand-timeline-node pb-0" key={idx}>
                    <span className="badge bg-white text-primary border mb-2 font-monospace">{edu.timeline}</span>
                    <h5 className="fw-bold text-dark m-0 fs-6">{edu.institution}</h5>
                    <p className="text-secondary small m-0 mt-1">{edu.track}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}