import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Certificates() {
  return (
    <section className="py-5 border-top bg-light">
      <div className="container py-4">
        <h2 className="fw-bold text-center mb-5" data-aos="fade-up">Verified System Credentials</h2>
        <div className="row g-3 justify-content-center">
          {portfolioData.certificates.map((cert, idx) => (
            <div className="col-lg-3 col-md-6" key={idx} data-aos="zoom-in" data-aos-delay={idx * 50}>
              <div className="p-3 bg-white border rounded shadow-sm h-100 d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="fw-bold text-dark mb-1 small">{cert.title}</h6>
                  <p className="text-muted m-0 small" style={{ fontSize: '0.75rem' }}>{cert.issuer}</p>
                </div>
                <span className="text-success fw-bold ps-2">✓</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}