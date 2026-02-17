import React , {useState , useEffect} from 'react';
import $ from 'jquery';
// core components
import './Upgrades_Migration.css';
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
          <section className="migration_banner">
          <div className="container-fluid custom-container">
            <div className="Team_content">
                <div className="row">
                     <div className="col-lg-6 col-md-12">
                        <div className="Team_content_head">
                           <div>
                           <ul class="breadcrumb">
                              <li><Link to="/">Home</Link></li>
                              <li><Link to="/">SAP S/4 HANA</Link></li>
                              <li>SAP Upgrades and Migration</li>
                              </ul>
                           </div>
                           <h2>Seamless SAP Upgrades for a Smarter,
                           Faster Future!</h2>
                           <p>Stay ahead of the competition with the latest SAP technologies. Our consultants help you migrate or upgrade your system with minimal risk.</p>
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
      <h2>our SAP Migration services</h2>
      <div className="row">
         <div className="col-lg-3 col-md-4 col-sm-12">
           <div className="strategy">
               <h2>SAP S/4HANA Migration</h2>
               <p>Align SAP Move from ECC or other legacy SAP systems to the powerful SAP S/4HANA platform with minimal risk. with your business objectives.</p>
           </div>
           
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>Cloud Migration (SAP on AWS, 
                  Azure, or Google Cloud)</h2>
               <p>Migrate your SAP workloads to the cloud for scalability, security, and cost efficiency.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>Database Migration (SAP HANA
                  & Non-HANA Databases)</h2>
               <p>Seamless migration from traditional databases to SAP HANA or any other preferred database.</p>
           </div>
            </div>
         <div className="col-lg-3 col-md-4 col-sm-12">
         <div className="strategy">
               <h2>SAP System Upgrade
               & Modernization</h2>
               <p>Upgrade outdated SAP environments to the latest versions for better performance and compliance.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>SAP Data Migration
               & Integration</h2>
               <p>Secure and accurate data transfer while ensuring smooth integration with existing applications.</p>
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
    }
</div>
  )
}
