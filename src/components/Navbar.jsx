import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top py-3">
      <div className="container">
        <a className="navbar-brand fw-bold text-dark font-monospace" href="#home">YONGVESAL.DEV</a>
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#brandNavigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="brandNavigation">
          <ul className="navbar-nav ms-auto gap-2">
            {["About", "Skills", "Projects", "Experience", "Process", "Contact"].map((section) => (
              <li className="nav-item" key={section}>
                <a className="nav-link fw-medium text-secondary" href={`#${section.toLowerCase()}`}>{section}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}