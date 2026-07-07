import React from 'react';
import { motion } from 'framer-motion';

export default function GithubStats() {
  return (
    <section className="py-5 border-top bg-white">
      <div className="container py-4">
        <div className="text-center mb-5" data-aos="fade-up">
          <h2 className="fw-bold">Open Source Statistics Hub</h2>
          <p className="text-muted">Live repository synchronization signals and distribution indices.</p>
        </div>

        <div className="row justify-content-center mb-4" data-aos="fade-up">
          <div className="col-lg-10">
            <div className="custom-brand-card p-4 bg-light">
              <h6 className="fw-bold mb-3 text-dark font-monospace small">// Commit Activity Registry Map</h6>
              <div className="table-responsive">
                <div className="d-flex justify-content-between gap-1 py-1" style={{ minWidth: '760px' }}>
                  {[...Array(44)].map((_, i) => (
                    <div key={i} className="d-flex flex-column gap-1">
                      {[...Array(7)].map((_, j) => {
                        const shades = ['#E2E8F0', '#93C5FD', '#3B82F6', '#1E3A8A'];
                        const randomFill = shades[Math.floor(Math.random() * shades.length)];
                        return (
                          <div 
                            key={j} 
                            style={{ width: '12px', height: '12px', backgroundColor: randomFill, borderRadius: '2px' }} 
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-3 justify-content-center" data-aos="fade-up" data-aos-delay="100">
          {[
            { label: "Active Repositories", metrics: "32" },
            { label: "Total Profile Stars", metrics: "84" },
            { label: "Network Followers", metrics: "128" }
          ].map((stat, idx) => (
            <div className="col-6 col-md-3" key={idx}>
              <motion.div 
                className="p-3 bg-white border rounded text-center shadow-sm"
                whileHover={{ scale: 1.04 }}
              >
                <h4 className="fw-bold text-primary m-0">{stat.metrics}</h4>
                <small className="text-muted small">{stat.label}</small>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}