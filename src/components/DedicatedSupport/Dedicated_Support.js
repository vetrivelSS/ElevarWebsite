// import React from 'react';
// import { Link } from 'react-router-dom';

// export default function DedicatedSupport() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
//       {/* Hero Section */}
//       <section className="relative py-20 px-4 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-3xl"></div>
//         <div className="container mx-auto relative z-10">
//           <div className="max-w-4xl mx-auto text-center">
//             <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//               Dedicated Support
//             </h1>
//             <p className="text-xl text-gray-300 mb-8">
//               Personalized IT Support Tailored to Your Business Needs
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Overview Section */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <div className="bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-700">
//             <h2 className="text-3xl font-bold mb-6 text-purple-400">Why Choose Dedicated Support?</h2>
//             <p className="text-gray-300 text-lg leading-relaxed mb-6">
//               Get a dedicated team of IT professionals who understand your business inside and out. Our dedicated support 
//               services provide you with consistent, reliable expertise that grows with your organization.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Benefits */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Benefits</h2>
//           <div className="grid md:grid-cols-2 gap-8">
//             {[
//               { 
//                 title: 'Assigned Expert Team', 
//                 desc: 'Dedicated specialists who know your infrastructure intimately',
//                 icon: '👥'
//               },
//               { 
//                 title: 'Proactive Monitoring', 
//                 desc: 'Continuous monitoring to prevent issues before they occur',
//                 icon: '🔍'
//               },
//               { 
//                 title: 'Priority Response', 
//                 desc: 'Guaranteed response times with highest priority support',
//                 icon: '⚡'
//               },
//               { 
//                 title: 'Strategic Planning', 
//                 desc: 'Long-term IT strategy aligned with business goals',
//                 icon: '📊'
//               },
//               { 
//                 title: 'Custom SLAs', 
//                 desc: 'Service level agreements tailored to your requirements',
//                 icon: '📋'
//               },
//               { 
//                 title: 'Regular Reviews', 
//                 desc: 'Periodic performance reviews and optimization recommendations',
//                 icon: '🔄'
//               }
//             ].map((benefit, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-purple-500">
//                 <div className="text-4xl mb-4">{benefit.icon}</div>
//                 <h3 className="text-xl font-semibold mb-3 text-purple-400">{benefit.title}</h3>
//                 <p className="text-gray-400">{benefit.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Service Packages */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Service Packages</h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               { 
//                 name: 'Essential', 
//                 features: ['1 Dedicated Engineer', '8x5 Support Coverage', 'Monthly Reviews', 'Email & Phone Support', 'Standard Response Time']
//               },
//               { 
//                 name: 'Professional', 
//                 features: ['2-3 Dedicated Engineers', '24x7 Support Coverage', 'Weekly Reviews', 'All Communication Channels', 'Priority Response Time'],
//                 highlighted: true
//               },
//               { 
//                 name: 'Enterprise', 
//                 features: ['Full Dedicated Team', '24x7 Premium Support', 'Daily Status Updates', 'Dedicated Account Manager', 'Instant Response Time']
//               }
//             ].map((pkg, idx) => (
//               <div key={idx} className={`rounded-xl p-8 border transition-all ${
//                 pkg.highlighted 
//                   ? 'bg-gradient-to-br from-purple-600 to-pink-600 border-purple-400 transform scale-105' 
//                   : 'bg-gray-800 border-gray-700 hover:border-purple-500'
//               }`}>
//                 <h3 className="text-2xl font-bold mb-6 text-center">{pkg.name}</h3>
//                 <ul className="space-y-4">
//                   {pkg.features.map((feature, i) => (
//                     <li key={i} className="flex items-start">
//                       <span className="text-purple-400 mr-2">✓</span>
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 px-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20">
//         <div className="container mx-auto max-w-4xl text-center">
//           <h2 className="text-3xl font-bold mb-6">Elevate Your IT Support Experience</h2>
//           <p className="text-xl text-gray-300 mb-8">
//             Partner with us for dedicated support that truly understands your business
//           </p>
//           <Link 
//             to="/Contactus" 
//             className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105"
//           >
//             Get Started
//           </Link>
//         </div>
//       </section>
//     </div>
//   );
// }






























// // import { useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import "./Dedicated_Support.css";

// // // Import images
// // import heroImage from "../../assets/images/dedicated-support-hero.png";
// // import teamImage from "../../assets/images/dedicated-team.png";
// // import whyChooseImage from "../../assets/images/customer-service.png";
// // import pricingImage from "../../assets/images/pricing-plans.png";
// // import monitoringIcon from "../../assets/images/monitoring-icon.png";
// // import incidentIcon from "../../assets/images/incident-icon.png";
// // import proactiveIcon from "../../assets/images/proactive-icon.png";
// // import serviceIcon from "../../assets/images/service-desk-icon.png";
// // import vendorIcon from "../../assets/images/vendor-icon.png";
// // import knowledgeIcon from "../../assets/images/knowledge-icon.png";

// // export default function DedicatedSupport() {
// //   useEffect(() => {
// //     window.scrollTo(0, 0);
// //   }, []);

// //   const features = [
// //     "Each shared engineer works 8 hours a day and 5 days a week",
// //     "Well defined internal escalation policy",
// //     "Full server monitoring and server administration included",
// //     "Full support for pre-sales questions / tickets",
// //     "Unlimited helpdesk or email support"
// //   ];

// //   const additionalFeatures = [
// //     "Live support on your site included",
// //     "Ease of communication with the assigned engineer over instant messenger",
// //     "Proactive communication with datacenter or on-site staff"
// //   ];

// //   const services = [
// //     {
// //       icon: monitoringIcon,
// //       title: "Monitoring",
// //       description: "Comprehensive server monitoring and proactive issue detection"
// //     },
// //     {
// //       icon: incidentIcon,
// //       title: "Incident Management",
// //       description: "Quick response and resolution to critical incidents"
// //     },
// //     {
// //       icon: proactiveIcon,
// //       title: "Proactive Server Management",
// //       description: "Preventive maintenance and optimization"
// //     },
// //     {
// //       icon: serviceIcon,
// //       title: "End-user Service Desk",
// //       description: "Direct support for your customers and end users"
// //     },
// //     {
// //       icon: vendorIcon,
// //       title: "Vendor Escalations",
// //       description: "Seamless coordination with third-party vendors"
// //     },
// //     {
// //       icon: knowledgeIcon,
// //       title: "Knowledge Management",
// //       description: "Documentation and knowledge base development"
// //     }
// //   ];

// //   const whyChoosePoints = [
// //     {
// //       title: "Exclusive, Certified Experts",
// //       description: "Our RHCE and MCSE-certified engineers work solely for your company, providing deep technical expertise."
// //     },
// //     {
// //       title: "Cost-Effective & Scalable",
// //       description: "More affordable than an in-house team, with flexible hiring options—choose a single technician or an entire team as per your needs."
// //     },
// //     {
// //       title: "Fully White-Label & Confidential",
// //       description: "We operate under your brand name, ensuring intellectual property protection and customer trust."
// //     },
// //     {
// //       title: "Advanced Server Administration",
// //       description: "Handling L1-L3 technical issues, advanced troubleshooting, server monitoring, and proactive management."
// //     },
// //     {
// //       title: "24/7 Support Coverage",
// //       description: "Our engineers work round-the-clock, ensuring uninterrupted service and fast response times."
// //     },
// //     {
// //       title: "Seamless Integration",
// //       description: "Our team is trained on your systems, business processes, and workflows to function like an in-house team."
// //     },
// //     {
// //       title: "True Extension of Your Office",
// //       description: "We foster a collaborative work environment, ensuring smooth communication and efficient service delivery."
// //     }
// //   ];

// //   return (
// //     <>
// //       {/* Hero Section */}
// //       <section className="dedicated-support-hero">
// //         <div className="container-fluid custom-container">
// //           <div className="row align-items-center">
// //             <div className="col-lg-6 col-md-12">
// //               <div className="hero-content">
// //                 <h1 className="hero-title">Dedicated Support</h1>
// //                 <div className="breadcrumb">
// //                   <Link to="/">Home</Link> / Dedicated Support
// //                 </div>
// //               </div>
// //             </div>
// //             <div className="col-lg-6 col-md-12">
// //               <div className="hero-image">
// //                 <img src={heroImage} alt="Dedicated Support" />
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Section 1: Dedicated Support Team */}
// //       <section className="dedicated-team-section">
// //         <div className="container-fluid custom-container">
// //           <div className="row align-items-center">
// //             <div className="col-lg-6 col-md-12">
// //               <div className="section-content">
// //                 <h2 className="section-title">
// //                   1. Dedicated Support Team – Your Extended IT Workforce
// //                 </h2>
// //                 <p className="section-description">
// //                   For web hosting companies and data centers managing a large number of domains
// //                   and servers, Ping4Support provides a Dedicated Support Team that works as an extension
// //                   of your in-house staff—just in a different location. Whether you manage
// //                   managed or unmanaged servers, our expert engineers seamlessly integrate with
// //                   your operations, ensuring reliable, high-quality technical support while maintaining
// //                   your brand's identity.
// //                 </p>
// //               </div>
// //             </div>
// //             <div className="col-lg-6 col-md-12">
// //               <div className="section-image">
// //                 <img src={teamImage} alt="Dedicated Support Team" />
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Section 2: Why Choose */}
// //       <section className="why-choose-section">
// //         <div className="container-fluid custom-container">
// //           <div className="row align-items-center">
// //             <div className="col-lg-6 col-md-12">
// //               <div className="section-image">
// //                 <img src={whyChooseImage} alt="Why Choose Ping4Support" />
// //               </div>
// //             </div>
// //             <div className="col-lg-6 col-md-12">
// //               <div className="section-content">
// //                 <h2 className="section-title">
// //                   2. Why Choose Ping4Support's Dedicated Team?
// //                 </h2>
// //                 <ul className="why-choose-list">
// //                   {whyChoosePoints.map((point, index) => (
// //                     <li key={index}>
// //                       <div className="list-item-circle"></div>
// //                       <div>
// //                         <strong>{point.title}</strong> – {point.description}
// //                       </div>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Section 3: Plan Details & Pricing */}
// //       <section className="pricing-section">
// //         <div className="container-fluid custom-container">
// //           <div className="row align-items-center">
// //             <div className="col-lg-6 col-md-12">
// //               <div className="section-content">
// //                 <h2 className="section-title">3. Plan Details & Pricing</h2>
// //                 <p className="section-description">
// //                   Plans start at just $599/month – Whether you need a single dedicated support tech
// //                   or a fully managed team, Ping4Support has the right solution for you.
// //                 </p>
// //               </div>
// //             </div>
// //             <div className="col-lg-6 col-md-12">
// //               <div className="section-image">
// //                 <img src={pricingImage} alt="Pricing Plans" />
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Services Grid Section */}
// //       <section className="services-grid-section">
// //         <div className="container-fluid custom-container">
// //           <div className="row">
// //             {services.map((service, index) => (
// //               <div key={index} className="col-lg-4 col-md-6 col-12 mb-4">
// //                 <div className="service-card">
// //                   <div className="service-icon">
// //                     <img src={service.icon} alt={service.title} />
// //                   </div>
// //                   <h3 className="service-title">{service.title}</h3>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Features Section */}
// //       <section className="features-section">
// //         <div className="container-fluid custom-container">
// //           <h2 className="features-title">Features</h2>
// //           <div className="row">
// //             <div className="col-lg-6 col-md-12">
// //               <ul className="features-list">
// //                 {features.map((feature, index) => (
// //                   <li key={index}>
// //                     <div className="feature-circle"></div>
// //                     <span>{feature}</span>
// //                   </li>
// //                 ))}
// //               </ul>
// //             </div>
// //             <div className="col-lg-6 col-md-12">
// //               <ul className="features-list">
// //                 {additionalFeatures.map((feature, index) => (
// //                   <li key={index}>
// //                     <div className="feature-circle"></div>
// //                     <span>{feature}</span>
// //                   </li>
// //                 ))}
// //               </ul>
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA Section */}
// //       <section className="cta-section">
// //         <div className="container-fluid custom-container">
// //           <div className="cta-content">
// //             <h2>Ready to Get Started?</h2>
// //             <p>Contact us today to discuss your dedicated support needs</p>
// //             <Link to="/Contactus" className="cta-button">
// //               Get Started
// //             </Link>
// //           </div>
// //         </div>
// //       </section>
// //     </>
// //   );
// // }





import React, { useEffect } from 'react';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Dedicated_Support.css';

const DedicatedSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    { 
      title: 'Assigned Expert Team', 
      desc: 'Dedicated specialists who know your infrastructure intimately',
      icon: '👥'
    },
    { 
      title: 'Proactive Monitoring', 
      desc: 'Continuous monitoring to prevent issues before they occur',
      icon: '📡'
    },
    { 
      title: 'Priority Response', 
      desc: 'Guaranteed response times with highest priority support',
      icon: '⚡'
    },
    { 
      title: 'Strategic Planning', 
      desc: 'Long-term IT strategy aligned with business goals',
      icon: '📊'
    },
    { 
      title: 'Custom SLAs', 
      desc: 'Service level agreements tailored to your requirements',
      icon: '📋'
    },
    { 
      title: 'Regular Reviews', 
      desc: 'Periodic performance reviews and optimization recommendations',
      icon: '🔄'
    }
  ];

  const servicePackages = [
    { 
      name: 'Essential', 
      features: ['1 Dedicated Engineer', '8x5 Support Coverage', 'Monthly Reviews', 'Email & Phone Support', 'Standard Response Time']
    },
    { 
      name: 'Professional', 
      features: ['2-3 Dedicated Engineers', '24x7 Support Coverage', 'Weekly Reviews', 'All Communication Channels', 'Priority Response Time'],
      highlighted: true
    },
    { 
      name: 'Enterprise', 
      features: ['Full Dedicated Team', '24x7 Premium Support', 'Daily Status Updates', 'Dedicated Account Manager', 'Instant Response Time']
    }
  ];

  const whyChooseFeatures = [
    'Exclusive, Certified Experts',
    'Cost-Effective & Scalable',
    'Fully White-Label & Confidential',
    'Advanced Server Administration',
    '24/7 Support Coverage',
    'Seamless Integration',
    'True Extension of Your Office',
    'Proactive Maintenance',
    'Customized Solutions',
    'Transparent Communication',
    'Proven Track Record',
    'Industry Best Practices'
  ];

  return (
    <>
      <Head />
      <div className="dedicated-support-wrapper">
        <div className="dedicated-support-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Dedicated Support</h1>
                  <p className="hero-subtitle">Personalized IT Support Tailored to Your Business Needs</p>
                </div>
                <div className="hero-image">
                  <div className="dedicated-illustration">
                    <div className="support-team">👥</div>
                    <div className="dedicated-badge">Dedicated</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Overview Section */}
          <section className="overview-section">
            <div className="container-fluid custom-container">
              <div className="overview-content">
                <h2 className="section-title">Why Choose Dedicated Support?</h2>
                <p className="section-description">
                  Get a dedicated team of IT professionals who understand your business inside and out. Our dedicated support 
                  services provide you with consistent, reliable expertise that grows with your organization.
                </p>
              </div>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Benefits</h2>
              <div className="benefits-grid">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="benefit-card">
                    <div className="benefit-icon">{benefit.icon}</div>
                    <h3 className="benefit-title">{benefit.title}</h3>
                    <p className="benefit-desc">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Feature Details Section 1 */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <div className="feature-grid">
                <div className="feature-content">
                  <h2 className="feature-number">1.</h2>
                  <h3 className="feature-title">
                    Dedicated Support Team – Your Extended IT Workforce
                  </h3>
                  <p className="feature-text">
                    For web hosting companies and data centers managing a large number of domains
                    and servers, our Dedicated Support Team works as an extension
                    of your in-house staff—just in a different location. Whether you manage
                    managed or unmanaged servers, our expert engineers seamlessly integrate with
                    your operations, ensuring reliable, high-quality technical support while maintaining
                    your brand's identity.
                  </p>
                </div>
                <div className="feature-image">
                  <div className="team-illustration">
                    <div className="team-icon">👨‍💼</div>
                    <div className="support-circle"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Feature Details Section 2 */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <div className="feature-grid feature-reverse">
                <div className="feature-image">
                  <div className="team-illustration">
                    <div className="team-icon">🎯</div>
                    <div className="support-circle"></div>
                  </div>
                </div>
                <div className="feature-content">
                  <h2 className="feature-number">2.</h2>
                  <h3 className="feature-title">Comprehensive Support Expertise</h3>
                  <ul className="feature-list">
                    <li>
                      <span className="list-icon">◯</span>
                      <span><strong>Certified Experts On-Demand</strong> – Our team includes Microsoft, Red Hat, 
                      and cPanel-certified engineers with deep expertise in web hosting and server management</span>
                    </li>
                    <li>
                      <span className="list-icon">◯</span>
                      <span><strong>Round-the-Clock Coverage</strong> – Our 24×7 Network Operations Center (NOC) 
                      ensures your customers get instant support anytime</span>
                    </li>
                    <li>
                      <span className="list-icon">◯</span>
                      <span><strong>Multi-Level Support</strong> – We provide Level 1, Level 2, and Level 3 technical support, 
                      troubleshooting issues quickly and effectively</span>
                    </li>
                    <li>
                      <span className="list-icon">◯</span>
                      <span><strong>Fully Scalable & Cost-Effective</strong> – Scale your support effortlessly 
                      while reducing operational costs</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Features */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Why Our Clients Like Us?</h2>
              <p className="section-subtitle">We offer shared, semi-dedicated and Dedicated support models.</p>
              <div className="why-choose-grid">
                {whyChooseFeatures.map((feature, index) => (
                  <div key={index} className="why-choose-item">
                    <span className="check-icon">✓</span>
                    <span className="feature-name">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Service Packages */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Service Packages</h2>
              <div className="packages-grid">
                {servicePackages.map((pkg, idx) => (
                  <div key={idx} className={`package-card ${pkg.highlighted ? 'highlighted' : ''}`}>
                    <h3 className="package-name">{pkg.name}</h3>
                    <ul className="package-features">
                      {pkg.features.map((feature, i) => (
                        <li key={i}>
                          <span className="check-icon">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="cta-section">
            <div className="container-fluid custom-container">
              <div className="cta-content">
                <h2 className="cta-title">Elevate Your IT Support Experience</h2>
                <p className="cta-text">
                  Partner with us for dedicated support that truly understands your business
                </p>
                <a href="/Contactus" className="cta-button">
                  Get Started
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DedicatedSupport;