// Webhosting_Panels_Support.js
import React, { useEffect } from 'react';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Webhosting_Panels_Support.css';

const WebhostingPanelsSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const supportedPanels = [
    { name: 'cPanel/WHM', icon: '🔧' },
    { name: 'Plesk', icon: '⚙️' },
    { name: 'DirectAdmin', icon: '🎛️' },
    { name: 'CyberPanel', icon: '💻' },
    { name: 'ISPConfig', icon: '🖥️' },
    { name: 'Virtualmin', icon: '🔌' },
    { name: 'Webmin', icon: '⚡' },
    { name: 'Custom Panels', icon: '🛠️' }
  ];

  const services = [
    { title: 'Installation & Setup', desc: 'Fresh installation and initial configuration of control panels', icon: '🚀' },
    { title: 'Migration Services', desc: 'Seamless migration between different control panels', icon: '🔄' },
    { title: 'Security Hardening', desc: 'Advanced security configuration and vulnerability patching', icon: '🔒' },
    { title: 'Performance Tuning', desc: 'Optimization for maximum speed and efficiency', icon: '⚡' },
    { title: 'Backup Management', desc: 'Automated backup solutions and disaster recovery', icon: '💾' },
    { title: 'License Management', desc: 'License procurement, renewal, and troubleshooting', icon: '📋' },
    { title: 'Plugin Integration', desc: 'Installation and configuration of extensions and add-ons', icon: '🔌' },
    { title: 'Troubleshooting', desc: 'Quick resolution of panel-related issues and errors', icon: '🔧' },
    { title: 'User Management', desc: 'Account creation, permissions, and access control', icon: '👥' }
  ];

  const whyChooseFeatures = [
    { icon: '✔', text: 'Certified Panel Experts' },
    { icon: '✔', text: '24/7 Support Availability' },
    { icon: '✔', text: 'Fast Response Times' },
    { icon: '✔', text: 'Proactive Monitoring' },
    { icon: '✔', text: 'Security Best Practices' },
    { icon: '✔', text: 'Cost-Effective Solutions' },
    { icon: '✔', text: 'Multi-Panel Experience' },
    { icon: '✔', text: 'Migration Specialists' },
    { icon: '✔', text: 'Performance Optimization' },
    { icon: '✔', text: 'Custom Configuration' },
    { icon: '✔', text: 'Backup & Recovery' },
    { icon: '✔', text: 'License Management' }
  ];

  return (
    <>
      <Head />
      <div className="webhosting-wrapper">
        <div className="webhosting-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Web Hosting Panels Support</h1>
                  <p className="hero-breadcrumb">Home / Web Hosting Panels Support</p>
                </div>
                <div className="hero-image">
                  <div className="webhosting-illustration">
                    <div className="panel-display">
                      <div className="panel-icon">🎛️</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Banner */}
          <section className="support-banner">
            <div className="container-fluid custom-container">
              <h2 className="section-title">
                <span className="text-green">Control Panel</span>{' '}
                <span className="text-teal">Expertise</span>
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
                    Comprehensive Panel Support for All Major Platforms
                  </h3>
                  <p className="feature-text">
                    Our team specializes in managing and supporting all major web hosting control panels. 
                    From installation and configuration to troubleshooting and optimization, we ensure your 
                    hosting panel runs flawlessly, providing your clients with a seamless experience.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="support-illustration">
                    <div className="illustration-figure"></div>
                    <div className="panel-badge">24/7</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Supported Panels Grid */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Supported Control Panels</h2>
              <div className="panels-grid">
                {supportedPanels.map((panel, index) => (
                  <div key={index} className="panel-card">
                    <div className="panel-icon-large">{panel.icon}</div>
                    <h3 className="panel-name">{panel.name}</h3>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Feature Section 2 */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <div className="feature-grid feature-reverse">
                <div className="feature-image">
                  <div className="services-illustration">
                    <div className="illustration-figure"></div>
                    <div className="tools-badge">🔧</div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">Complete Panel Management Services</h3>
                  <ul className="feature-list">
                    <li>
                      <strong>Expert Installation</strong> – Professional setup and configuration 
                      of control panels with security best practices
                    </li>
                    <li>
                      <strong>Seamless Migration</strong> – Move between panels without downtime 
                      or data loss
                    </li>
                    <li>
                      <strong>Performance Optimization</strong> – Fine-tune settings for maximum 
                      speed and efficiency
                    </li>
                    <li>
                      <strong>24/7 Technical Support</strong> – Round-the-clock assistance for 
                      all panel-related issues
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Services Grid */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Our Services</h2>
              <div className="services-grid">
                {services.map((service, index) => (
                  <div key={index} className="service-card">
                    <div className="service-icon">{service.icon}</div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.desc}</p>
                  </div>
                ))}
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
                    Security & Performance Excellence
                  </h3>
                  <p className="feature-text">
                    We implement industry-leading security measures and performance optimizations 
                    to ensure your control panel operates at peak efficiency. Our proactive approach 
                    prevents issues before they impact your business, giving you peace of mind and 
                    your customers a superior hosting experience.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="security-illustration">
                    <div className="illustration-figure"></div>
                    <div className="shield-badge">🛡️</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Section */}
          <section className="why-choose-section">
            <div className="container-fluid custom-container">
              <h2 className="why-choose-title">
                Why <span className="text-green">Choose Us</span> for Panel Support?
              </h2>
              <p className="why-choose-subtitle">
                Expert support for all major web hosting control panels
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

export default WebhostingPanelsSupport;