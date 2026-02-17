import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Kubernetes_Container_Support.css';

const KubernetesContainerSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChooseFeatures = [
    { icon: '✓', text: 'Kubernetes Expertise' },
    { icon: '✓', text: 'Docker & Containerization' },
    { icon: '✓', text: 'GKE, EKS, AKS Support' },
    { icon: '✓', text: 'Helm Chart Management' },
    { icon: '✓', text: 'Service Mesh (Istio)' },
    { icon: '✓', text: 'CI/CD Integration' },
    { icon: '✓', text: 'Auto-Scaling Configuration' },
    { icon: '✓', text: 'Security Hardening' },
    { icon: '✓', text: 'Monitoring & Logging' },
    { icon: '✓', text: 'Disaster Recovery' },
    { icon: '✓', text: 'Cost Optimization' },
    { icon: '✓', text: '24/7 K8s Support' }
  ];

  return (
    <>
      <Head />
      <div className="kubernetes-wrapper">
        <div className="kubernetes-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Kubernetes & Container Support</h1>
                  <p className="hero-breadcrumb">Home / Kubernetes & Container Support</p>
                </div>
                <div className="hero-image">
                  <div className="k8s-illustration">
                    <div className="container-pods">
                      <div className="k8s-badge">
                        <span>Cloud</span>
                        <span>Native</span>
                      </div>
                      <span className="helm-badge">K8s Ready</span>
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
                <span className="text-indigo">Expert Management</span>{' '}
                <span className="text-purple">for Cloud-Native Infrastructure</span>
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
                    Container Orchestration Excellence
                  </h3>
                  <p className="feature-text">
                    At Ping4Support, we help organizations navigate the complexities of containerized 
                    environments with specialized Kubernetes and container support services. Our expert 
                    team deploys, manages, and scales cloud-native applications with confidence across 
                    all major platforms including Kubernetes, Docker, OpenShift, Rancher, EKS (AWS), 
                    AKS (Azure), GKE (Google Cloud), and Helm for package management.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="cluster-illustration">
                    <div className="cluster-figure"></div>
                    <div className="pod-badge">Pods Running</div>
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
                  <div className="orchestration-illustration">
                    <div className="orchestration-figure"></div>
                    <div className="container-label">Orchestrated</div>
                    <div className="orchestration-shield">Managed</div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">Comprehensive Cluster Management</h3>
                  <p className="feature-text">
                    We provide complete cluster management services including installation, configuration, 
                    and lifecycle management of Kubernetes clusters. Our services cover CI/CD integration 
                    with automated pipelines for containerized applications, security hardening with pod 
                    security policies, RBAC, and network policies, plus monitoring & logging through 
                    Prometheus, Grafana, and ELK stack integration.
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
                    Advanced Kubernetes Features
                  </h3>
                  <p className="feature-text">
                    Our expertise extends to advanced Kubernetes capabilities including auto-scaling 
                    (HPA, VPA, and cluster autoscaler), service mesh implementation with Istio and 
                    Linkerd, storage management for persistent volumes and CSI drivers, disaster recovery 
                    with backup strategies and cluster migration, and performance tuning for resource 
                    optimization and bottleneck identification.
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
                  <div className="scaling-illustration">
                    <div className="scaling-figure"></div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">4.</h2>
                  <h3 className="feature-title">
                    Why Choose Ping4Support for Kubernetes?
                  </h3>
                  <ul className="feature-list">
                    <li>
                      <strong>Cloud-Native Experts</strong> – Our certified Kubernetes administrators 
                      and architects bring deep expertise in container orchestration and microservices
                    </li>
                    <li>
                      <strong>Best Practices Implementation</strong> – We follow twelve-factor app 
                      methodology and industry standards for cloud-native application development
                    </li>
                    <li>
                      <strong>Security-First Approach</strong> – Zero-trust architecture, encryption, 
                      and compliance enforcement across all containerized workloads
                    </li>
                    <li>
                      <strong>Flexible Support Models</strong> – Choose from Managed Support, DevOps 
                      Integration, or Consulting & Training packages based on your needs
                    </li>
                  </ul>
                  <p className="feature-text">
                    Let Ping4Support optimize your cloud-native journey with expert Kubernetes and 
                    container management services.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Section */}
          <section className="why-choose-section">
            <div className="container-fluid custom-container">
              <h2 className="why-choose-title">
                Why Choose <span className="text-indigo">Our Kubernetes</span> Services?
              </h2>
              <p className="why-choose-subtitle">
                Expert container orchestration with comprehensive support and best practices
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

export default KubernetesContainerSupport;