import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Multi_Cloud_Support.css';

const MultiCloudSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChooseFeatures = [
    { icon: '✓', text: 'Avoid Vendor Lock-In' },
    { icon: '✓', text: 'Best-of-Breed Solutions' },
    { icon: '✓', text: 'Cost Optimization' },
    { icon: '✓', text: 'Enhanced Resilience' },
    { icon: '✓', text: 'AWS, Azure, GCP Support' },
    { icon: '✓', text: 'Unified Management' },
    { icon: '✓', text: 'Cross-Cloud Migration' },
    { icon: '✓', text: 'Disaster Recovery' },
    { icon: '✓', text: 'Compliance Flexibility' },
    { icon: '✓', text: 'Global Coverage' },
    { icon: '✓', text: 'Workload Distribution' },
    { icon: '✓', text: '24/7 Expert Support' }
  ];

  return (
    <>
      <Head />
      <div className="multi-cloud-wrapper">
        <div className="multi-cloud-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Multi-Cloud Support</h1>
                  <p className="hero-breadcrumb">Home / Multi-Cloud Support</p>
                </div>
                <div className="hero-image">
                  <div className="multi-cloud-illustration">
                    <div className="clouds-network">
                      <div className="multi-cloud-badge">
                        <span>Multi</span>
                        <span>Cloud</span>
                      </div>
                      <span className="unified-badge">Unified</span>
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
                <span className="text-purple">Unified Management</span>{' '}
                <span className="text-pink">Across</span>{' '}
                <span className="text-indigo">All Cloud Platforms</span>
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
                    Multi-Cloud Strategy Excellence
                  </h3>
                  <p className="feature-text">
                    At Ping4Support, we maximize flexibility and minimize vendor lock-in with our 
                    comprehensive multi-cloud support services. We help you leverage the best features 
                    of AWS, Azure, GCP, and other cloud providers while maintaining unified governance, 
                    security, and cost control across your entire cloud infrastructure. Our approach 
                    ensures you can choose the right cloud service for each workload without compromise.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="strategy-illustration">
                    <div className="strategy-figure"></div>
                    <div className="cloud-badge">Multi Cloud</div>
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
                  <div className="management-illustration">
                    <div className="management-figure"></div>
                    <div className="provider-label">AWS • Azure • GCP</div>
                    <div className="unified-shield">Managed</div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">Unified Management & Governance</h3>
                  <p className="feature-text">
                    Managing multiple cloud platforms doesn't have to be complex. We provide a single 
                    pane of glass for all your cloud resources through advanced orchestration tools like 
                    Terraform, Pulumi, and cloud-native management platforms. Our unified approach 
                    includes centralized monitoring, security policies, cost management, and compliance 
                    tracking across all your cloud environments.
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
                    Cost Optimization & Best-of-Breed Selection
                  </h3>
                  <p className="feature-text">
                    Leverage competitive pricing and use each cloud provider's strengths. Run compute 
                    workloads on AWS EC2, utilize Azure's enterprise integrations, and harness GCP's 
                    data analytics capabilities—all while we optimize costs across platforms. Our 
                    intelligent workload placement and cross-cloud cost analysis ensures you're always 
                    getting the best value for your cloud investments.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="cost-illustration">
                    <div className="cost-figure"></div>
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
                  <div className="flexibility-illustration">
                    <div className="flexibility-figure"></div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">4.</h2>
                  <h3 className="feature-title">
                    Why Choose Ping4Support for Multi-Cloud?
                  </h3>
                  <ul className="feature-list">
                    <li>
                      <strong>Platform Expertise</strong> – Our team is certified across AWS, Azure, 
                      GCP, and other major cloud platforms with deep expertise in multi-cloud 
                      architectures
                    </li>
                    <li>
                      <strong>Enhanced Resilience</strong> – Distribute workloads across clouds to 
                      minimize single points of failure and improve availability and disaster recovery
                    </li>
                    <li>
                      <strong>Freedom to Choose</strong> – No vendor lock-in means you can select the 
                      best services from each provider and switch when it makes business sense
                    </li>
                    <li>
                      <strong>Complete Support</strong> – From strategy and design to implementation 
                      and ongoing management, we handle your entire multi-cloud environment
                    </li>
                  </ul>
                  <p className="feature-text">
                    Partner with Ping4Support to unlock the full potential of multi-cloud architecture 
                    while maintaining simplicity and control.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Section */}
          <section className="why-choose-section">
            <div className="container-fluid custom-container">
              <h2 className="why-choose-title">
                Why Choose <span className="text-purple">Multi-Cloud</span> Strategy?
              </h2>
              <p className="why-choose-subtitle">
                Flexible, resilient, and cost-effective cloud solutions across multiple providers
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

export default MultiCloudSupport;