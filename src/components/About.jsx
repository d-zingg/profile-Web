import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-5 bg-white">
      <div className="container py-4">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6" data-aos="fade-up">
            <span className="text-primary small uppercase fw-bold tracking-wider">Background Profile</span>
            <h2 className="fw-bold mt-2 mb-4">My Software Journey</h2>
            <p className="text-secondary lh-lg mb-0" style={{ textAlign: 'justify' }}>
              {portfolioData.profile.about}
            </p>
          </div>
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
            <div className="custom-brand-card p-4">
              <h5 className="fw-bold mb-4 text-dark">Who I Am & What I Core Value</h5>
              <p className="text-secondary small lh-lg">
                Focused on decoupling business rules from transport layers. I prioritize domain design parameters, operational response latency constraints, and strict API mapping accuracy.
              </p>
              <hr />
              <div className="row g-2 text-center">
                <div className="col-6"><div className="p-2 bg-light rounded small fw-medium">Clean Architecture</div></div>
                <div className="col-6"><div className="p-2 bg-light rounded small fw-medium">Scalable Web Engines</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}