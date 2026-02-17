import React , {useState , useEffect} from 'react';
import $ from 'jquery';
// core components
import './SAP_Implementation.css';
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
          <section className="Implementation_banner">
          <div className="container-fluid custom-container">
            <div className="Team_content">
                <div className="row">
                     <div className="col-lg-6 col-md-12">
                        <div className="Team_content_head">
                           <div>
                           <ul class="breadcrumb">
                              <li><Link to="/">Home</Link></li>
                              <li><Link to="/">SAP S/4 HANA</Link></li>
                              <li>SAP Implementation</li>
                              </ul>
                           </div>
                           <h2>INNOVATION PROCESS, ENLIGHTMENT
                           EFFICIENCY, DELIVERY INSIGHTS</h2>
                           <p>At ELEVAR TECHNOLOGY, we specialize in end-to-end SAP implementation to help businesses streamline operations, improve efficiency, and drive growth. Whether you're looking for a new SAP deployment, migration, or upgrade, our expert team ensures a seamless transition tailored to your unique business needs.</p>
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
      <div className="row">
         <div className="col-lg-3 col-md-4 col-sm-12">
           <div className="strategy">
               <h2>SAP S/4HANA Implementation</h2>
               <p>Modernize your ERP with real-time analytics and intelligent automation.</p>
           </div>
           
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP ECC to S/4HANA Migration</h2>
               <p>Smooth transition to SAP’s next-generation ERP system</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP Module Implementations</h2>
               <p>FI, CO, MM, SD, PP, QM, HR, and more.</p>
           </div>
            </div>
         <div className="col-lg-3 col-md-4 col-sm-12">
         <div className="strategy">
               <h2>Customized SAP Solutions</h2>
               <p>Tailored development for industry-specific needs.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>Integration & Data Migration</h2>
               <p>Connect SAP with other business applications and ensure secure data transfer.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>User Training & Support</h2>
               <p>Enable your team with hands-on training and 24/7 assistance.</p>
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
                           Certified SAP Experts
                           </li>
                        </ul>
                        <p>Certified SAP Experts with deep industry experience.</p>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                     <div className="certifies_experts">
                        <ul>
                           <li>
                          Proven Track Record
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
