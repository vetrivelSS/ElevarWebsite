// // import { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";
// // import Logo from "../../assets/images/logo.png";
// // import instagram from "../../assets/images/instagram.png";
// // import Whatsapp from "../../assets/images/Whatsapp.png";

// // export default function Footer() {
// //   useEffect(() => {
// //     window.scrollTo(0, 0);
// //   }, []);

// //   const phoneNumber = "+919940956074";
// //   const message = "Hello, I would like to connect with you!";
// //   const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

// //   return (
// //     <>
// //       <footer className="footer_sec">
// //         <div className="container-fluid custom-container">
// //           <div className="footer_header">
// //             <div className="row">
// //               <div className="col-lg-4 col-md-12 col-12">
// //                 <div className="footer_line">
// //                   <div className="footercolor_line"></div>
// //                   <div className="footercolor_line1 mt-2"></div>
// //                 </div>
// //               </div>
// //               <div className="col-lg-4 col-md-12 col-12">
// //                 <div className="footer_logo">
// //                   <img src={Logo} alt="Elevar Technology Logo" />
// //                   <div className="social_links">
// //                     <Link to="https://www.instagram.com/elevar.technology?igsh=d3UwZ3R4OHZqNjZk" target="_blank">
// //                       <img src={instagram} alt="Instagram - Elevar Technology" />
// //                     </Link>
// //                     <Link to={whatsappLink} target="_blank">
// //                       <img src={Whatsapp} alt="WhatsApp - Elevar Technology" rel="noopener noreferrer" />
// //                     </Link>
// //                   </div>
// //                 </div>
// //               </div>
// //               <div className="col-lg-4 col-md-12 col-12">
// //                 <div className="footer_line">
// //                   <div className="footercolor_line"></div>
// //                   <div className="footercolor_line1 mt-2"></div>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="row">
// //             <div className="col-lg-4 col-md-6 col-12">
// //               <ul>
// //                 <li><Link to="/">About Us</Link></li>
// //                 <li><Link to="/Team">Team</Link></li>
// //                 <li><Link to="/Careers">Careers</Link></li> {/* Added Careers */}
// //                 <li><Link to="/Contactus">Contact Us</Link></li>
// //               </ul>
// //             </div>
// //             <div className="col-lg-4 col-md-6 col-12">
// //               <ul>
// //                 <li><Link to="/SAP_Implementation">SAP Implementation</Link></li>
// //                 <li><Link to="/Support_maintanance">SAP Support and Maintenance</Link></li>
// //                 <li><Link to="/Upgrades_Migration">SAP Upgrades and Migration</Link></li>
// //                 <li><Link to="/Custom_SAP_Development">Custom SAP Development</Link></li>
// //                 <li><Link to="/Training_Consulting">SAP Training and Consulting</Link></li>
// //               </ul>
// //             </div>

// //             <div className="col-lg-4 col-md-6 col-12">
// //               <ul>
// //                 <li><Link to="/Web_design">Web Design</Link></li>
// //                 <li><Link to="/WebAppDevelopment">Web Application Development</Link></li>
// //                 <li><Link to="/MobileAppDevelopment">Mobile Application Development</Link></li>
// //                 <li><Link to="/Data_Warehousing_Solutions">Data Warehousing Solutions</Link></li>
// //               </ul>
// //             </div>
// //           </div>

// //           <div className="row">
// //             <div className="col-lg-3 col-md-0 col-0"></div>
// //             <div className="col-lg-6 col-md-12 col-12">
// //               <div className="footer_subscribe">
// //                 <h3>Subscribe to our newsletter</h3>
// //                 <div className="footer_subs">
// //                   <input type="text" placeholder="Enter Email ID" />
// //                   <Link className="gradient" to="/Contactus">
// //                     Get Started
// //                   </Link>
// //                 </div>
// //               </div>
// //             </div>
// //             <div className="col-lg-3 col-md-0 col-0"></div>
// //           </div>

// //           <div className="copyright_content">
// //             <div className="copyrights">
// //               <p>© 2024 All Rights Reserved. Developed By Elevar Technology</p>
// //             </div>
// //             <div className="footer_privacy">
// //               <Link to="#">Privacy Policy</Link>
// //               <Link to="#">Terms & Conditions</Link>
// //             </div>
// //           </div>
// //         </div>
// //       </footer>
// //     </>
// //   );
// // }   













// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import Logo from "../../assets/images/logo.png";
// import instagram from "../../assets/images/instagram.png";
// import Whatsapp from "../../assets/images/Whatsapp.png";

// export default function Footer() {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const phoneNumber = "+919940956074";
//   const message = "Hello, I would like to connect with you!";
//   const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

//   return (
//     <>
//       <footer className="footer_sec">
//         <div className="container-fluid custom-container">
//           <div className="footer_header">
//             <div className="row">
//               <div className="col-lg-4 col-md-12 col-12">
//                 <div className="footer_line">
//                   <div className="footercolor_line"></div>
//                   <div className="footercolor_line1 mt-2"></div>
//                 </div>
//               </div>
//               <div className="col-lg-4 col-md-12 col-12">
//                 <div className="footer_logo">
//                   <img src={Logo} alt="Elevar Technology Logo" />
//                   <div className="social_links">
//                     <Link to="https://www.instagram.com/elevar.technology?igsh=d3UwZ3R4OHZqNjZk" target="_blank">
//                       <img src={instagram} alt="Instagram - Elevar Technology" />
//                     </Link>
//                     <Link to={whatsappLink} target="_blank">
//                       <img src={Whatsapp} alt="WhatsApp - Elevar Technology" rel="noopener noreferrer" />
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//               <div className="col-lg-4 col-md-12 col-12">
//                 <div className="footer_line">
//                   <div className="footercolor_line"></div>
//                   <div className="footercolor_line1 mt-2"></div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="row">
//             <div className="col-lg-4 col-md-6 col-12">
//               <ul>
//                 <li><Link to="/AboutUs">About Us</Link></li> {/* Updated link */}
//                 <li><Link to="/Products">Products</Link></li> {/* Added Products */}
//                 <li><Link to="/Team">Team</Link></li>
//                 <li><Link to="/Careers">Careers</Link></li>
//                 <li><Link to="/Contactus">Contact Us</Link></li>
//               </ul>
//             </div>
//             <div className="col-lg-4 col-md-6 col-12">
//               <ul>
//                 <li><Link to="/SAP_Implementation">SAP Implementation</Link></li>
//                 <li><Link to="/Support_maintanance">SAP Support and Maintenance</Link></li>
//                 <li><Link to="/Upgrades_Migration">SAP Upgrades and Migration</Link></li>
//                 <li><Link to="/Custom_SAP_Development">Custom SAP Development</Link></li>
//                 <li><Link to="/Training_Consulting">SAP Training and Consulting</Link></li>
//               </ul>
//             </div>

//             <div className="col-lg-4 col-md-6 col-12">
//               <ul>
//                 <li><Link to="/Web_design">Web Design</Link></li>
//                 <li><Link to="/WebAppDevelopment">Web Application Development</Link></li>
//                 <li><Link to="/MobileAppDevelopment">Mobile Application Development</Link></li>
//                 <li><Link to="/Data_Warehousing_Solutions">Data Warehousing Solutions</Link></li>
//               </ul>
//             </div>
//           </div>

//           <div className="row">
//             <div className="col-lg-3 col-md-0 col-0"></div>
//             <div className="col-lg-6 col-md-12 col-12">
//               <div className="footer_subscribe">
//                 <h3>Subscribe to our newsletter</h3>
//                 <div className="footer_subs">
//                   <input type="text" placeholder="Enter Email ID" />
//                   <Link className="gradient" to="/Contactus">
//                     Get Started
//                   </Link>
//                 </div>
//               </div>
//             </div>
//             <div className="col-lg-3 col-md-0 col-0"></div>
//           </div>

//           <div className="copyright_content">
//             <div className="copyrights">
//               <p>© 2024 All Rights Reserved. Developed By Elevar Technology</p>
//             </div>
//             <div className="footer_privacy">
//               <Link to="#">Privacy Policy</Link>
//               <Link to="#">Terms & Conditions</Link>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </>
//   );
// }



















import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/images/logo.png";
import instagram from "../../assets/images/instagram.png";
import Whatsapp from "../../assets/images/Whatsapp.png";

export default function Footer() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const phoneNumber = "+919940956074";
  const message = "Hello, I would like to connect with you!";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <footer className="footer_sec">
        <div className="container-fluid custom-container">
          <div className="footer_header">
            <div className="row">
              <div className="col-lg-4 col-md-12 col-12">
                <div className="footer_line">
                  <div className="footercolor_line"></div>
                  <div className="footercolor_line1 mt-2"></div>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 col-12">
                <div className="footer_logo">
                  <img src={Logo} alt="Elevar Technology Logo" />
                  <div className="social_links">
                    <Link to="https://www.instagram.com/elevar.technology?igsh=d3UwZ3R4OHZqNjZk" target="_blank">
                      <img src={instagram} alt="Instagram - Elevar Technology" />
                    </Link>
                    <Link to={whatsappLink} target="_blank">
                      <img src={Whatsapp} alt="WhatsApp - Elevar Technology" rel="noopener noreferrer" />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 col-12">
                <div className="footer_line">
                  <div className="footercolor_line"></div>
                  <div className="footercolor_line1 mt-2"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="row footer_links_section">
            {/* Company Links Column */}
            <div className="col-lg-2 col-md-6 col-12">
              <h5 className="footer_heading">Company</h5>
              <ul className="footer_list">
                <li><Link to="/AboutUs">About Us</Link></li>
                <li><Link to="/Products">Products</Link></li>
                <li><Link to="/Team">Team</Link></li>
                <li><Link to="/Careers">Careers</Link></li>
                <li><Link to="/Contactus">Contact Us</Link></li>
              </ul>
            </div>

            {/* Web Hosting Services Column */}
            <div className="col-lg-3 col-md-6 col-12">
              <h5 className="footer_heading">Web Hosting Services</h5>
              <ul className="footer_list">
                <li><Link to="/Helpdesk_Support">Helpdesk Support</Link></li>
                <li><Link to="/Dedicated_Support">Dedicated Support</Link></li>
                <li><Link to="/Webhosting_Panels_Support">Webhosting Panels Support</Link></li>
                <li><Link to="/Datacenter_Support">Datacenter Support</Link></li>
                <li><Link to="/Kubernetes_Container_Support">Kubernetes/Container Support</Link></li>
                <li><Link to="/Virtualization_Support">Virtualization Support</Link></li>
                <li><Link to="/Monitoring_Support">Monitoring Support</Link></li>
              </ul>
            </div>

            {/* Cloud & DevOps Column */}
            <div className="col-lg-2 col-md-6 col-12">
              <h5 className="footer_heading">Cloud & DevOps</h5>
              <ul className="footer_list">
                <li><Link to="/AWS_Support">AWS Support</Link></li>
                <li><Link to="/Azure_Support">Azure Support</Link></li>
                <li><Link to="/Google_Cloud_Support">Google Cloud Support</Link></li>
                <li><Link to="/Multi_Cloud_Support">Multi Cloud Support</Link></li>
                <li><Link to="/Security_Vulnerability">Security and Vulnerability Mitigation</Link></li>
                <li><Link to="/Application_Support">Application Support</Link></li>
                <li><Link to="/DevOps_Support">DevOps Support</Link></li>
              </ul>
            </div>

            {/* SAP Column */}
            <div className="col-lg-2 col-md-6 col-12">
              <h5 className="footer_heading">SAP S/4 HANA</h5>
              <ul className="footer_list">
                <li><Link to="/SAP_Implementation">SAP Implementation</Link></li>
                <li><Link to="/Support_maintanance">SAP Support and Maintenance</Link></li>
                <li><Link to="/Upgrades_Migration">SAP Upgrades and Migration</Link></li>
                <li><Link to="/Custom_SAP_Development">Custom SAP Development</Link></li>
                <li><Link to="/Training_Consulting">SAP Training and Consulting</Link></li>
              </ul>
            </div>

            {/* Development Column */}
            <div className="col-lg-3 col-md-6 col-12">
              <h5 className="footer_heading">Development</h5>
              <ul className="footer_list">
                <li><Link to="/Web_design">Web Design</Link></li>
                <li><Link to="/WebAppDevelopment">Web Application Development</Link></li>
                <li><Link to="/MobileAppDevelopment">Mobile Application Development</Link></li>
                <li><Link to="/Data_Warehousing_Solutions">Data Warehousing Solutions</Link></li>
              </ul>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3 col-md-0 col-0"></div>
            <div className="col-lg-6 col-md-12 col-12">
              <div className="footer_subscribe">
                <h3>Subscribe to our newsletter</h3>
                <div className="footer_subs">
                  <input type="text" placeholder="Enter Email ID" />
                  <Link className="gradient" to="/Contactus">
                    Get Started
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-0 col-0"></div>
          </div>

          <div className="copyright_content">
            <div className="copyrights">
              <p>© 2024 All Rights Reserved. Developed By Elevar Technology</p>
            </div>
            <div className="footer_privacy">
              <Link to="#">Privacy Policy</Link>
              <Link to="#">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .footer_links_section {
          padding: 60px 0;
          align-items: flex-start;
          row-gap: 40px;
        }

        .footer_heading {
          color: #6FCFFE;
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 25px;
          margin-top: 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .footer_sub_heading {
          color: #6FCFFE;
          font-size: 15px;
          font-weight: 600;
          margin-top: 15px;
          margin-bottom: 8px;
          list-style: none;
          padding-left: 0;
        }

        .footer_sub_heading.mt-spacing {
          margin-top: 25px;
        }

        @media (max-width: 1199px) {
          .footer_links_section > div {
            flex: 0 0 50%;
            max-width: 50%;
          }
        }

        .footer_list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer_list li {
          margin-bottom: 14px;
          line-height: 1.8;
        }

        .footer_list li a {
          color: #fff;
          text-decoration: none;
          font-size: 14px;
          transition: all 0.3s ease;
          display: inline-block;
        }

        .footer_list li a:hover {
          color: #6FCFFE;
          padding-left: 5px;
        }

        /* Align all columns to start from the same top position */
        .footer_links_section > div {
          display: flex;
          flex-direction: column;
        }

        @media (max-width: 991px) {
          .footer_heading {
            font-size: 18px;
            margin-top: 30px;
          }

          .footer_links_section {
            padding: 40px 0;
            row-gap: 30px;
          }

          .footer_list li {
            margin-bottom: 12px;
          }
        }

        @media (max-width: 767px) {
          .footer_heading {
            font-size: 16px;
            margin-top: 25px;
          }

          .footer_list li a {
            font-size: 13px;
          }

          .footer_sub_heading {
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
}