import React , {useState , useEffect} from 'react';
import $ from 'jquery';
// core components
import './Contactus.css';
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
        <div className="Contactus_header">
          <section className="contactus" data-aos="fade-up">
         <div className="container-fluid custom-container">
            <div className="row contact_side">
               <div className="col-lg-6 col-md-6 col-12">
                      
                       <h2>Looking For Something Particular In Elevar Technology ?</h2>
                       <p>Connect with us to overcome your tech challenges and achieve business goals.</p>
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
