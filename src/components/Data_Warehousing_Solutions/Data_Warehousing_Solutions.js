import { useState, useEffect, React } from "react";
import $ from 'jquery';
// core components
import './Data_Warehousing_Solutions.css';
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
          <section className="Data_banner">
          <div className="container-fluid custom-container">
            <div className="Team_content">
                <div className="row">
                     <div className="col-lg-6 col-md-12">
                        <div className="Team_content_head">
                           <div>
                           <ul class="breadcrumb">
                              <li><Link to="/">Home</Link></li>
                              <li><Link to="/">SAP S/4 HANA</Link></li>
                              <li>Data Warehousing Solutions</li>
                              </ul>
                           </div>
                           <h2>Powering Insights with Scalable &
                           Secure Data Warehousing!</h2>
                           {/* <p>At ELEVAR TECHNOLOGY, we provide top-tier SAP consulting services to help businesses enhance efficiency, streamline operations, and maximize ROI. Our certified SAP consultants bring deep industry expertise to ensure your SAP ecosystem is aligned with your business goals. Keep your SAP systems running smoothly with our proactive support and maintenance services. We ensure minimal disruptions and optimal performance.</p> */}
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
      {/* <h2>Our SAP Consulting Services</h2> */}
      <div className="row">
         <div className="col-lg-3 col-md-4 col-sm-12">
           <div className="strategy">
               <h2>Custom Data Warehouse
               Design</h2>
               <p>We build tailored data warehouses that align with your unique business needs. From schema design to storage optimization, we ensure your data is structured for success.</p>
           </div>
           
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>ETL Development</h2>
               <p>Our Extract, Transform, Load (ETL) processes ensure data consistency and accuracy. We streamline the movement of data from source systems to your data warehouse.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>Cloud Data Warehousing</h2>
               <p>Leverage the scalability and flexibility of cloud platforms like:</p>
               <div className="warehouse_list">
                  <div className="row">
                        <div className="col-lg-6 col-md-6 col-sm-12">
                           <h3>Accessibility Compliance</h3>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12">
                           <h3>Snowflake</h3>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12">
                           <h3>Microsoft Azure Synapse</h3>
                        </div>
                        <div className="col-lg-6 col-md-6 col-sm-12">
                           <h3>Google BigQuery</h3>
                        </div>
                  </div>
               </div>
           </div>
            </div>
         <div className="col-lg-3 col-md-4 col-sm-12">
         <div className="strategy">
               <h2>Real-Time Data Integration</h2>
               <p>Get up-to-date insights with real-time data integration. Monitor business performance as it happens.</p>
           </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="strategy">
               <h2>Business Intelligence (BI)
               Integration</h2>
               <p>Seamlessly connect your data warehouse with BI tools like Power BI, Tableau, and Qlik to visualize and share insights.</p>
           </div>
            </div>
           
      </div>
      <div className="button_container">
         <Link className="gradient" to="/Contactus">Get Started</Link>
      </div>
   </div>
   
              </section>
             
                     <section className="Industries" data-aos="fade-up">
                         <div className="container-fluid custom-container">
                           <div className="Industries_section">
                              <h2>Industries We Serve</h2>
                              <p>Our expertise spans multiple industries, including:</p>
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
                                          <h2>Finance & Banking</h2>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-12">
                                          <h2>Logistics and Supply Chain</h2>
                                    </div>
                                    
                                 </div>
                              </div>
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
                           Certified Experts
                           </li>
                        </ul>
                        <p>Our team consists of SAP-certified consultants with extensive experience.</p>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                     <div className="certifies_experts">
                        <ul>
                           <li>
                           Customized Solutions
                           </li>
                        </ul>
                        <p>We design solutions that align perfectly with your business goals.</p>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                     <div className="certifies_experts">
                        <ul>
                           <li>
                           Proven Track Record
                           </li>
                        </ul>
                        <p>A history of successful projects and satisfied clients.</p>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                     <div className="certifies_experts">
                        <ul>
                           <li>
                           24/7 Support
                           </li>
                        </ul>
                        <p>Round-the-clock assistance to address your concerns promptly.</p>
                     </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                     <div className="certifies_experts">
                        <ul>
                           <li>
                           Cost-Effective Services
                           </li>
                        </ul>
                        <p>High-quality solutions at competitive rates.</p>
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
