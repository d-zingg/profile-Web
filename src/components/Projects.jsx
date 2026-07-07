import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="py-5 border-top bg-white">
      <div className="container py-4">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold">Active Systems Engineering Portfolio</h2>
          <p className="text-muted">Live codebases demonstrating complete application development cycles.</p>
        </div>

        <div className="row justify-content-center">
          {portfolioData.projects.map((project, idx) => (
            <div className="col-lg-10" key={idx} data-aos="fade-up">
              <div className="custom-brand-card overflow-hidden bg-white p-0">
                <div className="bg-light p-4 border-bottom font-monospace text-secondary small d-flex justify-content-between align-items-center">
                  <span>// System Infrastructure Container Blueprints</span>
                  <span className="badge bg-success text-white px-2 py-1">Production Stage</span>
                </div>
                <div className="p-4">
                  <h3 className="fw-bold mb-2 text-dark">{project.title}</h3>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {project.subsystems.map((sub) => (
                      <span className="badge bg-dark px-2 py-1" key={sub}>{sub}</span>
                    ))}
                  </div>
                  <p className="text-secondary mb-4 lh-lg">{project.description}</p>
                  
                  <h6 className="fw-bold mb-2 text-dark">Implemented Engine Functionality:</h6>
                  <div className="row row-cols-2 row-cols-sm-3 g-2 mb-4">
                    {project.features.map((feat) => (
                      <div className="col text-secondary small" key={feat}>✓ {feat}</div>
                    ))}
                  </div>

                  <div className="d-flex flex-wrap gap-4 border-top pt-3">
                    <a href="#" className="text-decoration-none small fw-semibold text-primary">GitHub Codebase</a>
                    <a href="#" className="text-decoration-none small fw-semibold text-primary">Live Sandboxed Demo</a>
                    <a href="#" className="text-decoration-none small fw-semibold text-primary">Postman API Specifications</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}