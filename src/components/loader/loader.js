
import React from "react";

import DP from "../../assets/images/DP.gif";
import {Link} from "react-router-dom";
const LogoLoader = () => {
  return (
    <div className="loader-container">
      <div className="loader_animations">
      <img src={DP} alt="Logo" className="logo-spinner" />
   
  
      </div>
    </div>
  );
};
export default LogoLoader;