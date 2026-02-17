import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Datacenter_Support.css';

const DatacenterSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChooseFeatures = [
    { icon: '✓', text: '24/7 Network Operations' },
    { icon: '✓', text: 'Enterprise-Grade Security' },
    { icon: '✓', text: 'Certified Infrastructure Engineers' },
    { icon: '✓', text: 'Proactive Monitoring' },
    { icon: '✓', text: 'Rapid Incident Response' },
    { icon: '✓', text: 'Scalable Solutions' },
    { icon: '✓', text: 'Disaster Recovery Planning' },
    { icon: '✓', text: 'Cost Optimization' },
    { icon: '✓', text: 'Compliance Management' },
    { icon: '✓', text: 'Custom SLA Options' },
    { icon: '✓', text: 'Hardware Lifecycle Management' },
    { icon: '✓', text: 'Capacity Planning' }
  ];

  return (
    <>
      <Head />
      <div className="datacenter-wrapper">
        <div className="datacenter-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Datacenter Support</h1>
                  <p className="hero-breadcrumb">Home / Datacenter Support</p>
                </div>
                <div className="hero-image">
                  <div className="datacenter-illustration">
                    <div className="server-racks">
                      <div className="datacenter-badge">
                        <span>Enterprise</span>
                        <span>Infrastructure</span>
                      </div>
                      <span className="uptime-badge">99.99% Uptime</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Support Banner */}
          <section className="support-banner">
            <div className="container-fluid custom-container">
              <h2 className="section-title">
                <span className="text-cyan">Enterprise-Grade</span>{' '}
                <span className="text-blue">Infrastructure Management</span>
              </h2>
            </div>
          </section>

          {/* Feature Section 1 */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <div className="feature-grid">
                <div className="feature-content">
                  <h2 className="feature-number">1.</h2>
                  <h3 className="feature-title">
                    Complete Datacenter Infrastructure Management
                  </h3>
                  <p className="feature-text">
                    At Ping4Support, we provide comprehensive datacenter support services that ensure 
                    your critical systems remain operational, secure, and performing at peak efficiency. 
                    From physical infrastructure to network operations, our expert team manages every 
                    aspect of your datacenter environment with precision and reliability.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="infrastructure-illustration">
                    <div className="infrastructure-figure"></div>
                    <div className="status-badge">All Systems Operational</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Feature Section 2 */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <div className="feature-grid feature-reverse">
                <div className="feature-image">
                  <div className="monitoring-illustration">
                    <div className="monitoring-figure"></div>
                    <div className="monitoring-label">24/7 Monitoring</div>
                    <div className="security-shield">Protected</div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">Proactive Monitoring & Maintenance</h3>
                  <p className="feature-text">
                    Our Network Operations Center (NOC) provides round-the-clock monitoring of your 
                    datacenter infrastructure. We proactively identify and resolve issues before they 
                    impact your business operations, ensuring maximum uptime and optimal performance.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Feature Section 3 */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <div className="feature-grid">
                <div className="feature-content">
                  <h2 className="feature-number">3.</h2>
                  <h3 className="feature-title">
                    Enterprise Security & Compliance
                  </h3>
                  <p className="feature-text">
                    Security is paramount in datacenter operations. We implement multi-layered security 
                    protocols including physical access control, network security, and compliance monitoring 
                    to protect your critical infrastructure and sensitive data.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="security-illustration">
                    <div className="security-figure"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Feature Section 4 */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <div className="feature-grid feature-reverse">
                <div className="feature-image">
                  <div className="support-illustration">
                    <div className="support-figure"></div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">4.</h2>
                  <h3 className="feature-title">
                    Why Choose Ping4Support for Datacenter Management?
                  </h3>
                  <ul className="feature-list">
                    <li>
                      <strong>Expert Infrastructure Engineers</strong> – Our team includes certified 
                      professionals with extensive experience in datacenter operations and management
                    </li>
                    <li>
                      <strong>Comprehensive Service Coverage</strong> – From rack and stack to disaster 
                      recovery, we handle all aspects of datacenter infrastructure
                    </li>
                    <li>
                      <strong>Advanced Monitoring Tools</strong> – We utilize state-of-the-art monitoring 
                      systems to ensure optimal performance and rapid issue detection
                    </li>
                    <li>
                      <strong>Scalable Solutions</strong> – Our services grow with your business needs, 
                      from small server rooms to enterprise datacenters
                    </li>
                  </ul>
                  <p className="feature-text">
                    Partner with Ping4Support to ensure your datacenter infrastructure operates at peak 
                    efficiency with maximum reliability and security.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Section */}
          <section className="why-choose-section">
            <div className="container-fluid custom-container">
              <h2 className="why-choose-title">
                Why Choose <span className="text-cyan">Our Datacenter</span> Services?
              </h2>
              <p className="why-choose-subtitle">
                Enterprise-grade infrastructure management with comprehensive support models
              </p>
              <div className="why-choose-grid">
                {whyChooseFeatures.map((feature, index) => (
                  <div key={index} className="why-choose-item">
                    <span className="check-icon">{feature.icon}</span>
                    <span className="feature-name">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DatacenterSupport;