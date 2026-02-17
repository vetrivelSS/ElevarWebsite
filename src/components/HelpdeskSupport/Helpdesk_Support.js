import React, { useEffect } from 'react';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Helpdesk_Support.css';

const HelpdeskSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whyChooseFeatures = [
    { icon: '✓', text: '100% White Label' },
    { icon: '✓', text: '24*7*365 Support' },
    { icon: '✓', text: 'Credibility and Reliability' },
    { icon: '✓', text: '5Day Free Trial' },
    { icon: '✓', text: 'On Demand Support' },
    { icon: '✓', text: 'Quick Setup Time(No Fee)' },
    { icon: '✓', text: 'Customer Centric Approach' },
    { icon: '✓', text: 'World Class Infrastructure' },
    { icon: '✓', text: 'Information Security' },
    { icon: '✓', text: 'Cost Effective Solution' },
    { icon: '✓', text: 'Custom Plans' },
    { icon: '✓', text: 'Customer Delight' }
  ];

  return (
    <>
      <Head />
      <div className="helpdesk-wrapper">
        <div className="helpdesk-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Help Desk Support</h1>
                  <p className="hero-breadcrumb">Home / Help Desk Support</p>
                </div>
                <div className="hero-image">
                  <div className="helpdesk-illustration">
                    <div className="person-at-desk">
                      <div className="laptop-screen"></div>
                      <div className="person-figure"></div>
                      <div className="email-envelope">
                        <span className="new-badge">NEW</span>
                      </div>
                      <div className="helpdesk-sign">
                        <span>Helpdesk</span>
                        <span>Support</span>
                      </div>
                      <div className="plant-decoration"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Web Hosting Support Banner */}
          <section className="support-banner">
            <div className="container-fluid custom-container">
              <h2 className="section-title">
                <span className="text-pink">Web Hosting</span>{' '}
                <span className="text-blue">Support</span>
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
                    Reliable & White-Label 24×7 Helpdesk Support by Ping4Support
                  </h3>
                  <p className="feature-text">
                    At Ping4Support, we offer seamless outsourced helpdesk support designed to enhance 
                    your hosting business while maintaining your brand's integrity. Our expert team handles 
                    ticket support via your helpdesk or email, ensuring your customers receive fast and 
                    professional assistance—just as if it were coming directly from your in-house team.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="support-agent-illustration">
                    <div className="agent-figure"></div>
                    <div className="chat-bubbles"></div>
                    <div className="notification-badge">85</div>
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
                  <div className="consultation-illustration">
                    <div className="consultation-figure"></div>
                    <div className="question-marks"></div>
                    <div className="consultation-label">Consultation</div>
                    <div className="support-badge">24/7</div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">Comprehensive Support Under One Plan</h3>
                  <p className="feature-text">
                    With our fully managed helpdesk support plans, you get more than just ticket resolution. 
                    We include server administration and proactive monitoring, eliminating the need for 
                    separate expenses. Our certified engineers manage technical issues efficiently, allowing 
                    you to focus on growing your business.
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
                    100% White-Label Support – Representing Your Brand
                  </h3>
                  <p className="feature-text">
                    We understand that when we support your customers, we represent your company and brand. 
                    That's why we ensure complete anonymity and a seamless customer experience, maintaining 
                    your brand's reputation and customer trust.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="brand-illustration">
                    <div className="brand-figure"></div>
                    <div className="brand-heart">BRAND</div>
                    <div className="brand-icons">
                      <div className="icon-satisfaction">SATISFACTION</div>
                      <div className="icon-support">SUPPORT</div>
                      <div className="icon-reward">REWARD</div>
                      <div className="icon-quality">QUALITY</div>
                      <div className="icon-trust">TRUST</div>
                      <div className="icon-price">PRICE</div>
                    </div>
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
                  <div className="customer-service-illustration">
                    <div className="customer-service-figure"></div>
                    <div className="service-week-badge">CUSTOMER SERVICE WEEK</div>
                    <div className="coffee-cup"></div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">4.</h2>
                  <h3 className="feature-title">
                    Why Choose Ping4Support's 24×7 Helpdesk Support?
                  </h3>
                  <ul className="feature-list">
                    <li>
                      <strong>Certified Experts On-Demand</strong> – Our team includes Microsoft, Red Hat, 
                      and cPanel-certified engineers with deep expertise in web hosting and server management
                    </li>
                    <li>
                      <strong>Round-the-Clock Coverage</strong> – Our 24×7 Network Operations Center (NOC) 
                      ensures your customers get instant support anytime, even when your team is offline
                    </li>
                    <li>
                      <strong>Multi-Level Support</strong> – We provide Level 1 & Level 2 technical support, 
                      troubleshooting issues quickly and effectively.
                    </li>
                    <li>
                      <strong>Fully Scalable & Cost-Effective</strong> – Scale your support effortlessly 
                      while reducing operational costs.
                    </li>
                  </ul>
                  <p className="feature-text">
                    Whether you're looking to outsource helpdesk support for the first time or need a more 
                    reliable and experienced support partner, Ping4Support is here to help.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Why Our Clients Like Us Section */}
          <section className="why-choose-section">
            <div className="container-fluid custom-container">
              <h2 className="why-choose-title">
                Why <span className="text-pink">Our Clients</span> Like Us?
              </h2>
              <p className="why-choose-subtitle">
                We offer shared, semi-dedicated and Dedicated support models.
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

export default HelpdeskSupport;