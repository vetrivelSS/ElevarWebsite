// import React , {useState , useEffect} from 'react';
// import $ from 'jquery';
// // core components
// import './WebAppDevelopment.css';
// import Footer from "../Footer/Footer.js";
// import Contact from "../Contact/Contactus.js";
// import Location from "../../assets/images/contact_loc.png"
// import Phone from "../../assets/images/contact_call.png"
// import Email from "../../assets/images/contact_mai.png"
// import Loader from "../../components/loader/loader.js";
// import {Link} from "react-router-dom";

// export default function WebAppDevelopment() {
//    const [loading, setLoading] = useState(true);
 
//    useEffect(() => {
//      const timer = setTimeout(() => {
//        setLoading(false);
//      }, 2500); 
 
//      return () => clearTimeout(timer);
//    }, []);

//    $(window).scroll(function () {
//     if ($(this).scrollTop()) {
//       $('header').addClass('fixedTop');
//     } else {
//       $('header').removeClass('fixedTop');
//     }
//   });
  
//   useEffect(() => {
//        window.scrollTo(0, 0)
//      }, [])
     
//   return (
// <div>
// {loading ? <Loader /> :
//     <div>
//         <div className="Web_header">
//           <section className="Web_banner">
//           <div className="container-fluid custom-container">
//             <div className="Web_content">
//                 <div className="row">
//                      <div className="col-lg-6 col-md-12">
//                         <div className="Web_content_head">
//                            <div>
//                            <ul class="breadcrumb">
//                               <li><Link to="/">Home</Link></li>
//                               <li><Link to="/">Services</Link></li>
//                               <li>Web Application Development</li>
//                               </ul>
//                            </div>
//                            <h2>BUILD POWERFUL WEB SOLUTIONS
//                            THAT DRIVE BUSINESS GROWTH</h2>
//                            <p>At ELEVAR TECHNOLOGY, we design and develop dynamic web applications that combine stunning design with robust functionality. From enterprise portals to custom web platforms, we create scalable solutions that enhance user engagement and streamline your business operations.</p>
//                             <Link className="gradient" to="/Contactus">Get Started</Link> 
//                         </div>
//                      </div>
//                      <div className="col-lg-6 col-md-12">

//                      </div>
//                 </div>
                 
//             </div>
//             </div>
//           </section>
          
//           <section className="Web_services">
//    <div className="container-fluid custom-container ">
//       <h2>Our Web Development Services</h2>
//       <div className="row">
//          <div className="col-lg-3 col-md-4 col-sm-12">
//            <div className="service_card">
//                <h2>Custom Web Applications</h2>
//                <p>Tailored solutions built with modern frameworks like React, Angular, Vue.js, and Node.js.</p>
//            </div>
//          </div>
         
//          <div className="col-lg-3 col-md-4 col-sm-12">
//             <div className="service_card">
//                <h2>E-Commerce Development</h2>
//                <p>Feature-rich online stores with secure payment gateways and inventory management.</p>
//            </div>
//          </div>
         
//          <div className="col-lg-3 col-md-4 col-sm-12">
//             <div className="service_card">
//                <h2>Enterprise Web Portals</h2>
//                <p>Comprehensive platforms for internal operations, customer engagement, and partner collaboration.</p>
//            </div>
//          </div>
         
//          <div className="col-lg-3 col-md-4 col-sm-12">
//             <div className="service_card">
//                <h2>Content Management Systems</h2>
//                <p>Easy-to-manage websites with WordPress, Drupal, or custom CMS solutions.</p>
//            </div>
//          </div>
         
//          <div className="col-lg-3 col-md-4 col-sm-12">
//             <div className="service_card">
//                <h2>API Development & Integration</h2>
//                <p>RESTful and GraphQL APIs for seamless third-party integrations and microservices architecture.</p>
//            </div>
//          </div>
         
//          <div className="col-lg-3 col-md-4 col-sm-12">
//             <div className="service_card">
//                <h2>Web App Maintenance</h2>
//                <p>Ongoing support, security updates, and performance optimization for your web applications.</p>
//            </div>
//          </div>
//       </div>
      
//       <div className="button_container">
//          <Link className="gradient" to="/Contactus">Get Started</Link>
//       </div>
//    </div>
// </section>

// <section className="why_choose_us" data-aos="fade-up">
//    <div className="container-fluid custom-container">
//       <div className="choose_section">
//          <h2>Why Choose Us</h2>
//       </div>
//       <div className="certified">
//          <div className="row">
//             <div className="col-lg-6 col-md-6 col-12">
//                <div className="certifies_experts">
//                   <ul>
//                      <li>Full-Stack Expertise</li>
//                   </ul>
//                   <p>Proficient in both frontend and backend technologies for complete web solutions.</p>
//                </div>
//             </div>
            
//             <div className="col-lg-6 col-md-6 col-12">
//                <div className="certifies_experts">
//                   <ul>
//                      <li>Responsive Design</li>
//                   </ul>
//                   <p>Mobile-first approach ensuring perfect display across all devices and screen sizes.</p>
//                </div>
//             </div>
            
//             <div className="col-lg-6 col-md-6 col-12">
//                <div className="certifies_experts">
//                   <ul>
//                      <li>Security & Performance</li>
//                   </ul>
//                   <p>Industry-standard security practices and optimized performance for fast load times.</p>
//                </div>
//             </div>
            
//             <div className="col-lg-6 col-md-6 col-12">
//                <div className="certifies_experts">
//                   <ul>
//                      <li>Scalable Architecture</li>
//                   </ul>
//                   <p>Built to grow with your business, handling increased traffic and functionality.</p>
//                </div>
//             </div>
//          </div>
//       </div>
//    </div>
// </section>

// <section className="contactus" data-aos="fade-up">
//    <div className="container-fluid custom-container">
//       <div className="row contact_side">
//          <div className="col-lg-6 col-md-6 col-12">
//             <h2>Get Started Today!</h2>
//             <p>Transform your business with a powerful web application. Contact us for a free consultation and discover how we can bring your vision to life.</p>
//             <h3>For Business Enquiry</h3>
//             <div className="address">
//                <h2 data-aos="fade-right"><img src={Location} alt="Location" className="img-fluid"/>Plot no-64 industrial estate, Perungudi, Chennai -600 096.</h2>
//                <h2 data-aos="fade-right"><img src={Email} alt="Email" className="img-fluid"/>info@elevartechnology.com</h2>
//                <h2 data-aos="fade-right"><img src={Phone} alt="Phone" className="img-fluid"/>+91 73972 96330, +91 84893 77117</h2>
//             </div>
//          </div>
//          <div className="col-lg-6 col-md-6 col-12">
//             <Contact/>
//          </div>
//       </div>
//    </div>
// </section>

//             <Footer />
//         </div>
//     </div>
//     }
//     </div>
//   )
// }




import React, { useState, useEffect } from 'react';
import './WebAppDevelopment.css';
import Footer from "../Footer/Footer.js";
import Contact from "../Contact/Contactus.js";
import Location from "../../assets/images/contact_loc.png";
import Phone from "../../assets/images/contact_call.png";
import Email from "../../assets/images/contact_mai.png";
import Loader from "../../components/loader/loader.js";
import { Link } from "react-router-dom";

export default function WebAppDevelopment() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('header');
      if (window.scrollY > 0) {
        if (header) header.classList.add('fixedTop');
      } else {
        if (header) header.classList.remove('fixedTop');
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.scrollTo(0, 0);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      {loading ? (
        <Loader />
      ) : (
        <div>
          <div className="Web_header">
            <section className="Web_banner">
              <div className="container-fluid custom-container">
                <div className="Web_content">
                  <div className="row">
                    <div className="col-lg-6 col-md-12">
                      <div className="Web_content_head">
                        <div>
                          <ul className="breadcrumb">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/">Services</Link></li>
                            <li>Web Application Development</li>
                          </ul>
                        </div>
                        <h2>BUILD POWERFUL WEB SOLUTIONS THAT DRIVE BUSINESS GROWTH</h2>
                        <p>
                          At ELEVAR TECHNOLOGY, we design and develop dynamic web applications that combine stunning design with robust functionality. From enterprise portals to custom web platforms, we create scalable solutions that enhance user engagement and streamline your business operations.
                        </p>
                        <Link className="gradient" to="/Contactus">
                          Get Started
                        </Link>
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-12"></div>
                  </div>
                </div>
              </div>
            </section>

            <section className="Web_services">
              <div className="container-fluid custom-container">
                <h2>Our Web Development Services</h2>
                <div className="row">
                  <div className="col-lg-3 col-md-4 col-sm-12">
                    <div className="service_card">
                      <h2>Custom Web Applications</h2>
                      <p>Tailored solutions built with modern frameworks like React, Angular, Vue.js, and Node.js.</p>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-4 col-sm-12">
                    <div className="service_card">
                      <h2>E-Commerce Development</h2>
                      <p>Feature-rich online stores with secure payment gateways and inventory management.</p>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-4 col-sm-12">
                    <div className="service_card">
                      <h2>Enterprise Web Portals</h2>
                      <p>Comprehensive platforms for internal operations, customer engagement, and partner collaboration.</p>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-4 col-sm-12">
                    <div className="service_card">
                      <h2>Content Management Systems</h2>
                      <p>Easy-to-manage websites with WordPress, Drupal, or custom CMS solutions.</p>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-4 col-sm-12">
                    <div className="service_card">
                      <h2>API Development & Integration</h2>
                      <p>RESTful and GraphQL APIs for seamless third-party integrations and microservices architecture.</p>
                    </div>
                  </div>

                  <div className="col-lg-3 col-md-4 col-sm-12">
                    <div className="service_card">
                      <h2>Web App Maintenance</h2>
                      <p>Ongoing support, security updates, and performance optimization for your web applications.</p>
                    </div>
                  </div>
                </div>

                <div className="button_container">
                  <Link className="gradient" to="/Contactus">
                    Get Started
                  </Link>
                </div>
              </div>
            </section>

            <section className="why_choose_us" data-aos="fade-up">
              <div className="container-fluid custom-container">
                <div className="choose_section">
                  <h2>Why Choose Us</h2>
                </div>
                <div className="certified">
                  <div className="row">
                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="certifies_experts">
                        <ul>
                          <li>Full-Stack Expertise</li>
                        </ul>
                        <p>Proficient in both frontend and backend technologies for complete web solutions.</p>
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="certifies_experts">
                        <ul>
                          <li>Responsive Design</li>
                        </ul>
                        <p>Mobile-first approach ensuring perfect display across all devices and screen sizes.</p>
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="certifies_experts">
                        <ul>
                          <li>Security & Performance</li>
                        </ul>
                        <p>Industry-standard security practices and optimized performance for fast load times.</p>
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                      <div className="certifies_experts">
                        <ul>
                          <li>Scalable Architecture</li>
                        </ul>
                        <p>Built to grow with your business, handling increased traffic and functionality.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="contactus" data-aos="fade-up">
              <div className="container-fluid custom-container">
                <div className="row contact_side">
                  <div className="col-lg-6 col-md-6 col-12">
                    <h2>Get Started Today!</h2>
                    <p>
                      Transform your business with a powerful web application. Contact us for a free consultation and discover how we can bring your vision to life.
                    </p>
                    <h3>For Business Enquiry</h3>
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
      )}
    </div>
  );
}