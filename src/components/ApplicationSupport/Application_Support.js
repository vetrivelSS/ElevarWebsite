// import React from 'react';
// import { Link } from 'react-router-dom';

// export default function ApplicationSupport() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
//       {/* Hero Section */}
//       <section className="relative py-20 px-4 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 to-green-600/20 backdrop-blur-3xl"></div>
//         <div className="container mx-auto relative z-10">
//           <div className="max-w-4xl mx-auto text-center">
//             <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-teal-400 to-green-400 bg-clip-text text-transparent">
//               Application Support Services
//             </h1>
//             <p className="text-xl text-gray-300 mb-8">
//               Complete Lifecycle Application Management & Maintenance
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Overview Section */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <div className="bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-700">
//             <h2 className="text-3xl font-bold mb-6 text-teal-400">End-to-End Application Support</h2>
//             <p className="text-gray-300 text-lg leading-relaxed mb-6">
//               Keep your business-critical applications running smoothly with our comprehensive application support services. 
//               From maintenance and troubleshooting to performance optimization and upgrades, we ensure your applications 
//               deliver consistent value to your organization.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Support Types */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Application Types We Support</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               { name: 'Web Applications', icon: '🌐' },
//               { name: 'Mobile Apps', icon: '📱' },
//               { name: 'Desktop Software', icon: '💻' },
//               { name: 'Enterprise Apps', icon: '🏢' },
//               { name: 'SaaS Platforms', icon: '☁️' },
//               { name: 'Legacy Systems', icon: '🗄️' },
//               { name: 'Microservices', icon: '🔗' },
//               { name: 'APIs', icon: '🔌' }
//             ].map((type, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-teal-500">
//                 <div className="text-4xl mb-3">{type.icon}</div>
//                 <h3 className="text-lg font-semibold text-teal-400">{type.name}</h3>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Core Services */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Our Application Support Services</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//               { 
//                 title: 'Application Maintenance', 
//                 desc: 'Regular updates, bug fixes, and preventive maintenance',
//                 icon: '🔧'
//               },
//               { 
//                 title: 'Performance Optimization', 
//                 desc: 'Code optimization, database tuning, and caching strategies',
//                 icon: '⚡'
//               },
//               { 
//                 title: 'Incident Management', 
//                 desc: 'Rapid troubleshooting and resolution of application issues',
//                 icon: '🚨'
//               },
//               { 
//                 title: 'Version Upgrades', 
//                 desc: 'Seamless upgrades to latest versions and frameworks',
//                 icon: '🔄'
//               },
//               { 
//                 title: 'Integration Support', 
//                 desc: 'Third-party API integration and middleware management',
//                 icon: '🔗'
//               },
//               { 
//                 title: 'User Support', 
//                 desc: 'Helpdesk support for application users and stakeholders',
//                 icon: '👥'
//               },
//               { 
//                 title: 'Monitoring & Alerting', 
//                 desc: 'Proactive monitoring with automated alerts',
//                 icon: '📊'
//               },
//               { 
//                 title: 'Documentation', 
//                 desc: 'Maintain technical and user documentation',
//                 icon: '📚'
//               },
//               { 
//                 title: 'Backup & Recovery', 
//                 desc: 'Data backup strategies and disaster recovery planning',
//                 icon: '💾'
//               }
//             ].map((service, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-teal-500">
//                 <div className="text-4xl mb-4">{service.icon}</div>
//                 <h3 className="text-xl font-semibold mb-3 text-teal-400">{service.title}</h3>
//                 <p className="text-gray-400">{service.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Support Levels */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Support Levels</h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               {
//                 level: 'L1 Support',
//                 title: 'Basic Support',
//                 description: 'First line of support for common issues',
//                 responsibilities: ['User queries', 'Password resets', 'Basic troubleshooting', 'Ticket logging', 'Issue escalation']
//               },
//               {
//                 level: 'L2 Support',
//                 title: 'Technical Support',
//                 description: 'In-depth technical investigation',
//                 responsibilities: ['Complex troubleshooting', 'Configuration changes', 'Minor enhancements', 'Performance issues', 'Integration problems']
//               },
//               {
//                 level: 'L3 Support',
//                 title: 'Expert Support',
//                 description: 'Advanced technical expertise',
//                 responsibilities: ['Architecture changes', 'Critical incidents', 'Code modifications', 'Root cause analysis', 'Major enhancements']
//               }
//             ].map((tier, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-teal-500 transition-all">
//                 <div className="text-teal-400 font-semibold mb-2">{tier.level}</div>
//                 <h3 className="text-2xl font-bold mb-2">{tier.title}</h3>
//                 <p className="text-gray-400 mb-4">{tier.description}</p>
//                 <ul className="space-y-2">
//                   {tier.responsibilities.map((item, i) => (
//                     <li key={i} className="flex items-start">
//                       <span className="text-teal-400 mr-2">✓</span>
//                       <span className="text-gray-300">{item}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Technology Stack */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Technology Expertise</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               {
//                 category: 'Frontend',
//                 techs: ['React', 'Angular', 'Vue.js', 'Next.js']
//               },
//               {
//                 category: 'Backend',
//                 techs: ['Node.js', 'Java', 'Python', '.NET']
//               },
//               {
//                 category: 'Databases',
//                 techs: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis']
//               },
//               {
//                 category: 'Cloud',
//                 techs: ['AWS', 'Azure', 'GCP', 'Heroku']
//               }
//             ].map((stack, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
//                 <h3 className="text-xl font-bold mb-4 text-teal-400">{stack.category}</h3>
//                 <ul className="space-y-2">
//                   {stack.techs.map((tech, i) => (
//                     <li key={i} className="flex items-center text-gray-300">
//                       <span className="text-teal-400 mr-2">▸</span>
//                       {tech}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Support Process */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Our Support Process</h2>
//           <div className="grid md:grid-cols-5 gap-6">
//             {[
//               { step: '1', title: 'Report', desc: 'Issue reported via ticket/call/email' },
//               { step: '2', title: 'Triage', desc: 'Classify and prioritize the issue' },
//               { step: '3', title: 'Diagnose', desc: 'Identify root cause of problem' },
//               { step: '4', title: 'Resolve', desc: 'Implement fix or workaround' },
//               { step: '5', title: 'Verify', desc: 'Confirm resolution with user' }
//             ].map((phase, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center border border-gray-700 hover:border-teal-500 transition-all">
//                 <div className="w-16 h-16 bg-teal-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                   <span className="text-2xl font-bold text-teal-400">{phase.step}</span>
//                 </div>
//                 <h3 className="text-lg font-semibold mb-2 text-teal-400">{phase.title}</h3>
//                 <p className="text-gray-400 text-sm">{phase.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* SLA Commitments */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">SLA Commitments</h2>
//           <div className="grid md:grid-cols-4 gap-6">
//             {[
//               { priority: 'Critical', response: '15 minutes', resolution: '4 hours', icon: '🔴' },
//               { priority: 'High', response: '1 hour', resolution: '8 hours', icon: '🟠' },
//               { priority: 'Medium', response: '4 hours', resolution: '24 hours', icon: '🟡' },
//               { priority: 'Low', response: '8 hours', resolution: '48 hours', icon: '🟢' }
//             ].map((sla, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-all border border-gray-700">
//                 <div className="text-4xl mb-3">{sla.icon}</div>
//                 <h3 className="text-xl font-semibold mb-4 text-teal-400">{sla.priority}</h3>
//                 <div className="space-y-2 text-sm">
//                   <p className="text-gray-300">Response: <span className="text-white font-semibold">{sla.response}</span></p>
//                   <p className="text-gray-300">Resolution: <span className="text-white font-semibold">{sla.resolution}</span></p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Benefits */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Our Application Support?</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               { title: 'Expert Team', desc: 'Skilled developers and support engineers', icon: '👨‍💻' },
//               { title: 'Reduced Downtime', desc: '99.9% application availability', icon: '⚡' },
//               { title: 'Cost Effective', desc: '40% lower than in-house support', icon: '💰' },
//               { title: '24/7 Availability', desc: 'Round-the-clock support coverage', icon: '🕐' }
//             ].map((benefit, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-all border border-gray-700">
//                 <div className="text-4xl mb-3">{benefit.icon}</div>
//                 <h3 className="text-lg font-semibold mb-2 text-teal-400">{benefit.title}</h3>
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
//                 name: 'Basic',
//                 features: ['8x5 support', 'Email & ticket', 'Monthly maintenance', 'Standard SLAs', 'Basic monitoring']
//               },
//               {
//                 name: 'Professional',
//                 features: ['24x7 support', 'Phone & chat', 'Weekly maintenance', 'Priority SLAs', 'Advanced monitoring', 'Dedicated engineer'],
//                 highlighted: true
//               },
//               {
//                 name: 'Enterprise',
//                 features: ['24x7 premium', 'All channels', 'Daily proactive checks', 'Custom SLAs', 'Full monitoring', 'Dedicated team']
//               }
//             ].map((pkg, idx) => (
//               <div key={idx} className={`rounded-xl p-8 border transition-all ${
//                 pkg.highlighted 
//                   ? 'bg-gradient-to-br from-teal-600 to-green-600 border-teal-400 transform scale-105' 
//                   : 'bg-gray-800 border-gray-700 hover:border-teal-500'
//               }`}>
//                 <h3 className="text-2xl font-bold mb-6 text-center">{pkg.name}</h3>
//                 <ul className="space-y-4">
//                   {pkg.features.map((feature, i) => (
//                     <li key={i} className="flex items-start">
//                       <span className="text-teal-400 mr-2">✓</span>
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
//       <section className="py-16 px-4 bg-gradient-to-r from-teal-600/20 to-green-600/20">
//         <div className="container mx-auto max-w-4xl text-center">
//           <h2 className="text-3xl font-bold mb-6">Keep Your Applications Running Smoothly</h2>
//           <p className="text-xl text-gray-300 mb-8">
//             Partner with our application support experts for reliable, responsive service
//           </p>
//           <Link 
//             to="/Contactus" 
//             className="inline-block bg-gradient-to-r from-teal-500 to-green-500 px-8 py-4 rounded-lg font-semibold hover:from-teal-600 hover:to-green-600 transition-all transform hover:scale-105"
//           >
//             Get Application Support
//           </Link>
//         </div>
//       </section>
//     </div>
//   );
// }





import React, { useEffect } from 'react';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './Application_Support.css';

const ApplicationSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const supportTypes = [
    { name: 'Web Applications', icon: '🌐' },
    { name: 'Mobile Apps', icon: '📱' },
    { name: 'Desktop Software', icon: '💻' },
    { name: 'Enterprise Apps', icon: '🏢' },
    { name: 'SaaS Platforms', icon: '☁️' },
    { name: 'Legacy Systems', icon: '🗄️' },
    { name: 'Microservices', icon: '🔗' },
    { name: 'APIs', icon: '🔌' }
  ];

  const coreServices = [
    { 
      title: 'Application Maintenance', 
      desc: 'Regular updates, bug fixes, and preventive maintenance',
      icon: '🔧'
    },
    { 
      title: 'Performance Optimization', 
      desc: 'Code optimization, database tuning, and caching strategies',
      icon: '⚡'
    },
    { 
      title: 'Incident Management', 
      desc: 'Rapid troubleshooting and resolution of application issues',
      icon: '🚨'
    },
    { 
      title: 'Version Upgrades', 
      desc: 'Seamless upgrades to latest versions and frameworks',
      icon: '🔄'
    },
    { 
      title: 'Integration Support', 
      desc: 'Third-party API integration and middleware management',
      icon: '🔗'
    },
    { 
      title: 'User Support', 
      desc: 'Helpdesk support for application users and stakeholders',
      icon: '👥'
    },
    { 
      title: 'Monitoring & Alerting', 
      desc: 'Proactive monitoring with automated alerts',
      icon: '📊'
    },
    { 
      title: 'Documentation', 
      desc: 'Maintain technical and user documentation',
      icon: '📚'
    },
    { 
      title: 'Backup & Recovery', 
      desc: 'Data backup strategies and disaster recovery planning',
      icon: '💾'
    }
  ];

  const supportLevels = [
    {
      level: 'L1 Support',
      title: 'Basic Support',
      description: 'First line of support for common issues',
      responsibilities: ['User queries', 'Password resets', 'Basic troubleshooting', 'Ticket logging', 'Issue escalation']
    },
    {
      level: 'L2 Support',
      title: 'Technical Support',
      description: 'In-depth technical investigation',
      responsibilities: ['Complex troubleshooting', 'Configuration changes', 'Minor enhancements', 'Performance issues', 'Integration problems']
    },
    {
      level: 'L3 Support',
      title: 'Expert Support',
      description: 'Advanced technical expertise',
      responsibilities: ['Architecture changes', 'Critical incidents', 'Code modifications', 'Root cause analysis', 'Major enhancements']
    }
  ];

  const techStack = [
    {
      category: 'Frontend',
      techs: ['React', 'Angular', 'Vue.js', 'Next.js']
    },
    {
      category: 'Backend',
      techs: ['Node.js', 'Java', 'Python', '.NET']
    },
    {
      category: 'Databases',
      techs: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis']
    },
    {
      category: 'Cloud',
      techs: ['AWS', 'Azure', 'GCP', 'Heroku']
    }
  ];

  const supportProcess = [
    { step: '1', title: 'Report', desc: 'Issue reported via ticket/call/email' },
    { step: '2', title: 'Triage', desc: 'Classify and prioritize the issue' },
    { step: '3', title: 'Diagnose', desc: 'Identify root cause of problem' },
    { step: '4', title: 'Resolve', desc: 'Implement fix or workaround' },
    { step: '5', title: 'Verify', desc: 'Confirm resolution with user' }
  ];

  const slaCommitments = [
    { priority: 'Critical', response: '15 minutes', resolution: '4 hours', icon: '🔴' },
    { priority: 'High', response: '1 hour', resolution: '8 hours', icon: '🟠' },
    { priority: 'Medium', response: '4 hours', resolution: '24 hours', icon: '🟡' },
    { priority: 'Low', response: '8 hours', resolution: '48 hours', icon: '🟢' }
  ];

  const benefits = [
    { title: 'Expert Team', desc: 'Skilled developers and support engineers', icon: '👨‍💻' },
    { title: 'Reduced Downtime', desc: '99.9% application availability', icon: '⚡' },
    { title: 'Cost Effective', desc: '40% lower than in-house support', icon: '💰' },
    { title: '24/7 Availability', desc: 'Round-the-clock support coverage', icon: '🕐' }
  ];

  const supportPackages = [
    {
      name: 'Basic',
      features: ['8x5 support', 'Email & ticket', 'Monthly maintenance', 'Standard SLAs', 'Basic monitoring']
    },
    {
      name: 'Professional',
      features: ['24x7 support', 'Phone & chat', 'Weekly maintenance', 'Priority SLAs', 'Advanced monitoring', 'Dedicated engineer'],
      highlighted: true
    },
    {
      name: 'Enterprise',
      features: ['24x7 premium', 'All channels', 'Daily proactive checks', 'Custom SLAs', 'Full monitoring', 'Dedicated team']
    }
  ];

  return (
    <>
      <Head />
      <div className="application-support-wrapper">
        <div className="application-support-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">Application Support Services</h1>
                  <p className="hero-subtitle">Complete Lifecycle Application Management & Maintenance</p>
                </div>
                <div className="hero-image">
                  <div className="app-illustration">
                    <div className="app-icon">💻</div>
                    <div className="support-badge">24/7</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Overview Section */}
          <section className="overview-section">
            <div className="container-fluid custom-container">
              <div className="overview-content">
                <h2 className="section-title">End-to-End Application Support</h2>
                <p className="section-description">
                  Keep your business-critical applications running smoothly with our comprehensive application support services. 
                  From maintenance and troubleshooting to performance optimization and upgrades, we ensure your applications 
                  deliver consistent value to your organization.
                </p>
              </div>
            </div>
          </section>

          {/* Support Types */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Application Types We Support</h2>
              <div className="types-grid">
                {supportTypes.map((type, idx) => (
                  <div key={idx} className="type-card">
                    <div className="type-icon">{type.icon}</div>
                    <h3 className="type-name">{type.name}</h3>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Core Services */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Our Application Support Services</h2>
              <div className="services-grid">
                {coreServices.map((service, idx) => (
                  <div key={idx} className="service-card">
                    <div className="service-icon">{service.icon}</div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Support Levels */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Support Levels</h2>
              <div className="levels-grid">
                {supportLevels.map((tier, idx) => (
                  <div key={idx} className="level-card">
                    <div className="level-badge">{tier.level}</div>
                    <h3 className="level-title">{tier.title}</h3>
                    <p className="level-desc">{tier.description}</p>
                    <ul className="level-list">
                      {tier.responsibilities.map((item, i) => (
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

          {/* Technology Stack */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Technology Expertise</h2>
              <div className="tech-grid">
                {techStack.map((stack, idx) => (
                  <div key={idx} className="tech-card">
                    <h3 className="tech-category">{stack.category}</h3>
                    <ul className="tech-list">
                      {stack.techs.map((tech, i) => (
                        <li key={i}>
                          <span className="tech-bullet">▸</span>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Support Process */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Our Support Process</h2>
              <div className="process-grid">
                {supportProcess.map((phase, idx) => (
                  <div key={idx} className="process-card">
                    <div className="process-step">{phase.step}</div>
                    <h3 className="process-title">{phase.title}</h3>
                    <p className="process-desc">{phase.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SLA Commitments */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">SLA Commitments</h2>
              <div className="sla-grid">
                {slaCommitments.map((sla, idx) => (
                  <div key={idx} className="sla-card">
                    <div className="sla-icon">{sla.icon}</div>
                    <h3 className="sla-priority">{sla.priority}</h3>
                    <div className="sla-details">
                      <p>Response: <span>{sla.response}</span></p>
                      <p>Resolution: <span>{sla.resolution}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Why Choose Our Application Support?</h2>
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
                <h2 className="cta-title">Keep Your Applications Running Smoothly</h2>
                <p className="cta-text">
                  Partner with our application support experts for reliable, responsive service
                </p>
                <a href="/Contactus" className="cta-button">
                  Get Application Support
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

export default ApplicationSupport;