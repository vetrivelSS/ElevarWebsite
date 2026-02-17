// import React , {useState , useEffect} from 'react';
// import $ from 'jquery';
// // core components
// import './Team.css';
// import Footer from "../Footer/Footer.js";
// import ID_card from "../../assets/images/ID_card.png";
// import group from "../../assets/images/group.png";
// import ID_card_female from "../../assets/images/ID_card_female.png";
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
//          window.scrollTo(0, 0)
//        }, [])
//   return (
// <div>
// {loading ? <Loader /> :
//     <div>
//         <div className="Team_header">
//           <section className="Team_banner">
//           <div className="container-fluid custom-container">
//             <div className="Team_content">
//                 <div className="row">
//                      <div className="col-lg-6 col-md-12">
//                         <div className="Team_content_head">
//                            <div>
//                            <ul class="breadcrumb">
//                               <li><Link to="/">Home</Link></li>
//                               <li><Link to="/">SAP S/4 HANA</Link></li>
//                               <li>Team</li>
//                               </ul>
//                            </div>
//                            <h2>Meet Our Team</h2>
//                            <p>Our employee-centric approach offers continuous support, celebrates achievements, and fosters growth, all while building a better future together.</p>
//                             <Link className="gradient" to="/Contactus">Get Started</Link> 
//                         </div>
//                      </div>
//                      <div className="col-lg-6 col-md-12">
                     
//                      </div>
//                 </div>
                 
//             </div>
//             </div>
//           </section>
//           <section className="About_us_about">
//    <div className="container-fluid custom-container ">
//       <h2>Team</h2>
//       <div className="row">
//          <div className="col-lg-4 col-md-4 col-sm-12">
//             <div className="id_card">
//                <img src={ID_card_female} className="img-fluid"/>
//             </div>
//             <div className="id_card_content">
//                <h3>Nirmala Anand</h3>
//                <p>CEO</p>
//             </div>
//             </div>
//             <div className="col-lg-4 col-md-4 col-sm-12">
//             <div className="id_card">
//                <img src={ID_card} className="img-fluid"/>
//             </div>
//             <div className="id_card_content">
//                <h3>B.Vanangamudi Samy</h3>
//                <p>Team Lead</p>
//             </div>
//             </div>
//             <div className="col-lg-4 col-md-4 col-sm-12">
//             <div className="id_card">
//                <img src={ID_card} className="img-fluid"/>
//             </div>
//             <div className="id_card_content">
//                <h3>P. Velmurugan</h3>
//                <p>Senior Consultant Functional</p>
//             </div>
//             </div>
         
//       </div>
//    </div>
//    <div className="container-fluid custom-container ">
//    <h2 className='group_photo_text'>Elevar Technology Team</h2>
//    <div className="group_photo">
//    <img src={group} className="img-fluid"/>
//    </div>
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
// </div>
//   )
// }
   









// import React , {useState , useEffect} from 'react';
// import $ from 'jquery';
// // core components
// import './Team.css';
// import Footer from "../Footer/Footer.js";
// import ID_card from "../../assets/images/ID_card.png";
// import group from "../../assets/images/group.png";
// import ID_card_female from "../../assets/images/ID_card_female.png";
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
//          window.scrollTo(0, 0)
//        }, [])
//   return (
// <div>
// {loading ? <Loader /> :
//     <div>
//         <div className="Team_header">
//           <section className="Team_banner">
//           <div className="container-fluid custom-container">
//             <div className="Team_content">
//                 <div className="row">
//                      <div className="col-lg-6 col-md-12">
//                         <div className="Team_content_head">
//                            <div>
//                            <ul className="breadcrumb">
//                               <li><Link to="/">Home</Link></li>
//                               <li><Link to="/">SAP S/4 HANA</Link></li>
//                               <li>Team</li>
//                               </ul>
//                            </div>
//                            <h2>Meet Our Team</h2>
//                            <p>Our employee-centric approach offers continuous support, celebrates achievements, and fosters growth, all while building a better future together.</p>
//                             <Link className="gradient" to="/Contactus">Get Started</Link> 
//                         </div>
//                      </div>
//                      <div className="col-lg-6 col-md-12">
                     
//                      </div>
//                 </div>
                 
//             </div>
//             </div>
//           </section>
//           <section className="About_us_about">
//    <div className="container-fluid custom-container ">
//       <h2>Team</h2>
//       <div className="row">
//          <div className="col-lg-4 col-md-4 col-sm-12">
//             <div className="id_card">
//                <img src={ID_card_female} className="img-fluid" alt="Nirmala Anand - CEO"/>
//             </div>
//             <div className="id_card_content">
//                <h3>Nirmala Anand</h3>
//                <p>CEO</p>
//             </div>
//             </div>
//             <div className="col-lg-4 col-md-4 col-sm-12">
//             <div className="id_card">
//                <img src={ID_card} className="img-fluid" alt="B.Vanangamudi Samy - Team Lead"/>
//             </div>
//             <div className="id_card_content">
//                <h3>B.Vanangamudi Samy</h3>
//                <p>Team Lead</p>
//             </div>
//             </div>
//             <div className="col-lg-4 col-md-4 col-sm-12">
//             <div className="id_card">
//                <img src={ID_card} className="img-fluid" alt="P. Velmurugan - Senior Consultant Functional"/>
//             </div>
//             <div className="id_card_content">
//                <h3>P. Velmurugan</h3>
//                <p>Senior Consultant Functional</p>
//             </div>
//             </div>
         
//       </div>
//    </div>
//    <div className="container-fluid custom-container ">
//    <h2 className='group_photo_text'>Elevar Technology Team</h2>
//    <div className="group_photo">
//    <img src={group} className="img-fluid" alt="Elevar Technology Team Group Photo"/>
//    </div>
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
// </div>
//   )
// }





import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Team.css';
import Footer from "../Footer/Footer.js";
import Loader from "../../components/loader/loader.js";
import Contact from "../Contact/Contactus.js";
import ID_card from "../../assets/images/ID_card.png";
import group from "../../assets/images/group.png";
import ID_card_female from "../../assets/images/ID_card_female.png";
import Location from "../../assets/images/contact_loc.png";
import Phone from "../../assets/images/contact_call.png";
import Email from "../../assets/images/contact_mai.png";

// Team members data
const teamMembers = [
  {
    id: 1,
    name: "Nirmala Anand",
    role: "CEO",
    image: ID_card_female,
    delay: 0
  },
  {
    id: 2,
    name: "B.Vanangamudi Samy",
    role: "Team Lead",
    image: ID_card,
    delay: 100
  },
  {
    id: 3,
    name: "P. Velmurugan",
    role: "Senior Consultant Functional",
    image: ID_card,
    delay: 200
  }
];

// Contact information data
const contactInfo = [
  {
    icon: Location,
    text: "Plot no-64 industrial estate, Perungudi, Chennai -600 096.",
    alt: "Location"
  },
  {
    icon: Email,
    text: "info@elevartechnology.com",
    alt: "Email"
  },
  {
    icon: Phone,
    text: "+91 73972 96330, +91 84893 77117",
    alt: "Phone"
  }
];

// Team Card Component
const TeamCard = ({ member, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), member.delay);
    return () => clearTimeout(timer);
  }, [member.delay]);

  return (
    <div className={`col-lg-4 col-md-6 col-sm-12 team-card-wrapper ${isVisible ? 'fade-in-up' : ''}`}>
      <div className="team-card">
        <div className="team-card-image">
          <img src={member.image} className="img-fluid" alt={`${member.name} - ${member.role}`} />
          <div className="team-card-overlay">
            <div className="team-card-social">
              <button className="social-icon" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </button>
              <button className="social-icon" aria-label="Email">
                <i className="far fa-envelope"></i>
              </button>
            </div>
          </div>
        </div>
        <div className="team-card-content">
          <h3>{member.name}</h3>
          <p>{member.role}</p>
        </div>
      </div>
    </div>
  );
};

// Contact Info Item Component
const ContactInfoItem = ({ info, index }) => (
  <div className="contact-info-item" style={{ animationDelay: `${index * 0.1}s` }}>
    <img src={info.icon} alt={info.alt} className="contact-icon" />
    <p>{info.text}</p>
  </div>
);

// Main Team Component
export default function Team() {
  const [loading, setLoading] = useState(true);
  const [headerFixed, setHeaderFixed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderFixed(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="team-page">
      {/* Hero Section */}
      <section className="team-hero">
        <div className="team-hero-overlay"></div>
        <div className="container-fluid custom-container">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <div className="team-hero-content">
                <nav className="breadcrumb-nav">
                  <Link to="/">Home</Link>
                  <span className="separator">|</span>
                  <Link to="/">SAP S/4 HANA</Link>
                  <span className="separator">|</span>
                  <span className="current">Team</span>
                </nav>
                <h1 className="hero-title">Meet Our Team</h1>
                <p className="hero-description">
                  Our employee-centric approach offers continuous support, celebrates achievements, 
                  and fosters growth, all while building a better future together.
                </p>
                <Link className="cta-button" to="/Contactus">
                  Get Started
                  <span className="button-icon">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="team-section">
        <div className="container-fluid custom-container">
          <div className="section-header">
            <span className="section-subtitle">Our Experts</span>
            <h2 className="section-title">Leadership Team</h2>
            <div className="title-underline"></div>
          </div>
          <div className="row team-grid">
            {teamMembers.map((member, index) => (
              <TeamCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Team Photo Section */}
      <section className="team-photo-section">
        <div className="container-fluid custom-container">
          <div className="section-header">
            <h2 className="section-title">Elevar Technology Team</h2>
            <div className="title-underline"></div>
          </div>
          <div className="team-photo-wrapper">
            <img src={group} className="img-fluid team-group-photo" alt="Elevar Technology Team" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container-fluid custom-container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="contact-info-wrapper">
                <h2 className="contact-title">Get Started Today!</h2>
                <p className="contact-description">
                  Empower your business with SAP. Contact us for a free consultation and discover
                  how we can help you optimize your processes.
                </p>
                <h3 className="contact-subtitle">For Business Enquiry</h3>
                <div className="contact-details">
                  {contactInfo.map((info, index) => (
                    <ContactInfoItem key={index} info={info} index={index} />
                  ))}
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="contact-form-wrapper">
                <Contact />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}