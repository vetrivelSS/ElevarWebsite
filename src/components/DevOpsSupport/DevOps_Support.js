import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './DevOps_Support.css';

const DevOpsSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChooseFeatures = [
    { icon: '✓', text: 'CI/CD Pipeline Automation' },
    { icon: '✓', text: 'Infrastructure as Code' },
    { icon: '✓', text: 'Container Orchestration' },
    { icon: '✓', text: 'Continuous Monitoring' },
    { icon: '✓', text: 'DevSecOps Integration' },
    { icon: '✓', text: 'Cloud-Native Solutions' },
    { icon: '✓', text: 'GitOps Implementation' },
    { icon: '✓', text: 'Automated Testing' },
    { icon: '✓', text: 'Release Management' },
    { icon: '✓', text: 'Performance Optimization' },
    { icon: '✓', text: 'Cost Efficiency' },
    { icon: '✓', text: 'Expert Consultation' }
  ];

  return (
    <>
      <Head />
      <div className="devops-wrapper">
        <div className="devops-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">DevOps Support Services</h1>
                  <p className="hero-breadcrumb">Home / DevOps Support</p>
                </div>
                <div className="hero-image">
                  <div className="devops-illustration">
                    <div className="pipeline-visual">
                      <div className="devops-badge">
                        <span>DevOps</span>
                        <span>Excellence</span>
                      </div>
                      <span className="cicd-badge">CI/CD Ready</span>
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
                <span className="text-violet">Accelerate Development</span>{' '}
                <span className="text-fuchsia">with Modern DevOps</span>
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
                    Transform Your Software Delivery Pipeline
                  </h3>
                  <p className="feature-text">
                    At Ping4Support, we streamline your development and operations with comprehensive 
                    DevOps support services. Our expert team helps organizations implement CI/CD pipelines, 
                    automate infrastructure, and foster a culture of continuous improvement for faster, 
                    more reliable software delivery.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="automation-illustration">
                    <div className="automation-figure"></div>
                    <div className="deploy-badge">Auto Deploy</div>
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
                  <div className="cicd-illustration">
                    <div className="cicd-figure"></div>
                    <div className="pipeline-label">Pipeline Active</div>
                    <div className="automation-shield">Automated</div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">End-to-End DevOps Implementation</h3>
                  <p className="feature-text">
                    From assessment to full implementation, we provide complete DevOps transformation 
                    services. Our certified engineers implement industry best practices including 
                    infrastructure as code, containerization, and automated testing to accelerate your 
                    software delivery lifecycle.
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
                    Modern Tools & Technologies
                  </h3>
                  <p className="feature-text">
                    We leverage the latest DevOps tools and platforms including Docker, Kubernetes, 
                    Terraform, Jenkins, GitLab CI, and more. Our expertise spans across cloud platforms 
                    (AWS, Azure, GCP) to deliver scalable and efficient solutions tailored to your needs.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="monitoring-illustration">
                    <div className="monitoring-figure"></div>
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
                  <div className="culture-illustration">
                    <div className="culture-figure"></div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">4.</h2>
                  <h3 className="feature-title">
                    Why Choose Ping4Support for DevOps?
                  </h3>
                  <ul className="feature-list">
                    <li>
                      <strong>Experienced DevOps Engineers</strong> – Our team includes certified 
                      professionals with expertise in modern DevOps practices and tools
                    </li>
                    <li>
                      <strong>Proven Methodology</strong> – We follow industry best practices and 
                      proven frameworks to ensure successful DevOps transformation
                    </li>
                    <li>
                      <strong>Faster Time to Market</strong> – Our automation strategies help you 
                      deploy 10x faster with higher quality and reliability
                    </li>
                    <li>
                      <strong>Continuous Support</strong> – We provide ongoing optimization and support 
                      to ensure your DevOps practices evolve with your business
                    </li>
                  </ul>
                  <p className="feature-text">
                    Partner with Ping4Support to accelerate your DevOps journey and achieve continuous 
                    delivery excellence.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Section */}
          <section className="why-choose-section">
            <div className="container-fluid custom-container">
              <h2 className="why-choose-title">
                Why Choose <span className="text-violet">Our DevOps</span> Services?
              </h2>
              <p className="why-choose-subtitle">
                Comprehensive DevOps solutions with shared, dedicated, and custom support models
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

export default DevOpsSupport;