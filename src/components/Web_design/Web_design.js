// import { useState, useEffect, React } from "react";
// import $ from 'jquery';
// // core components
// import './Web_design.css';
// import Footer from "../Footer/Footer.js";
// import Loader from "../../components/loader/loader.js";
// import Contact from "../Contact/Contactus.js";
// import Location from "../../assets/images/contact_loc.png"
// import Phone from "../../assets/images/contact_call.png"
// import Email from "../../assets/images/contact_mai.png"
// import {Link} from "react-router-dom";

// export default function Home() {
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
//      window.scrollTo(0, 0)
//    }, [])
//   return (
// <div>
// {loading ? <Loader /> :
//     <div>
//         <div className="Team_header">
//           <section className="Web_banner">
//           <div className="container-fluid custom-container">
//             <div className="Team_content">
//                 <div className="row">
//                      <div className="col-lg-6 col-md-12">
//                         <div className="Team_content_head">
//                            <div>
//                            <ul class="breadcrumb">
//                               <li><Link to="/">Home</Link></li>
//                               <li><Link to="/">SAP S/4 HANA</Link></li>
//                               <li>Web Design Service</li>
//                               </ul>
//                            </div>
//                            <h2>Web Development Services And Website Design Company</h2>
//                            {/* <p>At ELEVAR TECHNOLOGY, we provide top-tier SAP consulting services to help businesses enhance efficiency, streamline operations, and maximize ROI. Our certified SAP consultants bring deep industry expertise to ensure your SAP ecosystem is aligned with your business goals. Keep your SAP systems running smoothly with our proactive support and maintenance services. We ensure minimal disruptions and optimal performance.</p> */}
//                             <Link className="gradient" to="/Contactus">Get Started</Link> 
//                         </div>
//                      </div>
//                      <div className="col-lg-6 col-md-12">

//                      </div>
//                 </div>
                 
//             </div>
//             </div>
//           </section>
//           <section className="Support_maintanance">
//    <div className="container-fluid custom-container ">
//       {/* <h2>Our SAP Consulting Services</h2> */}
//       <div className="row">
//          <div className="col-lg-3 col-md-2 col-sm-12">
//            <div className="strategy">
//                <h2>AngularJS</h2>
//                <p>With Its Simplicity And Extensibility, AngularJs Technology Has The Attraction Of Expert Developers. We Have A Team Of Tech Geeks Who Can Work On AngularJs Strategies, designs, And Concept To Build You The Business Key Features With A Power Packed Performance. Our Services Are Followed Through Agile Methodology And Tend To Deliver The Best To The Clients.</p>
//            </div>
//             <div className="strategy">
//                <h2>AngularJS</h2>
//                <p>With Its Simplicity And Extensibility, AngularJs Technology Has The Attraction Of Expert Developers. We Have A Team Of Tech Geeks Who Can Work On AngularJs Strategies, designs, And Concept To Build You The Business Key Features With A Power Packed Performance. Our Services Are Followed Through Agile Methodology And Tend To Deliver The Best To The Clients.</p>
//            </div>
           
           
           
//             </div>
//             <div className="col-lg-3 col-md-4 col-sm-12">
//             <div className="strategy">
//                <h2>React JS</h2>
//                <p>Software Constructed Using React Js Excels In Performance And Speed. We Have The Team Of The Best Web Developers Who Have Supported Our Client’s Business Growth By Developing First Quality Products That Have A Huge Impact On The Key To Success In An Initiated Business.</p>
//            </div>
//             </div>
            
//          <div className="col-lg-3 col-md-4 col-sm-12">
//          <div className="strategy">
//                <h2>Laravel</h2>
//                <p>Meet The Benefits Of The Laravel Framework By Taking Up The Laravel Php Services From Trioangle. Who Says No To A Framework Which Can Make Tasks Such As Authentication, Routing, Sessions, Queuing, And Catching Easy We Create Portals, SaaS Products, And Other Products In A Responsive And Efficient Manner Using The Developer Friendly Framework. We Are Experienced In Offering End-To-End Flawless Products In Time To The Market.</p>
//            </div>
//             </div>
//             <div className="col-lg-3 col-md-4 col-sm-12">
//             <div className="strategy">
//                <h2>PHP</h2>
//                <p>PHP Is the Power Player. We Are Expertise In Developing Dynamic Web Pages Using Php Script Language. Our Expertise In The Usage Of PHP Can Be Seen Through Our Own Products In The Market. To See Them, You Can Always Check Out Our Products Page On The Website.</p>
//            </div>
//             <div className="strategy">
//                <h2>PHP</h2>
//                <p>PHP Is the Power Player. We Are Expertise In Developing Dynamic Web Pages Using Php Script Language. Our Expertise In The Usage Of PHP Can Be Seen Through Our Own Products In The Market. To See Them, You Can Always Check Out Our Products Page On The Website.</p>
//            </div>
           
//             </div>
           
//       </div>
//       <div className="button_container">
//          <Link className="gradient" to="/Contactus">Get Started</Link>
//       </div>
//    </div>
   
//               </section>
             
                     
//                <section className="contactus" data-aos="fade-up">
//                        <div className="container-fluid custom-container">
//                           <div className="row contact_side">
//                              <div className="col-lg-6 col-md-6 col-12">
                                    
//                                      <h2>Get Started Today!</h2>
//                                      <p>Empower your business with SAP. Contact us for a free consultation and discover
//                                      how we can help you optimize your processes.</p>
//                                      <h3>For Business Enquiry</h3>
//                                      <div className="address">
//                                      <h2 data-aos="fade-right"><img src={Location} alt="Location" className="img-fluid"/>Plot no-64 industrial estate, Perungudi, Chennai -600 096.</h2>
//                                      <h2 data-aos="fade-right"><img src={Email} alt="Email" className="img-fluid"/>info@elevartechnology.com</h2>
//                                      <h2 data-aos="fade-right"><img src={Phone} alt="Phone" className="img-fluid"/>+91 73972 96330, +91 84893 77117</h2>
//                                      </div>
//                              </div>
//                              <div className="col-lg-6 col-md-6 col-12">
//                              <Contact/>
//                                 </div>
//                           </div>
                          
              
//                        </div>
//                        </section>
//             <Footer />
//         </div>
     
//     </div>
//     }
//     </div>
//   )
// }















import { useState, useEffect } from "react";
import $ from 'jquery';
// Core components
import './Web_design.css';
import Footer from "../Footer/Footer.js";
import Loader from "../../components/loader/loader.js";
import Contact from "../Contact/Contactus.js";
import Location from "../../assets/images/contact_loc.png";
import Phone from "../../assets/images/contact_call.png";
import Email from "../../assets/images/contact_mai.png";
import { Link } from "react-router-dom";

export default function WebDesign() {
  const [loading, setLoading] = useState(true);

  // Loading state management
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fixed header on scroll
  useEffect(() => {
    const handleScroll = () => {
      if ($(window).scrollTop() > 50) {
        $('header').addClass('fixedTop');
      } else {
        $('header').removeClass('fixedTop');
      }
    };

    $(window).on('scroll', handleScroll);

    return () => {
      $(window).off('scroll', handleScroll);
    };
  }, []);

  return (
    <div>
      {loading ? (
        <Loader />
      ) : (
        <div>
          <div className="Team_header">
            {/* Banner Section */}
            <section className="Web_banner">
              <div className="container-fluid custom-container">
                <div className="Team_content">
                  <div className="row">
                    <div className="col-lg-6 col-md-12">
                      <div className="Team_content_head">
                        <div>
                          <ul className="breadcrumb">
                            <li>
                              <Link to="/">Home</Link>
                            </li>
                            <li>
                              <Link to="/">Services</Link>
                            </li>
                            <li>Web Design Service</li>
                          </ul>
                        </div>
                        <h2>Web Development Services And Website Design Company</h2>
                        <p>
                          Transform your digital presence with our cutting-edge web development
                          services. We create responsive, user-friendly websites that drive
                          results and enhance your brand's online visibility.
                        </p>
                        <Link className="gradient" to="/Contactus">
                          Get Started
                        </Link>
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-12">
                      {/* Right side can contain an image or animation */}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Services Section */}
            <section className="Support_maintanance">
              <div className="container-fluid custom-container">
                <h2>Our Web Development Technologies</h2>
                <div className="row">
                  {/* AngularJS */}
                  <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="strategy">
                      <h2>AngularJS</h2>
                      <p>
                        With its simplicity and extensibility, AngularJS technology has the
                        attraction of expert developers. We have a team of tech geeks who can
                        work on AngularJS strategies, designs, and concepts to build you the
                        business key features with a power-packed performance. Our services
                        are followed through agile methodology and tend to deliver the best
                        to the clients.
                      </p>
                    </div>
                  </div>

                  {/* React JS */}
                  <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="strategy">
                      <h2>React JS</h2>
                      <p>
                        Software constructed using React JS excels in performance and speed.
                        We have the team of the best web developers who have supported our
                        client's business growth by developing first-quality products that
                        have a huge impact on the key to success in an initiated business.
                      </p>
                    </div>
                  </div>

                  {/* Laravel */}
                  <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="strategy">
                      <h2>Laravel</h2>
                      <p>
                        Meet the benefits of the Laravel framework by taking up the Laravel
                        PHP services. Who says no to a framework which can make tasks such as
                        authentication, routing, sessions, queuing, and caching easy? We
                        create portals, SaaS products, and other products in a responsive and
                        efficient manner using the developer-friendly framework. We are
                        experienced in offering end-to-end flawless products on time to the
                        market.
                      </p>
                    </div>
                  </div>

                  {/* PHP */}
                  <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="strategy">
                      <h2>PHP</h2>
                      <p>
                        PHP is the power player. We are experts in developing dynamic web
                        pages using PHP script language. Our expertise in the usage of PHP
                        can be seen through our own products in the market. To see them, you
                        can always check out our products page on the website.
                      </p>
                    </div>
                  </div>

                  {/* Node.js */}
                  <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="strategy">
                      <h2>Node.js</h2>
                      <p>
                        Build scalable and high-performance server-side applications with
                        Node.js. Our developers leverage the power of JavaScript to create
                        real-time, data-intensive applications that deliver exceptional user
                        experiences across all devices.
                      </p>
                    </div>
                  </div>

                  {/* Vue.js */}
                  <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="strategy">
                      <h2>Vue.js</h2>
                      <p>
                        Create progressive web applications with Vue.js. Our team specializes
                        in building intuitive and flexible user interfaces that combine
                        simplicity with powerful functionality for modern web applications.
                      </p>
                    </div>
                  </div>

                  {/* Python/Django */}
                  <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="strategy">
                      <h2>Python/Django</h2>
                      <p>
                        Leverage the power of Python and Django for robust, secure, and
                        scalable web applications. We build everything from simple websites
                        to complex enterprise solutions with clean, maintainable code.
                      </p>
                    </div>
                  </div>

                  {/* WordPress */}
                  <div className="col-lg-3 col-md-6 col-sm-12">
                    <div className="strategy">
                      <h2>WordPress</h2>
                      <p>
                        Create feature-rich, SEO-friendly websites with WordPress. From
                        custom themes to plugin development, we deliver solutions that are
                        easy to manage and perfectly tailored to your business needs.
                      </p>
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

            {/* Contact Section */}
            <section className="contactus" data-aos="fade-up">
              <div className="container-fluid custom-container">
                <div className="row contact_side">
                  <div className="col-lg-6 col-md-6 col-12">
                    <h2>Get Started Today!</h2>
                    <p>
                      Empower your business with cutting-edge web solutions. Contact us for a
                      free consultation and discover how we can help you optimize your digital
                      presence.
                    </p>
                    <h3>For Business Enquiry</h3>
                    <div className="address">
                      <h2 data-aos="fade-right">
                        <img src={Location} alt="Location" className="img-fluid" />
                        Plot no-64 industrial estate, Perungudi, Chennai - 600 096.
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