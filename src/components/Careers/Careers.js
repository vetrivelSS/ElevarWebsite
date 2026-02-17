// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import "./Careers.css";
// import Footer from "../Footer/Footer.js";
// import Loader from "../loader/loader.js";
// import Contact from "../Contact/Contactus.js";
// import Location from "../../assets/images/contact_loc.png";
// import Phone from "../../assets/images/contact_call.png";
// import Email from "../../assets/images/contact_mai.png";

// export default function Careers() {
//   const [loading, setLoading] = useState(true);
//   const [selectedDepartment, setSelectedDepartment] = useState("All");
//   const [selectedJob, setSelectedJob] = useState(null);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 2500);

//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       const header = document.querySelector("header");
//       if (window.scrollY > 50) {
//         header?.classList.add("fixedTop");
//       } else {
//         header?.classList.remove("fixedTop");
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     window.scrollTo(0, 0);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   // Job Openings Data
//   const jobOpenings = [
//     {
//       id: 1,
//       title: "SAP S/4HANA Consultant",
//       department: "SAP",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "3-5 years",
//       description: "We are looking for an experienced SAP S/4HANA consultant to join our team and help clients optimize their business processes.",
//       responsibilities: [
//         "Lead SAP S/4HANA implementation projects",
//         "Configure and customize SAP modules",
//         "Provide technical and functional expertise",
//         "Train end-users on SAP systems",
//         "Troubleshoot and resolve SAP issues"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science or related field",
//         "3-5 years of SAP S/4HANA experience",
//         "Strong knowledge of SAP modules (FI, CO, MM, SD)",
//         "SAP certification preferred",
//         "Excellent communication skills"
//       ]
//     },
//     {
//       id: 2,
//       title: "Full Stack Web Developer",
//       department: "Development",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "2-4 years",
//       description: "Join our development team to build cutting-edge web applications using modern technologies and frameworks.",
//       responsibilities: [
//         "Develop responsive web applications",
//         "Work with React, Node.js, and MongoDB",
//         "Collaborate with design and backend teams",
//         "Write clean, maintainable code",
//         "Participate in code reviews"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science",
//         "2-4 years of web development experience",
//         "Proficiency in React.js, Node.js, HTML, CSS",
//         "Experience with RESTful APIs",
//         "Strong problem-solving skills"
//       ]
//     },
//     {
//       id: 3,
//       title: "Mobile App Developer (iOS/Android)",
//       department: "Development",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "2-5 years",
//       description: "Create innovative mobile applications for iOS and Android platforms that deliver exceptional user experiences.",
//       responsibilities: [
//         "Design and build mobile applications",
//         "Work with React Native or Flutter",
//         "Integrate APIs and third-party services",
//         "Optimize app performance",
//         "Publish apps to App Store and Play Store"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science",
//         "2-5 years of mobile development experience",
//         "Experience with React Native or Flutter",
//         "Knowledge of iOS and Android platforms",
//         "Portfolio of published mobile apps"
//       ]
//     },
//     {
//       id: 4,
//       title: "Data Warehouse Analyst",
//       department: "Data",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "3-6 years",
//       description: "Help clients transform their data into actionable insights through effective data warehousing solutions.",
//       responsibilities: [
//         "Design and implement data warehouse solutions",
//         "Develop ETL processes",
//         "Create data models and schemas",
//         "Optimize database performance",
//         "Generate business intelligence reports"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science or related field",
//         "3-6 years of data warehousing experience",
//         "Strong SQL and database skills",
//         "Experience with ETL tools",
//         "Knowledge of BI tools (Tableau, Power BI)"
//       ]
//     },
//     {
//       id: 5,
//       title: "SAP ABAP Developer",
//       department: "SAP",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "2-4 years",
//       description: "Develop custom SAP applications and enhancements using ABAP programming.",
//       responsibilities: [
//         "Develop ABAP programs and enhancements",
//         "Create custom reports and interfaces",
//         "Debug and optimize ABAP code",
//         "Work with SAP Fiori and UI5",
//         "Support SAP system upgrades"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science",
//         "2-4 years of ABAP development experience",
//         "Strong knowledge of ABAP Objects",
//         "Experience with SAP Fiori/UI5 is a plus",
//         "Good analytical and problem-solving skills"
//       ]
//     },
//     {
//       id: 6,
//       title: "UI/UX Designer",
//       department: "Design",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "2-4 years",
//       description: "Design beautiful, intuitive user interfaces that enhance user experience across web and mobile platforms.",
//       responsibilities: [
//         "Create user-centered design solutions",
//         "Develop wireframes and prototypes",
//         "Conduct user research and testing",
//         "Design responsive web and mobile interfaces",
//         "Collaborate with development teams"
//       ],
//       requirements: [
//         "Bachelor's degree in Design or related field",
//         "2-4 years of UI/UX design experience",
//         "Proficiency in Figma, Adobe XD, Sketch",
//         "Strong portfolio showcasing design work",
//         "Understanding of responsive design principles"
//       ]
//     }
//   ];

//   // Company Benefits
//   const benefits = [
//     {
//       icon: "💰",
//       title: "Competitive Salary",
//       description: "Industry-leading compensation packages"
//     },
//     {
//       icon: "🏥",
//       title: "Health Insurance",
//       description: "Comprehensive medical coverage for you and your family"
//     },
//     {
//       icon: "📚",
//       title: "Learning & Development",
//       description: "Training programs and certification support"
//     },
//     {
//       icon: "🏖️",
//       title: "Flexible Hours",
//       description: "Work-life balance with flexible working hours"
//     },
//     {
//       icon: "🚀",
//       title: "Career Growth",
//       description: "Clear career progression paths"
//     },
//     {
//       icon: "🎉",
//       title: "Team Events",
//       description: "Regular team building activities and celebrations"
//     }
//   ];

//   // Filter jobs by department
//   const filteredJobs = selectedDepartment === "All" 
//     ? jobOpenings 
//     : jobOpenings.filter(job => job.department === selectedDepartment);

//   // Get unique departments
//   const departments = ["All", ...new Set(jobOpenings.map(job => job.department))];

//   return (
//     <div>
//       {loading ? (
//         <Loader />
//       ) : (
//         <div>
//           <div className="Careers_header">
//             {/* Banner Section */}
//             <section className="Careers_banner">
//               <div className="container-fluid custom-container">
//                 <div className="Careers_content">
//                   <div className="row">
//                     <div className="col-lg-8 col-md-12">
//                       <div className="Careers_content_head">
//                         <div>
//                           <ul className="breadcrumb">
//                             <li>
//                               <Link to="/">Home</Link>
//                             </li>
//                             <li>
//                               <Link to="/">Company</Link>
//                             </li>
//                             <li>Careers</li>
//                           </ul>
//                         </div>
//                         <h2>Join Our Team at Elevar Technology</h2>
//                         <p>
//                           Be part of a dynamic team that's shaping the future of technology.
//                           We're looking for talented individuals who are passionate about
//                           innovation and excellence.
//                         </p>
//                         <a href="#openings" className="gradient">
//                           View Open Positions
//                         </a>
//                       </div>
//                     </div>
//                     <div className="col-lg-4 col-md-12"></div>
//                   </div>
//                 </div>
//               </div>
//             </section>

//             {/* Why Join Us Section */}
//             <section className="why_join_us">
//               <div className="container-fluid custom-container">
//                 <h2>Why Join Elevar Technology?</h2>
//                 <p className="section_description">
//                   We believe in creating an environment where innovation thrives and talent
//                   flourishes. Here's what makes us different.
//                 </p>
//                 <div className="row">
//                   {benefits.map((benefit, index) => (
//                     <div className="col-lg-4 col-md-6 col-12" key={index}>
//                       <div className="benefit_card" data-aos="fade-up">
//                         <div className="benefit_icon">{benefit.icon}</div>
//                         <h3>{benefit.title}</h3>
//                         <p>{benefit.description}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </section>

//             {/* Job Openings Section */}
//             <section className="job_openings" id="openings">
//               <div className="container-fluid custom-container">
//                 <h2>Current Job Openings</h2>
//                 <p className="section_description">
//                   Explore exciting career opportunities across various departments
//                 </p>

//                 {/* Department Filter */}
//                 <div className="department_filter">
//                   {departments.map((dept) => (
//                     <button
//                       key={dept}
//                       className={`filter_btn ${selectedDepartment === dept ? "active" : ""}`}
//                       onClick={() => setSelectedDepartment(dept)}
//                     >
//                       {dept}
//                     </button>
//                   ))}
//                 </div>

//                 {/* Job Listings */}
//                 <div className="row">
//                   {filteredJobs.map((job) => (
//                     <div className="col-lg-6 col-md-6 col-12" key={job.id}>
//                       <div className="job_card" data-aos="fade-up">
//                         <div className="job_header">
//                           <h3>{job.title}</h3>
//                           <span className="job_department">{job.department}</span>
//                         </div>
//                         <div className="job_meta">
//                           <span className="job_location">📍 {job.location}</span>
//                           <span className="job_type">💼 {job.type}</span>
//                           <span className="job_experience">⏱️ {job.experience}</span>
//                         </div>
//                         <p className="job_description">{job.description}</p>
//                         <button
//                           className="gradient job_apply_btn"
//                           onClick={() => setSelectedJob(job)}
//                         >
//                           View Details & Apply
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 {filteredJobs.length === 0 && (
//                   <div className="no_jobs">
//                     <p>No job openings available in this department at the moment.</p>
//                   </div>
//                 )}
//               </div>
//             </section>

//             {/* Job Details Modal */}
//             {selectedJob && (
//               <div className="job_modal_overlay" onClick={() => setSelectedJob(null)}>
//                 <div className="job_modal" onClick={(e) => e.stopPropagation()}>
//                   <button
//                     className="modal_close"
//                     onClick={() => setSelectedJob(null)}
//                   >
//                     ×
//                   </button>
//                   <div className="modal_header">
//                     <h2>{selectedJob.title}</h2>
//                     <span className="modal_department">{selectedJob.department}</span>
//                   </div>
//                   <div className="modal_meta">
//                     <span>📍 {selectedJob.location}</span>
//                     <span>💼 {selectedJob.type}</span>
//                     <span>⏱️ {selectedJob.experience}</span>
//                   </div>
//                   <div className="modal_content">
//                     <h3>Job Description</h3>
//                     <p>{selectedJob.description}</p>

//                     <h3>Key Responsibilities</h3>
//                     <ul>
//                       {selectedJob.responsibilities.map((resp, index) => (
//                         <li key={index}>{resp}</li>
//                       ))}
//                     </ul>

//                     <h3>Requirements</h3>
//                     <ul>
//                       {selectedJob.requirements.map((req, index) => (
//                         <li key={index}>{req}</li>
//                       ))}
//                     </ul>
//                   </div>
//                   <div className="modal_footer">
//                     <Link className="gradient apply_now_btn" to="/Contactus">
//                       Apply Now
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Contact Section */}
//             <section className="careers_contact" data-aos="fade-up">
//               <div className="container-fluid custom-container">
//                 <div className="row contact_side">
//                   <div className="col-lg-6 col-md-6 col-12">
//                     <h2>Don't See the Right Role?</h2>
//                     <p>
//                       We're always looking for talented individuals to join our team. Send us
//                       your resume and let us know how you can contribute to Elevar Technology.
//                     </p>
//                     <h3>Get In Touch</h3>
//                     <div className="address">
//                       <h2 data-aos="fade-right">
//                         <img src={Location} alt="Location" className="img-fluid" />
//                         Plot no-64 industrial estate, Perungudi, Chennai - 600 096.
//                       </h2>
//                       <h2 data-aos="fade-right">
//                         <img src={Email} alt="Email" className="img-fluid" />
//                         careers@elevartechnology.com
//                       </h2>
//                       <h2 data-aos="fade-right">
//                         <img src={Phone} alt="Phone" className="img-fluid" />
//                         +91 73972 96330, +91 84893 77117
//                       </h2>
//                     </div>
//                   </div>
//                   <div className="col-lg-6 col-md-6 col-12">
//                     <Contact />
//                   </div>
//                 </div>
//               </div>
//             </section>

//             <Footer />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }   






















// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import "./Careers.css";
// import Footer from "../Footer/Footer.js";
// import Loader from "../loader/loader.js";
// import Contact from "../Contact/Contactus.js";
// import Location from "../../assets/images/contact_loc.png";
// import Phone from "../../assets/images/contact_call.png";
// import Email from "../../assets/images/contact_mai.png";

// export default function Careers() {
//   const [loading, setLoading] = useState(true);
//   const [selectedDepartment, setSelectedDepartment] = useState("All");
//   const [selectedJob, setSelectedJob] = useState(null);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 2500);

//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       const header = document.querySelector("header");
//       if (window.scrollY > 50) {
//         header?.classList.add("fixedTop");
//       } else {
//         header?.classList.remove("fixedTop");
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     window.scrollTo(0, 0);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   // Job Openings Data
//   const jobOpenings = [
//     {
//       id: 1,
//       title: "SAP S/4HANA Consultant",
//       department: "SAP",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "3-5 years",
//       description: "We are looking for an experienced SAP S/4HANA consultant to join our team and help clients optimize their business processes.",
//       responsibilities: [
//         "Lead SAP S/4HANA implementation projects",
//         "Configure and customize SAP modules",
//         "Provide technical and functional expertise",
//         "Train end-users on SAP systems",
//         "Troubleshoot and resolve SAP issues"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science or related field",
//         "3-5 years of SAP S/4HANA experience",
//         "Strong knowledge of SAP modules (FI, CO, MM, SD)",
//         "SAP certification preferred",
//         "Excellent communication skills"
//       ]
//     },
//     {
//       id: 2,
//       title: "Full Stack Web Developer",
//       department: "Development",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "2-4 years",
//       description: "Join our development team to build cutting-edge web applications using modern technologies and frameworks.",
//       responsibilities: [
//         "Develop responsive web applications",
//         "Work with React, Node.js, and MongoDB",
//         "Collaborate with design and backend teams",
//         "Write clean, maintainable code",
//         "Participate in code reviews"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science",
//         "2-4 years of web development experience",
//         "Proficiency in React.js, Node.js, HTML, CSS",
//         "Experience with RESTful APIs",
//         "Strong problem-solving skills"
//       ]
//     },
//     {
//       id: 3,
//       title: "Mobile App Developer (iOS/Android)",
//       department: "Development",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "2-5 years",
//       description: "Create innovative mobile applications for iOS and Android platforms that deliver exceptional user experiences.",
//       responsibilities: [
//         "Design and build mobile applications",
//         "Work with React Native or Flutter",
//         "Integrate APIs and third-party services",
//         "Optimize app performance",
//         "Publish apps to App Store and Play Store"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science",
//         "2-5 years of mobile development experience",
//         "Experience with React Native or Flutter",
//         "Knowledge of iOS and Android platforms",
//         "Portfolio of published mobile apps"
//       ]
//     },
//     {
//       id: 4,
//       title: "Data Warehouse Analyst",
//       department: "Data",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "3-6 years",
//       description: "Help clients transform their data into actionable insights through effective data warehousing solutions.",
//       responsibilities: [
//         "Design and implement data warehouse solutions",
//         "Develop ETL processes",
//         "Create data models and schemas",
//         "Optimize database performance",
//         "Generate business intelligence reports"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science or related field",
//         "3-6 years of data warehousing experience",
//         "Strong SQL and database skills",
//         "Experience with ETL tools",
//         "Knowledge of BI tools (Tableau, Power BI)"
//       ]
//     },
//     {
//       id: 5,
//       title: "SAP ABAP Developer",
//       department: "SAP",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "2-4 years",
//       description: "Develop custom SAP applications and enhancements using ABAP programming.",
//       responsibilities: [
//         "Develop ABAP programs and enhancements",
//         "Create custom reports and interfaces",
//         "Debug and optimize ABAP code",
//         "Work with SAP Fiori and UI5",
//         "Support SAP system upgrades"
//       ],
//       requirements: [
//         "Bachelor's degree in Computer Science",
//         "2-4 years of ABAP development experience",
//         "Strong knowledge of ABAP Objects",
//         "Experience with SAP Fiori/UI5 is a plus",
//         "Good analytical and problem-solving skills"
//       ]
//     },
//     {
//       id: 6,
//       title: "UI/UX Designer",
//       department: "Design",
//       location: "Chennai, Tamil Nadu",
//       type: "Full-time",
//       experience: "2-4 years",
//       description: "Design beautiful, intuitive user interfaces that enhance user experience across web and mobile platforms.",
//       responsibilities: [
//         "Create user-centered design solutions",
//         "Develop wireframes and prototypes",
//         "Conduct user research and testing",
//         "Design responsive web and mobile interfaces",
//         "Collaborate with development teams"
//       ],
//       requirements: [
//         "Bachelor's degree in Design or related field",
//         "2-4 years of UI/UX design experience",
//         "Proficiency in Figma, Adobe XD, Sketch",
//         "Strong portfolio showcasing design work",
//         "Understanding of responsive design principles"
//       ]
//     }
//   ];

//   // Company Benefits
//   const benefits = [
//     {
//       icon: "💰",
//       title: "Competitive Salary",
//       description: "Industry-leading compensation packages"
//     },
//     {
//       icon: "🏥",
//       title: "Health Insurance",
//       description: "Comprehensive medical coverage for you and your family"
//     },
//     {
//       icon: "📚",
//       title: "Learning & Development",
//       description: "Training programs and certification support"
//     },
//     {
//       icon: "🖖",
//       title: "Flexible Hours",
//       description: "Work-life balance with flexible working hours"
//     },
//     {
//       icon: "🚀",
//       title: "Career Growth",
//       description: "Clear career progression paths"
//     },
//     {
//       icon: "🎉",
//       title: "Team Events",
//       description: "Regular team building activities and celebrations"
//     }
//   ];

//   // Filter jobs by department
//   const filteredJobs = selectedDepartment === "All" 
//     ? jobOpenings 
//     : jobOpenings.filter(job => job.department === selectedDepartment);

//   // Get unique departments
//   const departments = ["All", ...new Set(jobOpenings.map(job => job.department))];

//   return (
//     <div>
//       {loading ? (
//         <Loader />
//       ) : (
//         <div>
//           <div className="Careers_header">
//             {/* Banner Section */}
//             <section className="Careers_banner">
//               <div className="container-fluid custom-container">
//                 <div className="Careers_content">
//                   <div className="row">
//                     <div className="col-lg-8 col-md-12">
//                       <div className="Careers_content_head">
//                         <div>
//                           <ul className="breadcrumb">
//                             <li>
//                               <Link to="/">Home</Link>
//                             </li>
//                             <li>
//                               <Link to="/">Company</Link>
//                             </li>
//                             <li>Careers</li>
//                           </ul>
//                         </div>
//                         <h2>Join Our Team at Elevar Technology</h2>
//                         <p>
//                           Be part of a dynamic team that's shaping the future of technology.
//                           We're looking for talented individuals who are passionate about
//                           innovation and excellence.
//                         </p>
//                         <a href="#openings" className="gradient">
//                           View Open Positions
//                         </a>
//                       </div>
//                     </div>
//                     <div className="col-lg-4 col-md-12"></div>
//                   </div>
//                 </div>
//               </div>
//             </section>

//             {/* Why Join Us Section */}
//             <section className="why_join_us">
//               <div className="container-fluid custom-container">
//                 <h2>Why Join Elevar Technology?</h2>
//                 <p className="section_description">
//                   We believe in creating an environment where innovation thrives and talent
//                   flourishes. Here's what makes us different.
//                 </p>
//                 <div className="row">
//                   {benefits.map((benefit, index) => (
//                     <div className="col-lg-4 col-md-6 col-12" key={index}>
//                       <div className="benefit_card" data-aos="fade-up">
//                         <div className="benefit_icon">{benefit.icon}</div>
//                         <h3>{benefit.title}</h3>
//                         <p>{benefit.description}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </section>

//             {/* Job Openings Section */}
//             <section className="job_openings" id="openings">
//               <div className="container-fluid custom-container">
//                 <h2>Current Job Openings</h2>
//                 <p className="section_description">
//                   Explore exciting career opportunities across various departments
//                 </p>

//                 {/* Department Filter */}
//                 <div className="department_filter">
//                   {departments.map((dept) => (
//                     <button
//                       key={dept}
//                       className={`filter_btn ${selectedDepartment === dept ? "active" : ""}`}
//                       onClick={() => setSelectedDepartment(dept)}
//                     >
//                       {dept}
//                     </button>
//                   ))}
//                 </div>

//                 {/* Job Listings */}
//                 <div className="row">
//                   {filteredJobs.map((job) => (
//                     <div className="col-lg-6 col-md-6 col-12" key={job.id}>
//                       <div className="job_card" data-aos="fade-up">
//                         <div className="job_header">
//                           <h3>{job.title}</h3>
//                           <span className="job_department">{job.department}</span>
//                         </div>
//                         <div className="job_meta">
//                           <span className="job_location">📍 {job.location}</span>
//                           <span className="job_type">💼 {job.type}</span>
//                           <span className="job_experience">⏱️ {job.experience}</span>
//                         </div>
//                         <p className="job_description">{job.description}</p>
//                         <button
//                           className="gradient job_apply_btn"
//                           onClick={() => setSelectedJob(job)}
//                         >
//                           View Details & Apply
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 {filteredJobs.length === 0 && (
//                   <div className="no_jobs">
//                     <p>No job openings available in this department at the moment.</p>
//                   </div>
//                 )}
//               </div>
//             </section>

//             {/* Job Details Modal */}
//             {selectedJob && (
//               <div className="job_modal_overlay" onClick={() => setSelectedJob(null)}>
//                 <div className="job_modal" onClick={(e) => e.stopPropagation()}>
//                   <button
//                     className="modal_close"
//                     onClick={() => setSelectedJob(null)}
//                   >
//                     ×
//                   </button>
//                   <div className="modal_header">
//                     <h2>{selectedJob.title}</h2>
//                     <span className="modal_department">{selectedJob.department}</span>
//                   </div>
//                   <div className="modal_meta">
//                     <span>📍 {selectedJob.location}</span>
//                     <span>💼 {selectedJob.type}</span>
//                     <span>⏱️ {selectedJob.experience}</span>
//                   </div>
//                   <div className="modal_content">
//                     <h3>Job Description</h3>
//                     <p>{selectedJob.description}</p>

//                     <h3>Key Responsibilities</h3>
//                     <ul>
//                       {selectedJob.responsibilities.map((resp, index) => (
//                         <li key={index}>{resp}</li>
//                       ))}
//                     </ul>

//                     <h3>Requirements</h3>
//                     <ul>
//                       {selectedJob.requirements.map((req, index) => (
//                         <li key={index}>{req}</li>
//                       ))}
//                     </ul>
//                   </div>
//                   <div className="modal_footer">
//                     <Link className="gradient apply_now_btn" to="/Contactus">
//                       Apply Now
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Contact Section */}
//             <section className="careers_contact" data-aos="fade-up">
//               <div className="container-fluid custom-container">
//                 <div className="row contact_side">
//                   <div className="col-lg-6 col-md-6 col-12">
//                     <h2>Don't See the Right Role?</h2>
//                     <p>
//                       We're always looking for talented individuals to join our team. Send us
//                       your resume and let us know how you can contribute to Elevar Technology.
//                     </p>
//                     <h3>Get In Touch</h3>
//                     <div className="address">
//                       <h2 data-aos="fade-right">
//                         <img src={Location} alt="Location" className="img-fluid" />
//                         Plot no-64 industrial estate, Perungudi, Chennai - 600 096.
//                       </h2>
//                       <h2 data-aos="fade-right">
//                         <img src={Email} alt="Email" className="img-fluid" />
//                         careers@elevartechnology.com
//                       </h2>
//                       <h2 data-aos="fade-right">
//                         <img src={Phone} alt="Phone" className="img-fluid" />
//                         +91 73972 96330, +91 84893 77117
//                       </h2>
//                     </div>
//                   </div>
//                   <div className="col-lg-6 col-md-6 col-12">
//                     <Contact />
//                   </div>
//                 </div>
//               </div>
//             </section>

//             <Footer />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

















import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Careers.css";
import Footer from "../Footer/Footer.js";
import Loader from "../loader/loader.js";
import Contact from "../Contact/Contactus.js";
import ApplicationForm from "./ApplicationForm/ApplicationForm.js";
import Location from "../../assets/images/contact_loc.png";
import Phone from "../../assets/images/contact_call.png";
import Email from "../../assets/images/contact_mai.png";

export default function Careers() {
  const [loading, setLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplicationForm, setShowApplicationForm] = useState(false); // New state for application form
  const [applicationJobTitle, setApplicationJobTitle] = useState(""); // Track which job user is applying for

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector("header");
      if (window.scrollY > 50) {
        header?.classList.add("fixedTop");
      } else {
        header?.classList.remove("fixedTop");
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.scrollTo(0, 0);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Job Openings Data
  const jobOpenings = [
    {
      id: 1,
      title: "SAP S/4HANA Consultant",
      department: "SAP",
      location: "Chennai, Tamil Nadu",
      type: "Full-time",
      experience: "3-5 years",
      description: "We are looking for an experienced SAP S/4HANA consultant to join our team and help clients optimize their business processes.",
      responsibilities: [
        "Lead SAP S/4HANA implementation projects",
        "Configure and customize SAP modules",
        "Provide technical and functional expertise",
        "Train end-users on SAP systems",
        "Troubleshoot and resolve SAP issues"
      ],
      requirements: [
        "Bachelor's degree in Computer Science or related field",
        "3-5 years of SAP S/4HANA experience",
        "Strong knowledge of SAP modules (FI, CO, MM, SD)",
        "SAP certification preferred",
        "Excellent communication skills"
      ]
    },
    {
      id: 2,
      title: "Full Stack Web Developer",
      department: "Development",
      location: "Chennai, Tamil Nadu",
      type: "Full-time",
      experience: "2-4 years",
      description: "Join our development team to build cutting-edge web applications using modern technologies and frameworks.",
      responsibilities: [
        "Develop responsive web applications",
        "Work with React, Node.js, and MongoDB",
        "Collaborate with design and backend teams",
        "Write clean, maintainable code",
        "Participate in code reviews"
      ],
      requirements: [
        "Bachelor's degree in Computer Science",
        "2-4 years of web development experience",
        "Proficiency in React.js, Node.js, HTML, CSS",
        "Experience with RESTful APIs",
        "Strong problem-solving skills"
      ]
    },
    {
      id: 3,
      title: "Mobile App Developer (iOS/Android)",
      department: "Development",
      location: "Chennai, Tamil Nadu",
      type: "Full-time",
      experience: "2-5 years",
      description: "Create innovative mobile applications for iOS and Android platforms that deliver exceptional user experiences.",
      responsibilities: [
        "Design and build mobile applications",
        "Work with React Native or Flutter",
        "Integrate APIs and third-party services",
        "Optimize app performance",
        "Publish apps to App Store and Play Store"
      ],
      requirements: [
        "Bachelor's degree in Computer Science",
        "2-5 years of mobile development experience",
        "Experience with React Native or Flutter",
        "Knowledge of iOS and Android platforms",
        "Portfolio of published mobile apps"
      ]
    },
    {
      id: 4,
      title: "Data Warehouse Analyst",
      department: "Data",
      location: "Chennai, Tamil Nadu",
      type: "Full-time",
      experience: "3-6 years",
      description: "Help clients transform their data into actionable insights through effective data warehousing solutions.",
      responsibilities: [
        "Design and implement data warehouse solutions",
        "Develop ETL processes",
        "Create data models and schemas",
        "Optimize database performance",
        "Generate business intelligence reports"
      ],
      requirements: [
        "Bachelor's degree in Computer Science or related field",
        "3-6 years of data warehousing experience",
        "Strong SQL and database skills",
        "Experience with ETL tools",
        "Knowledge of BI tools (Tableau, Power BI)"
      ]
    },
    {
      id: 5,
      title: "SAP ABAP Developer",
      department: "SAP",
      location: "Chennai, Tamil Nadu",
      type: "Full-time",
      experience: "2-4 years",
      description: "Develop custom SAP applications and enhancements using ABAP programming.",
      responsibilities: [
        "Develop ABAP programs and enhancements",
        "Create custom reports and interfaces",
        "Debug and optimize ABAP code",
        "Work with SAP Fiori and UI5",
        "Support SAP system upgrades"
      ],
      requirements: [
        "Bachelor's degree in Computer Science",
        "2-4 years of ABAP development experience",
        "Strong knowledge of ABAP Objects",
        "Experience with SAP Fiori/UI5 is a plus",
        "Good analytical and problem-solving skills"
      ]
    },
    {
      id: 6,
      title: "UI/UX Designer",
      department: "Design",
      location: "Chennai, Tamil Nadu",
      type: "Full-time",
      experience: "2-4 years",
      description: "Design beautiful, intuitive user interfaces that enhance user experience across web and mobile platforms.",
      responsibilities: [
        "Create user-centered design solutions",
        "Develop wireframes and prototypes",
        "Conduct user research and testing",
        "Design responsive web and mobile interfaces",
        "Collaborate with development teams"
      ],
      requirements: [
        "Bachelor's degree in Design or related field",
        "2-4 years of UI/UX design experience",
        "Proficiency in Figma, Adobe XD, Sketch",
        "Strong portfolio showcasing design work",
        "Understanding of responsive design principles"
      ]
    }
  ];

  // Company Benefits
  const benefits = [
    {
      icon: "💰",
      title: "Competitive Salary",
      description: "Industry-leading compensation packages"
    },
    {
      icon: "🏥",
      title: "Health Insurance",
      description: "Comprehensive medical coverage for you and your family"
    },
    {
      icon: "📚",
      title: "Learning & Development",
      description: "Training programs and certification support"
    },
    {
      icon: "🏖️",
      title: "Flexible Hours",
      description: "Work-life balance with flexible working hours"
    },
    {
      icon: "🚀",
      title: "Career Growth",
      description: "Clear career progression paths"
    },
    {
      icon: "🎉",
      title: "Team Events",
      description: "Regular team building activities and celebrations"
    }
  ];

  // Filter jobs by department
  const filteredJobs = selectedDepartment === "All" 
    ? jobOpenings 
    : jobOpenings.filter(job => job.department === selectedDepartment);

  // Get unique departments
  const departments = ["All", ...new Set(jobOpenings.map(job => job.department))];

  // Handle Apply Now button click from modal
  const handleApplyNowClick = (jobTitle) => {
    setApplicationJobTitle(jobTitle);
    setSelectedJob(null); // Close job details modal
    setShowApplicationForm(true); // Open application form
  };

  return (
    <div>
      {loading ? (
        <Loader />
      ) : (
        <div>
          <div className="Careers_header">
            {/* Banner Section */}
            <section className="Careers_banner">
              <div className="container-fluid custom-container">
                <div className="Careers_content">
                  <div className="row">
                    <div className="col-lg-8 col-md-12">
                      <div className="Careers_content_head">
                        <div>
                          <ul className="breadcrumb">
                            <li>
                              <Link to="/">Home</Link>
                            </li>
                            <li>
                              <Link to="/">Company</Link>
                            </li>
                            <li>Careers</li>
                          </ul>
                        </div>
                        <h2>Join Our Team at Elevar Technology</h2>
                        <p>
                          Be part of a dynamic team that's shaping the future of technology.
                          We're looking for talented individuals who are passionate about
                          innovation and excellence.
                        </p>
                        <a href="#openings" className="gradient">
                          View Open Positions
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-12"></div>
                  </div>
                </div>
              </div>
            </section>

            {/* Why Join Us Section */}
            <section className="why_join_us">
              <div className="container-fluid custom-container">
                <h2>Why Join Elevar Technology?</h2>
                <p className="section_description">
                  We believe in creating an environment where innovation thrives and talent
                  flourishes. Here's what makes us different.
                </p>
                <div className="row">
                  {benefits.map((benefit, index) => (
                    <div className="col-lg-4 col-md-6 col-12" key={index}>
                      <div className="benefit_card" data-aos="fade-up">
                        <div className="benefit_icon">{benefit.icon}</div>
                        <h3>{benefit.title}</h3>
                        <p>{benefit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Job Openings Section */}
            <section className="job_openings" id="openings">
              <div className="container-fluid custom-container">
                <h2>Current Job Openings</h2>
                <p className="section_description">
                  Explore exciting career opportunities across various departments
                </p>

                {/* Department Filter */}
                <div className="department_filter">
                  {departments.map((dept) => (
                    <button
                      key={dept}
                      className={`filter_btn ${selectedDepartment === dept ? "active" : ""}`}
                      onClick={() => setSelectedDepartment(dept)}
                    >
                      {dept}
                    </button>
                  ))}
                </div>

                {/* Job Listings */}
                <div className="row">
                  {filteredJobs.map((job) => (
                    <div className="col-lg-6 col-md-6 col-12" key={job.id}>
                      <div className="job_card" data-aos="fade-up">
                        <div className="job_header">
                          <h3>{job.title}</h3>
                          <span className="job_department">{job.department}</span>
                        </div>
                        <div className="job_meta">
                          <span className="job_location">📍 {job.location}</span>
                          <span className="job_type">💼 {job.type}</span>
                          <span className="job_experience">⏱️ {job.experience}</span>
                        </div>
                        <p className="job_description">{job.description}</p>
                        <button
                          className="gradient job_apply_btn"
                          onClick={() => setSelectedJob(job)}
                        >
                          View Details & Apply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredJobs.length === 0 && (
                  <div className="no_jobs">
                    <p>No job openings available in this department at the moment.</p>
                  </div>
                )}
              </div>
            </section>

            {/* Job Details Modal */}
            {selectedJob && (
              <div className="job_modal_overlay" onClick={() => setSelectedJob(null)}>
                <div className="job_modal" onClick={(e) => e.stopPropagation()}>
                  <button
                    className="modal_close"
                    onClick={() => setSelectedJob(null)}
                  >
                    ×
                  </button>
                  <div className="modal_header">
                    <h2>{selectedJob.title}</h2>
                    <span className="modal_department">{selectedJob.department}</span>
                  </div>
                  <div className="modal_meta">
                    <span>📍 {selectedJob.location}</span>
                    <span>💼 {selectedJob.type}</span>
                    <span>⏱️ {selectedJob.experience}</span>
                  </div>
                  <div className="modal_content">
                    <h3>Job Description</h3>
                    <p>{selectedJob.description}</p>

                    <h3>Key Responsibilities</h3>
                    <ul>
                      {selectedJob.responsibilities.map((resp, index) => (
                        <li key={index}>{resp}</li>
                      ))}
                    </ul>

                    <h3>Requirements</h3>
                    <ul>
                      {selectedJob.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="modal_footer">
                    <button 
                      className="gradient apply_now_btn" 
                      onClick={() => handleApplyNowClick(selectedJob.title)}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Application Form Modal */}
            {showApplicationForm && (
              <ApplicationForm
                jobTitle={applicationJobTitle}
                positions={jobOpenings}
                onClose={() => setShowApplicationForm(false)}
              />
            )}

            {/* Contact Section */}
            <section className="careers_contact" data-aos="fade-up">
              <div className="container-fluid custom-container">
                <div className="row contact_side">
                  <div className="col-lg-6 col-md-6 col-12">
                    <h2>Don't See the Right Role?</h2>
                    <p>
                      We're always looking for talented individuals to join our team. Send us
                      your resume and let us know how you can contribute to Elevar Technology.
                    </p>
                    <h3>Get In Touch</h3>
                    <div className="address">
                      <h2 data-aos="fade-right">
                        <img src={Location} alt="Location" className="img-fluid" />
                        Plot no-64 industrial estate, Perungudi, Chennai - 600 096.
                      </h2>
                      <h2 data-aos="fade-right">
                        <img src={Email} alt="Email" className="img-fluid" />
                        careers@elevartechnology.com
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