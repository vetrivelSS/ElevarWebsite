// import React from 'react';
// import './AboutUs.css';

// const AboutUs = () => {
//   const services = [
//     {
//       id: 1,
//       title: "Software Development Services",
//       description: "Building robust, scalable, and future-ready software applications.",
//       icon: "💻"
//     },
//     {
//       id: 2,
//       title: "Web Development",
//       description: "Creating responsive, user-friendly, and high-performing websites to enhance digital presence.",
//       icon: "🌐"
//     },
//     {
//       id: 3,
//       title: "Mobile Application Development",
//       description: "Designing intuitive mobile apps that deliver seamless user experiences across platforms.",
//       icon: "📱"
//     },
//     {
//       id: 4,
//       title: "Data Warehousing",
//       description: "Enabling businesses to harness the power of data for informed decision-making.",
//       icon: "📊"
//     },
//     {
//       id: 5,
//       title: "Customized ERP Solutions",
//       description: "Developing ERP systems tailored to streamline operations and drive efficiency.",
//       icon: "⚙️"
//     },
//     {
//       id: 6,
//       title: "SAP Implementation",
//       description: "Helping enterprises achieve business excellence through end-to-end SAP deployment and support.",
//       icon: "🏢"
//     }
//   ];

//   const coreValues = [
//     {
//       id: 1,
//       title: "Innovation",
//       description: "We embrace creativity and emerging technologies to deliver solutions that keep businesses ahead of the curve.",
//       icon: "💡"
//     },
//     {
//       id: 2,
//       title: "Customer Success",
//       description: "Our clients' growth and satisfaction are at the heart of everything we do.",
//       icon: "🎯"
//     },
//     {
//       id: 3,
//       title: "Integrity",
//       description: "We operate with transparency, honesty, and accountability in all our engagements.",
//       icon: "🤝"
//     },
//     {
//       id: 4,
//       title: "Collaboration",
//       description: "We believe in the power of teamwork and long-term partnerships to achieve shared goals.",
//       icon: "👥"
//     },
//     {
//       id: 5,
//       title: "Quality Excellence",
//       description: "We are committed to delivering reliable, scalable, and future-ready solutions that meet the highest standards.",
//       icon: "⭐"
//     }
//   ];

//   return (
//     <div className="aboutus-container">
//       {/* Header Section */}
//       <div className="aboutus-header">
//         <div className="header-logo">
//           <div className="logo-icon">E</div>
//           <div className="logo-text">
//             <span className="logo-main">ELEVAR TECHNOLOGY</span>
//             <span className="logo-tagline">INNOVATE TRANSFORM ELEVATE</span>
//           </div>
//         </div>
//         <h1 className="header-title">Elevating business with smart Digital solutions</h1>
//       </div>

//       {/* About Us Section */}
//       <div className="aboutus-content">
//         <div className="content-wrapper">
//           <h2 className="section-title">About Us</h2>
          
//           <div className="tagline-box">
//             <p className="company-tagline">"Innovate, transform, elevate."</p>
//           </div>

//           <div className="description-section">
//             <p className="description-text">
//               At Elevar Technology, we are driven by innovation, expertise, and a commitment to transforming businesses through cutting-edge technology solutions. Founded with a vision to empower organizations of all sizes, we specialize in delivering end-to-end software development services that are tailored to meet the unique needs of every client.
//             </p>
//             <p className="description-text">
//               With a highly skilled team of professionals, Elevar Technology provides a wide range of IT solutions including:
//             </p>
//           </div>

//           {/* Services Grid */}
//           <div className="services-grid">
//             {services.map((service) => (
//               <div key={service.id} className="service-card">
//                 <div className="service-icon">{service.icon}</div>
//                 <h3 className="service-title">{service.title}</h3>
//                 <p className="service-description">{service.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Vision & Mission Section */}
//       <div className="vision-mission-section">
//         <div className="content-wrapper">
//           <div className="vm-grid">
//             <div className="vm-card vision-card">
//               <h2 className="vm-title">Our Vision</h2>
//               <p className="vm-text">
//                 To be a globally recognized technology partner that helps organizations of all sizes harness the power of digital innovation. We aspire to continuously evolve with emerging technologies, enabling businesses to stay ahead in an ever-changing digital world.
//               </p>
//             </div>

//             <div className="vm-card mission-card">
//               <h2 className="vm-title">Our Mission</h2>
//               <p className="vm-text">
//                 To empower businesses with innovative, reliable, and scalable technology solutions that drive growth, efficiency, and digital transformation. We are committed to delivering excellence through collaboration, integrity, and cutting edge expertise in software, web, mobile, data, and ERP systems.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Core Values Section */}
//       <div className="core-values-section">
//         <div className="content-wrapper">
//           <h2 className="section-title">Our Core Values</h2>
          
//           <div className="values-grid">
//             {coreValues.map((value) => (
//               <div key={value.id} className="value-card">
//                 <div className="value-icon">{value.icon}</div>
//                 <h3 className="value-title">{value.title}</h3>
//                 <p className="value-description">{value.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="aboutus-footer">
//         <div className="footer-wave"></div>
//         <div className="footer-content">
//           <div className="footer-logo">
//             <div className="logo-icon-small">E</div>
//             <div className="logo-text-small">
//               <span className="logo-main-small">ELEVAR TECHNOLOGY</span>
//               <span className="logo-tagline-small">INNOVATE TRANSFORM ELEVATE</span>
//             </div>
//           </div>
//           <p className="footer-website">🌐 www.elevartechnology.com</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AboutUs;





















import React from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const AboutUs = () => {
  const services = [
    {
      id: 1,
      title: "Software Development Services",
      description: "Building robust, scalable, and future-ready software applications.",
      icon: "💻"
    },
    {
      id: 2,
      title: "Web Development",
      description: "Creating responsive, user-friendly, and high-performing websites to enhance digital presence.",
      icon: "🌐"
    },
    {
      id: 3,
      title: "Mobile Application Development",
      description: "Designing intuitive mobile apps that deliver seamless user experiences across platforms.",
      icon: "📱"
    },
    {
      id: 4,
      title: "Data Warehousing",
      description: "Enabling businesses to harness the power of data for informed decision-making.",
      icon: "📊"
    },
    {
      id: 5,
      title: "Customized ERP Solutions",
      description: "Developing ERP systems tailored to streamline operations and drive efficiency.",
      icon: "⚙️"
    },
    {
      id: 6,
      title: "SAP Implementation",
      description: "Helping enterprises achieve business excellence through end-to-end SAP deployment and support.",
      icon: "🏢"
    }
  ];

  const coreValues = [
    {
      id: 1,
      title: "Innovation",
      description: "We embrace creativity and emerging technologies to deliver solutions that keep businesses ahead of the curve.",
      icon: "💡"
    },
    {
      id: 2,
      title: "Customer Success",
      description: "Our clients' growth and satisfaction are at the heart of everything we do.",
      icon: "🎯"
    },
    {
      id: 3,
      title: "Integrity",
      description: "We operate with transparency, honesty, and accountability in all our engagements.",
      icon: "🤝"
    },
    {
      id: 4,
      title: "Collaboration",
      description: "We believe in the power of teamwork and long-term partnerships to achieve shared goals.",
      icon: "👥"
    },
    {
      id: 5,
      title: "Quality Excellence",
      description: "We are committed to delivering reliable, scalable, and future-ready solutions that meet the highest standards.",
      icon: "⭐"
    }
  ];

  return (
    <div>
      <div className="aboutus-header">
        {/* Banner Section */}
        <section className="aboutus-banner">
          <div className="container-fluid custom-container">
            <div className="aboutus-content">
              <div className="row">
                <div className="col-lg-8 col-md-12">
                  <div className="aboutus-content-head">
                    <div>
                      <ul className="breadcrumb">
                        <li>
                          <Link to="/">Home</Link>
                        </li>
                        <li>
                          <Link to="/">Company</Link>
                        </li>
                        <li>About Us</li>
                      </ul>
                    </div>
                    <h2>About Elevar Technology</h2>
                    <p>
                      Transforming businesses through innovation, expertise, and cutting-edge
                      technology solutions tailored to your needs.
                    </p>
                  </div>
                </div>
                <div className="col-lg-4 col-md-12"></div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="aboutus-main-content">
          <div className="container-fluid custom-container">
            <h2 className="section-title">About Us</h2>
            
            <div className="tagline-box">
              <p className="company-tagline">"Innovate, transform, elevate."</p>
            </div>

            <div className="description-section">
              <p className="description-text">
                At Elevar Technology, we are driven by innovation, expertise, and a commitment to transforming businesses through cutting-edge technology solutions. Founded with a vision to empower organizations of all sizes, we specialize in delivering end-to-end software development services that are tailored to meet the unique needs of every client.
              </p>
              <p className="description-text">
                With a highly skilled team of professionals, Elevar Technology provides a wide range of IT solutions including:
              </p>
            </div>

            {/* Services Grid */}
            <div className="services-grid">
              {services.map((service) => (
                <div key={service.id} className="service-card">
                  <div className="service-icon">{service.icon}</div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="vision-mission-section">
          <div className="container-fluid custom-container">
            <div className="vm-grid">
              <div className="vm-card vision-card">
                <h2 className="vm-title">Our Vision</h2>
                <p className="vm-text">
                  To be a globally recognized technology partner that helps organizations of all sizes harness the power of digital innovation. We aspire to continuously evolve with emerging technologies, enabling businesses to stay ahead in an ever-changing digital world.
                </p>
              </div>

              <div className="vm-card mission-card">
                <h2 className="vm-title">Our Mission</h2>
                <p className="vm-text">
                  To empower businesses with innovative, reliable, and scalable technology solutions that drive growth, efficiency, and digital transformation. We are committed to delivering excellence through collaboration, integrity, and cutting edge expertise in software, web, mobile, data, and ERP systems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="core-values-section">
          <div className="container-fluid custom-container">
            <h2 className="section-title">Our Core Values</h2>
            
            <div className="values-grid">
              {coreValues.map((value) => (
                <div key={value.id} className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="aboutus-footer">
          <div className="footer-wave"></div>
          <div className="footer-content">
            <div className="footer-logo">
              <div className="logo-icon-small">E</div>
              <div className="logo-text-small">
                <span className="logo-main-small">ELEVAR TECHNOLOGY</span>
                <span className="logo-tagline-small">INNOVATE TRANSFORM ELEVATE</span>
              </div>
            </div>
            <p className="footer-website">🌐 www.elevartechnology.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;