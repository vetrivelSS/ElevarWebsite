// import React from 'react';
// import { Link } from 'react-router-dom';

// export default function AzureSupport() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
//       {/* Hero Section */}
//       <section className="relative py-20 px-4 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-3xl"></div>
//         <div className="container mx-auto relative z-10">
//           <div className="max-w-4xl mx-auto text-center">
//             <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
//               Azure Support Services
//             </h1>
//             <p className="text-xl text-gray-300 mb-8">
//               Expert Microsoft Azure Cloud Management & Solutions
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Overview Section */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <div className="bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-700">
//             <h2 className="text-3xl font-bold mb-6 text-blue-400">Enterprise Azure Solutions</h2>
//             <p className="text-gray-300 text-lg leading-relaxed mb-6">
//               Maximize your Microsoft Azure investment with our comprehensive support services. From migration to 
//               optimization, our certified Azure experts ensure your cloud infrastructure runs efficiently and securely.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Azure Services We Support */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Azure Services We Manage</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               { name: 'Virtual Machines', icon: '💻', desc: 'Compute' },
//               { name: 'App Services', icon: '🌐', desc: 'Web Apps' },
//               { name: 'SQL Database', icon: '🗄️', desc: 'Databases' },
//               { name: 'Functions', icon: '⚡', desc: 'Serverless' },
//               { name: 'AKS', icon: '☸️', desc: 'Kubernetes' },
//               { name: 'Storage', icon: '💾', desc: 'Blob & Files' },
//               { name: 'Virtual Network', icon: '🔐', desc: 'Networking' },
//               { name: 'Active Directory', icon: '👥', desc: 'Identity' }
//             ].map((service, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-blue-500">
//                 <div className="text-4xl mb-3">{service.icon}</div>
//                 <h3 className="text-lg font-semibold text-blue-400 mb-1">{service.name}</h3>
//                 <p className="text-gray-400 text-sm">{service.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Core Services */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Our Azure Services</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//               { 
//                 title: 'Cloud Architecture', 
//                 desc: 'Azure Well-Architected Framework implementation',
//                 icon: '🏗️'
//               },
//               { 
//                 title: 'Azure Migration', 
//                 desc: 'Lift-and-shift and cloud-native migration strategies',
//                 icon: '🚀'
//               },
//               { 
//                 title: 'Hybrid Cloud', 
//                 desc: 'Azure Arc, Stack, and on-premise integration',
//                 icon: '🔄'
//               },
//               { 
//                 title: 'Identity Management', 
//                 desc: 'Azure AD, B2C, SSO, and MFA implementation',
//                 icon: '🔐'
//               },
//               { 
//                 title: 'Monitoring & Analytics', 
//                 desc: 'Azure Monitor, Log Analytics, Application Insights',
//                 icon: '📊'
//               },
//               { 
//                 title: 'Backup & Recovery', 
//                 desc: 'Azure Backup, Site Recovery, and disaster recovery',
//                 icon: '🛡️'
//               },
//               { 
//                 title: 'Cost Management', 
//                 desc: 'Azure Cost Management, reservations, and optimization',
//                 icon: '💰'
//               },
//               { 
//                 title: 'DevOps Services', 
//                 desc: 'Azure DevOps, Pipelines, Repos, and Boards',
//                 icon: '⚙️'
//               },
//               { 
//                 title: 'Security Center', 
//                 desc: 'Threat protection, compliance, and security posture',
//                 icon: '🔒'
//               }
//             ].map((service, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-blue-500">
//                 <div className="text-4xl mb-4">{service.icon}</div>
//                 <h3 className="text-xl font-semibold mb-3 text-blue-400">{service.title}</h3>
//                 <p className="text-gray-400">{service.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Specialized Solutions */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Specialized Azure Solutions</h2>
//           <div className="grid md:grid-cols-2 gap-8">
//             {[
//               {
//                 title: 'AI & Machine Learning',
//                 features: ['Azure ML', 'Cognitive Services', 'Bot Services', 'OpenAI Service', 'Computer Vision'],
//                 icon: '🤖'
//               },
//               {
//                 title: 'Data & Analytics',
//                 features: ['Synapse Analytics', 'Data Factory', 'Databricks', 'Power BI', 'Data Lake'],
//                 icon: '📊'
//               },
//               {
//                 title: 'IoT Solutions',
//                 features: ['IoT Hub', 'IoT Central', 'Digital Twins', 'Time Series Insights', 'Sphere'],
//                 icon: '📡'
//               },
//               {
//                 title: 'Enterprise Integration',
//                 features: ['Logic Apps', 'Service Bus', 'Event Grid', 'API Management', 'Functions'],
//                 icon: '🔗'
//               }
//             ].map((solution, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all">
//                 <div className="flex items-center mb-4">
//                   <span className="text-4xl mr-4">{solution.icon}</span>
//                   <h3 className="text-xl font-bold text-blue-400">{solution.title}</h3>
//                 </div>
//                 <ul className="space-y-2">
//                   {solution.features.map((feature, i) => (
//                     <li key={i} className="flex items-center text-gray-300">
//                       <span className="text-blue-400 mr-2">▸</span>
//                       {feature}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Microsoft 365 Integration */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Microsoft 365 Integration</h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               {
//                 title: 'Teams & Collaboration',
//                 items: ['Microsoft Teams setup', 'SharePoint Online', 'OneDrive integration', 'Yammer']
//               },
//               {
//                 title: 'Exchange & Email',
//                 items: ['Exchange Online', 'Email security', 'Compliance policies', 'Migration services']
//               },
//               {
//                 title: 'Security & Compliance',
//                 items: ['Defender for Cloud', 'Compliance Manager', 'Data Loss Prevention', 'Information Protection']
//               }
//             ].map((section, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
//                 <h3 className="text-xl font-bold mb-4 text-blue-400">{section.title}</h3>
//                 <ul className="space-y-2">
//                   {section.items.map((item, i) => (
//                     <li key={i} className="flex items-start text-gray-300">
//                       <span className="text-blue-400 mr-2 mt-1">✓</span>
//                       <span>{item}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Benefits */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Our Azure Support?</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               { title: 'Microsoft Certified', desc: 'Azure certified professionals', icon: '🏆' },
//               { title: 'Enterprise Grade', desc: 'Fortune 500 experience', icon: '🏢' },
//               { title: 'Cost Effective', desc: '25-35% cost reduction', icon: '💵' },
//               { title: '24/7 Support', desc: 'Always available assistance', icon: '⏰' }
//             ].map((benefit, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-all border border-gray-700">
//                 <div className="text-4xl mb-3">{benefit.icon}</div>
//                 <h3 className="text-lg font-semibold mb-2 text-blue-400">{benefit.title}</h3>
//                 <p className="text-gray-400 text-sm">{benefit.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Support Packages */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Support Packages</h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               {
//                 name: 'Essential',
//                 features: ['Business hours support', 'Monthly reviews', 'Basic monitoring', 'Cost reports', 'Email & phone']
//               },
//               {
//                 name: 'Professional',
//                 features: ['24x7 support', 'Weekly reviews', 'Advanced monitoring', 'Optimization', 'Priority access', 'Dedicated team'],
//                 highlighted: true
//               },
//               {
//                 name: 'Enterprise',
//                 features: ['24x7 premium support', 'Daily check-ins', 'Full automation', 'Custom SLAs', 'Immediate response', 'Cloud architect']
//               }
//             ].map((pkg, idx) => (
//               <div key={idx} className={`rounded-xl p-8 border transition-all ${
//                 pkg.highlighted 
//                   ? 'bg-gradient-to-br from-blue-600 to-cyan-600 border-blue-400 transform scale-105' 
//                   : 'bg-gray-800 border-gray-700 hover:border-blue-500'
//               }`}>
//                 <h3 className="text-2xl font-bold mb-6 text-center">{pkg.name}</h3>
//                 <ul className="space-y-4">
//                   {pkg.features.map((feature, i) => (
//                     <li key={i} className="flex items-start">
//                       <span className="text-blue-400 mr-2">✓</span>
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
//       <section className="py-16 px-4 bg-gradient-to-r from-blue-600/20 to-cyan-600/20">
//         <div className="container mx-auto max-w-4xl text-center">
//           <h2 className="text-3xl font-bold mb-6">Transform with Azure</h2>
//           <p className="text-xl text-gray-300 mb-8">
//             Let our Azure experts guide your cloud transformation journey
//           </p>
//           <Link 
//             to="/Contactus" 
//             className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all transform hover:scale-105"
//           >
//             Start with Azure
//           </Link>
//         </div>
//       </section>
//     </div>
//   );
// }


















import React, { useEffect } from 'react';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Azure_Support.css';

const AzureSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const azureServices = [
    { name: 'Virtual Machines', icon: '💻', desc: 'Compute' },
    { name: 'App Services', icon: '🌐', desc: 'Web Apps' },
    { name: 'SQL Database', icon: '🗄️', desc: 'Databases' },
    { name: 'Functions', icon: '⚡', desc: 'Serverless' },
    { name: 'AKS', icon: '☸️', desc: 'Kubernetes' },
    { name: 'Storage', icon: '💾', desc: 'Blob & Files' },
    { name: 'Virtual Network', icon: '🔒', desc: 'Networking' },
    { name: 'Active Directory', icon: '👥', desc: 'Identity' }
  ];

  const coreServices = [
    { title: 'Cloud Architecture', desc: 'Azure Well-Architected Framework implementation', icon: '🗝️' },
    { title: 'Azure Migration', desc: 'Lift-and-shift and cloud-native migration strategies', icon: '🚀' },
    { title: 'Hybrid Cloud', desc: 'Azure Arc, Stack, and on-premise integration', icon: '🔄' },
    { title: 'Identity Management', desc: 'Azure AD, B2C, SSO, and MFA implementation', icon: '🔑' },
    { title: 'Monitoring & Analytics', desc: 'Azure Monitor, Log Analytics, Application Insights', icon: '📊' },
    { title: 'Backup & Recovery', desc: 'Azure Backup, Site Recovery, and disaster recovery', icon: '🛡️' },
    { title: 'Cost Management', desc: 'Azure Cost Management, reservations, and optimization', icon: '💰' },
    { title: 'DevOps Services', desc: 'Azure DevOps, Pipelines, Repos, and Boards', icon: '⚙️' },
    { title: 'Security Center', desc: 'Threat protection, compliance, and security posture', icon: '🔐' }
  ];

  const specializedSolutions = [
    {
      title: 'AI & Machine Learning',
      features: ['Azure ML', 'Cognitive Services', 'Bot Services', 'OpenAI Service', 'Computer Vision'],
      icon: '🤖'
    },
    {
      title: 'Data & Analytics',
      features: ['Synapse Analytics', 'Data Factory', 'Databricks', 'Power BI', 'Data Lake'],
      icon: '📊'
    },
    {
      title: 'IoT Solutions',
      features: ['IoT Hub', 'IoT Central', 'Digital Twins', 'Time Series Insights', 'Sphere'],
      icon: '📡'
    },
    {
      title: 'Enterprise Integration',
      features: ['Logic Apps', 'Service Bus', 'Event Grid', 'API Management', 'Functions'],
      icon: '🔗'
    }
  ];

  const microsoft365Integration = [
    {
      title: 'Teams & Collaboration',
      items: ['Microsoft Teams setup', 'SharePoint Online', 'OneDrive integration', 'Yammer']
    },
    {
      title: 'Exchange & Email',
      items: ['Exchange Online', 'Email security', 'Compliance policies', 'Migration services']
    },
    {
      title: 'Security & Compliance',
      items: ['Defender for Cloud', 'Compliance Manager', 'Data Loss Prevention', 'Information Protection']
    }
  ];

  const benefits = [
    { title: 'Microsoft Certified', desc: 'Azure certified professionals', icon: '🏆' },
    { title: 'Enterprise Grade', desc: 'Fortune 500 experience', icon: '🏢' },
    { title: 'Cost Effective', desc: '25-35% cost reduction', icon: '💵' },
    { title: '24/7 Support', desc: 'Always available assistance', icon: '⏰' }
  ];

  const supportPackages = [
    {
      name: 'Essential',
      features: ['Business hours support', 'Monthly reviews', 'Basic monitoring', 'Cost reports', 'Email & phone']
    },
    {
      name: 'Professional',
      features: ['24x7 support', 'Weekly reviews', 'Advanced monitoring', 'Optimization', 'Priority access', 'Dedicated team'],
      highlighted: true
    },
    {
      name: 'Enterprise',
      features: ['24x7 premium support', 'Daily check-ins', 'Full automation', 'Custom SLAs', 'Immediate response', 'Cloud architect']
    }
  ];

  return (
    <>
      <Head />
      <div className="azure-support-wrapper">
        <div className="azure-support-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Azure Support Services</h1>
                  <p className="hero-subtitle">Expert Microsoft Azure Cloud Management & Solutions</p>
                </div>
                <div className="hero-image">
                  <div className="azure-illustration">
                    <div className="azure-logo">☁️</div>
                    <div className="azure-badge">Azure</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Overview Section */}
          <section className="overview-section">
            <div className="container-fluid custom-container">
              <div className="overview-content">
                <h2 className="section-title">Enterprise Azure Solutions</h2>
                <p className="section-description">
                  Maximize your Microsoft Azure investment with our comprehensive support services. From migration to 
                  optimization, our certified Azure experts ensure your cloud infrastructure runs efficiently and securely.
                </p>
              </div>
            </div>
          </section>

          {/* Azure Services We Support */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Azure Services We Manage</h2>
              <div className="services-grid">
                {azureServices.map((service, idx) => (
                  <div key={idx} className="service-card">
                    <div className="service-icon">{service.icon}</div>
                    <h3 className="service-name">{service.name}</h3>
                    <p className="service-desc">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Core Services */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Our Azure Services</h2>
              <div className="core-services-grid">
                {coreServices.map((service, idx) => (
                  <div key={idx} className="core-service-card">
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
              <h2 className="section-title">Specialized Azure Solutions</h2>
              <div className="specialized-grid">
                {specializedSolutions.map((solution, idx) => (
                  <div key={idx} className="specialized-card">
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

          {/* Microsoft 365 Integration */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Microsoft 365 Integration</h2>
              <div className="m365-grid">
                {microsoft365Integration.map((section, idx) => (
                  <div key={idx} className="m365-card">
                    <h3 className="m365-title">{section.title}</h3>
                    <ul className="m365-list">
                      {section.items.map((item, i) => (
                        <li key={i}>
                          <span className="check-icon">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Why Choose Our Azure Support?</h2>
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

          {/* Support Packages */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Support Packages</h2>
              <div className="packages-grid">
                {supportPackages.map((pkg, idx) => (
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
                <h2 className="cta-title">Transform with Azure</h2>
                <p className="cta-text">
                  Let our Azure experts guide your cloud transformation journey
                </p>
                <a href="/Contactus" className="cta-button">
                  Start with Azure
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

export default AzureSupport;