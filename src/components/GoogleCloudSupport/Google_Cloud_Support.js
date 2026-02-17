import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Google_Cloud_Support.css';

const GoogleCloudSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChooseFeatures = [
    { icon: '✓', text: 'Google Cloud Certified Experts' },
    { icon: '✓', text: 'GKE & Kubernetes Management' },
    { icon: '✓', text: 'BigQuery Analytics Solutions' },
    { icon: '✓', text: 'AI/ML Integration (Vertex AI)' },
    { icon: '✓', text: 'Cloud Migration Services' },
    { icon: '✓', text: 'Cost Optimization Strategies' },
    { icon: '✓', text: 'Security & Compliance (IAM)' },
    { icon: '✓', text: 'Cloud Run & Serverless' },
    { icon: '✓', text: 'Workspace Integration' },
    { icon: '✓', text: '24/7 GCP Support' },
    { icon: '✓', text: 'Multi-Cloud with Anthos' },
    { icon: '✓', text: 'DevOps on GCP' }
  ];

  return (
    <>
      <Head />
      <div className="google-cloud-wrapper">
        <div className="google-cloud-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Google Cloud Support</h1>
                  <p className="hero-breadcrumb">Home / Google Cloud Support</p>
                </div>
                <div className="hero-image">
                  <div className="gcp-illustration">
                    <div className="cloud-services">
                      <div className="gcp-badge">
                        <span>Google</span>
                        <span>Cloud</span>
                      </div>
                      <span className="certified-badge">GCP Certified</span>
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
                <span className="text-red">Google Cloud</span>{' '}
                <span className="text-yellow">Platform</span>{' '}
                <span className="text-blue">Excellence</span>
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
                    Harness the Power of Google's Cloud Platform
                  </h3>
                  <p className="feature-text">
                    At Ping4Support, we help you leverage Google Cloud Platform's innovative 
                    technologies and services. From AI/ML to data analytics and containerized 
                    applications, our GCP-certified experts provide comprehensive support for your 
                    cloud journey. We specialize in utilizing GCP's cutting-edge features including 
                    BigQuery for analytics, Vertex AI for machine learning, and GKE for container 
                    orchestration.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="compute-illustration">
                    <div className="compute-figure"></div>
                    <div className="gke-badge">GCP Ready</div>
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
                  <div className="kubernetes-illustration">
                    <div className="kubernetes-figure"></div>
                    <div className="ml-label">GKE Managed</div>
                    <div className="analytics-shield">Kubernetes</div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">GKE & Container Management Excellence</h3>
                  <p className="feature-text">
                    Google Kubernetes Engine (GKE) is at the heart of modern cloud-native 
                    applications. Our team provides expert GKE cluster management, including setup, 
                    configuration, scaling, and security hardening. We implement best practices for 
                    containerized workloads, service mesh integration with Istio, and seamless CI/CD 
                    pipelines using Cloud Build and Cloud Deploy.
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
                    AI/ML & Data Analytics Solutions
                  </h3>
                  <p className="feature-text">
                    Unlock the power of your data with Google Cloud's advanced analytics and AI/ML 
                    services. We help you implement BigQuery data warehouses for petabyte-scale 
                    analytics, deploy machine learning models using Vertex AI and AutoML, and build 
                    real-time data pipelines with Dataflow and Pub/Sub. Our expertise extends to 
                    Looker for business intelligence and data visualization.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="ai-illustration">
                    <div className="ai-figure"></div>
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
                  <div className="bigquery-illustration">
                    <div className="bigquery-figure"></div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">4.</h2>
                  <h3 className="feature-title">
                    Why Choose Ping4Support for Google Cloud?
                  </h3>
                  <ul className="feature-list">
                    <li>
                      <strong>GCP-Certified Professionals</strong> – Our team holds Google Cloud 
                      certifications including Professional Cloud Architect, Professional Data Engineer, 
                      and Professional Cloud DevOps Engineer
                    </li>
                    <li>
                      <strong>Innovation-Focused</strong> – We help you leverage the latest GCP 
                      features and services, from serverless computing with Cloud Run to hybrid 
                      deployments with Anthos
                    </li>
                    <li>
                      <strong>Cost Optimization</strong> – We implement strategies to optimize your 
                      GCP spending including committed use discounts, sustained use discounts, and 
                      preemptible VM instances
                    </li>
                    <li>
                      <strong>Complete Support</strong> – From migration and architecture design to 
                      ongoing management and optimization, we provide end-to-end GCP support
                    </li>
                  </ul>
                  <p className="feature-text">
                    Transform your business with Google Cloud Platform's cutting-edge technologies 
                    and Ping4Support's expert guidance and management.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Section */}
          <section className="why-choose-section">
            <div className="container-fluid custom-container">
              <h2 className="why-choose-title">
                Why Choose <span className="text-blue">Our GCP</span> Services?
              </h2>
              <p className="why-choose-subtitle">
                Comprehensive Google Cloud Platform support with certified experts and proven solutions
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

export default GoogleCloudSupport;