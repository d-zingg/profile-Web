import React from 'react';

export default function Footer() {
  return (
    <footer className="py-4 border-top bg-white text-center">
      <div className="container">
        <h6 className="fw-bold text-dark m-0 mb-1">Yong Vesal</h6>
        <p className="text-muted small m-0 mb-2">Java Spring Boot Developer • React Developer • UI/UX Designer</p>
        <span className="text-secondary font-monospace small d-block" style={{ fontSize: '0.75rem' }}>
          © 2026. Built with functional React components and Animate-On-Scroll (AOS) libraries.
        </span>
      </div>
    </footer>
  );
}