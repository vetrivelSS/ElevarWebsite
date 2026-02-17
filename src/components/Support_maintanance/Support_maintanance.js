import React , {useState , useEffect} from 'react';
import $ from 'jquery';
// core components
import './Support_maintanance.css';
import Footer from "../Footer/Footer.js";

import Contact from "../Contact/Contactus.js";
import Location from "../../assets/images/contact_loc.png"
import Phone from "../../assets/images/contact_call.png"
import Email from "../../assets/images/contact_mai.png"
import Loader from "../../components/loader/loader.js";
import {Link} from "react-router-dom";

export default function Home() {
   const [loading, setLoading] = useState(true);
 
   useEffect(() => {
     const timer = setTimeout(() => {
       setLoading(false);
     }, 2500); 
 
     return () => clearTimeout(timer);
   }, []);
   $(window).scroll(function () {
    if ($(this).scrollTop()) {
      $('header').addClass('fixedTop');
    } else {
      $('header').removeClass('fixedTop');
    }
  });
  useEffect(() => {
       window.scrollTo(0, 0)
     }, [])
  return (
<div>
{loading ? <Loader /> :
    <div>
        <div className="Team_header">
          <section className="support_banner">
          <div className="container-fluid custom-container">
            <div className="Team_content">
                <div className="row">
                     <div className="col-lg-6 col-md-12">
                        <div className="Team_content_head">
                           <div>
                           <ul class="breadcrumb">
                              <li><Link to="/">Home</Link></li>
                              <li><Link to="/">SAP S/4 HANA</Link></li>
                              <li>SAP Support and Maintenance</li>
                              </ul>
                           </div>
                           <h2>Bridging Ideas with Action</h2>
                           <p>At ELEVAR TECHNOLOGY, we provide top-tier SAP consulting services to help businesses enhance efficiency, streamline operations, and maximize ROI. Our certified SAP consultants bring deep industry expertise to ensure your SAP ecosystem is aligned with your business goals. Keep your SAP systems running smoothly with our proactive support and maintenance services. We ensure minimal disruptions and optimal performance.</p>
                            <Link className="gradient" to="/Contactus">Get Started</Link> 
                        </div>
                     </div>
                     <div className="col-lg-6 col-md-12">

                     </div>
                </div>
                 
            </div>
            </div>
          </section>
          <section className="Support_maintanance">
   <div className="container-fluid custom-container ">
      <h2>Our SAP Consulting Services</h2>
      <div className="row">
         <div className="col-lg-3 col-md-4 col-sm-12">
           <div className="strategy">
               <h2>SAP Strategy & Roadmap
               Development</h2>
               <p>Align SAP solutions with your business objectives.</p>
           </div>
           
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP Implementation &
               Customization</h2>
               <p>Tailor SAP systems to fit your unique needs.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP Upgrades & Migration</h2>
               <p>Seamless transition to SAP S/4HANA or other SAP platforms.</p>
           </div>
            </div>
         <div className="col-lg-3 col-md-4 col-sm-12">
         <div className="strategy">
               <h2>SAP Integration</h2>
               <p>Connect SAP with third-party applications for a unified workflow.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP Performance Optimization</h2>
               <p>Enhance system speed, efficiency, and usability.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP Support & Maintenance</h2>
               <p>24/7 assistance to ensure smooth operations.</p>
           </div>
            </div>
         <div className="col-lg-3 col-md-4 col-sm-12">
         <div className="strategy">
               <h2>User Training & Change
               Management</h2>
               <p>Empower teams with hands-on SAP expertise.</p>
           </div>
            </div>
           
      </div>
      <div className="button_container">
         <Link className="gradient" to="/Contactus">Get Started</Link>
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
                           <li>
                           Experienced SAP Consultants
                           </li>
                        </ul>
                        <p>Experienced SAP Consultants with in-depth industry knowledge.</p>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                     <div className="certifies_experts">
                        <ul>
                           <li>
                           Customized SAP Solutions
                           </li>
                        </ul>
                        <p>Customized SAP Solutions to match your business needs.</p>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                     <div className="certifies_experts">
                        <ul>
                           <li>
                           Proven Success
                           </li>
                        </ul>
                        <p>Proven Success in delivering SAP projects across industries.</p>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                     <div className="certifies_experts">
                        <ul>
                           <li>
                           End-to-End Support
                           </li>
                        </ul>
                        <p>End-to-End Support from planning to post-go-live assistance</p>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                     <div className="certifies_experts">
                        <ul>
                           <li>
                           Cost-Effective & Scalable Solutions
                           </li>
                        </ul>
                        <p>Cost-Effective & Scalable Solutions for sustainable growth.</p>
                     </div>
                  </div>
                 
                  </div>
            </div>
         </div>
       </section>
                     <section className="Industries" data-aos="fade-up">
                         <div className="container-fluid custom-container">
                           <div className="Industries_section">
                              <h2>Industries We Serve</h2>
                              <p>We provide SAP consulting across multiple sectors, including:</p>
                              <div className="industries_list">
                                 <div className="row"> 
                                    <div className="col-lg-4 col-md-6 col-12">
                                          <h2>Manufacturing</h2>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-12">
                                          <h2>Retail & E-commerce</h2>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-12">
                                          <h2>Healthcare</h2>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-12">
                                          <h2>Financial Services</h2>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-12">
                                          <h2>Supply Chain & Logistics</h2>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-12">
                                          <h2>Automotive & More</h2>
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
                                     <p>Empower your business with SAP. Contact us for a free consultation and discover
                                     how we can help you optimize your processes.</p>
                                     <h3>For Business Enquiry</h3>
                                     <div className="address">
                                     <h2 data-aos="fade-right"><img src={Location} alt="Location" className="img-fluid"/>Plot no-64 industrial estate, Perungudi, Chennai -600 096.</h2>
                                     <h2 data-aos="fade-right"><img src={Email} alt="Email" className="img-fluid"/>info@elevartechnology.com</h2>
                                     <h2 data-aos="fade-right"><img src={Phone} alt="Phone" className="img-fluid"/>+91 73972 96330, +91 84893 77117</h2>
                                     </div>
                             </div>
                             <div className="col-lg-6 col-md-6 col-12">
                             <Contact/>
                                </div>
                          </div>
                          
              
                       </div>
                       </section>
            <Footer />
        </div>
     
    </div>
    }
</div>
  )
}
