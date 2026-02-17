// // import { useState, useEffect, CSSProperties, React } from "react";
// // import ClipLoader from "react-spinners/ClipLoader";
// // import $ from 'jquery';
// // // core components
// // import Footer from "../components/Footer/Footer.js";
// // import Head from "../components/Header/Head.js";
// // import Contact from "../components/Contact/Contactus.js";
// // import colored_line from "../assets/images/colored_line.png";
// // import sap from "../assets/images/sap.png";
// // import fulltime from "../assets/images/fulltime.png";
// // import consulting from "../assets/images/consulting.png";
// // import development from "../assets/images/development.png";
// // import web_design from "../assets/images/web_design.png";
// // import WebAppDevelopment from "../assets/images/web-app-bg.jpeg";
// // import iosimage from "../assets/images/iosimage.png";
// // import migration from "../assets/images/migration.png";
// // import warehouse from "../assets/images/warehouse.png";
// // import support_maintenance from "../assets/images/support_maintanene.png"; // Corrected import name
// // import guide from "../assets/images/guide.png";
// // import Location from "../assets/images/Location.png";
// // import Phone from "../assets/images/Phone.png";
// // import Email from "../assets/images/Email.png";
// // import implementation from "../assets/images/implementation.png";
// // import innovative from "../assets/images/innovative.png";
// // import Loader from "../components/loader/loader.js";
// // import client1 from "../assets/images/9849f062131faaafa249cc18b5a37a694dff07ed (1).png";
// // import client2 from "../assets/images/9849f062131faaafa249cc18b5a37a694dff07ed (1).png";
// // import { Link } from "react-router-dom";

// // const clientLogos = [
// //   client1, client2
// // ];
// // export default function Home() {
// //     const [loading, setLoading] = useState(true);

// //     useEffect(() => {
// //         // Set a timer to stop the loader after 2.5 seconds
// //         const timer = setTimeout(() => {
// //             setLoading(false);
// //         }, 2500);

// //         // Handle header scroll behavior using native JS
// //         const handleScroll = () => {
// //             const header = document.querySelector('header');
// //             if (window.scrollY > 0) {
// //                 if (header) {
// //                     header.classList.add('fixedTop');
// //                 }
// //             } else {
// //                 if (header) {
// //                     header.classList.remove('fixedTop');
// //                 }
// //             }
// //         };

// //         window.addEventListener('scroll', handleScroll);

// //         // Scroll to the top of the page on component mount
// //         window.scrollTo(0, 0);

// //         // Cleanup function for both effects
// //         return () => {
// //             clearTimeout(timer);
// //             window.removeEventListener('scroll', handleScroll);
// //         };
// //     }, []);

// //     return (
// //         <div>
// //             {loading ? <Loader /> :
// //                 <div>
// //                     <div className="home_header">
// //                         <section className="homebanner">
// //                             <div className="homebanerheight">
// //                                 <div className="container-fluid custom-container">
// //                                     <div className="row">
// //                                         <div className="col-lg-8 col-md-12 col-sm-12 col-12">
// //                                             <h3 data-aos="fade-right">Our tailored services make it easy to streamline operations.</h3>
// //                                             <h2 data-aos="fade-right"><img src={colored_line} alt="Sap" className="img-fluid" />Customized IT Solutions for Your Business</h2>
// //                                             <p data-aos="fade-right">At ELEVAR TECHNOLOGY, we are dedicated to empowering businesses with cutting-edge technology solutions that drive growth and innovation.</p>
// //                                             <Link className="gradient" to="/Contactus">Get Started</Link>
// //                                         </div>
// //                                         <div className="col-lg-7">
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </section>
// //                         <section className="about_us" data-aos="fade-up">
// //                             <div className="container-fluid custom-container">
// //                                 <div className="row">
// //                                     <div className="col-lg-6 col-md-12 col-sm-12 col-12">
// //                                         <div className="abouut_us_page">
// //                                             <h3>Who We are :</h3>
// //                                             <h2>Innovate transform to elevate your business</h2>
// //                                             <p>ELEVAR TECHNOLOGY is a forward-thinking IT solutions provider specializing in SAP Consulting, Implementation & Support, OLAP services, and Corporate Training etc. With a team of skilled professionals and a passion for technology, we aim to be your trusted partner in achieving digital transformation.</p>
// //                                         </div>
// //                                     </div>
// //                                     <div className="col-lg-6 col-md-12 col-sm-12 col-12">
// //                                         <div className="about_links">
// //                                             <div className="row">
// //                                                 <div className="col-lg-6 col-md-6 col-12 mb-3">
// //                                                     <div className="sap_solutions" data-aos="flip-right">
// //                                                         <img src={sap} alt="Sap" className="img-fluid" />
// //                                                         <h3>CUSTOMIZED SAP SOLUTIONS</h3>
// //                                                     </div>
// //                                                 </div>
// //                                                 <div className="col-lg-6 col-md-6 col-12 mb-3">
// //                                                     <div className="sap_solutions" data-aos="flip-right">
// //                                                         <img src={fulltime} alt="24/7" className="img-fluid" />
// //                                                         <h3>24/7 SUPPORT</h3>
// //                                                     </div>
// //                                                 </div>
// //                                                 <div className="col-lg-6 col-md-6 col-12 ">
// //                                                     <div className="sap_solutions" data-aos="flip-right">
// //                                                         <img src={guide} alt="guideness" className="img-fluid" />
// //                                                         <h3>EXPERT GUIDENCE</h3>
// //                                                     </div>
// //                                                 </div>
// //                                                 <div className="col-lg-6 col-md-6 col-12 mobile_smalle">
// //                                                     <div className="sap_solutions" data-aos="flip-right">
// //                                                         <img src={innovative} alt="innovative" className="img-fluid" />
// //                                                         <h3>INNOVATIVE SAP SERVICES</h3>
// //                                                     </div>
// //                                                 </div>
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </section>
// //                         <section className="sap_technology">
// //                             <div className="container-fluid custom-container">
// //                                 <h2>We Are Increasing Business Success With SAP Technology</h2>
// //                                 <div className="row">
// //                                     <div className="col-lg-3 col-md-6 col-12">
// //                                         <div className="tech_content" data-aos="fade-up">
// //                                             <h3>24/7 SUPPORT</h3>
// //                                             <p>Elevar Technology Will Offer 24/7 Support Providing Round The Clock Techinical Support And Proactive Maintenance Ensuring Your Sap Systems Operate Smoothly At All Times</p>
// //                                         </div>
// //                                     </div>
// //                                     <div className="col-lg-3 col-md-6 col-12">
// //                                         <div className="tech_content" data-aos="fade-up">
// //                                             <h3>CUSTOMIZED SAP SOLUTIONS</h3>
// //                                             <p>Unlock Your Business Totiential With Sap S4/hana Elevar Technology Is Empowering Nusiness Transformation</p>
// //                                         </div>
// //                                     </div>
// //                                     <div className="col-lg-3 col-md-6 col-12">
// //                                         <div className="tech_content" data-aos="fade-up">
// //                                             <h3>EXPERT GUIDENCE</h3>
// //                                             <p>our service allows you to engage in real-time, text-based communication with SAP support experts,and we support to help you navigate every stage of your SAP journey with confidence.</p>
// //                                         </div>
// //                                     </div>
// //                                     <div className="col-lg-3 col-md-6 col-12">
// //                                         <div className="tech_content" data-aos="fade-up">
// //                                             <h3>INNOVATIVE SAP SERVICES</h3>
// //                                             <p>we deliver innovative SAP services that help businesses enhance efficiency, streamline operations, and drive digital transformation. Our expert-led solutions ensure seamless integration, automation, and optimization of SAP environments, empowering organizations to stay ahead in the competitive digital landscape.</p>
// //                                         </div>
// //                                     </div>
// //                                     <div className="button_class">
// //                                         <Link className="gradient" to="/Contactus">Get Started</Link>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </section>
// //                         <section className="services">
// //                             <div className="container-fluid custom-container">
// //                                 <h3>Services</h3>
// //                                 <h2>SAP Consultant Services</h2>
// //                                 <div className="sap_implementation" data-aos="slide-up">
// //                                     <div className="row sap_implementation_md">
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <h4>SAP Implementation</h4>
// //                                             <ul>
// //                                                 <li>
// //                                                     End-to-end project management
// //                                                 </li>
// //                                                 <li>
// //                                                     System architecture design
// //                                                 </li>
// //                                                 <li>
// //                                                     Module configuration and deployment
// //                                                 </li>
// //                                             </ul>
// //                                             <div className="view_btn">
// //                                                 <Link className="gradient" to="/SAP_Implementation">View Details</Link>
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <div className="implement_img">
// //                                                 <img src={implementation} alt="Sap-implementation" className="img-fluid" />
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                                 <div className="sap_implementation" data-aos="slide-up">
// //                                     <div className="row">
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <div className="implement_img1">
// //                                                 <img src={support_maintenance} alt="Sap-implementation" className="img-fluid" />
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <h4>SAP Support and Maintenance</h4>
// //                                             <p>Keep your SAP systems running smoothly with our proactive support and maintenance services. We ensure minimal disruptions and optimal performance.</p>
// //                                             <div className="view_btn">
// //                                                 <Link className="gradient" to="/Support_maintanance">View Details</Link>
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                                 <div className="sap_implementation" data-aos="slide-up">
// //                                     <div className="row sap_implementation_md">
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <h4>SAP Upgrades and Migration</h4>
// //                                             <ul>
// //                                                 <li>
// //                                                     Migration to SAP S/4HANA
// //                                                 </li>
// //                                                 <li>
// //                                                     System architecture design
// //                                                 </li>
// //                                                 <li>
// //                                                     Module configuration and deployment
// //                                                 </li>
// //                                             </ul>
// //                                             <div className="view_btn">
// //                                                 <Link className="gradient" to="/Upgrades_Migration">View Details</Link>
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <div className="implement_img">
// //                                                 <img src={migration} alt="migration" className="img-fluid" />
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                                 <div className="sap_implementation" data-aos="slide-up">
// //                                     <div className="row">
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <div className="implement_img1">
// //                                                 <img src={development} alt="development" className="img-fluid" />
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <h4>Custom SAP Development</h4>
// //                                             <ul>
// //                                                 <li>
// //                                                     Custom-built SAP applications to address unique business challenges.
// //                                                 </li>
// //                                                 <li>
// //                                                     Development in ABAP, SAP Fiori, SAP UI5, and SAP BTP.
// //                                                 </li>
// //                                                 <li>
// //                                                     Enhancements for SAP S/4HANA and ECC systems.
// //                                                 </li>
// //                                             </ul>
// //                                             <div className="view_btn">
// //                                                 <Link className="gradient" to="/Custom_SAP_Development">View Details</Link>
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                                 <div className="sap_implementation" data-aos="slide-up">
// //                                     <div className="row sap_implementation_md">
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <h4>SAP Training and Consulting</h4>
// //                                             <p>Empower your team with the knowledge to leverage SAP systems effectively. We provide personalized training programs and expert consultation to ensure maximum productivity.</p>
// //                                             <div className="view_btn">
// //                                                 <Link className="gradient" to="/Training_Consulting">View Details</Link>
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <div className="implement_img">
// //                                                 <img src={consulting} alt="consulting" className="img-fluid" />
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                                 <div className="sap_implementation" data-aos="slide-up">
// //                                     <div className="row">
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <div className="implement_img1">
// //                                                 <img src={web_design} alt="web_design" className="img-fluid" />
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <h4>Web Design</h4>
// //                                             <p>From landing pages to complex websites, we design web interfaces that captivate visitors and drive conversions.</p>
// //                                             <div className="view_btn">
// //                                                 <Link className="gradient" to="/Web_design">View Details</Link>
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                                 <div className="sap_implementation" data-aos="slide-up">
// //                                     <div className="row sap_implementation_md">
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <h4>Data Warehousing Solutions</h4>
// //                                             <p>We build tailored data warehouses that align with your unique business needs. From schema design to storage optimization, we ensure your data is structured for success.</p>
// //                                             <div className="view_btn">
// //                                                 <Link className="gradient" to="/Data_Warehousing_Solutions">View Details</Link>
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-12 col-12">
// //                                             <div className="implement_img">
// //                                                 <img src={warehouse} alt="warehouse" className="img-fluid" />
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>
                                
// //                               <div className="sap_implementation" data-aos="slide-up">
// //     <div className="row sap_implementation_md">
// //         <div className="col-lg-6 col-md-12 col-12">
// //             <h4>Mobile Application Development</h4>
// //             <p>We build high-performance mobile apps for iOS and Android that are user-friendly and secure. From design to launch, we deliver innovative solutions that drive your business forward.</p>
// //             <div className="view_btn">
// //                 <Link className="gradient" to="/Data_Warehousing_Solutions">View Details</Link>
// //             </div>
// //         </div>
// //         <div className="col-lg- col-md-12 col-12">
// //             <div className="implement_img">
// //                 {/* This is the corrected line */}
// //                 <img src={iosimage} alt="iosimage" className="img-fluid" />
// //             </div>
// //         </div>
// //     </div>
// // </div>
// //                             </div>
// //                         </section>
// //                         <section className="team_empower" data-aos="fade-up">
// //                             <div className="container-fluid custom-container">
// //                                 <div className="advertisment">
// //                                     <h3>Team</h3>
// //                                     <h2>Team Empower Your Success With Us</h2>
// //                                     <p>Together Towards a Boundless Horizon of Thriving Tomorrow</p>
// //                                     <div className="button_class">
// //                                         <Link className="gradient" to="/Contactus">Get Started</Link>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </section>
// //        {/* -------------- OUR HAPPY CLIENTS – WHITE BACKGROUND -------------- */}
// // {/* -------------- OUR HAPPY CLIENTS – FULLY RESPONSIVE -------------- */}
// // <section className="team_empower bg-white" data-aos="fade-up">
// //   <div className="container-fluid custom-container px-3 px-md-5">
// //     <div className="advertisment text-center">

// //       <h2 className="text-dark mb-4 mb-md-5">Our Happy Clients</h2>

// //       {/* MARQUEE WRAPPER */}
// //       <div className="clients-marquee-wrapper">
// //         <div className="clients-marquee">
// //           <div className="marquee-track">
// //             {clientLogos.map((logo, idx) => (
// //               <div key={idx} className="client-logo-item">
// //                 <img src={logo} alt={`Client ${idx + 1}`} />
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>

// //       <div className="button_class mt-4 mt-md-5">
// //         <Link className="gradient" to="/Contactus">
// //           Get Started
// //         </Link>
// //       </div>

// //     </div>
// //   </div>
// // </section>
// //                         <section className="why_choose_us" data-aos="fade-up">
// //                             <div className="container-fluid custom-container">
// //                                 <div className="choose_section">
// //                                     <h3>Why Choose Us</h3>
// //                                     <h2>We Create Result-Oriented Dynamic Business Solutions</h2>
// //                                     <p>Elevar Technology is a Chennai-based IT solutions provider offering tailored Business solutions to help businesses optimize operations and drive growth.</p>
// //                                 </div>
// //                                 <div className="certified">
// //                                     <div className="row">
// //                                         <div className="col-lg-6 col-md-6 col-12">
// //                                             <div className="certifies_experts">
// //                                                 <ul>
// //                                                     <li>
// //                                                         Certified Experts
// //                                                     </li>
// //                                                 </ul>
// //                                                 <p>Our team consists of SAP-certified consultants with extensive experience.</p>
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-6 col-12">
// //                                             <div className="certifies_experts">
// //                                                 <ul>
// //                                                     <li>
// //                                                         Proven Track Record
// //                                                     </li>
// //                                                 </ul>
// //                                                 <p>A history of successful projects and satisfied clients.</p>
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-6 col-12">
// //                                             <div className="certifies_experts">
// //                                                 <ul>
// //                                                     <li>
// //                                                         Customized Solutions
// //                                                     </li>
// //                                                 </ul>
// //                                                 <p>We design solutions that align perfectly with your business goals.</p>
// //                                             </div>
// //                                         </div>
// //                                         <div className="col-lg-6 col-md-6 col-12">
// //                                             <div className="certifies_experts">
// //                                                 <ul>
// //                                                     <li>
// //                                                         24/7 Support
// //                                                     </li>
// //                                                 </ul>
// //                                                 <p>Round-the-clock assistance to address your concerns promptly.</p>
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </section>
// //                         <section className="contactus" data-aos="fade-up">
// //                             <div className="container-fluid custom-container">
// //                                 <div className="row">
// //                                     <div className="col-lg-6 col-md-6 col-12">
// //                                         <h3>Lets Talk</h3>
// //                                         <h2>Speak With Expert Engineers.</h2>
// //                                         <p>Ready to take your business to the next level with SAP? Reach out to us today to schedule a consultation.</p>
// //                                         <div className="address">
// //                                             <h2 data-aos="fade-right"><img src={Location} alt="Location" className="img-fluid" />Plot no-64 industrial estate, Perungudi, Chennai -600 096.</h2>
// //                                             <h2 data-aos="fade-right"><img src={Email} alt="Email" className="img-fluid" />info@elevartechnology.com</h2>
// //                                             <h2 data-aos="fade-right"><img src={Phone} alt="Phone" className="img-fluid" />+91 73972 96330, +91 84893 77117</h2>
// //                                         </div>
// //                                     </div>
// //                                     <div className="col-lg-6 col-md-6 col-12">
// //                                         <Contact />
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </section>
// //                         <Footer />
// //                     </div>
// //                 </div>
// //             }
// //         </div>
// //     );
// // }                          















































// import { useState, useEffect, React } from "react";
// // core components
// import Footer from "../components/Footer/Footer.js";
// import Contact from "../components/Contact/Contactus.js";
// import colored_line from "../assets/images/colored_line.png";
// import sap from "../assets/images/sap.png";
// import fulltime from "../assets/images/fulltime.png";
// import consulting from "../assets/images/consulting.png";
// import development from "../assets/images/development.png";
// import web_design from "../assets/images/web_design.png";
// import WebAppDevelopment from "../assets/images/web-app-bg.jpeg";
// import MobileAppDevelopmentImg from "../assets/images/mobile-app-bg.jpeg";
// import iosimage from "../assets/images/iosimage.png";
// import migration from "../assets/images/migration.png";
// import warehouse from "../assets/images/warehouse.png";
// import support_maintenance from "../assets/images/support_maintanene.png";
// import guide from "../assets/images/guide.png";
// import Location from "../assets/images/Location.png";
// import Phone from "../assets/images/Phone.png";
// import Email from "../assets/images/Email.png";
// import implementation from "../assets/images/implementation.png";
// import innovative from "../assets/images/innovative.png";
// import Loader from "../components/loader/loader.js";
// import client1 from "../assets/images/9849f062131faaafa249cc18b5a37a694dff07ed (1).png";
// import client2 from "../assets/images/9849f062131faaafa249cc18b5a37a694dff07ed (1).png";
// import { Link } from "react-router-dom";

// const clientLogos = [
//   client1, client2
// ];

// export default function Home() {
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const timer = setTimeout(() => {
//             setLoading(false);
//         }, 2500);

//         const handleScroll = () => {
//             const header = document.querySelector('header');
//             if (window.scrollY > 0) {
//                 if (header) {
//                     header.classList.add('fixedTop');
//                 }
//             } else {
//                 if (header) {
//                     header.classList.remove('fixedTop');
//                 }
//             }
//         };

//         window.addEventListener('scroll', handleScroll);
//         window.scrollTo(0, 0);

//         return () => {
//             clearTimeout(timer);
//             window.removeEventListener('scroll', handleScroll);
//         };
//     }, []);

//     return (
//         <div>
//             {loading ? <Loader /> :
//                 <div>
//                     <div className="home_header">
//                         <section className="homebanner">
//                             <div className="homebanerheight">
//                                 <div className="container-fluid custom-container">
//                                     <div className="row">
//                                         <div className="col-lg-8 col-md-12 col-sm-12 col-12">
//                                             <h3 data-aos="fade-right">Our tailored services make it easy to streamline operations.</h3>
//                                             <h2 data-aos="fade-right"><img src={colored_line} alt="Colored Line" className="img-fluid" />Customized IT Solutions for Your Business</h2>
//                                             <p data-aos="fade-right">At ELEVAR TECHNOLOGY, we are dedicated to empowering businesses with cutting-edge technology solutions that drive growth and innovation.</p>
//                                             <Link className="gradient" to="/Contactus">Get Started</Link>
//                                         </div>
//                                         <div className="col-lg-7">
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
//                         <section className="about_us" data-aos="fade-up">
//                             <div className="container-fluid custom-container">
//                                 <div className="row">
//                                     <div className="col-lg-6 col-md-12 col-sm-12 col-12">
//                                         <div className="abouut_us_page">
//                                             <h3>Who We are :</h3>
//                                             <h2>Innovate transform to elevate your business</h2>
//                                             <p>ELEVAR TECHNOLOGY is a forward-thinking IT solutions provider specializing in SAP Consulting, Implementation & Support, OLAP services, and Corporate Training etc. With a team of skilled professionals and a passion for technology, we aim to be your trusted partner in achieving digital transformation.</p>
//                                         </div>
//                                     </div>
//                                     <div className="col-lg-6 col-md-12 col-sm-12 col-12">
//                                         <div className="about_links">
//                                             <div className="row">
//                                                 <div className="col-lg-6 col-md-6 col-12 mb-3">
//                                                     <div className="sap_solutions" data-aos="flip-right">
//                                                         <img src={sap} alt="SAP Solutions" className="img-fluid" />
//                                                         <h3>CUSTOMIZED SAP SOLUTIONS</h3>
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-lg-6 col-md-6 col-12 mb-3">
//                                                     <div className="sap_solutions" data-aos="flip-right">
//                                                         <img src={fulltime} alt="24/7 Support" className="img-fluid" />
//                                                         <h3>24/7 SUPPORT</h3>
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-lg-6 col-md-6 col-12 ">
//                                                     <div className="sap_solutions" data-aos="flip-right">
//                                                         <img src={guide} alt="Expert Guidance" className="img-fluid" />
//                                                         <h3>EXPERT GUIDENCE</h3>
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-lg-6 col-md-6 col-12 mobile_smalle">
//                                                     <div className="sap_solutions" data-aos="flip-right">
//                                                         <img src={innovative} alt="Innovative Services" className="img-fluid" />
//                                                         <h3>INNOVATIVE SAP SERVICES</h3>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
//                         <section className="sap_technology">
//                             <div className="container-fluid custom-container">
//                                 <h2>We Are Increasing Business Success With SAP Technology</h2>
//                                 <div className="row">
//                                     <div className="col-lg-3 col-md-6 col-12">
//                                         <div className="tech_content" data-aos="fade-up">
//                                             <h3>24/7 SUPPORT</h3>
//                                             <p>Elevar Technology Will Offer 24/7 Support Providing Round The Clock Techinical Support And Proactive Maintenance Ensuring Your Sap Systems Operate Smoothly At All Times</p>
//                                         </div>
//                                     </div>
//                                     <div className="col-lg-3 col-md-6 col-12">
//                                         <div className="tech_content" data-aos="fade-up">
//                                             <h3>CUSTOMIZED SAP SOLUTIONS</h3>
//                                             <p>Unlock Your Business Totiential With Sap S4/hana Elevar Technology Is Empowering Nusiness Transformation</p>
//                                         </div>
//                                     </div>
//                                     <div className="col-lg-3 col-md-6 col-12">
//                                         <div className="tech_content" data-aos="fade-up">
//                                             <h3>EXPERT GUIDENCE</h3>
//                                             <p>our service allows you to engage in real-time, text-based communication with SAP support experts,and we support to help you navigate every stage of your SAP journey with confidence.</p>
//                                         </div>
//                                     </div>
//                                     <div className="col-lg-3 col-md-6 col-12">
//                                         <div className="tech_content" data-aos="fade-up">
//                                             <h3>INNOVATIVE SAP SERVICES</h3>
//                                             <p>we deliver innovative SAP services that help businesses enhance efficiency, streamline operations, and drive digital transformation. Our expert-led solutions ensure seamless integration, automation, and optimization of SAP environments, empowering organizations to stay ahead in the competitive digital landscape.</p>
//                                         </div>
//                                     </div>
//                                     <div className="button_class">
//                                         <Link className="gradient" to="/Contactus">Get Started</Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
//                         <section className="services">
//                             <div className="container-fluid custom-container">
//                                 <h3>Services</h3>
//                                 <h2>SAP Consultant Services</h2>
//                                 <div className="sap_implementation" data-aos="slide-up">
//                                     <div className="row sap_implementation_md">
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <h4>SAP Implementation</h4>
//                                             <ul>
//                                                 <li>End-to-end project management</li>
//                                                 <li>System architecture design</li>
//                                                 <li>Module configuration and deployment</li>
//                                             </ul>
//                                             <div className="view_btn">
//                                                 <Link className="gradient" to="/SAP_Implementation">View Details</Link>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <div className="implement_img">
//                                                 <img src={implementation} alt="SAP Implementation" className="img-fluid" />
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="sap_implementation" data-aos="slide-up">
//                                     <div className="row">
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <div className="implement_img1">
//                                                 <img src={support_maintenance} alt="SAP Support and Maintenance" className="img-fluid" />
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <h4>SAP Support and Maintenance</h4>
//                                             <p>Keep your SAP systems running smoothly with our proactive support and maintenance services. We ensure minimal disruptions and optimal performance.</p>
//                                             <div className="view_btn">
//                                                 <Link className="gradient" to="/Support_maintanance">View Details</Link>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="sap_implementation" data-aos="slide-up">
//                                     <div className="row sap_implementation_md">
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <h4>SAP Upgrades and Migration</h4>
//                                             <ul>
//                                                 <li>Migration to SAP S/4HANA</li>
//                                                 <li>System architecture design</li>
//                                                 <li>Module configuration and deployment</li>
//                                             </ul>
//                                             <div className="view_btn">
//                                                 <Link className="gradient" to="/Upgrades_Migration">View Details</Link>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <div className="implement_img">
//                                                 <img src={migration} alt="SAP Upgrades and Migration" className="img-fluid" />
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="sap_implementation" data-aos="slide-up">
//                                     <div className="row">
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <div className="implement_img1">
//                                                 <img src={development} alt="Custom SAP Development" className="img-fluid" />
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <h4>Custom SAP Development</h4>
//                                             <ul>
//                                                 <li>Custom-built SAP applications to address unique business challenges.</li>
//                                                 <li>Development in ABAP, SAP Fiori, SAP UI5, and SAP BTP.</li>
//                                                 <li>Enhancements for SAP S/4HANA and ECC systems.</li>
//                                             </ul>
//                                             <div className="view_btn">
//                                                 <Link className="gradient" to="/Custom_SAP_Development">View Details</Link>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="sap_implementation" data-aos="slide-up">
//                                     <div className="row sap_implementation_md">
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <h4>SAP Training and Consulting</h4>
//                                             <p>Empower your team with the knowledge to leverage SAP systems effectively. We provide personalized training programs and expert consultation to ensure maximum productivity.</p>
//                                             <div className="view_btn">
//                                                 <Link className="gradient" to="/Training_Consulting">View Details</Link>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <div className="implement_img">
//                                                 <img src={consulting} alt="SAP Training and Consulting" className="img-fluid" />
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="sap_implementation" data-aos="slide-up">
//                                     <div className="row">
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <div className="implement_img1">
//                                                 <img src={web_design} alt="Web Design Services" className="img-fluid" />
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <h4>Web Design</h4>
//                                             <p>From landing pages to complex websites, we design web interfaces that captivate visitors and drive conversions.</p>
//                                             <div className="view_btn">
//                                                 <Link className="gradient" to="/Web_design">View Details</Link>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <div className="sap_implementation" data-aos="slide-up">
//                                     <div className="row sap_implementation_md">
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <h4>Data Warehousing Solutions</h4>
//                                             <p>We build tailored data warehouses that align with your unique business needs. From schema design to storage optimization, we ensure your data is structured for success.</p>
//                                             <div className="view_btn">
//                                                 <Link className="gradient" to="/Data_Warehousing_Solutions">View Details</Link>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <div className="implement_img">
//                                                 <img src={warehouse} alt="Data Warehousing Solutions" className="img-fluid" />
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
                                
//                                 {/* Web Application Development Section */}
//                                 <div className="sap_implementation" data-aos="slide-up">
//                                     <div className="row">
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <div className="implement_img1">
//                                                 <img src={WebAppDevelopment} alt="Web Application Development" className="img-fluid" />
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <h4>Web Application Development</h4>
//                                             <p>Build powerful web solutions that drive business growth. We design and develop dynamic web applications combining stunning design with robust functionality, from enterprise portals to custom web platforms.</p>
//                                             <div className="view_btn">
//                                                 <Link className="gradient" to="/WebAppDevelopment">View Details</Link>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Mobile Application Development Section */}
//                                 <div className="sap_implementation" data-aos="slide-up">
//                                     <div className="row sap_implementation_md">
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <h4>Mobile Application Development</h4>
//                                             <p>Transform your ideas into powerful mobile experiences. We create cutting-edge mobile applications that deliver seamless user experiences across iOS and Android platforms, from concept to deployment.</p>
//                                             <div className="view_btn">
//                                                 <Link className="gradient" to="/MobileAppDevelopment">View Details</Link>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-12 col-12">
//                                             <div className="implement_img">
//                                                 <img src={iosimage} alt="Mobile Application Development" className="img-fluid" />
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
                        
//                         <section className="team_empower" data-aos="fade-up">
//                             <div className="container-fluid custom-container">
//                                 <div className="advertisment">
//                                     <h3>Team</h3>
//                                     <h2>Team Empower Your Success With Us</h2>
//                                     <p>Together Towards a Boundless Horizon of Thriving Tomorrow</p>
//                                     <div className="button_class">
//                                         <Link className="gradient" to="/Contactus">Get Started</Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
                        
//                         <section className="team_empower bg-white" data-aos="fade-up">
//                             <div className="container-fluid custom-container px-3 px-md-5">
//                                 <div className="advertisment text-center">
//                                     <h2 className="text-dark mb-4 mb-md-5">Our Happy Clients</h2>
//                                     <div className="clients-marquee-wrapper">
//                                         <div className="clients-marquee">
//                                             <div className="marquee-track">
//                                                 {clientLogos.map((logo, idx) => (
//                                                     <div key={idx} className="client-logo-item">
//                                                         <img src={logo} alt={`Client ${idx + 1}`} />
//                                                     </div>
//                                                 ))}
//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className="button_class mt-4 mt-md-5">
//                                         <Link className="gradient" to="/Contactus">Get Started</Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
                        
//                         <section className="why_choose_us" data-aos="fade-up">
//                             <div className="container-fluid custom-container">
//                                 <div className="choose_section">
//                                     <h3>Why Choose Us</h3>
//                                     <h2>We Create Result-Oriented Dynamic Business Solutions</h2>
//                                     <p>Elevar Technology is a Chennai-based IT solutions provider offering tailored Business solutions to help businesses optimize operations and drive growth.</p>
//                                 </div>
//                                 <div className="certified">
//                                     <div className="row">
//                                         <div className="col-lg-6 col-md-6 col-12">
//                                             <div className="certifies_experts">
//                                                 <ul>
//                                                     <li>Certified Experts</li>
//                                                 </ul>
//                                                 <p>Our team consists of SAP-certified consultants with extensive experience.</p>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-6 col-12">
//                                             <div className="certifies_experts">
//                                                 <ul>
//                                                     <li>Proven Track Record</li>
//                                                 </ul>
//                                                 <p>A history of successful projects and satisfied clients.</p>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-6 col-12">
//                                             <div className="certifies_experts">
//                                                 <ul>
//                                                     <li>Customized Solutions</li>
//                                                 </ul>
//                                                 <p>We design solutions that align perfectly with your business goals.</p>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-6 col-12">
//                                             <div className="certifies_experts">
//                                                 <ul>
//                                                     <li>24/7 Support</li>
//                                                 </ul>
//                                                 <p>Round-the-clock assistance to address your concerns promptly.</p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
                        
//                         <section className="contactus" data-aos="fade-up">
//                             <div className="container-fluid custom-container">
//                                 <div className="row">
//                                     <div className="col-lg-6 col-md-6 col-12">
//                                         <h3>Lets Talk</h3>
//                                         <h2>Speak With Expert Engineers.</h2>
//                                         <p>Ready to take your business to the next level with SAP? Reach out to us today to schedule a consultation.</p>
//                                         <div className="address">
//                                             <h2 data-aos="fade-right"><img src={Location} alt="Location" className="img-fluid" />Plot no-64 industrial estate, Perungudi, Chennai -600 096.</h2>
//                                             <h2 data-aos="fade-right"><img src={Email} alt="Email" className="img-fluid" />info@elevartechnology.com</h2>
//                                             <h2 data-aos="fade-right"><img src={Phone} alt="Phone" className="img-fluid" />+91 73972 96330, +91 84893 77117</h2>
//                                         </div>
//                                     </div>
//                                     <div className="col-lg-6 col-md-6 col-12">
//                                         <Contact />
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
//                         <Footer />
//                     </div>
//                 </div>
//             }
//         </div>
//     );
// }



































































// import { useState, useEffect, React } from "react";
// // core components
// import Footer from "../components/Footer/Footer.js";
// import Contact from "../components/Contact/Contactus.js";
// import colored_line from "../assets/images/colored_line.png";
// import sap from "../assets/images/sap.png";
// import fulltime from "../assets/images/fulltime.png";
// import consulting from "../assets/images/consulting.png";
// import development from "../assets/images/development.png";
// import web_design from "../assets/images/web_design.png";
// import WebAppDevelopment from "../assets/images/web-app-bg.jpeg";
// import MobileAppDevelopmentImg from "../assets/images/mobile-app-bg.jpeg";
// import iosimage from "../assets/images/iosimage.png";
// import migration from "../assets/images/migration.png";
// import warehouse from "../assets/images/warehouse.png";
// import support_maintenance from "../assets/images/support_maintanene.png";
// import guide from "../assets/images/guide.png";
// import Location from "../assets/images/Location.png";
// import Phone from "../assets/images/Phone.png";
// import Email from "../assets/images/Email.png";
// import implementation from "../assets/images/implementation.png";
// import innovative from "../assets/images/innovative.png";
// import Loader from "../components/loader/loader.js";
// import client1 from "../assets/images/9849f062131faaafa249cc18b5a37a694dff07ed (1).png";
// import client2 from "../assets/images/9849f062131faaafa249cc18b5a37a694dff07ed (1).png";
// import { Link } from "react-router-dom";

// const clientLogos = [
//   client1, client2
// ];

// export default function Home() {
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const timer = setTimeout(() => {
//             setLoading(false);
//         }, 2500);

//         const handleScroll = () => {
//             const header = document.querySelector('header');
//             if (window.scrollY > 0) {
//                 if (header) {
//                     header.classList.add('fixedTop');
//                 }
//             } else {
//                 if (header) {
//                     header.classList.remove('fixedTop');
//                 }
//             }
//         };

//         window.addEventListener('scroll', handleScroll);
//         window.scrollTo(0, 0);

//         return () => {
//             clearTimeout(timer);
//             window.removeEventListener('scroll', handleScroll);
//         };
//     }, []);

//     return (
//         <div>
//             {loading ? <Loader /> :
//                 <div>
//                     <div className="home_header">
//                         <section className="homebanner">
//                             <div className="homebanerheight">
//                                 <div className="container-fluid custom-container">
//                                     <div className="row">
//                                         <div className="col-lg-8 col-md-12 col-sm-12 col-12">
//                                             <h3 data-aos="fade-right">Our tailored services make it easy to streamline operations.</h3>
//                                             <h2 data-aos="fade-right"><img src={colored_line} alt="Colored Line" className="img-fluid" />Customized IT Solutions for Your Business</h2>
//                                             <p data-aos="fade-right">At ELEVAR TECHNOLOGY, we are dedicated to empowering businesses with cutting-edge technology solutions that drive growth and innovation.</p>
//                                             <Link className="gradient" to="/Contactus">Get Started</Link>
//                                         </div>
//                                         <div className="col-lg-7">
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>

//                         <section className="about_us" data-aos="fade-up">
//                             <div className="container-fluid custom-container">
//                                 <div className="row">
//                                     <div className="col-lg-6 col-md-12 col-sm-12 col-12">
//                                         <div className="abouut_us_page">
//                                             <h3>Who We are :</h3>
//                                             <h2>Innovate transform to elevate your business</h2>
//                                             <p>ELEVAR TECHNOLOGY is a forward-thinking IT solutions provider specializing in SAP Consulting, Implementation & Support, OLAP services, and Corporate Training etc. With a team of skilled professionals and a passion for technology, we aim to be your trusted partner in achieving digital transformation.</p>
//                                         </div>
//                                     </div>
//                                     <div className="col-lg-6 col-md-12 col-sm-12 col-12">
//                                         <div className="about_links">
//                                             <div className="row">
//                                                 <div className="col-lg-6 col-md-6 col-12 mb-3">
//                                                     <div className="sap_solutions" data-aos="flip-right">
//                                                         <img src={sap} alt="SAP Solutions" className="img-fluid" />
//                                                         <h3>CUSTOMIZED SAP SOLUTIONS</h3>
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-lg-6 col-md-6 col-12 mb-3">
//                                                     <div className="sap_solutions" data-aos="flip-right">
//                                                         <img src={fulltime} alt="24/7 Support" className="img-fluid" />
//                                                         <h3>24/7 SUPPORT</h3>
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-lg-6 col-md-6 col-12 ">
//                                                     <div className="sap_solutions" data-aos="flip-right">
//                                                         <img src={guide} alt="Expert Guidance" className="img-fluid" />
//                                                         <h3>EXPERT GUIDANCE</h3>
//                                                     </div>
//                                                 </div>
//                                                 <div className="col-lg-6 col-md-6 col-12 mobile_smalle">
//                                                     <div className="sap_solutions" data-aos="flip-right">
//                                                         <img src={innovative} alt="Innovative Services" className="img-fluid" />
//                                                         <h3>INNOVATIVE SAP SERVICES</h3>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>

//                         <section className="sap_technology">
//                             <div className="container-fluid custom-container">
//                                 <h2>We Are Increasing Business Success With Technology</h2>
//                                 <div className="row">
//                                     <div className="col-lg-3 col-md-6 col-12">
//                                         <div className="tech_content" data-aos="fade-up">
//                                             <h3>24/7 SUPPORT</h3>
//                                             <p>Elevar Technology offers 24/7 support providing round-the-clock technical support and proactive maintenance ensuring your systems operate smoothly at all times</p>
//                                         </div>
//                                     </div>
//                                     <div className="col-lg-3 col-md-6 col-12">
//                                         <div className="tech_content" data-aos="fade-up">
//                                             <h3>CUSTOMIZED SOLUTIONS</h3>
//                                             <p>Unlock your business potential with customized solutions. Elevar Technology is empowering business transformation across all platforms</p>
//                                         </div>
//                                     </div>
//                                     <div className="col-lg-3 col-md-6 col-12">
//                                         <div className="tech_content" data-aos="fade-up">
//                                             <h3>EXPERT GUIDANCE</h3>
//                                             <p>Our service allows you to engage with expert support professionals, and we support to help you navigate every stage of your journey with confidence</p>
//                                         </div>
//                                     </div>
//                                     <div className="col-lg-3 col-md-6 col-12">
//                                         <div className="tech_content" data-aos="fade-up">
//                                             <h3>INNOVATIVE SERVICES</h3>
//                                             <p>We deliver innovative services that help businesses enhance efficiency, streamline operations, and drive digital transformation with seamless integration</p>
//                                         </div>
//                                     </div>
//                                     <div className="button_class">
//                                         <Link className="gradient" to="/Contactus">Get Started</Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>

//                         {/* Services Overview Section */}
//                         <section className="services">
//                             <div className="container-fluid custom-container">
//                                 <h3>Our Services</h3>
//                                 <h2>Comprehensive IT Solutions</h2>
                                
//                                 {/* SAP S/4 HANA Services */}
//                                 <div className="service-category" data-aos="fade-up">
//                                     <h3 className="category-title">SAP S/4 HANA Services</h3>
                                    
//                                     <div className="sap_implementation" data-aos="slide-up">
//                                         <div className="row sap_implementation_md">
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <h4>SAP Implementation</h4>
//                                                 <ul>
//                                                     <li>End-to-end project management</li>
//                                                     <li>System architecture design</li>
//                                                     <li>Module configuration and deployment</li>
//                                                 </ul>
//                                                 <div className="view_btn">
//                                                     <Link className="gradient" to="/SAP_Implementation">View Details</Link>
//                                                 </div>
//                                             </div>
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <div className="implement_img">
//                                                     <img src={implementation} alt="SAP Implementation" className="img-fluid" />
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="sap_implementation" data-aos="slide-up">
//                                         <div className="row">
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <div className="implement_img1">
//                                                     <img src={support_maintenance} alt="SAP Support" className="img-fluid" />
//                                                 </div>
//                                             </div>
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <h4>SAP Support and Maintenance</h4>
//                                                 <p>Keep your SAP systems running smoothly with our proactive support and maintenance services. We ensure minimal disruptions and optimal performance.</p>
//                                                 <div className="view_btn">
//                                                     <Link className="gradient" to="/Support_maintanance">View Details</Link>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="sap_implementation" data-aos="slide-up">
//                                         <div className="row sap_implementation_md">
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <h4>SAP Upgrades and Migration</h4>
//                                                 <ul>
//                                                     <li>Migration to SAP S/4HANA</li>
//                                                     <li>System architecture design</li>
//                                                     <li>Module configuration and deployment</li>
//                                                 </ul>
//                                                 <div className="view_btn">
//                                                     <Link className="gradient" to="/Upgrades_Migration">View Details</Link>
//                                                 </div>
//                                             </div>
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <div className="implement_img">
//                                                     <img src={migration} alt="Migration" className="img-fluid" />
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="sap_implementation" data-aos="slide-up">
//                                         <div className="row">
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <div className="implement_img1">
//                                                     <img src={development} alt="Development" className="img-fluid" />
//                                                 </div>
//                                             </div>
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <h4>Custom SAP Development</h4>
//                                                 <ul>
//                                                     <li>Custom-built SAP applications to address unique business challenges</li>
//                                                     <li>Development in ABAP, SAP Fiori, SAP UI5, and SAP BTP</li>
//                                                     <li>Enhancements for SAP S/4HANA and ECC systems</li>
//                                                 </ul>
//                                                 <div className="view_btn">
//                                                     <Link className="gradient" to="/Custom_SAP_Development">View Details</Link>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="sap_implementation" data-aos="slide-up">
//                                         <div className="row sap_implementation_md">
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <h4>SAP Training and Consulting</h4>
//                                                 <p>Empower your team with the knowledge to leverage SAP systems effectively. We provide personalized training programs and expert consultation.</p>
//                                                 <div className="view_btn">
//                                                     <Link className="gradient" to="/Training_Consulting">View Details</Link>
//                                                 </div>
//                                             </div>
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <div className="implement_img">
//                                                     <img src={consulting} alt="Consulting" className="img-fluid" />
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Development Services */}
//                                 <div className="service-category" data-aos="fade-up">
//                                     <h3 className="category-title">Development Services</h3>

//                                     <div className="sap_implementation" data-aos="slide-up">
//                                         <div className="row">
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <div className="implement_img1">
//                                                     <img src={web_design} alt="Web Design" className="img-fluid" />
//                                                 </div>
//                                             </div>
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <h4>Web Design</h4>
//                                                 <p>From landing pages to complex websites, we design web interfaces that captivate visitors and drive conversions.</p>
//                                                 <div className="view_btn">
//                                                     <Link className="gradient" to="/Web_design">View Details</Link>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="sap_implementation" data-aos="slide-up">
//                                         <div className="row sap_implementation_md">
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <h4>Web Application Development</h4>
//                                                 <p>Build powerful web solutions that drive business growth. We design and develop dynamic web applications combining stunning design with robust functionality.</p>
//                                                 <div className="view_btn">
//                                                     <Link className="gradient" to="/WebAppDevelopment">View Details</Link>
//                                                 </div>
//                                             </div>
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <div className="implement_img">
//                                                     <img src={WebAppDevelopment} alt="Web App Development" className="img-fluid" />
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="sap_implementation" data-aos="slide-up">
//                                         <div className="row">
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <div className="implement_img1">
//                                                     <img src={iosimage} alt="Mobile App" className="img-fluid" />
//                                                 </div>
//                                             </div>
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <h4>Mobile Application Development</h4>
//                                                 <p>Transform your ideas into powerful mobile experiences. We create cutting-edge mobile applications for iOS and Android platforms.</p>
//                                                 <div className="view_btn">
//                                                     <Link className="gradient" to="/MobileAppDevelopment">View Details</Link>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="sap_implementation" data-aos="slide-up">
//                                         <div className="row sap_implementation_md">
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <h4>Data Warehousing Solutions</h4>
//                                                 <p>We build tailored data warehouses that align with your unique business needs. From schema design to storage optimization.</p>
//                                                 <div className="view_btn">
//                                                     <Link className="gradient" to="/Data_Warehousing_Solutions">View Details</Link>
//                                                 </div>
//                                             </div>
//                                             <div className="col-lg-6 col-md-12 col-12">
//                                                 <div className="implement_img">
//                                                     <img src={warehouse} alt="Data Warehouse" className="img-fluid" />
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
                        
//                         <section className="team_empower" data-aos="fade-up">
//                             <div className="container-fluid custom-container">
//                                 <div className="advertisment">
//                                     <h3>Team</h3>
//                                     <h2>Empower Your Success With Us</h2>
//                                     <p>Together Towards a Boundless Horizon of Thriving Tomorrow</p>
//                                     <div className="button_class">
//                                         <Link className="gradient" to="/Contactus">Get Started</Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
                        
//                         <section className="team_empower bg-white" data-aos="fade-up">
//                             <div className="container-fluid custom-container px-3 px-md-5">
//                                 <div className="advertisment text-center">
//                                     <h2 className="text-dark mb-4 mb-md-5">Our Happy Clients</h2>
//                                     <div className="clients-marquee-wrapper">
//                                         <div className="clients-marquee">
//                                             <div className="marquee-track">
//                                                 {clientLogos.map((logo, idx) => (
//                                                     <div key={idx} className="client-logo-item">
//                                                         <img src={logo} alt={`Client ${idx + 1}`} />
//                                                     </div>
//                                                 ))}
//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className="button_class mt-4 mt-md-5">
//                                         <Link className="gradient" to="/Contactus">Get Started</Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         </section>
                        
//                         <section className="why_choose_us" data-aos="fade-up">
//                             <div className="container-fluid custom-container">
//                                 <div className="choose_section">
//                                     <h3>Why Choose Us</h3>
//                                     <h2>We Create Result-Oriented Dynamic Business Solutions</h2>
//                                     <p>Elevar Technology is a Chennai-based IT solutions provider offering tailored business solutions to help businesses optimize operations and drive growth.</p>
//                                 </div>
//                                 <div className="certified">
//                                     <div className="row">
//                                         <div className="col-lg-6 col-md-6 col-12">
//                                             <div className="certifies_experts">
//                                                 <ul>
//                                                     <li>Certified Experts</li>
//                                                 </ul>
//                                                 <p>Our team consists of certified consultants with extensive industry experience.</p>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-6 col-12">
//                                             <div className="certifies_experts">
//                                                 <ul>
//                                                     <li>Proven Track Record</li>
//                                                 </ul>
//                                                 <p>A history of successful projects and satisfied clients across industries.</p>
//                                             </div>
//                                         </div>
//                                         <div className="col-lg-6 col-md-6 col-12">
//                                             <div className="certifies_experts">
 import { useState, useEffect, React } from "react";
// core components
import Footer from "../components/Footer/Footer.js";
import Contact from "../components/Contact/Contactus.js";
import colored_line from "../assets/images/colored_line.png";
import sap from "../assets/images/sap.png";
import fulltime from "../assets/images/fulltime.png";
import consulting from "../assets/images/consulting.png";
import development from "../assets/images/development.png";
import web_design from "../assets/images/web_design.png";
import WebAppDevelopment from "../assets/images/web-app-bg.jpeg";
import MobileAppDevelopmentImg from "../assets/images/mobile-app-bg.jpeg";
import iosimage from "../assets/images/iosimage.png";
import migration from "../assets/images/migration.png";
import warehouse from "../assets/images/warehouse.png";
import support_maintenance from "../assets/images/support_maintanene.png";
import guide from "../assets/images/guide.png";
import Location from "../assets/images/Location.png";
import Phone from "../assets/images/Phone.png";
import Email from "../assets/images/Email.png";
import implementation from "../assets/images/implementation.png";
import innovative from "../assets/images/innovative.png";
import Loader from "../components/loader/loader.js";
import client1 from "../assets/images/9849f062131faaafa249cc18b5a37a694dff07ed (1).png";
import client2 from "../assets/images/9849f062131faaafa249cc18b5a37a694dff07ed (1).png";
import { Link } from "react-router-dom";

const clientLogos = [
  client1, client2
];

export default function Home() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2500);

        const handleScroll = () => {
            const header = document.querySelector('header');
            if (window.scrollY > 0) {
                if (header) {
                    header.classList.add('fixedTop');
                }
            } else {
                if (header) {
                    header.classList.remove('fixedTop');
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.scrollTo(0, 0);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div>
            {loading ? <Loader /> :
                <div>
                    <div className="home_header">
                        <section className="homebanner">
                            <div className="homebanerheight">
                                <div className="container-fluid custom-container">
                                    <div className="row">
                                        <div className="col-lg-8 col-md-12 col-sm-12 col-12">
                                            <h3 data-aos="fade-right">Our tailored services make it easy to streamline operations.</h3>
                                            <h2 data-aos="fade-right"><img src={colored_line} alt="Colored Line" className="img-fluid" />Customized IT Solutions for Your Business</h2>
                                            <p data-aos="fade-right">At ELEVAR TECHNOLOGY, we are dedicated to empowering businesses with cutting-edge technology solutions that drive growth and innovation.</p>
                                            <Link className="gradient" to="/Contactus">Get Started</Link>
                                        </div>
                                        <div className="col-lg-7">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="about_us" data-aos="fade-up">
                            <div className="container-fluid custom-container">
                                <div className="row">
                                    <div className="col-lg-6 col-md-12 col-sm-12 col-12">
                                        <div className="abouut_us_page">
                                            <h3>Who We are :</h3>
                                            <h2>Innovate transform to elevate your business</h2>
                                            <p>ELEVAR TECHNOLOGY is a forward-thinking IT solutions provider specializing in SAP Consulting, Implementation & Support, OLAP services, and Corporate Training etc. With a team of skilled professionals and a passion for technology, we aim to be your trusted partner in achieving digital transformation.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12 col-sm-12 col-12">
                                        <div className="about_links">
                                            <div className="row">
                                                <div className="col-lg-6 col-md-6 col-12 mb-3">
                                                    <div className="sap_solutions" data-aos="flip-right">
                                                        <img src={sap} alt="SAP Solutions" className="img-fluid" />
                                                        <h3>CUSTOMIZED SAP SOLUTIONS</h3>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-12 mb-3">
                                                    <div className="sap_solutions" data-aos="flip-right">
                                                        <img src={fulltime} alt="24/7 Support" className="img-fluid" />
                                                        <h3>24/7 SUPPORT</h3>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-12 ">
                                                    <div className="sap_solutions" data-aos="flip-right">
                                                        <img src={guide} alt="Expert Guidance" className="img-fluid" />
                                                        <h3>EXPERT GUIDANCE</h3>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6 col-12 mobile_smalle">
                                                    <div className="sap_solutions" data-aos="flip-right">
                                                        <img src={innovative} alt="Innovative Services" className="img-fluid" />
                                                        <h3>INNOVATIVE SAP SERVICES</h3>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="sap_technology">
                            <div className="container-fluid custom-container">
                                <h2>We Are Increasing Business Success With Technology</h2>
                                <div className="row">
                                    <div className="col-lg-3 col-md-6 col-12">
                                        <div className="tech_content" data-aos="fade-up">
                                            <h3>24/7 SUPPORT</h3>
                                            <p>Elevar Technology offers 24/7 support providing round-the-clock technical support and proactive maintenance ensuring your systems operate smoothly at all times</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-3 col-md-6 col-12">
                                        <div className="tech_content" data-aos="fade-up">
                                            <h3>CUSTOMIZED SOLUTIONS</h3>
                                            <p>Unlock your business potential with customized solutions. Elevar Technology is empowering business transformation across all platforms</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-3 col-md-6 col-12">
                                        <div className="tech_content" data-aos="fade-up">
                                            <h3>EXPERT GUIDANCE</h3>
                                            <p>Our service allows you to engage with expert support professionals, and we support to help you navigate every stage of your journey with confidence</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-3 col-md-6 col-12">
                                        <div className="tech_content" data-aos="fade-up">
                                            <h3>INNOVATIVE SERVICES</h3>
                                            <p>We deliver innovative services that help businesses enhance efficiency, streamline operations, and drive digital transformation with seamless integration</p>
                                        </div>
                                    </div>
                                    <div className="button_class">
                                        <Link className="gradient" to="/Contactus">Get Started</Link>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Services Overview Section */}
                        <section className="services" id="services">
                            <div className="container-fluid custom-container">
                                <h3>Our Services</h3>
                                <h2>Comprehensive IT Solutions</h2>
                                
                                {/* Web Hosting Services Category */}
                                <div className="service-category" data-aos="fade-up">
                                    <div className="category-header">
                                        <h3 className="category-title">Web Hosting Services</h3>
                                        <p className="category-description">Enterprise-grade hosting and infrastructure support solutions</p>
                                    </div>
                                    
                                    <div className="services-grid">
                                        <div className="row">
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">🛠️</div>
                                                    <h4>Helpdesk Support</h4>
                                                    <p>24/7 technical assistance for all your IT needs</p>
                                                    <Link to="/Helpdesk_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">👥</div>
                                                    <h4>Dedicated Support</h4>
                                                    <p>Personalized IT support tailored to your business</p>
                                                    <Link to="/Dedicated_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">🖥️</div>
                                                    <h4>Webhosting Panels Support</h4>
                                                    <p>cPanel, Plesk, and control panel management</p>
                                                    <Link to="/Webhosting_Panels_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">🏢</div>
                                                    <h4>Datacenter Support</h4>
                                                    <p>Complete infrastructure management solutions</p>
                                                    <Link to="/Datacenter_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">☸️</div>
                                                    <h4>Kubernetes/Container Support</h4>
                                                    <p>Expert container orchestration management</p>
                                                    <Link to="/Kubernetes_Container_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">💻</div>
                                                    <h4>Virtualization Support</h4>
                                                    <p>VMware, Hyper-V, and virtualization solutions</p>
                                                    <Link to="/Virtualization_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">📊</div>
                                                    <h4>Monitoring Support</h4>
                                                    <p>Comprehensive infrastructure monitoring</p>
                                                    <Link to="/Monitoring_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Cloud & DevOps Category */}
                                <div className="service-category" data-aos="fade-up">
                                    <div className="category-header">
                                        <h3 className="category-title">Cloud & DevOps Services</h3>
                                        <p className="category-description">Cloud infrastructure and modern DevOps solutions</p>
                                    </div>
                                    
                                    <div className="services-grid">
                                        <div className="row">
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">☁️</div>
                                                    <h4>AWS Support</h4>
                                                    <p>Expert Amazon Web Services management</p>
                                                    <Link to="/AWS_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">🔷</div>
                                                    <h4>Azure Support</h4>
                                                    <p>Microsoft Azure cloud solutions</p>
                                                    <Link to="/Azure_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">🔴</div>
                                                    <h4>Google Cloud Support</h4>
                                                    <p>Google Cloud Platform expertise</p>
                                                    <Link to="/Google_Cloud_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">🌐</div>
                                                    <h4>Multi Cloud Support</h4>
                                                    <p>Unified management across cloud platforms</p>
                                                    <Link to="/Multi_Cloud_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">🔒</div>
                                                    <h4>Security & Vulnerability</h4>
                                                    <p>Comprehensive security and threat mitigation</p>
                                                    <Link to="/Security_Vulnerability" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">📱</div>
                                                    <h4>Application Support</h4>
                                                    <p>End-to-end application management</p>
                                                    <Link to="/Application_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-4 col-md-6 col-12 mb-4">
                                                <div className="service-card" data-aos="flip-up">
                                                    <div className="service-icon">⚙️</div>
                                                    <h4>DevOps Support</h4>
                                                    <p>CI/CD, automation, and modern DevOps</p>
                                                    <Link to="/DevOps_Support" className="service-link">Learn More →</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* SAP S/4 HANA Services */}
                                <div className="service-category" data-aos="fade-up">
                                    <div className="category-header">
                                        <h3 className="category-title">SAP S/4 HANA Services</h3>
                                        <p className="category-description">Enterprise SAP solutions and consulting</p>
                                    </div>
                                    
                                    <div className="sap_implementation" data-aos="slide-up">
                                        <div className="row sap_implementation_md">
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <h4>SAP Implementation</h4>
                                                <ul>
                                                    <li>End-to-end project management</li>
                                                    <li>System architecture design</li>
                                                    <li>Module configuration and deployment</li>
                                                </ul>
                                                <div className="view_btn">
                                                    <Link className="gradient" to="/SAP_Implementation">View Details</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <div className="implement_img">
                                                    <img src={implementation} alt="SAP Implementation" className="img-fluid" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sap_implementation" data-aos="slide-up">
                                        <div className="row">
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <div className="implement_img1">
                                                    <img src={support_maintenance} alt="SAP Support" className="img-fluid" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <h4>SAP Support and Maintenance</h4>
                                                <p>Keep your SAP systems running smoothly with our proactive support and maintenance services. We ensure minimal disruptions and optimal performance.</p>
                                                <div className="view_btn">
                                                    <Link className="gradient" to="/Support_maintanance">View Details</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sap_implementation" data-aos="slide-up">
                                        <div className="row sap_implementation_md">
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <h4>SAP Upgrades and Migration</h4>
                                                <ul>
                                                    <li>Migration to SAP S/4HANA</li>
                                                    <li>System architecture design</li>
                                                    <li>Module configuration and deployment</li>
                                                </ul>
                                                <div className="view_btn">
                                                    <Link className="gradient" to="/Upgrades_Migration">View Details</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <div className="implement_img">
                                                    <img src={migration} alt="Migration" className="img-fluid" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sap_implementation" data-aos="slide-up">
                                        <div className="row">
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <div className="implement_img1">
                                                    <img src={development} alt="Development" className="img-fluid" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <h4>Custom SAP Development</h4>
                                                <ul>
                                                    <li>Custom-built SAP applications to address unique business challenges</li>
                                                    <li>Development in ABAP, SAP Fiori, SAP UI5, and SAP BTP</li>
                                                    <li>Enhancements for SAP S/4HANA and ECC systems</li>
                                                </ul>
                                                <div className="view_btn">
                                                    <Link className="gradient" to="/Custom_SAP_Development">View Details</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sap_implementation" data-aos="slide-up">
                                        <div className="row sap_implementation_md">
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <h4>SAP Training and Consulting</h4>
                                                <p>Empower your team with the knowledge to leverage SAP systems effectively. We provide personalized training programs and expert consultation.</p>
                                                <div className="view_btn">
                                                    <Link className="gradient" to="/Training_Consulting">View Details</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <div className="implement_img">
                                                    <img src={consulting} alt="Consulting" className="img-fluid" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Development Services */}
                                <div className="service-category" data-aos="fade-up">
                                    <div className="category-header">
                                        <h3 className="category-title">Development Services</h3>
                                        <p className="category-description">Custom web, mobile, and data solutions</p>
                                    </div>

                                    <div className="sap_implementation" data-aos="slide-up">
                                        <div className="row">
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <div className="implement_img1">
                                                    <img src={web_design} alt="Web Design" className="img-fluid" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <h4>Web Design</h4>
                                                <p>From landing pages to complex websites, we design web interfaces that captivate visitors and drive conversions.</p>
                                                <div className="view_btn">
                                                    <Link className="gradient" to="/Web_design">View Details</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sap_implementation" data-aos="slide-up">
                                        <div className="row sap_implementation_md">
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <h4>Web Application Development</h4>
                                                <p>Build powerful web solutions that drive business growth. We design and develop dynamic web applications combining stunning design with robust functionality.</p>
                                                <div className="view_btn">
                                                    <Link className="gradient" to="/WebAppDevelopment">View Details</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <div className="implement_img">
                                                    <img src={WebAppDevelopment} alt="Web App Development" className="img-fluid" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sap_implementation" data-aos="slide-up">
                                        <div className="row">
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <div className="implement_img1">
                                                    <img src={iosimage} alt="Mobile App" className="img-fluid" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <h4>Mobile Application Development</h4>
                                                <p>Transform your ideas into powerful mobile experiences. We create cutting-edge mobile applications for iOS and Android platforms.</p>
                                                <div className="view_btn">
                                                    <Link className="gradient" to="/MobileAppDevelopment">View Details</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="sap_implementation" data-aos="slide-up">
                                        <div className="row sap_implementation_md">
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <h4>Data Warehousing Solutions</h4>
                                                <p>We build tailored data warehouses that align with your unique business needs. From schema design to storage optimization.</p>
                                                <div className="view_btn">
                                                    <Link className="gradient" to="/Data_Warehousing_Solutions">View Details</Link>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-12 col-12">
                                                <div className="implement_img">
                                                    <img src={warehouse} alt="Data Warehouse" className="img-fluid" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        
                        <section className="team_empower" data-aos="fade-up">
                            <div className="container-fluid custom-container">
                                <div className="advertisment">
                                    <h3>Team</h3>
                                    <h2>Empower Your Success With Us</h2>
                                    <p>Together Towards a Boundless Horizon of Thriving Tomorrow</p>
                                    <div className="button_class">
                                        <Link className="gradient" to="/Contactus">Get Started</Link>
                                    </div>
                                </div>
                            </div>
                        </section>
                        
                        <section className="team_empower bg-white" data-aos="fade-up">
                            <div className="container-fluid custom-container px-3 px-md-5">
                                <div className="advertisment text-center">
                                    <h2 className="text-dark mb-4 mb-md-5">Our Happy Clients</h2>
                                    <div className="clients-marquee-wrapper">
                                        <div className="clients-marquee">
                                            <div className="marquee-track">
                                                {clientLogos.map((logo, idx) => (
                                                    <div key={idx} className="client-logo-item">
                                                        <img src={logo} alt={`Client ${idx + 1}`} />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="button_class mt-4 mt-md-5">
                                        <Link className="gradient" to="/Contactus">Get Started</Link>
                                    </div>
                                </div>
                            </div>
                        </section>
                        
                        <section className="why_choose_us" data-aos="fade-up">
                            <div className="container-fluid custom-container">
                                <div className="choose_section">
                                    <h3>Why Choose Us</h3>
                                    <h2>We Create Result-Oriented Dynamic Business Solutions</h2>
                                    <p>Elevar Technology is a Chennai-based IT solutions provider offering tailored business solutions to help businesses optimize operations and drive growth.</p>
                                </div>
                                <div className="certified">
                                    <div className="row">
                                        <div className="col-lg-6 col-md-6 col-12">
                                            <div className="certifies_experts">
                                                <ul>
                                                    <li>Certified Experts</li>
                                                </ul>
                                                <p>Our team consists of certified consultants with extensive industry experience.</p>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-12">
                                            <div className="certifies_experts">
                                                <ul>
                                                    <li>Proven Track Record</li>
                                                </ul>
                                                <p>A history of successful projects and satisfied clients across industries.</p>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-12">
                                            <div className="certifies_experts">
                                                <ul>
                                                    <li>Customized Solutions</li>
                                                </ul>                                              
                                                <p>We design solutions that align perfectly with your business goals.</p>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-12">
                                            <div className="certifies_experts">
                                                <ul>
                                                    <li>24/7 Support</li>
                                                </ul>
                                                <p>Round-the-clock assistance to address your concerns promptly.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        
                        <section className="contactus" data-aos="fade-up">
                            <div className="container-fluid custom-container">
                                <div className="row">
                                    <div className="col-lg-6 col-md-6 col-12">
                                        <h3>Let's Talk</h3>
                                        <h2>Speak With Expert Engineers</h2>
                                        <p>Ready to take your business to the next level? Reach out to us today to schedule a consultation.</p>
                                        <div className="address">
                                            <h2 data-aos="fade-right">
                                                <img src={Location} alt="Location" className="img-fluid" />
                                                Plot no-64 industrial estate, Perungudi, Chennai -600 096.
                                            </h2>
                                            <h2 data-aos="fade-right">
                                                <img src={Email} alt="Email" className="img-fluid" />
                                                info@elevartechnology.com
                                            </h2>
                                            <h2 data-aos="fade-right">
                                                <img src={Phone} alt="Phone" className="img-fluid" />
                                                +91 73972 96330, +91 84893 77117
                                            </h2>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-6 col-12">
                                        <Contact />
                                    </div>
                                </div>
                            </div>
                        </section>
                        <Footer />
                    </div>
                </div>
            }
        </div>
    );
}