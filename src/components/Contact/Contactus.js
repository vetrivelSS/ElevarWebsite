
import React from "react";

import {Link} from "react-router-dom";
export default function Contactus() {
 
  return (
    <>
        <div className="contact_form">
<div>
              <h2>Contact Us</h2>
              <p>We here to help you 24/7 with experts</p>
            </div>
            
              <div>
              <input type="text" placeholder="Name" />
              </div>
             <div>
             <input type="email" placeholder="Email" />
             </div>
                <div>
                <input type="number" placeholder="Enter your phone Number" />
                </div>
                <select id="type_of_business">
                <option value="">Services</option>
                <option value="Option 1">SAP- IMPLEMENTATION/SUPPORT</option>
                <option value="Option 1">DATA WAREHOUSING</option>
                <option value="Option 1">Web DESIGN</option>
                <option value="Option 1">SAP CONSULTING</option>
                <option value="Option 1">CORPORATE TRAINING</option>
                </select>
                 <div className="submit_btns">
                                      <Link className="gradient">Submit Now</Link>
                                  </div>
                </div>
       
   </>
  )
}
