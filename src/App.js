// import React, { useEffect, useState } from "react";
// import Home from "./views/home.js";
// import Support_maintanance from "./components/Support_maintanance/Support_maintanance.js";
// import SAP_Implementation from "./components/SAP_Implementation/SAP_Implementation.js";
// import Upgrades_Migration from "./components/Upgrades-Migration/Upgrades-Migration.js";
// import Custom_SAP_Development from "./components/Custom_SAP_Development/Custom_SAP_Development.js";
// import Training_Consulting from "./components/Training_Consulting/Training_Consulting.js";
// import Data_Warehousing_Solutions from "./components/Data_Warehousing_Solutions/Data_Warehousing_Solutions.js";
// import WebAppDevelopment from "./components/WebAppDevelopment/WebAppDevelopment.js";
// import MobileAppDevelopment from "./components/MobileAppDevelopment/MobileAppDevelopment.js";
// import Web_design from "./components/Web_design/Web_design.js";
// import Contactus from "./components/Contactus/Contactus.js";
// import Loader from "./components/loader/loader.js";
// import Team from "./components/Team/Team.js";
// import Careers from "./components/Careers/Careers.js";
// import Products from "./components/Products/Products.js";
// import AboutUs from "./components/AboutUs/AboutUs.js"; // Added About Us import

// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import "./index.css";

// import Head from "./components/Header/Head.js";

// function App() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 2500);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <>
//       <div>
//         {loading ? (
//           <Loader />
//         ) : (
//           <BrowserRouter basename="/">
//             <Head />
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/AboutUs" element={<AboutUs />} /> {/* Added About Us route */}
//               <Route path="/Support_maintanance" element={<Support_maintanance />} />
//               <Route path="/Contactus" element={<Contactus />} />
//               <Route path="/Upgrades_Migration" element={<Upgrades_Migration />} />
//               <Route path="/SAP_Implementation" element={<SAP_Implementation />} />
//               <Route path="/Training_Consulting" element={<Training_Consulting />} />
//               <Route path="/Web_design" element={<Web_design />} />
//               <Route path="/Data_Warehousing_Solutions" element={<Data_Warehousing_Solutions />} />
//               <Route path="/Custom_SAP_Development" element={<Custom_SAP_Development />} />
//               <Route path="/Team" element={<Team />} />
//               <Route path="/WebAppDevelopment" element={<WebAppDevelopment />} />
//               <Route path="/MobileAppDevelopment" element={<MobileAppDevelopment />} />
//               <Route path="/Careers" element={<Careers />} />
//               <Route path="/Products" element={<Products />} />
//             </Routes>
//           </BrowserRouter>
//         )}
//       </div>
//     </>
//   );
// }

// export default App;
































import React, { useEffect, useState } from "react";
import Home from "./views/home.js";
import Support_maintanance from "./components/Support_maintanance/Support_maintanance.js";
import SAP_Implementation from "./components/SAP_Implementation/SAP_Implementation.js";
import Upgrades_Migration from "./components/Upgrades-Migration/Upgrades-Migration.js";
import Custom_SAP_Development from "./components/Custom_SAP_Development/Custom_SAP_Development.js";
import Training_Consulting from "./components/Training_Consulting/Training_Consulting.js";
import Data_Warehousing_Solutions from "./components/Data_Warehousing_Solutions/Data_Warehousing_Solutions.js";
import WebAppDevelopment from "./components/WebAppDevelopment/WebAppDevelopment.js";
import MobileAppDevelopment from "./components/MobileAppDevelopment/MobileAppDevelopment.js";
import Web_design from "./components/Web_design/Web_design.js";
import Contactus from "./components/Contactus/Contactus.js";
import Loader from "./components/loader/loader.js";
import Team from "./components/Team/Team.js";
import Careers from "./components/Careers/Careers.js";
import Products from "./components/Products/Products.js";
import AboutUs from "./components/AboutUs/AboutUs.js";

// Web Hosting Services
import HelpdeskSupport from "./components/HelpdeskSupport/Helpdesk_Support";
import DedicatedSupport from "./components/DedicatedSupport/Dedicated_Support.js";
import WebhostingPanelsSupport from "./components/WebhostingPanelsSupport/Webhosting_Panels_Support.js";
import DatacenterSupport from "./components/DatacenterSupport/Datacenter_Support.js";
import KubernetesContainerSupport from "./components/KubernetesContainerSupport/Kubernetes_Container_Support.js";
import VirtualizationSupport from "./components/Virtualization_Support/Virtualization_Support";
import MonitoringSupport from "./components/MonitoringSupport/Monitoring_Support.js";

// Cloud & DevOps Services
import AWSSupport from "./components/AWSSupport/AWS_Support.js";
import AzureSupport from "./components/AzureSupport/Azure_Support.js";
import GoogleCloudSupport from "./components/GoogleCloudSupport/Google_Cloud_Support.js";
import MultiCloudSupport from "./components/MultiCloudSupport/Multi_Cloud_Support.js";
import SecurityVulnerability from "./components/SecurityVulnerability/Security_Vulnerability";
import ApplicationSupport from "./components/ApplicationSupport/Application_Support";
import DevOpsSupport from "./components/DevOpsSupport/DevOps_Support.js";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";

import Head from "./components/Header/Head.js";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div>
        {loading ? (
          <Loader />
        ) : (
          <BrowserRouter basename="/">
            <Head />
            <Routes>
              {/* Main Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/AboutUs" element={<AboutUs />} />
              <Route path="/Team" element={<Team />} />
              <Route path="/Careers" element={<Careers />} />
              <Route path="/Products" element={<Products />} />
              <Route path="/Contactus" element={<Contactus />} />

              {/* SAP S/4 HANA Services */}
              <Route path="/SAP_Implementation" element={<SAP_Implementation />} />
              <Route path="/Support_maintanance" element={<Support_maintanance />} />
              <Route path="/Upgrades_Migration" element={<Upgrades_Migration />} />
              <Route path="/Custom_SAP_Development" element={<Custom_SAP_Development />} />
              <Route path="/Training_Consulting" element={<Training_Consulting />} />

              {/* Development Services */}
              <Route path="/Web_design" element={<Web_design />} />
              <Route path="/WebAppDevelopment" element={<WebAppDevelopment />} />
              <Route path="/MobileAppDevelopment" element={<MobileAppDevelopment />} />
              <Route path="/Data_Warehousing_Solutions" element={<Data_Warehousing_Solutions />} />

              {/* Web Hosting Services */}
              <Route path="/Helpdesk_Support" element={<HelpdeskSupport />} />
              <Route path="/Dedicated_Support" element={<DedicatedSupport />} />
              <Route path="/Webhosting_Panels_Support" element={<WebhostingPanelsSupport />} />
              <Route path="/Datacenter_Support" element={<DatacenterSupport />} />
              <Route path="/Kubernetes_Container_Support" element={<KubernetesContainerSupport />} />
              <Route path="/Virtualization_Support" element={<VirtualizationSupport />} />
              <Route path="/Monitoring_Support" element={<MonitoringSupport />} />

              {/* Cloud & DevOps Services */}
              <Route path="/AWS_Support" element={<AWSSupport />} />
              <Route path="/Azure_Support" element={<AzureSupport />} />
              <Route path="/Google_Cloud_Support" element={<GoogleCloudSupport />} />
              <Route path="/Multi_Cloud_Support" element={<MultiCloudSupport />} />
              <Route path="/Security_Vulnerability" element={<SecurityVulnerability />} />
              <Route path="/Application_Support" element={<ApplicationSupport />} />
              <Route path="/DevOps_Support" element={<DevOpsSupport />} />
            </Routes>
          </BrowserRouter>
        )}
      </div>
    </>
  );
}

export default App;