import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Monitoring_Support.css';

const MonitoringSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChooseFeatures = [
    { icon: '✓', text: 'Real-Time Monitoring' },
    { icon: '✓', text: 'Intelligent Alerting' },
    { icon: '✓', text: 'Custom Dashboards' },
    { icon: '✓', text: 'Log Management' },
    { icon: '✓', text: 'Performance Analytics' },
    { icon: '✓', text: 'Infrastructure Monitoring' },
    { icon: '✓', text: 'Application Monitoring' },
    { icon: '✓', text: 'Cloud Resource Tracking' },
    { icon: '✓', text: 'Security Event Monitoring' },
    { icon: '✓', text: 'Auto-Remediation' },
    { icon: '✓', text: 'Historical Analysis' },
    { icon: '✓', text: '24/7 Monitoring Coverage' }
  ];

  return (
    <>
      <Head />
      <div className="monitoring-wrapper">
        <div className="monitoring-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Monitoring Support</h1>
                  <p className="hero-breadcrumb">Home / Monitoring Support</p>
                </div>
                <div className="hero-image">
                  <div className="monitoring-illustration">
                    <div className="dashboard-visual">
                      <div className="monitoring-badge">
                        <span>Real-Time</span>
                        <span>Monitoring</span>
                      </div>
                      <span className="active-badge">Active</span>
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
                <span className="text-emerald">Comprehensive</span>{' '}
                <span className="text-teal">Infrastructure Monitoring</span>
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
                    Proactive Monitoring & Alerting
                  </h3>
                  <p className="feature-text">
                    At Ping4Support, we provide comprehensive monitoring solutions that give you 
                    real-time visibility into your entire infrastructure, applications, and services. 
                    Stay ahead of issues with our proactive approach that enables problem resolution 
                    before they impact your business. We support leading monitoring platforms including 
                    Prometheus, Grafana, Nagios, Zabbix, Datadog, New Relic, ELK Stack, and Splunk.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="realtime-illustration">
                    <div className="realtime-figure"></div>
                    <div className="metrics-badge">Live Metrics</div>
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
                  <div className="alerting-illustration">
                    <div className="alerting-figure"></div>
                    <div className="alert-label">Smart Alerts</div>
                    <div className="analytics-shield">Active</div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">Intelligent Alerting & Response</h3>
                  <p className="feature-text">
                    Our intelligent alerting system provides multi-channel notifications through email, 
                    SMS, Slack, PagerDuty, and more. We implement alert correlation to reduce noise and 
                    escalation policies to ensure critical issues reach the right team members. Automated 
                    response capabilities include self-healing systems, runbook automation, and incident 
                    workflow management to minimize downtime.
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
                    Complete Observability Stack
                  </h3>
                  <p className="feature-text">
                    We monitor everything from infrastructure (servers, networks, storage) to applications 
                    (performance, errors, throughput), databases (queries, connections, replication), cloud 
                    resources (AWS, Azure, GCP metrics), containers & Kubernetes (pod health, resource usage), 
                    and security events (intrusion detection, compliance). Our centralized logging provides 
                    log aggregation, analysis, and correlation for comprehensive visibility.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="analytics-illustration">
                    <div className="analytics-figure"></div>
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
                  <div className="tools-illustration">
                    <div className="tools-figure"></div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">4.</h2>
                  <h3 className="feature-title">
                    Why Choose Ping4Support for Monitoring?
                  </h3>
                  <ul className="feature-list">
                    <li>
                      <strong>Expert Implementation</strong> – Our certified engineers implement and 
                      optimize monitoring solutions tailored to your specific infrastructure and 
                      application needs
                    </li>
                    <li>
                      <strong>Custom Dashboards</strong> – We create visual, role-based dashboards 
                      with interactive charts and mobile access for monitoring on the go
                    </li>
                    <li>
                      <strong>Historical Analysis</strong> – Leverage trend analysis, capacity planning, 
                      performance baselines, and root cause analysis for continuous improvement
                    </li>
                    <li>
                      <strong>Flexible Service Tiers</strong> – Choose from Basic, Advanced, or 
                      Enterprise monitoring packages based on your requirements and budget
                    </li>
                  </ul>
                  <p className="feature-text">
                    Partner with Ping4Support to gain complete visibility and control over your IT 
                    infrastructure with comprehensive monitoring solutions.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Section */}
          <section className="why-choose-section">
            <div className="container-fluid custom-container">
              <h2 className="why-choose-title">
                Why Choose <span className="text-emerald">Our Monitoring</span> Solutions?
              </h2>
              <p className="why-choose-subtitle">
                Comprehensive observability with real-time insights and proactive alerting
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

export default MonitoringSupport;