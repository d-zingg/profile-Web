import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Services() {
  return (
    <section className="py-5 border-top bg-white">
      <div className="container py-4">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold">What I Can Offer</h2>
          <p className="text-muted">Targeted system competencies deployable inside development groups.</p>
        </div>

        <div className="row g-3">
          {portfolioData.services.map((service, idx) => (
            <div className="col-xl-3 col-md-6" key={idx} data-aos="fade-up" data-aos-delay={idx * 50}>
              <div className="custom-brand-card p-4 h-100">
                <div className="fs-3 mb-3 text-primary">{service.icon}</div>
                <h6 className="fw-bold text-dark mb-2">{service.title}</h6>
                <p className="text-secondary small mb-0 lh-base">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}