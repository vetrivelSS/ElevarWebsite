// Virtualization_Support.js
import React, { useEffect } from 'react';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Virtualization_Support.css';

const VirtualizationSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const supportedPlatforms = [
    { name: 'VMware vSphere', icon: '🔷' },
    { name: 'Microsoft Hyper-V', icon: '🟦' },
    { name: 'Proxmox VE', icon: '🟢' },
    { name: 'KVM/QEMU', icon: '🐧' },
    { name: 'Citrix Hypervisor', icon: '🔶' },
    { name: 'Oracle VM', icon: '🔴' },
    { name: 'Nutanix AHV', icon: '⚫' },
    { name: 'Red Hat Virtualization', icon: '🎩' }
  ];

  const coreServices = [
    { title: 'Platform Design', desc: 'Architecture planning and infrastructure design for virtualization', icon: '🗺️' },
    { title: 'Implementation', desc: 'Fresh installation, migration, and deployment services', icon: '🚀' },
    { title: 'VM Management', desc: 'Creation, cloning, snapshot management, and lifecycle control', icon: '💻' },
    { title: 'Performance Tuning', desc: 'Resource optimization, load balancing, and capacity planning', icon: '⚡' },
    { title: 'High Availability', desc: 'Clustering, failover configuration, and disaster recovery', icon: '🔄' },
    { title: 'Storage Management', desc: 'SAN/NAS integration, vSAN, and storage optimization', icon: '💾' },
    { title: 'Network Virtualization', desc: 'Virtual switches, NSX, SDN implementation', icon: '🌐' },
    { title: 'Backup & Recovery', desc: 'VM backup strategies, replication, and recovery testing', icon: '📦' },
    { title: 'Security & Compliance', desc: 'VM isolation, encryption, patch management', icon: '🔒' }
  ];

  const specializedSolutions = [
    {
      title: 'Desktop Virtualization (VDI)',
      features: ['VMware Horizon', 'Citrix Virtual Apps', 'Windows Virtual Desktop', 'Remote desktop services'],
      icon: '🖥️'
    },
    {
      title: 'Application Virtualization',
      features: ['App containerization', 'ThinApp deployment', 'Application streaming', 'License optimization'],
      icon: '📱'
    },
    {
      title: 'Cloud Integration',
      features: ['Hybrid cloud setup', 'Cloud migration', 'Multi-cloud management', 'Workload portability'],
      icon: '☁️'
    },
    {
      title: 'Legacy System Support',
      features: ['P2V migration', 'OS compatibility', 'Hardware independence', 'Extended lifecycle'],
      icon: '🔧'
    }
  ];

  const whyChooseFeatures = [
    { icon: '✔', text: 'Certified Virtualization Experts' },
    { icon: '✔', text: '24/7 Support Coverage' },
    { icon: '✔', text: 'Multi-Platform Experience' },
    { icon: '✔', text: 'Cost Optimization' },
    { icon: '✔', text: 'High Availability Design' },
    { icon: '✔', text: 'Performance Tuning' },
    { icon: '✔', text: 'Disaster Recovery Planning' },
    { icon: '✔', text: 'Security Hardening' },
    { icon: '✔', text: 'Capacity Planning' },
    { icon: '✔', text: 'Migration Specialists' },
    { icon: '✔', text: 'Proactive Monitoring' },
    { icon: '✔', text: 'Vendor Certified Team' }
  ];

  return (
    <>
      <Head />
      <div className="virtualization-wrapper">
        <div className="virtualization-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Virtualization Support</h1>
                  <p className="hero-breadcrumb">Home / Virtualization Support</p>
                </div>
                <div className="hero-image">
                  <div className="virtualization-illustration">
                    <div className="vm-display">
                      <div className="vm-icon">💻</div>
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
                <span className="text-orange">Enterprise</span>{' '}
                <span className="text-red">Virtualization</span>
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
                    Comprehensive Virtualization Solutions
                  </h3>
                  <p className="feature-text">
                    Maximize your infrastructure efficiency with our expert virtualization support services. 
                    From VMware to Hyper-V and open-source solutions, we ensure your virtual environments 
                    run smoothly, securely, and cost-effectively, enabling you to do more with less hardware.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="support-illustration">
                    <div className="illustration-figure"></div>
                    <div className="vm-badge">VM</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Supported Platforms Grid */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Supported Platforms</h2>
              <div className="platforms-grid">
                {supportedPlatforms.map((platform, index) => (
                  <div key={index} className="platform-card">
                    <div className="platform-icon-large">{platform.icon}</div>
                    <h3 className="platform-name">{platform.name}</h3>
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
                    <div className="ha-badge">HA</div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">Full-Stack Virtualization Management</h3>
                  <ul className="feature-list">
                    <li>
                      <strong>Expert Design & Implementation</strong> – Architecting robust virtual 
                      infrastructures with best practices and industry standards
                    </li>
                    <li>
                      <strong>High Availability Solutions</strong> – Clustering and failover 
                      configurations for zero-downtime operations
                    </li>
                    <li>
                      <strong>Performance Optimization</strong> – Resource tuning, load balancing, 
                      and capacity planning for peak efficiency
                    </li>
                    <li>
                      <strong>24/7 Expert Support</strong> – Round-the-clock assistance from 
                      certified virtualization specialists
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Core Services Grid */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Our Services</h2>
              <div className="services-grid">
                {coreServices.map((service, index) => (
                  <div key={index} className="service-card">
                    <div className="service-icon">{service.icon}</div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Specialized Solutions */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Specialized Solutions</h2>
              <div className="specialized-grid">
                {specializedSolutions.map((solution, index) => (
                  <div key={index} className="specialized-card">
                    <div className="specialized-header">
                      <span className="specialized-icon">{solution.icon}</span>
                      <h3 className="specialized-title">{solution.title}</h3>
                    </div>
                    <ul className="specialized-list">
                      {solution.features.map((feature, i) => (
                        <li key={i}>
                          <span className="bullet">▸</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Feature Section 3 */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <div className="feature-grid">
                <div className="feature-content">
                  <h2 className="feature-number">3.</h2>
                  <h3 className="feature-title">
                    Cost Savings & Resource Efficiency
                  </h3>
                  <p className="feature-text">
                    Transform your IT infrastructure with virtualization. Reduce hardware costs by up to 70%, 
                    improve resource utilization, enable rapid deployment of new systems, and enhance business 
                    continuity with our expert support services. We help you maximize ROI while maintaining 
                    peak performance and security.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="efficiency-illustration">
                    <div className="illustration-figure"></div>
                    <div className="savings-badge">💰</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Section */}
          <section className="why-choose-section">
            <div className="container-fluid custom-container">
              <h2 className="why-choose-title">
                Why <span className="text-orange">Choose Us</span> for Virtualization?
              </h2>
              <p className="why-choose-subtitle">
                Expert support for all major virtualization platforms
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

export default VirtualizationSupport;