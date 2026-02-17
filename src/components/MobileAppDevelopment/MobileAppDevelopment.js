import React , {useState , useEffect} from 'react';
import $ from 'jquery';
// core components
import './MobileAppDevelopment.css';
import Footer from "../Footer/Footer.js";
import Contact from "../Contact/Contactus.js";
import Location from "../../assets/images/contact_loc.png"
import Phone from "../../assets/images/contact_call.png"
import Email from "../../assets/images/contact_mai.png"
import Loader from "../../components/loader/loader.js";
import {Link} from "react-router-dom";

export default function MobileAppDevelopment() {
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
        <div className="Mobile_header">
          <section className="Mobile_banner">
          <div className="container-fluid custom-container">
            <div className="Mobile_content">
                <div className="row">
                     <div className="col-lg-6 col-md-12">
                        <div className="Mobile_content_head">
                           <div>
                           <ul class="breadcrumb">
                              <li><Link to="/">Home</Link></li>
                              <li><Link to="/">Services</Link></li>
                              <li>Mobile App Development</li>
                              </ul>
                           </div>
                           <h2>TRANSFORM YOUR IDEAS INTO 
                           POWERFUL MOBILE EXPERIENCES</h2>
                           <p>At ELEVAR TECHNOLOGY, we create cutting-edge mobile applications that deliver seamless user experiences across iOS and Android platforms. From concept to deployment, we build scalable, secure, and feature-rich mobile solutions tailored to your business goals.</p>
                            <Link className="gradient" to="/Contactus">Get Started</Link> 
                        </div>
                     </div>
                     <div className="col-lg-6 col-md-12">

                     </div>
                </div>
                 
            </div>
            </div>
          </section>
          
          <section className="Mobile_services">
   <div className="container-fluid custom-container ">
      <h2>Our Mobile Development Services</h2>
      <div className="row">
         <div className="col-lg-3 col-md-4 col-sm-12">
           <div className="service_card">
               <h2>Native App Development</h2>
               <p>High-performance iOS (Swift) and Android (Kotlin/Java) applications optimized for each platform.</p>
           </div>
         </div>
         
         <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="service_card">
               <h2>Cross-Platform Development</h2>
               <p>Build once, deploy everywhere with React Native, Flutter, and Xamarin.</p>
           </div>
         </div>
         
         <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="service_card">
               <h2>Progressive Web Apps (PWA)</h2>
               <p>Web applications with native app-like experiences and offline capabilities.</p>
           </div>
         </div>
         
         <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="service_card">
               <h2>Enterprise Mobile Solutions</h2>
               <p>Custom mobile applications for internal business operations and workforce management.</p>
           </div>
         </div>
         
         <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="service_card">
               <h2>UI/UX Design</h2>
               <p>Intuitive and engaging interfaces designed for optimal user experience.</p>
           </div>
         </div>
         
         <div className="col-lg-3 col-md-4 col-sm-12">
            <div className="service_card">
               <h2>App Maintenance & Support</h2>
               <p>Continuous updates, bug fixes, and performance optimization to keep your app running smoothly.</p>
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
                     <li>Expert Development Team</li>
                  </ul>
                  <p>Skilled developers proficient in latest mobile technologies and frameworks.</p>
               </div>
            </div>
            
            <div className="col-lg-6 col-md-6 col-12">
               <div className="certifies_experts">
                  <ul>
                     <li>User-Centric Design</li>
                  </ul>
                  <p>Focus on creating intuitive interfaces that users love.</p>
               </div>
            </div>
            
            <div className="col-lg-6 col-md-6 col-12">
               <div className="certifies_experts">
                  <ul>
                     <li>Agile Development Process</li>
                  </ul>
                  <p>Flexible methodology ensuring timely delivery and continuous improvement.</p>
               </div>
            </div>
            
            <div className="col-lg-6 col-md-6 col-12">
               <div className="certifies_experts">
                  <ul>
                     <li>Quality Assurance</li>
                  </ul>
                  <p>Rigorous testing across devices and platforms to ensure flawless performance.</p>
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
            <p>Ready to bring your mobile app idea to life? Contact us for a free consultation and discover how we can help you create a powerful mobile presence.</p>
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