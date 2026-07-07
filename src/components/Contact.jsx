import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const processFormSubmit = (e) => {
    e.preventDefault();
    alert(`System Message: Data submission success. Packet logged for ${formData.name}.`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-5 border-top bg-light">
      <div className="container py-4">
        <div className="row g-5">
          <div className="col-lg-5" data-aos="fade-right">
            <h2 className="fw-bold mb-3 text-dark">Get In Touch</h2>
            <p className="text-secondary mb-4 lh-lg">
              Initiate technical communications, role placements, or open source project collaborations here.
            </p>
            <div className="d-flex flex-column gap-3 text-secondary small">
              <div><strong>📍 System Nodes:</strong> Phnom Penh, Cambodia</div>
              <div><strong>✉️ Mail Address:</strong> yong.vesal@example.com</div>
              <div><strong>📱 Telegram Link:</strong> @yongvesal_dev</div>
            </div>
          </div>
          <div className="col-lg-7" data-aos="fade-left">
            <form onSubmit={processFormSubmit} className="custom-brand-card p-4 bg-white shadow-sm">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="small fw-medium mb-1">Your Name</label>
                  <input type="text" className="form-control" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="col-md-6">
                  <label className="small fw-medium mb-1">Email Address</label>
                  <input type="email" className="form-control" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="col-12">
                  <label className="small fw-medium mb-1">Subject</label>
                  <input type="text" className="form-control" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} />
                </div>
                <div className="col-12">
                  <label className="small fw-medium mb-1">Message Details</label>
                  <textarea className="form-control" rows="4" required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
                </div>
                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-brand-primary px-4">Transmit Secure Message</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}