// // import React, { useState } from 'react';
// // import './Products.css';

// // const Products = () => {
// //   const [activeProduct, setActiveProduct] = useState(0);

// //   const products = [
// //     {
// //       id: 1,
// //       name: "Cardio Management System",
// //       tagline: "CARDIO CARE+",
// //       image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
// //       icon: "❤️",
// //       features: [
// //         "Integration with hospital ERP/EMR systems",
// //         "AI algorithms to automatically read uploaded ECG, echocardiogram, or lab reports",
// //         "24/7 virtual cardiac assistant to answer patient queries",
// //         "Helps doctors prioritize consultations and emergencies",
// //         "Summarize long medical records into quick insights for doctors"
// //       ],
// //       description: "The Cardio Management System is designed to streamline healthcare operations by connecting administrators, doctors, and patients on a single digital platform. The system manages appointments, patient records, payments, medical inventory, and AI-powered health insights.",
// //       details: "The Application related to medical practice, patient care workflows, operational hospital management, patient safety protocols, and the user experience requirements of clinicians. This document outlines the workflow across three user roles: Admin, Doctor, and Patient."
// //     },
// //     {
// //       id: 2,
// //       name: "Health Walk",
// //       tagline: "Fitness & Wellness Tracker",
// //       image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80",
// //       icon: "🚶",
// //       features: [
// //         "User-Friendly Experience",
// //         "Simple onboarding process",
// //         "Multilingual support",
// //         "Offline tracking capability",
// //         "Support for regional languages for inclusivity"
// //       ],
// //       description: "The 'Health Walk' mobile application promotes public health and fitness by encouraging citizens to participate in regular walking activities. Its core purpose is to track user activity, reward achievements, and provide an administrative view for management.",
// //       details: "The goal of the Mobile Application is to promote public health and fitness by encouraging citizens to participate in regular walking activities. Its core purpose is to track user activity, reward achievements, and provide an administrative view for management."
// //     },
// //     {
// //       id: 3,
// //       name: "Educational Institute Portal",
// //       tagline: "Complete Digital Learning Platform",
// //       image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
// //       icon: "🎓",
// //       features: [
// //         "Provide students with easy access to learning resources, schedules, and assessments",
// //         "Enable teachers to manage classes, share materials, and track student performance",
// //         "Digitalize administrative tasks like admissions, fee payments, and attendance",
// //         "Facilitate transparent communication between students, parents, and faculty"
// //       ],
// //       description: "The proposed application will serve as a comprehensive digital platform for students, teachers, parents, and administrators. It will enhance learning, improve communication, and streamline institute operations.",
// //       details: "A complete digital ecosystem for educational institutions to manage all aspects of academic and administrative operations efficiently."
// //     },
// //     {
// //       id: 4,
// //       name: "HR Portal",
// //       tagline: "Complete Employee Lifecycle Management",
// //       image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
// //       icon: "👥",
// //       features: [
// //         "Simplify HR administration through automation of routine tasks",
// //         "Provide employees with a self-service platform for leave, payroll, and queries",
// //         "Support managers with performance management and workforce insights",
// //         "Maintain a secure and compliant repository of employee records"
// //       ],
// //       description: "The HR Portal will serve as a centralized digital platform to manage the entire employee lifecycle, from recruitment to retirement. It will streamline HR operations, improve employee engagement, and ensure compliance with company policies and labor regulations.",
// //       details: "A comprehensive solution for managing recruitment, onboarding, performance evaluation, payroll, leave management, and employee engagement in one unified platform."
// //     }
// //   ];

// //   return (
// //     <div className="products-container">
// //       {/* Header Section */}
// //       <div className="products-header">
// //         <div className="header-logo">
// //           <div className="logo-icon">E</div>
// //           <div className="logo-text">
// //             <span className="logo-main">ELEVAR TECHNOLOGY</span>
// //             <span className="logo-tagline">INNOVATE TRANSFORM ELEVATE</span>
// //           </div>
// //         </div>
// //         <h1 className="products-title">Elevating business with smart Digital solutions</h1>
// //       </div>

// //       {/* Main Title */}
// //       <div className="section-title">
// //         <h2>Our Products</h2>
// //         <div className="title-underline"></div>
// //       </div>

// //       {/* Products Grid */}
// //       <div className="products-grid">
// //         {products.map((product, index) => (
// //           <div 
// //             key={product.id} 
// //             className={`product-card ${activeProduct === index ? 'active' : ''}`}
// //             onClick={() => setActiveProduct(index)}
// //           >
// //             <div className="product-image">
// //               <img src={product.image} alt={product.name} />
// //               <div className="product-overlay">
// //                 <span className="product-icon">{product.icon}</span>
// //               </div>
// //             </div>
// //             <div className="product-content">
// //               <h3 className="product-name">{product.name}</h3>
// //               <p className="product-tagline">{product.tagline}</p>
// //               <button className="view-details-btn">View Details</button>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Product Details Section */}
// //       {activeProduct !== null && (
// //         <div className="product-details">
// //           <div className="details-content">
// //             <div className="details-left">
// //               <h3>About Product</h3>
// //               <p className="product-description">{products[activeProduct].description}</p>
// //               <p className="product-extra-details">{products[activeProduct].details}</p>
// //             </div>
// //             <div className="details-right">
// //               <h3>Core Functionality</h3>
// //               <ul className="features-list">
// //                 {products[activeProduct].features.map((feature, idx) => (
// //                   <li key={idx}>
// //                     <span className="feature-bullet">•</span>
// //                     <span className="feature-text">{feature}</span>
// //                   </li>
// //                 ))}
// //               </ul>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Footer */}
// //       <div className="products-footer">
// //         <div className="footer-logo">
// //           <div className="logo-icon-small">E</div>
// //           <div className="logo-text-small">
// //             <span className="logo-main-small">ELEVAR TECHNOLOGY</span>
// //             <span className="logo-tagline-small">INNOVATE TRANSFORM ELEVATE</span>
// //           </div>
// //         </div>
// //         <div className="footer-contact">
// //           <p className="footer-tagline">Elevating business with smart Digital solutions</p>
// //           <p className="footer-website">🌐 www.elevartechnology.com</p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Products;   






























// import React, { useState } from 'react';
// import './Products.css';

// const Products = () => {
//   const [activeProduct, setActiveProduct] = useState(0);

//   const products = [
//     {
//       id: 1,
//       name: "Cardio Management System",
//       tagline: "CARDIO CARE+",
//       image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
//       icon: "❤️",
//       features: [
//         "Integration with hospital ERP/EMR systems",
//         "AI algorithms to automatically read uploaded ECG, echocardiogram, or lab reports",
//         "24/7 virtual cardiac assistant to answer patient queries",
//         "Helps doctors prioritize consultations and emergencies",
//         "Summarize long medical records into quick insights for doctors"
//       ],
//       description: "The Cardio Management System is designed to streamline healthcare operations by connecting administrators, doctors, and patients on a single digital platform. The system manages appointments, patient records, payments, medical inventory, and AI-powered health insights.",
//       details: "The Application related to medical practice, patient care workflows, operational hospital management, patient safety protocols, and the user experience requirements of clinicians. This document outlines the workflow across three user roles: Admin, Doctor, and Patient."
//     },
//     {
//       id: 2,
//       name: "Health Walk",
//       tagline: "Fitness & Wellness Tracker",
//       image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80",
//       icon: "🚶",
//       features: [
//         "User-Friendly Experience",
//         "Simple onboarding process",
//         "Multilingual support",
//         "Offline tracking capability",
//         "Support for regional languages for inclusivity"
//       ],
//       description: "The 'Health Walk' mobile application promotes public health and fitness by encouraging citizens to participate in regular walking activities. Its core purpose is to track user activity, reward achievements, and provide an administrative view for management.",
//       details: "The goal of the Mobile Application is to promote public health and fitness by encouraging citizens to participate in regular walking activities. Its core purpose is to track user activity, reward achievements, and provide an administrative view for management."
//     },
//     {
//       id: 3,
//       name: "Educational Institute Portal",
//       tagline: "Complete Digital Learning Platform",
//       image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
//       icon: "🎓",
//       features: [
//         "Provide students with easy access to learning resources, schedules, and assessments",
//         "Enable teachers to manage classes, share materials, and track student performance",
//         "Digitalize administrative tasks like admissions, fee payments, and attendance",
//         "Facilitate transparent communication between students, parents, and faculty"
//       ],
//       description: "The proposed application will serve as a comprehensive digital platform for students, teachers, parents, and administrators. It will enhance learning, improve communication, and streamline institute operations.",
//       details: "A complete digital ecosystem for educational institutions to manage all aspects of academic and administrative operations efficiently."
//     },
//     {
//       id: 4,
//       name: "HR Portal",
//       tagline: "Complete Employee Lifecycle Management",
//       image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
//       icon: "👥",
//       features: [
//         "Simplify HR administration through automation of routine tasks",
//         "Provide employees with a self-service platform for leave, payroll, and queries",
//         "Support managers with performance management and workforce insights",
//         "Maintain a secure and compliant repository of employee records"
//       ],
//       description: "The HR Portal will serve as a centralized digital platform to manage the entire employee lifecycle, from recruitment to retirement. It will streamline HR operations, improve employee engagement, and ensure compliance with company policies and labor regulations.",
//       details: "A comprehensive solution for managing recruitment, onboarding, performance evaluation, payroll, leave management, and employee engagement in one unified platform."
//     }
//   ];

//   return (
//     <div className="products-container">
//       {/* Header Section */}
//       <div className="products-header">
//         <div className="header-logo">
//           <div className="logo-icon">E</div>
//           <div className="logo-text">
//             <span className="logo-main">ELEVAR TECHNOLOGY</span>
//             <span className="logo-tagline">INNOVATE TRANSFORM ELEVATE</span>
//           </div>
//         </div>
//         <h1 className="products-title">Elevating business with smart Digital solutions</h1>
//       </div>

//       {/* Main Title */}
//       <div className="section-title">
//         <h2>Our Products</h2>
//         <div className="title-underline"></div>
//       </div>

//       {/* Products Grid */}
//       <div className="products-grid">
//         {products.map((product, index) => (
//           <div 
//             key={product.id} 
//             className={`product-card ${activeProduct === index ? 'active' : ''}`}
//             onClick={() => setActiveProduct(index)}
//           >
//             <div className="product-image">
//               <img src={product.image} alt={product.name} />
//               <div className="product-overlay">
//                 <span className="product-icon">{product.icon}</span>
//               </div>
//             </div>
//             <div className="product-content">
//               <h3 className="product-name">{product.name}</h3>
//               <p className="product-tagline">{product.tagline}</p>
//               <button className="view-details-btn">View Details</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Product Details Section */}
//       {activeProduct !== null && (
//         <div className="product-details">
//           <div className="details-content">
//             <div className="details-left">
//               <h3>About Product</h3>
//               <p className="product-description">{products[activeProduct].description}</p>
//               <p className="product-extra-details">{products[activeProduct].details}</p>
//             </div>
//             <div className="details-right">
//               <h3>Core Functionality</h3>
//               <ul className="features-list">
//                 {products[activeProduct].features.map((feature, idx) => (
//                   <li key={idx}>
//                     <span className="feature-bullet">•</span>
//                     <span className="feature-text">{feature}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Footer */}
//       <div className="products-footer">
//         <div className="footer-logo">
//           <div className="logo-icon-small">E</div>
//           <div className="logo-text-small">
//             <span className="logo-main-small">ELEVAR TECHNOLOGY</span>
//             <span className="logo-tagline-small">INNOVATE TRANSFORM ELEVATE</span>
//           </div>
//         </div>
//         <div className="footer-contact">
//           <p className="footer-tagline">Elevating business with smart Digital solutions</p>
//           <p className="footer-website">🌐 www.elevartechnology.com</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Products;







import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Products.css';

const Products = () => {
  const [activeProduct, setActiveProduct] = useState(0);

  const products = [
    {
      id: 1,
      name: "Cardio Management System",
      tagline: "CARDIO CARE+",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
      icon: "❤️",
      features: [
        "Integration with hospital ERP/EMR systems",
        "AI algorithms to automatically read uploaded ECG, echocardiogram, or lab reports",
        "24/7 virtual cardiac assistant to answer patient queries",
        "Helps doctors prioritize consultations and emergencies",
        "Summarize long medical records into quick insights for doctors"
      ],
      description: "The Cardio Management System is designed to streamline healthcare operations by connecting administrators, doctors, and patients on a single digital platform. The system manages appointments, patient records, payments, medical inventory, and AI-powered health insights.",
      details: "The Application related to medical practice, patient care workflows, operational hospital management, patient safety protocols, and the user experience requirements of clinicians. This document outlines the workflow across three user roles: Admin, Doctor, and Patient."
    },
    {
      id: 2,
      name: "Health Walk",
      tagline: "Fitness & Wellness Tracker",
      image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80",
      icon: "🚶",
      features: [
        "User-Friendly Experience",
        "Simple onboarding process",
        "Multilingual support",
        "Offline tracking capability",
        "Support for regional languages for inclusivity"
      ],
      description: "The 'Health Walk' mobile application promotes public health and fitness by encouraging citizens to participate in regular walking activities. Its core purpose is to track user activity, reward achievements, and provide an administrative view for management.",
      details: "The goal of the Mobile Application is to promote public health and fitness by encouraging citizens to participate in regular walking activities. Its core purpose is to track user activity, reward achievements, and provide an administrative view for management."
    },
    {
      id: 3,
      name: "Educational Institute Portal",
      tagline: "Complete Digital Learning Platform",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
      icon: "🎓",
      features: [
        "Provide students with easy access to learning resources, schedules, and assessments",
        "Enable teachers to manage classes, share materials, and track student performance",
        "Digitalize administrative tasks like admissions, fee payments, and attendance",
        "Facilitate transparent communication between students, parents, and faculty"
      ],
      description: "The proposed application will serve as a comprehensive digital platform for students, teachers, parents, and administrators. It will enhance learning, improve communication, and streamline institute operations.",
      details: "A complete digital ecosystem for educational institutions to manage all aspects of academic and administrative operations efficiently."
    },
    {
      id: 4,
      name: "HR Portal",
      tagline: "Complete Employee Lifecycle Management",
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
      icon: "👥",
      features: [
        "Simplify HR administration through automation of routine tasks",
        "Provide employees with a self-service platform for leave, payroll, and queries",
        "Support managers with performance management and workforce insights",
        "Maintain a secure and compliant repository of employee records"
      ],
      description: "The HR Portal will serve as a centralized digital platform to manage the entire employee lifecycle, from recruitment to retirement. It will streamline HR operations, improve employee engagement, and ensure compliance with company policies and labor regulations.",
      details: "A comprehensive solution for managing recruitment, onboarding, performance evaluation, payroll, leave management, and employee engagement in one unified platform."
    }
  ];

  return (
    <div>
      <div className="products-header">
        {/* Banner Section */}
        <section className="products-banner">
          <div className="container-fluid custom-container">
            <div className="products-content">
              <div className="row">
                <div className="col-lg-8 col-md-12">
                  <div className="products-content-head">
                    <div>
                      <ul className="breadcrumb">
                        <li>
                          <Link to="/">Home</Link>
                        </li>
                        <li>
                          <Link to="/">Company</Link>
                        </li>
                        <li>Products</li>
                      </ul>
                    </div>
                    <h2>Our Innovative Products</h2>
                    <p>
                      Discover our comprehensive suite of digital solutions designed to
                      transform businesses and elevate operational excellence.
                    </p>
                  </div>
                </div>
                <div className="col-lg-4 col-md-12"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="products-section">
          <div className="container-fluid custom-container">
            <h2>Our Products</h2>
            <div className="title-underline"></div>
            <p className="section-description">
              Cutting-edge solutions tailored to meet your business needs
            </p>

            {/* Products Grid */}
            <div className="products-grid">
              {products.map((product, index) => (
                <div 
                  key={product.id} 
                  className={`product-card ${activeProduct === index ? 'active' : ''}`}
                  onClick={() => setActiveProduct(index)}
                >
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    <div className="product-overlay">
                      <span className="product-icon">{product.icon}</span>
                    </div>
                  </div>
                  <div className="product-content">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-tagline">{product.tagline}</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Details Section */}
        {activeProduct !== null && (
          <section className="product-details">
            <div className="container-fluid custom-container">
              <div className="details-content">
                <div className="details-grid">
                  <div className="details-left">
                    <h3>About Product</h3>
                    <p className="product-description">{products[activeProduct].description}</p>
                    <p className="product-extra-details">{products[activeProduct].details}</p>
                  </div>
                  <div className="details-right">
                    <h3>Core Functionality</h3>
                    <ul className="features-list">
                      {products[activeProduct].features.map((feature, idx) => (
                        <li key={idx}>
                          <span className="feature-bullet">•</span>
                          <span className="feature-text">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="products-footer">
          <div className="footer-content">
            <div className="footer-logo">
              <div className="logo-icon-small">E</div>
              <div className="logo-text-small">
                <span className="logo-main-small">ELEVAR TECHNOLOGY</span>
                <span className="logo-tagline-small">INNOVATE TRANSFORM ELEVATE</span>
              </div>
            </div>
            <p className="footer-tagline">Elevating business with smart Digital solutions</p>
            <p className="footer-website">🌐 www.elevartechnology.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;