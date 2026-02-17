import React , {useState , useEffect} from 'react';
import $ from 'jquery';
// core components
import './Custom_SAP_Development.css';
import Footer from "../Footer/Footer.js";

import Loader from "../../components/loader/loader.js";
import Contact from "../Contact/Contactus.js";
import Location from "../../assets/images/contact_loc.png"
import Phone from "../../assets/images/contact_call.png"
import Email from "../../assets/images/contact_mai.png"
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
          <section className="customsap_banner">
          <div className="container-fluid custom-container">
            <div className="Team_content">
                <div className="row">
                     <div className="col-lg-6 col-md-12">
                        <div className="Team_content_head">
                           <div>
                           <ul class="breadcrumb">
                              <li><Link to="/">Home</Link></li>
                              <li><Link to="/">SAP S/4 HANA</Link></li>
                              <li>Custom SAP Development</li>
                              </ul>
                           </div>
                           <h2>MADE TO MEASURE SAP SOLUTIONS FOR
                           YOUR UNIQUE BUSINESS NEEDS</h2>
                           <p>Tailor SAP solutions to fit your specific requirements. We design and implement custom functionalities that give your business a competitive edge.</p>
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
      <h2>Our SAP Development Services</h2>
      <div className="row">
         <div className="col-lg-3 col-md-4 col-sm-12">
           <div className="strategy">
               <h2>Customized SAP
               Application Development</h2>
               <p>Developing tailored SAP applications to streamline business processes and improve performance.</p>
           </div>
           
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP Integration Services</h2>
               <p>Migrate your SAP Seamless integration of SAP systems with third-party applications, APIs, and enterprise systems. to the cloud for scalability, security, and cost efficiency.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP ABAP Development</h2>
               <p>Custom ABAP programming to extend SAP functionalities and optimize system performance.</p>
           </div>
            </div>
         <div className="col-lg-3 col-md-4 col-sm-12">
         <div className="strategy">
               <h2>SAP Workflow Automation</h2>
               <p>Automating complex business processes with SAP Workflow and Business Process Management (BPM).</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP Cloud Development (BTP &
                  S/4HANA Extensions)</h2>
               <p>Developing cloud-based SAP applications and extensions using SAP Business Technology Platform</p>
           </div>
            </div>
           
      </div>
      <div className="button_container">
         <Link className="gradient" to="/Contactus">Get Started</Link>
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
}</div>
  )
}
