// // import React from 'react';
// // import { Link } from 'react-router-dom';

// // export default function AWSSupport() {
// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
// //       {/* Hero Section */}
// //       <section className="relative py-20 px-4 overflow-hidden">
// //         <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-yellow-600/20 backdrop-blur-3xl"></div>
// //         <div className="container mx-auto relative z-10">
// //           <div className="max-w-4xl mx-auto text-center">
// //             <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
// //               AWS Support Services
// //             </h1>
// //             <p className="text-xl text-gray-300 mb-8">
// //               Expert Amazon Web Services Management & Optimization
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Overview Section */}
// //       <section className="py-16 px-4">
// //         <div className="container mx-auto max-w-6xl">
// //           <div className="bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-700">
// //             <h2 className="text-3xl font-bold mb-6 text-orange-400">Comprehensive AWS Solutions</h2>
// //             <p className="text-gray-300 text-lg leading-relaxed mb-6">
// //               Leverage the full power of Amazon Web Services with our expert support team. We help organizations design, 
// //               deploy, and manage scalable, secure, and cost-effective cloud infrastructure on AWS.
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* AWS Services We Support */}
// //       <section className="py-16 px-4 bg-gray-900/50">
// //         <div className="container mx-auto max-w-6xl">
// //           <h2 className="text-3xl font-bold mb-12 text-center">AWS Services We Manage</h2>
// //           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
// //             {[
// //               { name: 'EC2', icon: '🖥️', desc: 'Virtual Servers' },
// //               { name: 'S3', icon: '🗄️', desc: 'Object Storage' },
// //               { name: 'RDS', icon: '💾', desc: 'Databases' },
// //               { name: 'Lambda', icon: '⚡', desc: 'Serverless' },
// //               { name: 'EKS', icon: '☸️', desc: 'Kubernetes' },
// //               { name: 'CloudFront', icon: '🌐', desc: 'CDN' },
// //               { name: 'VPC', icon: '🔐', desc: 'Networking' },
// //               { name: 'Route 53', icon: '🔗', desc: 'DNS' }
// //             ].map((service, idx) => (
// //               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-orange-500">
// //                 <div className="text-4xl mb-3">{service.icon}</div>
// //                 <h3 className="text-lg font-semibold text-orange-400 mb-1">{service.name}</h3>
// //                 <p className="text-gray-400 text-sm">{service.desc}</p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Core Services */}
// //       <section className="py-16 px-4">
// //         <div className="container mx-auto max-w-6xl">
// //           <h2 className="text-3xl font-bold mb-12 text-center">Our AWS Services</h2>
// //           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
// //             {[
// //               { 
// //                 title: 'Architecture Design', 
// //                 desc: 'Well-architected framework implementation and best practices',
// //                 icon: '🏗️'
// //               },
// //               { 
// //                 title: 'Migration Services', 
// //                 desc: 'Seamless migration from on-premise to AWS cloud',
// //                 icon: '🚀'
// //               },
// //               { 
// //                 title: 'Cost Optimization', 
// //                 desc: 'Reserved instances, spot instances, and resource right-sizing',
// //                 icon: '💰'
// //               },
// //               { 
// //                 title: 'Security & Compliance', 
// //                 desc: 'IAM, Security Groups, WAF, and compliance management',
// //                 icon: '🔒'
// //               },
// //               { 
// //                 title: 'Monitoring & Logging', 
// //                 desc: 'CloudWatch, CloudTrail, and third-party integrations',
// //                 icon: '📊'
// //               },
// //               { 
// //                 title: 'Disaster Recovery', 
// //                 desc: 'Backup strategies, multi-region setup, and failover',
// //                 icon: '🛡️'
// //               },
// //               { 
// //                 title: 'Auto-Scaling', 
// //                 desc: 'Dynamic resource scaling based on demand',
// //                 icon: '📈'
// //               },
// //               { 
// //                 title: 'DevOps Integration', 
// //                 desc: 'CI/CD pipelines with CodePipeline, CodeBuild, CodeDeploy',
// //                 icon: '⚙️'
// //               },
// //               { 
// //                 title: '24/7 Support', 
// //                 desc: 'Round-the-clock monitoring and incident response',
// //                 icon: '🔄'
// //               }
// //             ].map((service, idx) => (
// //               <div key={idx} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-orange-500">
// //                 <div className="text-4xl mb-4">{service.icon}</div>
// //                 <h3 className="text-xl font-semibold mb-3 text-orange-400">{service.title}</h3>
// //                 <p className="text-gray-400">{service.desc}</p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Specialized Solutions */}
// //       <section className="py-16 px-4 bg-gray-900/50">
// //         <div className="container mx-auto max-w-6xl">
// //           <h2 className="text-3xl font-bold mb-12 text-center">Specialized AWS Solutions</h2>
// //           <div className="grid md:grid-cols-2 gap-8">
// //             {[
// //               {
// //                 title: 'Serverless Architecture',
// //                 features: ['Lambda functions', 'API Gateway', 'DynamoDB', 'EventBridge', 'Step Functions'],
// //                 icon: '⚡'
// //               },
// //               {
// //                 title: 'Big Data & Analytics',
// //                 features: ['Redshift', 'EMR', 'Athena', 'Kinesis', 'QuickSight'],
// //                 icon: '📊'
// //               },
// //               {
// //                 title: 'Machine Learning',
// //                 features: ['SageMaker', 'Rekognition', 'Comprehend', 'Forecast', 'Personalize'],
// //                 icon: '🤖'
// //               },
// //               {
// //                 title: 'Container Services',
// //                 features: ['ECS', 'EKS', 'Fargate', 'ECR', 'App Runner'],
// //                 icon: '🐳'
// //               }
// //             ].map((solution, idx) => (
// //               <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-orange-500 transition-all">
// //                 <div className="flex items-center mb-4">
// //                   <span className="text-4xl mr-4">{solution.icon}</span>
// //                   <h3 className="text-xl font-bold text-orange-400">{solution.title}</h3>
// //                 </div>
// //                 <ul className="space-y-2">
// //                   {solution.features.map((feature, i) => (
// //                     <li key={i} className="flex items-center text-gray-300">
// //                       <span className="text-orange-400 mr-2">▸</span>
// //                       {feature}
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Benefits */}
// //       <section className="py-16 px-4">
// //         <div className="container mx-auto max-w-6xl">
// //           <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Our AWS Support?</h2>
// //           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
// //             {[
// //               { title: 'AWS Certified', desc: 'Team of certified AWS professionals', icon: '🎓' },
// //               { title: 'Cost Savings', desc: 'Average 30-40% reduction in AWS costs', icon: '💵' },
// //               { title: 'High Availability', desc: '99.99% uptime SLA guarantee', icon: '⚡' },
// //               { title: 'Rapid Response', desc: 'Average response time under 15 minutes', icon: '⏱️' }
// //             ].map((benefit, idx) => (
// //               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-all border border-gray-700">
// //                 <div className="text-4xl mb-3">{benefit.icon}</div>
// //                 <h3 className="text-lg font-semibold mb-2 text-orange-400">{benefit.title}</h3>
// //                 <p className="text-gray-400 text-sm">{benefit.desc}</p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Support Packages */}
// //       <section className="py-16 px-4 bg-gray-900/50">
// //         <div className="container mx-auto max-w-6xl">
// //           <h2 className="text-3xl font-bold mb-12 text-center">Support Packages</h2>
// //           <div className="grid md:grid-cols-3 gap-8">
// //             {[
// //               {
// //                 name: 'Standard',
// //                 features: ['8x5 support', 'Monthly reviews', 'Basic monitoring', 'Cost reporting', 'Email support']
// //               },
// //               {
// //                 name: 'Professional',
// //                 features: ['24x7 support', 'Weekly reviews', 'Advanced monitoring', 'Cost optimization', 'Priority response', 'Dedicated engineer'],
// //                 highlighted: true
// //               },
// //               {
// //                 name: 'Enterprise',
// //                 features: ['24x7 premium support', 'Daily reviews', 'Full automation', 'Custom SLAs', 'Instant response', 'Solution architect']
// //               }
// //             ].map((pkg, idx) => (
// //               <div key={idx} className={`rounded-xl p-8 border transition-all ${
// //                 pkg.highlighted 
// //                   ? 'bg-gradient-to-br from-orange-600 to-yellow-600 border-orange-400 transform scale-105' 
// //                   : 'bg-gray-800 border-gray-700 hover:border-orange-500'
// //               }`}>
// //                 <h3 className="text-2xl font-bold mb-6 text-center">{pkg.name}</h3>
// //                 <ul className="space-y-4">
// //                   {pkg.features.map((feature, i) => (
// //                     <li key={i} className="flex items-start">
// //                       <span className="text-orange-400 mr-2">✓</span>
// //                       <span>{feature}</span>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA Section */}
// //       <section className="py-16 px-4 bg-gradient-to-r from-orange-600/20 to-yellow-600/20">
// //         <div className="container mx-auto max-w-4xl text-center">
// //           <h2 className="text-3xl font-bold mb-6">Accelerate Your AWS Journey</h2>
// //           <p className="text-xl text-gray-300 mb-8">
// //             Partner with AWS experts to maximize your cloud investment
// //           </p>
// //           <Link 
// //             to="/Contactus" 
// //             className="inline-block bg-gradient-to-r from-orange-500 to-yellow-500 px-8 py-4 rounded-lg font-semibold hover:from-orange-600 hover:to-yellow-600 transition-all transform hover:scale-105"
// //           >
// //             Get Started with AWS
// //           </Link>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // }





// import React from 'react';
// import { Link } from 'react-router-dom';

// export default function AWSSupport() {
//   return (
//     // Base container with the dark, fading background gradient
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      
//       {/* Hero Section */}
//       <section className="relative py-20 px-4 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-yellow-600/20 backdrop-blur-3xl"></div>
//         <div className="container mx-auto relative z-10">
//           <div className="max-w-4xl mx-auto text-center">
//             <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
//               AWS Support Services
//             </h1>
//             <p className="text-xl text-gray-300 mb-8">
//               Expert Amazon Web Services Management & Optimization
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Overview Section */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <div className="bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-700">
//             <h2 className="text-3xl font-bold mb-6 text-orange-400">Comprehensive AWS Solutions</h2>
//             <p className="text-gray-300 text-lg leading-relaxed mb-6">
//               Leverage the full power of Amazon Web Services with our expert support team. We help organizations design, 
//               deploy, and manage scalable, secure, and cost-effective cloud infrastructure on AWS.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* AWS Services We Support (Grid) */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">AWS Services We Manage</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               { name: 'EC2', icon: '🖥️', desc: 'Virtual Servers' },
//               { name: 'S3', icon: '🗄️', desc: 'Object Storage' },
//               { name: 'RDS', icon: '💾', desc: 'Databases' },
//               { name: 'Lambda', icon: '⚡', desc: 'Serverless' },
//               { name: 'EKS', icon: '☸️', desc: 'Kubernetes' },
//               { name: 'CloudFront', icon: '🌐', desc: 'CDN' },
//               { name: 'VPC', icon: '🔐', desc: 'Networking' },
//               { name: 'Route 53', icon: '🔗', desc: 'DNS' }
//             ].map((service, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-orange-500">
//                 <div className="text-4xl mb-3">{service.icon}</div>
//                 <h3 className="text-lg font-semibold text-orange-400 mb-1">{service.name}</h3>
//                 <p className="text-gray-400 text-sm">{service.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Core Services (Grid) */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Our AWS Services</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//               { title: 'Architecture Design', desc: 'Well-architected framework implementation and best practices', icon: '🏗️' },
//               { title: 'Migration Services', desc: 'Seamless migration from on-premise to AWS cloud', icon: '🚀' },
//               { title: 'Cost Optimization', desc: 'Reserved instances, spot instances, and resource right-sizing', icon: '💰' },
//               { title: 'Security & Compliance', desc: 'IAM, Security Groups, WAF, and compliance management', icon: '🔒' },
//               { title: 'Monitoring & Logging', desc: 'CloudWatch, CloudTrail, and third-party integrations', icon: '📊' },
//               { title: 'Disaster Recovery', desc: 'Backup strategies, multi-region setup, and failover', icon: '🛡️' },
//               { title: 'Auto-Scaling', desc: 'Dynamic resource scaling based on demand', icon: '📈' },
//               { title: 'DevOps Integration', desc: 'CI/CD pipelines with CodePipeline, CodeBuild, CodeDeploy', icon: '⚙️' },
//               { title: '24/7 Support', desc: 'Round-the-clock monitoring and incident response', icon: '🔄' }
//             ].map((service, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-all duration-300 border border-gray-700 hover:border-orange-500">
//                 <div className="text-4xl mb-4">{service.icon}</div>
//                 <h3 className="text-xl font-semibold mb-3 text-orange-400">{service.title}</h3>
//                 <p className="text-gray-400">{service.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Specialized Solutions (List Card) */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Specialized AWS Solutions</h2>
//           <div className="grid md:grid-cols-2 gap-8">
//             {[
//               {
//                 title: 'Serverless Architecture',
//                 features: ['Lambda functions', 'API Gateway', 'DynamoDB', 'EventBridge', 'Step Functions'],
//                 icon: '⚡'
//               },
//               {
//                 title: 'Big Data & Analytics',
//                 features: ['Redshift', 'EMR', 'Athena', 'Kinesis', 'QuickSight'],
//                 icon: '📊'
//               },
//               {
//                 title: 'Machine Learning',
//                 features: ['SageMaker', 'Rekognition', 'Comprehend', 'Forecast', 'Personalize'],
//                 icon: '🤖'
//               },
//               {
//                 title: 'Container Services',
//                 features: ['ECS', 'EKS', 'Fargate', 'ECR', 'App Runner'],
//                 icon: '🐳'
//               }
//             ].map((solution, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-orange-500 transition-all">
//                 <div className="flex items-center mb-4">
//                   <span className="text-4xl mr-4">{solution.icon}</span>
//                   <h3 className="text-xl font-bold text-orange-400">{solution.title}</h3>
//                 </div>
//                 <ul className="space-y-2">
//                   {solution.features.map((feature, i) => (
//                     <li key={i} className="flex items-center text-gray-300">
//                       <span className="text-orange-400 mr-2">▸</span>
//                       {feature}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Benefits (Small Cards) */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Our AWS Support?</h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[
//               { title: 'AWS Certified', desc: 'Team of certified AWS professionals', icon: '🎓' },
//               { title: 'Cost Savings', desc: 'Average 30-40% reduction in AWS costs', icon: '💵' },
//               { title: 'High Availability', desc: '99.99% uptime SLA guarantee', icon: '⚡' },
//               { title: 'Rapid Response', desc: 'Average response time under 15 minutes', icon: '⏱️' }
//             ].map((benefit, idx) => (
//               <div key={idx} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-all border border-gray-700">
//                 <div className="text-4xl mb-3">{benefit.icon}</div>
//                 <h3 className="text-lg font-semibold mb-2 text-orange-400">{benefit.title}</h3>
//                 <p className="text-gray-400 text-sm">{benefit.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Support Packages (Pricing Tiers) */}
//       <section className="py-16 px-4 bg-gray-900/50">
//         <div className="container mx-auto max-w-6xl">
//           <h2 className="text-3xl font-bold mb-12 text-center">Support Packages</h2>
//           <div className="grid md:grid-cols-3 gap-8">
//             {[
//               {
//                 name: 'Standard',
//                 features: ['8x5 support', 'Monthly reviews', 'Basic monitoring', 'Cost reporting', 'Email support'],
//                 highlighted: false
//               },
//               {
//                 name: 'Professional',
//                 features: ['24x7 support', 'Weekly reviews', 'Advanced monitoring', 'Cost optimization', 'Priority response', 'Dedicated engineer'],
//                 highlighted: true 
//               },
//               {
//                 name: 'Enterprise',
//                 features: ['24x7 premium support', 'Daily reviews', 'Full automation', 'Custom SLAs', 'Instant response', 'Solution architect'],
//                 highlighted: false
//               }
//             ].map((pkg, idx) => (
//               <div key={idx} className={`rounded-xl p-8 border transition-all ${
//                 pkg.highlighted 
//                   ? 'bg-gradient-to-br from-orange-600 to-yellow-600 border-orange-400 transform scale-105 shadow-2xl shadow-orange-500/50' 
//                   : 'bg-gray-800 border-gray-700 hover:border-orange-500'
//               }`}>
//                 <h3 className="text-2xl font-bold mb-6 text-center text-gray-900">{pkg.name}</h3>
//                 <ul className="space-y-4">
//                   {pkg.features.map((feature, i) => (
//                     <li key={i} className="flex items-start">
//                       {/* FIX: Set checkmark color to dark when highlighted */}
//                       <span className={`${pkg.highlighted ? 'text-gray-900' : 'text-orange-400'} mr-2`}>✓</span>
//                       {/* FIX: Set text color to dark when highlighted for readability */}
//                       <span className={`${pkg.highlighted ? 'text-gray-900' : 'text-white'}`}>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 px-4 bg-gradient-to-r from-orange-600/20 to-yellow-600/20">
//         <div className="container mx-auto max-w-4xl text-center">
//           <h2 className="text-3xl font-bold mb-6">Accelerate Your AWS Journey</h2>
//           <p className="text-xl text-gray-300 mb-8">
//             Partner with AWS experts to maximize your cloud investment
//           </p>
//           <Link 
//             to="/Contactus" 
//             className="inline-block bg-gradient-to-r from-orange-500 to-yellow-500 px-8 py-4 rounded-lg font-semibold text-gray-900 hover:from-orange-600 hover:to-yellow-600 transition-all transform hover:scale-105"
//           >
//             Get Started with AWS
//           </Link>
//         </div>
//       </section>
//     </div>
//   );
// }  
































import React, { useEffect } from 'react';
import Head from '../Header/Head.js';
import Footer from '../Footer/Footer';
import './AWS_Support.css';

const AWSSupport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const awsServices = [
    { name: 'EC2', icon: '🖥️', desc: 'Virtual Servers' },
    { name: 'S3', icon: '🗄️', desc: 'Object Storage' },
    { name: 'RDS', icon: '💾', desc: 'Databases' },
    { name: 'Lambda', icon: '⚡', desc: 'Serverless' },
    { name: 'EKS', icon: '☸️', desc: 'Kubernetes' },
    { name: 'CloudFront', icon: '🌐', desc: 'CDN' },
    { name: 'VPC', icon: '🔒', desc: 'Networking' },
    { name: 'Route 53', icon: '🔗', desc: 'DNS' }
  ];

  const coreServices = [
    { title: 'Architecture Design', desc: 'Well-architected framework implementation and best practices', icon: '🗝️' },
    { title: 'Migration Services', desc: 'Seamless migration from on-premise to AWS cloud', icon: '🚀' },
    { title: 'Cost Optimization', desc: 'Reserved instances, spot instances, and resource right-sizing', icon: '💰' },
    { title: 'Security & Compliance', desc: 'IAM, Security Groups, WAF, and compliance management', icon: '🔐' },
    { title: 'Monitoring & Logging', desc: 'CloudWatch, CloudTrail, and third-party integrations', icon: '📊' },
    { title: 'Disaster Recovery', desc: 'Backup strategies, multi-region setup, and failover', icon: '🛡️' },
    { title: 'Auto-Scaling', desc: 'Dynamic resource scaling based on demand', icon: '📈' },
    { title: 'DevOps Integration', desc: 'CI/CD pipelines with CodePipeline, CodeBuild, CodeDeploy', icon: '⚙️' },
    { title: '24/7 Support', desc: 'Round-the-clock monitoring and incident response', icon: '🔄' }
  ];

  const specializedSolutions = [
    {
      title: 'Serverless Architecture',
      features: ['Lambda functions', 'API Gateway', 'DynamoDB', 'EventBridge', 'Step Functions'],
      icon: '⚡'
    },
    {
      title: 'Big Data & Analytics',
      features: ['Redshift', 'EMR', 'Athena', 'Kinesis', 'QuickSight'],
      icon: '📊'
    },
    {
      title: 'Machine Learning',
      features: ['SageMaker', 'Rekognition', 'Comprehend', 'Forecast', 'Personalize'],
      icon: '🤖'
    },
    {
      title: 'Container Services',
      features: ['ECS', 'EKS', 'Fargate', 'ECR', 'App Runner'],
      icon: '🐳'
    }
  ];

  const benefits = [
    { title: 'AWS Certified', desc: 'Team of certified AWS professionals', icon: '🎓' },
    { title: 'Cost Savings', desc: 'Average 30-40% reduction in AWS costs', icon: '💵' },
    { title: 'High Availability', desc: '99.99% uptime SLA guarantee', icon: '⚡' },
    { title: 'Rapid Response', desc: 'Average response time under 15 minutes', icon: '⏱️' }
  ];

  const supportPackages = [
    {
      name: 'Standard',
      features: ['8x5 support', 'Monthly reviews', 'Basic monitoring', 'Cost reporting', 'Email support'],
      highlighted: false
    },
    {
      name: 'Professional',
      features: ['24x7 support', 'Weekly reviews', 'Advanced monitoring', 'Cost optimization', 'Priority response', 'Dedicated engineer'],
      highlighted: true 
    },
    {
      name: 'Enterprise',
      features: ['24x7 premium support', 'Daily reviews', 'Full automation', 'Custom SLAs', 'Instant response', 'Solution architect'],
      highlighted: false
    }
  ];

  return (
    <>
      <Head />
      <div className="aws-support-wrapper">
        <div className="aws-support-container">
          {/* Hero Section */}
          <section className="hero-section">
            <div className="container-fluid custom-container">
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">AWS Support Services</h1>
                  <p className="hero-subtitle">Expert Amazon Web Services Management & Optimization</p>
                </div>
                <div className="hero-image">
                  <div className="aws-illustration">
                    <div className="aws-cloud">☁️</div>
                    <div className="aws-badge">AWS</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Overview Section */}
          <section className="overview-section">
            <div className="container-fluid custom-container">
              <div className="overview-content">
                <h2 className="section-title">Comprehensive AWS Solutions</h2>
                <p className="section-description">
                  Leverage the full power of Amazon Web Services with our expert support team. We help organizations design, 
                  deploy, and manage scalable, secure, and cost-effective cloud infrastructure on AWS.
                </p>
              </div>
            </div>
          </section>

          {/* AWS Services We Support */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">AWS Services We Manage</h2>
              <div className="services-grid">
                {awsServices.map((service, idx) => (
                  <div key={idx} className="service-card">
                    <div className="service-icon">{service.icon}</div>
                    <h3 className="service-name">{service.name}</h3>
                    <p className="service-desc">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Core Services */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Our AWS Services</h2>
              <div className="core-services-grid">
                {coreServices.map((service, idx) => (
                  <div key={idx} className="core-service-card">
                    <div className="service-icon">{service.icon}</div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Specialized Solutions */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Specialized AWS Solutions</h2>
              <div className="specialized-grid">
                {specializedSolutions.map((solution, idx) => (
                  <div key={idx} className="specialized-card">
                    <div className="specialized-header">
                      <span className="specialized-icon">{solution.icon}</span>
                      <h3 className="specialized-title">{solution.title}</h3>
                    </div>
                    <ul className="specialized-list">
                      {solution.features.map((feature, i) => (
                        <li key={i}>
                          <span className="bullet">▸</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="feature-section feature-white">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Why Choose Our AWS Support?</h2>
              <div className="benefits-grid">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="benefit-card">
                    <div className="benefit-icon">{benefit.icon}</div>
                    <h3 className="benefit-title">{benefit.title}</h3>
                    <p className="benefit-desc">{benefit.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Support Packages */}
          <section className="feature-section feature-light">
            <div className="container-fluid custom-container">
              <h2 className="section-title">Support Packages</h2>
              <div className="packages-grid">
                {supportPackages.map((pkg, idx) => (
                  <div key={idx} className={`package-card ${pkg.highlighted ? 'highlighted' : ''}`}>
                    <h3 className="package-name">{pkg.name}</h3>
                    <ul className="package-features">
                      {pkg.features.map((feature, i) => (
                        <li key={i}>
                          <span className="check-icon">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="cta-section">
            <div className="container-fluid custom-container">
              <div className="cta-content">
                <h2 className="cta-title">Accelerate Your AWS Journey</h2>
                <p className="cta-text">
                  Partner with AWS experts to maximize your cloud investment
                </p>
                <a href="/Contactus" className="cta-button">
                  Get Started with AWS
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AWSSupport;