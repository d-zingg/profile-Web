import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="py-5 bg-white border-bottom position-relative overflow-hidden">
      <div className="container py-5">
        <div className="row align-items-center g-5">
          <motion.div 
            className="col-lg-7"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="badge bg-primary px-3 py-2 rounded-pill mb-3 fw-normal">Engineering Portfolio 2026</span>
            <p className="lead text-primary mb-1 fw-medium">Hello, I'm</p>
            <h1 className="display-3 fw-bold text-dark mb-2">{portfolioData.profile.name}</h1>
            
            <div className="d-flex flex-column gap-1 mb-4 border-start border-3 border-primary ps-3 bg-light py-2 rounded-end">
              {portfolioData.profile.titles.map((title, index) => (
                <h4 key={index} className="fs-5 text-secondary m-0 fw-medium">⚡ {title}</h4>
              ))}
            </div>

            <div className="d-flex flex-wrap gap-3 mb-5">
              <a href="#contact" className="btn btn-brand-primary shadow-sm">Hire Me</a>
              <a href="#projects" className="btn btn-brand-outline">View Projects</a>
              <a href="#" className="btn btn-link text-dark fw-semibold text-decoration-none pt-2">Download CV →</a>
            </div>

            <div className="row g-3 border-top pt-4">
              {portfolioData.profile.stats.map((stat, idx) => (
                <div className="col-6 col-sm-3" key={idx}>
                  <h3 className="fw-bold m-0 text-dark">{stat.count}</h3>
                  <small className="text-muted d-block">{stat.label}</small>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="col-lg-5 text-center">
            <motion.div 
              className="position-relative d-inline-block"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-light rounded-circle border d-flex align-items-center justify-content-center shadow-sm mx-auto" style={{ width: '320px', height: '320px' }}>
                <span className="text-muted font-monospace small">yong_vesal.png</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}