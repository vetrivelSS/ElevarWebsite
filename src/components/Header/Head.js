// // import React, { useState, useEffect } from 'react';
// // import { useLocation, Link } from "react-router-dom";
// // import 'bootstrap/dist/css/bootstrap.min.css';
// // import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// // import Logo from "../../assets/images/logo.png";
// // import Location from "../../assets/images/Location.png";
// // import Email from "../../assets/images/Email.png";
// // import Burger from "../../assets/images/Burger.png";
// // import Phone from "../../assets/images/Phone.png";
// // import close from "../../assets/images/close.png";
// // import Home from "../../assets/images/home.png";
// // import Graph from "../../assets/images/Graph.png";
// // import Team from "../../assets/images/Team.png";
// // import ProductsIcon from "../../assets/images/Team.png";
// // import CareerIcon from "../../assets/images/Team.png"; // You can add a specific career icon

// // function Head() {
// //   const [isOpen, setIsOpen] = useState(false);
// //   const location = useLocation();

// //   useEffect(() => {
// //     if (isOpen) setIsOpen(false);
// //   }, [location]);

// //   useEffect(() => {
// //     const handleScroll = () => {
// //       const navbar = document.getElementById('navbar');
// //       if (window.scrollY > 50) {
// //         navbar.classList.add('scrolled');
// //       } else {
// //         navbar.classList.remove('scrolled');
// //       }
// //     };
// //     window.addEventListener('scroll', handleScroll);
// //     return () => window.removeEventListener('scroll', handleScroll);
// //   }, []);

// //   useEffect(() => {
// //     document.body.classList.toggle('overflow-hidden', isOpen);
// //   }, [isOpen]);

// //   const toggleSidebar = () => setIsOpen(prev => !prev);

// //   // SAP S/4 HANA Items
// //   const sapItems = [
// //     { to: "/SAP_Implementation", label: "SAP Implementation" },
// //     { to: "/Support_maintanance", label: "SAP Support and Maintenance" },
// //     { to: "/Upgrades_Migration", label: "SAP Upgrades and Migration" },
// //     { to: "/Custom_SAP_Development", label: "Custom SAP Development" },
// //     { to: "/Training_Consulting", label: "SAP Training and Consulting" }
// //   ];

// //   // Development Items
// //   const devItems = [
// //     { to: "/Web_design", label: "Web Design" },
// //     { to: "/WebAppDevelopment", label: "Web Application Development" },
// //     { to: "/MobileAppDevelopment", label: "Mobile Application Development" },
// //     { to: "/Data_Warehousing_Solutions", label: "Data Warehousing Solutions" }
// //   ];

// //   return (
// //     <>
// //       {/* Top Contact Bar - Desktop Only */}
// //       <div className="bg-dark text-light py-2 d-none d-lg-block">
// //         <div className="container-fluid custom-container">
// //           <div className="d-flex justify-content-end gap-4 small">
// //             <a href="/" className="text-light text-decoration-none d-flex align-items-center gap-1">
// //               <img src={Location} alt="" width="14" />
// //               Plot no-64 industrial estate, Perungudi, Chennai -600096.
// //             </a>
// //             <a href="mailto:info@elevartechnology.com" className="text-light text-decoration-none d-flex align-items-center gap-1">
// //               <img src={Email} alt="" width="14" />
// //               info@elevartechnology.com
// //             </a>
// //             <a href="tel:+919940956074" className="text-light text-decoration-none d-flex align-items-center gap-1">
// //               <img src={Phone} alt="" width="14" />
// //               +91 99409 56074
// //             </a>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Main Navbar */}
// //       <nav className="navbar navbar-expand-lg fixed-top bg-dark navbar-dark" id="navbar">
// //         <div className="container-fluid custom-container">

// //           {/* Logo */}
// //           <Link className="navbar-brand" to="/">
// //             <img src={Logo} alt="Elevar Technology" height="50" />
// //           </Link>

// //           {/* Desktop Menu */}
// //           <div className="collapse navbar-collapse" id="navbarNav">
// //             <ul className="navbar-nav ms-auto align-items-center gap-3">

// //               <li className="nav-item">
// //                 <Link className="nav-link text-white" to="/">Home</Link>
// //               </li>

// //               <li className="nav-item dropdown">
// //                 <a
// //                   className="nav-link dropdown-toggle text-white d-flex align-items-center gap-1"
// //                   href="#"
// //                   role="button"
// //                   data-bs-toggle="dropdown"
// //                 >
// //                   <img src={Graph} alt="Development" width="18" />
// //                   Development
// //                 </a>
// //                 <ul className="dropdown-menu border-0 shadow-lg" style={{ background: '#222', minWidth: '280px' }}>
// //                   {devItems.map((item, i) => (
// //                     <li key={i}>
// //                       <Link className="dropdown-item text-light py-2" to={item.to}>
// //                         {item.label}
// //                       </Link>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </li>

// //               <li className="nav-item dropdown">
// //                 <a
// //                   className="nav-link dropdown-toggle text-white d-flex align-items-center gap-1"
// //                   href="#"
// //                   role="button"
// //                   data-bs-toggle="dropdown"
// //                 >
// //                   SAP S/4 HANA
// //                 </a>
// //                 <ul className="dropdown-menu border-0 shadow-lg" style={{ background: '#222', minWidth: '240px' }}>
// //                   {sapItems.map((item, i) => (
// //                     <li key={i}>
// //                       <Link className="dropdown-item text-light py-2" to={item.to}>
// //                         {item.label}
// //                       </Link>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </li>

// //               <li className="nav-item">
// //                 <Link className="nav-link text-white" to="/Team">Team</Link>
// //               </li>
              
// //               {/* Added Careers Link */}
// //               <li className="nav-item">
// //                 <Link className="nav-link text-white" to="/Careers">Careers</Link>
// //               </li>

// //               <li className="nav-item">
// //                 <Link className="nav-link text-white" to="/Contactus">Contact Us</Link>
// //               </li>

// //             </ul>
// //           </div>

// //           {/* Mobile Toggle */}
// //           <button
// //             className="navbar-toggler border-0 d-lg-none"
// //             type="button"
// //             onClick={toggleSidebar}
// //           >
// //             <img src={Burger} alt="Menu" width="24" />
// //           </button>

// //         </div>
// //       </nav>

// //       {/* Mobile Sidebar */}
// //       <div className={`sidebar ${isOpen ? 'active' : ''}`}>
// //         <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
// //           <Link to="/" onClick={toggleSidebar}>
// //             <img src={Logo} alt="Logo" height="40" />
// //           </Link>
// //           <button className="btn p-0" onClick={toggleSidebar}>
// //             <img src={close} alt="Close" width="20" />
// //           </button>
// //         </div>

// //         <div className="p-3">
// //           <ul className="list-unstyled">

// //             {/* Home */}
// //             <li className="mb-3">
// //               <Link className="text-white d-flex align-items-center gap-2" to="/" onClick={toggleSidebar}>
// //                 <img src={Home} width="18" alt="Home" /> Home
// //               </Link>
// //             </li>

// //             {/* Development */}
// //             <li className="mb-3">
// //               <div className="accordion" id="mobileDev">
// //                 <div className="accordion-item border-0">
// //                   <h2 className="accordion-header">
// //                     <button
// //                       className="accordion-button collapsed p-3 d-flex align-items-center gap-2 text-white"
// //                       type="button"
// //                       data-bs-toggle="collapse"
// //                       data-bs-target="#devCollapse"
// //                     >
// //                       <img src={Graph} width="18" alt="Development" /> Development
// //                     </button>
// //                   </h2>
// //                   <div id="devCollapse" className="accordion-collapse collapse">
// //                     <div className="accordion-body pt-0">
// //                       <ul className="list-unstyled ms-3">
// //                         {devItems.map((item, i) => (
// //                           <li key={i} className="my-2">
// //                             <Link className="text-light small text-decoration-none d-block" to={item.to} onClick={toggleSidebar}>
// //                               {item.label}
// //                             </Link>
// //                           </li>
// //                         ))}
// //                       </ul>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </li>

// //             {/* SAP S/4 HANA */}
// //             <li className="mb-3">
// //               <div className="accordion" id="mobileSap">
// //                 <div className="accordion-item border-0">
// //                   <h2 className="accordion-header">
// //                     <button
// //                       className="accordion-button collapsed p-3 d-flex align-items-center gap-2 text-white"
// //                       type="button"
// //                       data-bs-toggle="collapse"
// //                       data-bs-target="#sapCollapse"
// //                     >
// //                       SAP S/4 HANA
// //                     </button>
// //                   </h2>
// //                   <div id="sapCollapse" className="accordion-collapse collapse">
// //                     <div className="accordion-body pt-0">
// //                       <ul className="list-unstyled ms-3">
// //                         {sapItems.map((item, i) => (
// //                           <li key={i} className="my-2">
// //                             <Link className="text-light small text-decoration-none d-block" to={item.to} onClick={toggleSidebar}>
// //                               {item.label}
// //                             </Link>
// //                           </li>
// //                         ))}
// //                       </ul>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             </li>

// //             {/* PRODUCTS - MOBILE ONLY */}
// //             <li className="mb-3">
// //               <Link className="text-white d-flex align-items-center gap-2" to="/Products" onClick={toggleSidebar}>
// //                 <img src={ProductsIcon} width="18" alt="Products" /> Products
// //               </Link>
// //             </li>

// //             {/* Team */}
// //             <li className="mb-3">
// //               <Link className="text-white d-flex align-items-center gap-2" to="/Team" onClick={toggleSidebar}>
// //                 <img src={Team} width="18" alt="Team" /> Team
// //               </Link>
// //             </li>

// //             {/* Careers - ADDED */}
// //             <li className="mb-3">
// //               <Link className="text-white d-flex align-items-center gap-2" to="/Careers" onClick={toggleSidebar}>
// //                 <img src={CareerIcon} width="18" alt="Careers" /> Careers
// //               </Link>
// //             </li>

// //             {/* Contact */}
// //             <li className="mb-3">
// //               <Link className="text-white d-flex align-items-center gap-2" to="/Contactus" onClick={toggleSidebar}>
// //                 <img src={Phone} width="18" alt="Contact" /> Contact Us
// //               </Link>
// //             </li>
// //           </ul>

// //           {/* Contact Info */}
// //           <div className="mt-4 pt-3 border-top small text-light">
// //             <p className="mb-1"><img src={Location} width="14" className="me-2" alt="Location" />Plot no-64 industrial estate, Perungudi, Chennai -600096.</p>
// //             <p className="mb-1"><img src={Email} width="14" className="me-2" alt="Email" />info@elevartechnology.com</p>
// //             <p className="mb-0"><img src={Phone} width="14" className="me-2" alt="Phone" />+91 99409 56074</p>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Overlay */}
// //       {isOpen && <div className="sidebar-overlay active" onClick={toggleSidebar}></div>}

// //       <style jsx>{`
// //         #navbar.scrolled {
// //           background: rgba(0, 0, 0, 0.95) !important;
// //           backdrop-filter: blur(10px);
// //           box-shadow: 0 2px 10px rgba(0,0,0,0.3);
// //         }
// //         .sidebar {
// //           position: fixed;
// //           top: 0;
// //           right: -100%;
// //           width: 300px;
// //           height: 100vh;
// //           background: #1a1a1a;
// //           z-index: 9999;
// //           transition: right 0.3s ease;
// //           overflow-y: auto;
// //         }
// //         .sidebar.active { right: 0; }
// //         .sidebar-overlay {
// //           position: fixed;
// //           top: 0; left: 0;
// //           width: 100%; height: 100%;
// //           background: rgba(0,0,0,0.7);
// //           z-index: 9998;
// //           opacity: 0; visibility: hidden;
// //           transition: 0.3s;
// //         }
// //         .sidebar-overlay.active { opacity: 1; visibility: visible; }
// //         .dropdown-item:hover { background: #00aaff !important; }
// //         .accordion-button {
// //           background: transparent !important;
// //           color: white !important;
// //           border: none;
// //           box-shadow: none;
// //         }
// //         .accordion-button:not(.collapsed) {
// //           background: #222 !important;
// //         }
// //       `}</style>
// //     </>
// //   );
// // }

// // export default Head;












// import React, { useState, useEffect } from 'react';
// import { useLocation, Link } from "react-router-dom";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// import Logo from "../../assets/images/logo.png";
// import Location from "../../assets/images/Location.png";
// import Email from "../../assets/images/Email.png";
// import Burger from "../../assets/images/Burger.png";
// import Phone from "../../assets/images/Phone.png";
// import close from "../../assets/images/close.png";
// import Home from "../../assets/images/home.png";
// import Graph from "../../assets/images/Graph.png";
// import Team from "../../assets/images/Team.png";
// import ProductsIcon from "../../assets/images/Team.png";
// import CareerIcon from "../../assets/images/Team.png";
// import AboutIcon from "../../assets/images/Team.png"; // Add specific icon if available

// function Head() {
//   const [isOpen, setIsOpen] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     if (isOpen) setIsOpen(false);
//   }, [location]);

//   useEffect(() => {
//     const handleScroll = () => {
//       const navbar = document.getElementById('navbar');
//       if (window.scrollY > 50) {
//         navbar.classList.add('scrolled');
//       } else {
//         navbar.classList.remove('scrolled');
//       }
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   useEffect(() => {
//     document.body.classList.toggle('overflow-hidden', isOpen);
//   }, [isOpen]);

//   const toggleSidebar = () => setIsOpen(prev => !prev);

//   // SAP S/4 HANA Items
//   const sapItems = [
//     { to: "/SAP_Implementation", label: "SAP Implementation" },
//     { to: "/Support_maintanance", label: "SAP Support and Maintenance" },
//     { to: "/Upgrades_Migration", label: "SAP Upgrades and Migration" },
//     { to: "/Custom_SAP_Development", label: "Custom SAP Development" },
//     { to: "/Training_Consulting", label: "SAP Training and Consulting" }
//   ];

//   // Development Items
//   const devItems = [
//     { to: "/Web_design", label: "Web Design" },
//     { to: "/WebAppDevelopment", label: "Web Application Development" },
//     { to: "/MobileAppDevelopment", label: "Mobile Application Development" },
//     { to: "/Data_Warehousing_Solutions", label: "Data Warehousing Solutions" }
//   ];

//   return (
//     <>
//       {/* Top Contact Bar - Desktop Only */}
//       <div className="bg-dark text-light py-2 d-none d-lg-block">
//         <div className="container-fluid custom-container">
//           <div className="d-flex justify-content-end gap-4 small">
//             <a href="/" className="text-light text-decoration-none d-flex align-items-center gap-1">
//               <img src={Location} alt="" width="14" />
//               Plot no-64 industrial estate, Perungudi, Chennai -600096.
//             </a>
//             <a href="mailto:info@elevartechnology.com" className="text-light text-decoration-none d-flex align-items-center gap-1">
//               <img src={Email} alt="" width="14" />
//               info@elevartechnology.com
//             </a>
//             <a href="tel:+919940956074" className="text-light text-decoration-none d-flex align-items-center gap-1">
//               <img src={Phone} alt="" width="14" />
//               +91 99409 56074
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* Main Navbar */}
//       <nav className="navbar navbar-expand-lg fixed-top bg-dark navbar-dark" id="navbar">
//         <div className="container-fluid custom-container">

//           {/* Logo */}
//           <Link className="navbar-brand" to="/">
//             <img src={Logo} alt="Elevar Technology" height="50" />
//           </Link>

//           {/* Desktop Menu */}
//           <div className="collapse navbar-collapse" id="navbarNav">
//             <ul className="navbar-nav ms-auto align-items-center gap-3">

//               <li className="nav-item">
//                 <Link className="nav-link text-white" to="/">Home</Link>
//               </li>

//               {/* About Us Link - Desktop */}
//               <li className="nav-item">
//                 <Link className="nav-link text-white" to="/AboutUs">About Us</Link>
//               </li>

//               <li className="nav-item dropdown">
//                 <a
//                   className="nav-link dropdown-toggle text-white d-flex align-items-center gap-1"
//                   href="#"
//                   role="button"
//                   data-bs-toggle="dropdown"
//                 >
//                   <img src={Graph} alt="Development" width="18" />
//                   Development
//                 </a>
//                 <ul className="dropdown-menu border-0 shadow-lg" style={{ background: '#222', minWidth: '280px' }}>
//                   {devItems.map((item, i) => (
//                     <li key={i}>
//                       <Link className="dropdown-item text-light py-2" to={item.to}>
//                         {item.label}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </li>

//               <li className="nav-item dropdown">
//                 <a
//                   className="nav-link dropdown-toggle text-white d-flex align-items-center gap-1"
//                   href="#"
//                   role="button"
//                   data-bs-toggle="dropdown"
//                 >
//                   SAP S/4 HANA
//                 </a>
//                 <ul className="dropdown-menu border-0 shadow-lg" style={{ background: '#222', minWidth: '240px' }}>
//                   {sapItems.map((item, i) => (
//                     <li key={i}>
//                       <Link className="dropdown-item text-light py-2" to={item.to}>
//                         {item.label}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </li>

//               {/* Products Link - Desktop */}
//               <li className="nav-item">
//                 <Link className="nav-link text-white" to="/Products">Products</Link>
//               </li>

//               <li className="nav-item">
//                 <Link className="nav-link text-white" to="/Team">Team</Link>
//               </li>
              
//               <li className="nav-item">
//                 <Link className="nav-link text-white" to="/Careers">Careers</Link>
//               </li>

//               <li className="nav-item">
//                 <Link className="nav-link text-white" to="/Contactus">Contact Us</Link>
//               </li>

//             </ul>
//           </div>

//           {/* Mobile Toggle */}
//           <button
//             className="navbar-toggler border-0 d-lg-none"
//             type="button"
//             onClick={toggleSidebar}
//           >
//             <img src={Burger} alt="Menu" width="24" />
//           </button>

//         </div>
//       </nav>

//       {/* Mobile Sidebar */}
//       <div className={`sidebar ${isOpen ? 'active' : ''}`}>
//         <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
//           <Link to="/" onClick={toggleSidebar}>
//             <img src={Logo} alt="Logo" height="40" />
//           </Link>
//           <button className="btn p-0" onClick={toggleSidebar}>
//             <img src={close} alt="Close" width="20" />
//           </button>
//         </div>

//         <div className="p-3">
//           <ul className="list-unstyled">

//             {/* Home */}
//             <li className="mb-3">
//               <Link className="text-white d-flex align-items-center gap-2" to="/" onClick={toggleSidebar}>
//                 <img src={Home} width="18" alt="Home" /> Home
//               </Link>
//             </li>

//             {/* About Us - Mobile */}
//             <li className="mb-3">
//               <Link className="text-white d-flex align-items-center gap-2" to="/AboutUs" onClick={toggleSidebar}>
//                 <img src={AboutIcon} width="18" alt="About Us" /> About Us
//               </Link>
//             </li>

//             {/* Development */}
//             <li className="mb-3">
//               <div className="accordion" id="mobileDev">
//                 <div className="accordion-item border-0">
//                   <h2 className="accordion-header">
//                     <button
//                       className="accordion-button collapsed p-3 d-flex align-items-center gap-2 text-white"
//                       type="button"
//                       data-bs-toggle="collapse"
//                       data-bs-target="#devCollapse"
//                     >
//                       <img src={Graph} width="18" alt="Development" /> Development
//                     </button>
//                   </h2>
//                   <div id="devCollapse" className="accordion-collapse collapse">
//                     <div className="accordion-body pt-0">
//                       <ul className="list-unstyled ms-3">
//                         {devItems.map((item, i) => (
//                           <li key={i} className="my-2">
//                             <Link className="text-light small text-decoration-none d-block" to={item.to} onClick={toggleSidebar}>
//                               {item.label}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </li>

//             {/* SAP S/4 HANA */}
//             <li className="mb-3">
//               <div className="accordion" id="mobileSap">
//                 <div className="accordion-item border-0">
//                   <h2 className="accordion-header">
//                     <button
//                       className="accordion-button collapsed p-3 d-flex align-items-center gap-2 text-white"
//                       type="button"
//                       data-bs-toggle="collapse"
//                       data-bs-target="#sapCollapse"
//                     >
//                       SAP S/4 HANA
//                     </button>
//                   </h2>
//                   <div id="sapCollapse" className="accordion-collapse collapse">
//                     <div className="accordion-body pt-0">
//                       <ul className="list-unstyled ms-3">
//                         {sapItems.map((item, i) => (
//                           <li key={i} className="my-2">
//                             <Link className="text-light small text-decoration-none d-block" to={item.to} onClick={toggleSidebar}>
//                               {item.label}
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </li>

//             {/* PRODUCTS - MOBILE */}
//             <li className="mb-3">
//               <Link className="text-white d-flex align-items-center gap-2" to="/Products" onClick={toggleSidebar}>
//                 <img src={ProductsIcon} width="18" alt="Products" /> Products
//               </Link>
//             </li>

//             {/* Team */}
//             <li className="mb-3">
//               <Link className="text-white d-flex align-items-center gap-2" to="/Team" onClick={toggleSidebar}>
//                 <img src={Team} width="18" alt="Team" /> Team
//               </Link>
//             </li>

//             {/* Careers */}
//             <li className="mb-3">
//               <Link className="text-white d-flex align-items-center gap-2" to="/Careers" onClick={toggleSidebar}>
//                 <img src={CareerIcon} width="18" alt="Careers" /> Careers
//               </Link>
//             </li>

//             {/* Contact */}
//             <li className="mb-3">
//               <Link className="text-white d-flex align-items-center gap-2" to="/Contactus" onClick={toggleSidebar}>
//                 <img src={Phone} width="18" alt="Contact" /> Contact Us
//               </Link>
//             </li>
//           </ul>

//           {/* Contact Info */}
//           <div className="mt-4 pt-3 border-top small text-light">
//             <p className="mb-1"><img src={Location} width="14" className="me-2" alt="Location" />Plot no-64 industrial estate, Perungudi, Chennai -600096.</p>
//             <p className="mb-1"><img src={Email} width="14" className="me-2" alt="Email" />info@elevartechnology.com</p>
//             <p className="mb-0"><img src={Phone} width="14" className="me-2" alt="Phone" />+91 99409 56074</p>
//           </div>
//         </div>
//       </div>

//       {/* Overlay */}
//       {isOpen && <div className="sidebar-overlay active" onClick={toggleSidebar}></div>}

//       <style jsx>{`
//         #navbar.scrolled {
//           background: rgba(0, 0, 0, 0.95) !important;
//           backdrop-filter: blur(10px);
//           box-shadow: 0 2px 10px rgba(0,0,0,0.3);
//         }
//         .sidebar {
//           position: fixed;
//           top: 0;
//           right: -100%;
//           width: 300px;
//           height: 100vh;
//           background: #1a1a1a;
//           z-index: 9999;
//           transition: right 0.3s ease;
//           overflow-y: auto;
//         }
//         .sidebar.active { right: 0; }
//         .sidebar-overlay {
//           position: fixed;
//           top: 0; left: 0;
//           width: 100%; height: 100%;
//           background: rgba(0,0,0,0.7);
//           z-index: 9998;
//           opacity: 0; visibility: hidden;
//           transition: 0.3s;
//         }
//         .sidebar-overlay.active { opacity: 1; visibility: visible; }
//         .dropdown-item:hover { background: #00aaff !important; }
//         .accordion-button {
//           background: transparent !important;
//           color: white !important;
//           border: none;
//           box-shadow: none;
//         }
//         .accordion-button:not(.collapsed) {
//           background: #222 !important;
//         }
//       `}</style>
//     </>
//   );
// }

// export default Head;    














































import React, { useState, useEffect } from 'react';
import { useLocation, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Logo from "../../assets/images/logo.png";
import Location from "../../assets/images/Location.png";
import Email from "../../assets/images/Email.png";
import Burger from "../../assets/images/Burger.png";
import Phone from "../../assets/images/Phone.png";
import close from "../../assets/images/close.png";
import Home from "../../assets/images/home.png";
import Graph from "../../assets/images/Graph.png";
import Team from "../../assets/images/Team.png";
import ProductsIcon from "../../assets/images/Team.png";
import CareerIcon from "../../assets/images/Team.png";
import AboutIcon from "../../assets/images/Team.png";
import ServiceIcon from "../../assets/images/Graph.png"; // Add specific icon if available

function Head() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (isOpen) setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById('navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isOpen);
  }, [isOpen]);

  const toggleSidebar = () => setIsOpen(prev => !prev);

  // SAP S/4 HANA Items
  const sapItems = [
    { to: "/SAP_Implementation", label: "SAP Implementation" },
    { to: "/Support_maintanance", label: "SAP Support and Maintenance" },
    { to: "/Upgrades_Migration", label: "SAP Upgrades and Migration" },
    { to: "/Custom_SAP_Development", label: "Custom SAP Development" },
    { to: "/Training_Consulting", label: "SAP Training and Consulting" }
  ];

  // Development Items
  const devItems = [
    { to: "/Web_design", label: "Web Design" },
    { to: "/WebAppDevelopment", label: "Web Application Development" },
    { to: "/MobileAppDevelopment", label: "Mobile Application Development" },
    { to: "/Data_Warehousing_Solutions", label: "Data Warehousing Solutions" }
  ];

  // Web Hosting Services Items
  const hostingItems = [
    { to: "/Helpdesk_Support", label: "Helpdesk Support" },
    { to: "/Dedicated_Support", label: "Dedicated Support" },
    { to: "/Webhosting_Panels_Support", label: "Webhosting Panels Support" },
    { to: "/Datacenter_Support", label: "Datacenter Support" },
    { to: "/Kubernetes_Container_Support", label: "Kubernetes/Container Support" },
    { to: "/Virtualization_Support", label: "Virtualization Support" },
    { to: "/Monitoring_Support", label: "Monitoring Support" }
  ];

  // Cloud & DevOps Items
  const cloudDevOpsItems = [
    { to: "/AWS_Support", label: "AWS Support" },
    { to: "/Azure_Support", label: "Azure Support" },
    { to: "/Google_Cloud_Support", label: "Google Cloud Support" },
    { to: "/Multi_Cloud_Support", label: "Multi Cloud Support" },
    { to: "/Security_Vulnerability", label: "Security and Vulnerability Mitigation" },
    { to: "/Application_Support", label: "Application Support" },
    { to: "/DevOps_Support", label: "DevOps Support" }
  ];

  return (
    <>
      {/* Top Contact Bar - Desktop Only */}
      <div className="bg-dark text-light py-2 d-none d-lg-block">
        <div className="container-fluid custom-container">
          <div className="d-flex justify-content-end gap-4 small">
            <a href="/" className="text-light text-decoration-none d-flex align-items-center gap-1">
              <img src={Location} alt="" width="14" />
              Plot no-64 industrial estate, Perungudi, Chennai -600096.
            </a>
            <a href="mailto:info@elevartechnology.com" className="text-light text-decoration-none d-flex align-items-center gap-1">
              <img src={Email} alt="" width="14" />
              info@elevartechnology.com
            </a>
            <a href="tel:+919940956074" className="text-light text-decoration-none d-flex align-items-center gap-1">
              <img src={Phone} alt="" width="14" />
              +91 99409 56074
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg fixed-top bg-dark navbar-dark" id="navbar">
        <div className="container-fluid custom-container">

          {/* Logo */}
          <Link className="navbar-brand" to="/">
            <img src={Logo} alt="Elevar Technology" height="50" />
          </Link>

          {/* Desktop Menu */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center gap-3">

              <li className="nav-item">
                <Link className="nav-link text-white" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-white" to="/AboutUs">About Us</Link>
              </li>

              {/* Services Dropdown with Nested Menus */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle text-white d-flex align-items-center gap-1"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Services
                </a>
                <ul className="dropdown-menu border-0 shadow-lg" style={{ background: '#222', minWidth: '280px' }}>
                  {/* Web Hosting Services with Sub-dropdown */}
                  <li className="dropdown-submenu">
                    <a className="dropdown-item dropdown-toggle text-light py-2" href="#">
                      Web Hosting Services
                    </a>
                    <ul className="dropdown-menu border-0 shadow-lg" style={{ background: '#222', minWidth: '260px' }}>
                      {hostingItems.map((item, i) => (
                        <li key={i}>
                          <Link className="dropdown-item text-light py-2" to={item.to}>
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>

                  {/* Cloud & DevOps with Sub-dropdown */}
                  <li className="dropdown-submenu">
                    <a className="dropdown-item dropdown-toggle text-light py-2" href="#">
                      Cloud & DevOps
                    </a>
                    <ul className="dropdown-menu border-0 shadow-lg" style={{ background: '#222', minWidth: '280px' }}>
                      {cloudDevOpsItems.map((item, i) => (
                        <li key={i}>
                          <Link className="dropdown-item text-light py-2" to={item.to}>
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              </li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle text-white d-flex align-items-center gap-1"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  <img src={Graph} alt="Development" width="18" />
                  Development
                </a>
                <ul className="dropdown-menu border-0 shadow-lg" style={{ background: '#222', minWidth: '280px' }}>
                  {devItems.map((item, i) => (
                    <li key={i}>
                      <Link className="dropdown-item text-light py-2" to={item.to}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle text-white d-flex align-items-center gap-1"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  SAP S/4 HANA
                </a>
                <ul className="dropdown-menu border-0 shadow-lg" style={{ background: '#222', minWidth: '240px' }}>
                  {sapItems.map((item, i) => (
                    <li key={i}>
                      <Link className="dropdown-item text-light py-2" to={item.to}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-white" to="/Products">Products</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-white" to="/Team">Team</Link>
              </li>
              
              <li className="nav-item">
                <Link className="nav-link text-white" to="/Careers">Careers</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-white" to="/Contactus">Contact Us</Link>
              </li>

            </ul>
          </div>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler border-0 d-lg-none"
            type="button"
            onClick={toggleSidebar}
          >
            <img src={Burger} alt="Menu" width="24" />
          </button>

        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`sidebar ${isOpen ? 'active' : ''}`}>
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <Link to="/" onClick={toggleSidebar}>
            <img src={Logo} alt="Logo" height="40" />
          </Link>
          <button className="btn p-0" onClick={toggleSidebar}>
            <img src={close} alt="Close" width="20" />
          </button>
        </div>

        <div className="p-3">
          <ul className="list-unstyled">

            {/* Home */}
            <li className="mb-3">
              <Link className="text-white d-flex align-items-center gap-2" to="/" onClick={toggleSidebar}>
                <img src={Home} width="18" alt="Home" /> Home
              </Link>
            </li>

            {/* About Us */}
            <li className="mb-3">
              <Link className="text-white d-flex align-items-center gap-2" to="/AboutUs" onClick={toggleSidebar}>
                <img src={AboutIcon} width="18" alt="About Us" /> About Us
              </Link>
            </li>

            {/* Services - Mobile */}
            <li className="mb-3">
              <div className="accordion" id="mobileServices">
                <div className="accordion-item border-0">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed p-3 d-flex align-items-center gap-2 text-white"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#servicesCollapse"
                    >
                      <img src={ServiceIcon} width="18" alt="Services" /> Services
                    </button>
                  </h2>
                  <div id="servicesCollapse" className="accordion-collapse collapse">
                    <div className="accordion-body pt-0">
                      
                      {/* Web Hosting Services - Nested */}
                      <div className="accordion" id="mobileHosting">
                        <div className="accordion-item border-0 bg-transparent">
                          <h2 className="accordion-header">
                            <button
                              className="accordion-button collapsed px-3 py-2 text-white small"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#hostingCollapse"
                              style={{ background: 'transparent' }}
                            >
                              Web Hosting Services
                            </button>
                          </h2>
                          <div id="hostingCollapse" className="accordion-collapse collapse">
                            <div className="accordion-body pt-0">
                              <ul className="list-unstyled ms-3">
                                {hostingItems.map((item, i) => (
                                  <li key={i} className="my-2">
                                    <Link className="text-light small text-decoration-none d-block" to={item.to} onClick={toggleSidebar}>
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Cloud & DevOps - Nested */}
                      <div className="accordion" id="mobileCloud">
                        <div className="accordion-item border-0 bg-transparent">
                          <h2 className="accordion-header">
                            <button
                              className="accordion-button collapsed px-3 py-2 text-white small"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#cloudCollapse"
                              style={{ background: 'transparent' }}
                            >
                              Cloud & DevOps
                            </button>
                          </h2>
                          <div id="cloudCollapse" className="accordion-collapse collapse">
                            <div className="accordion-body pt-0">
                              <ul className="list-unstyled ms-3">
                                {cloudDevOpsItems.map((item, i) => (
                                  <li key={i} className="my-2">
                                    <Link className="text-light small text-decoration-none d-block" to={item.to} onClick={toggleSidebar}>
                                      {item.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </li>

            {/* Development */}
            <li className="mb-3">
              <div className="accordion" id="mobileDev">
                <div className="accordion-item border-0">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed p-3 d-flex align-items-center gap-2 text-white"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#devCollapse"
                    >
                      <img src={Graph} width="18" alt="Development" /> Development
                    </button>
                  </h2>
                  <div id="devCollapse" className="accordion-collapse collapse">
                    <div className="accordion-body pt-0">
                      <ul className="list-unstyled ms-3">
                        {devItems.map((item, i) => (
                          <li key={i} className="my-2">
                            <Link className="text-light small text-decoration-none d-block" to={item.to} onClick={toggleSidebar}>
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            {/* SAP S/4 HANA */}
            <li className="mb-3">
              <div className="accordion" id="mobileSap">
                <div className="accordion-item border-0">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed p-3 d-flex align-items-center gap-2 text-white"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#sapCollapse"
                    >
                      SAP S/4 HANA
                    </button>
                  </h2>
                  <div id="sapCollapse" className="accordion-collapse collapse">
                    <div className="accordion-body pt-0">
                      <ul className="list-unstyled ms-3">
                        {sapItems.map((item, i) => (
                          <li key={i} className="my-2">
                            <Link className="text-light small text-decoration-none d-block" to={item.to} onClick={toggleSidebar}>
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            {/* Products */}
            <li className="mb-3">
              <Link className="text-white d-flex align-items-center gap-2" to="/Products" onClick={toggleSidebar}>
                <img src={ProductsIcon} width="18" alt="Products" /> Products
              </Link>
            </li>

            {/* Team */}
            <li className="mb-3">
              <Link className="text-white d-flex align-items-center gap-2" to="/Team" onClick={toggleSidebar}>
                <img src={Team} width="18" alt="Team" /> Team
              </Link>
            </li>

            {/* Careers */}
            <li className="mb-3">
              <Link className="text-white d-flex align-items-center gap-2" to="/Careers" onClick={toggleSidebar}>
                <img src={CareerIcon} width="18" alt="Careers" /> Careers
              </Link>
            </li>

            {/* Contact */}
            <li className="mb-3">
              <Link className="text-white d-flex align-items-center gap-2" to="/Contactus" onClick={toggleSidebar}>
                <img src={Phone} width="18" alt="Contact" /> Contact Us
              </Link>
            </li>
          </ul>

          {/* Contact Info */}
          <div className="mt-4 pt-3 border-top small text-light">
            <p className="mb-1"><img src={Location} width="14" className="me-2" alt="Location" />Plot no-64 industrial estate, Perungudi, Chennai -600096.</p>
            <p className="mb-1"><img src={Email} width="14" className="me-2" alt="Email" />info@elevartechnology.com</p>
            <p className="mb-0"><img src={Phone} width="14" className="me-2" alt="Phone" />+91 99409 56074</p>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && <div className="sidebar-overlay active" onClick={toggleSidebar}></div>}

      <style jsx>{`
        #navbar.scrolled {
          background: rgba(0, 0, 0, 0.95) !important;
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }
        .sidebar {
          position: fixed;
          top: 0;
          right: -100%;
          width: 300px;
          height: 100vh;
          background: #1a1a1a;
          z-index: 9999;
          transition: right 0.3s ease;
          overflow-y: auto;
        }
        .sidebar.active { right: 0; }
        .sidebar-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0,0,0,0.7);
          z-index: 9998;
          opacity: 0; visibility: hidden;
          transition: 0.3s;
        }
        .sidebar-overlay.active { opacity: 1; visibility: visible; }
        .dropdown-item:hover { background: #00aaff !important; }
        .accordion-button {
          background: transparent !important;
          color: white !important;
          border: none;
          box-shadow: none;
        }
        .accordion-button:not(.collapsed) {
          background: #222 !important;
        }

        /* Nested Dropdown Styles for Desktop */
        .dropdown-submenu {
          position: relative;
        }
        .dropdown-submenu > .dropdown-menu {
          top: 0;
          left: 100%;
          margin-top: -1px;
          display: none;
        }
        .dropdown-submenu:hover > .dropdown-menu {
          display: block;
        }
        .dropdown-submenu > .dropdown-item::after {
          content: "â–º";
          float: right;
          margin-left: 10px;
        }

        /* Mobile Nested Accordion Styling */
        .accordion .accordion {
          margin-top: 10px;
        }
        .accordion .accordion .accordion-button {
          font-size: 0.9rem;
          padding-left: 1rem;
        }
      `}</style>
    </>
  );
}

export default Head;