import React from "react";
import footerLogo from '../assets/manglam-logo.png';


function Mangalamfooter(){
    return(
        <div>

            <div className="section-footer section">
        <div className="footerlogo-section">
        <img src={footerLogo} alt="footer logo" />
        <div className="logo-content">
        <p>Premium <span> HDPE Pipes & Fittings</span> </p>
        <p><span> Manufacturer</span> in South India</p>
        </div>
        </div>


        <div className="footerinfo-section">
        <div className="footer-about">
            <h5>About Us</h5>
        <p><a href="3">About Us</a></p>
        </div>
        <div className="footer--category">
        <h5>Catergory</h5>
        <p><a href="#">Packaging Industry Solutions </a></p>
        <p><a href="#">Fishnet Manufacturing </a></p>
        <p><a href="#">PPMF/Tapes and Twines </a></p>
        <p><a href="#"> FIBC and Woven Sack</a></p>
        <p><a href="#">Carpet and Rugs Industry </a></p>
        <p><a href="#"> Technical Textiles</a></p>
        </div>
        <div className="footer-product">
        <h5>Products</h5>
        <p><a href="#">Two For One Twister </a></p>
        <p><a href="#"> TPRS Twister Machine</a></p>
        <p><a href="#">Ring Twisting Machines </a></p>
        <p><a href="#">Covering Machines </a></p>
        <p><a href="#"> Heat Setting Equipment</a></p>
        <p><a href="#">Servo Controlled Winders </a></p>
        </div>
        <div className="footer-contact">
        <h5>Contact</h5>
        <p><i class="fa-solid fa-location-dot"></i> 2126, Road No. 2, GIDC Sachin,</p> <p>Surat - 394 230 Gujarat, India </p>
        <p> <i class="fa-solid fa-phone"></i> +91-XXX-XXX-XXXX </p>
        <p> <i class="fa-regular fa-envelope"></i> info@meeraind.com </p>
        <p><i class="fa-solid fa-headset"></i>  support@meeraind.com </p>
        <hr />
        <p> 
            <a href="#"><i class="fa-brands fa-linkedin"></i> </a>
            <a href="#"><i class="fa-brands fa-x-twitter"></i> </a>
            <a href="#"> <i class="fa-brands fa-square-instagram"></i></a>
         </p>
        
        </div>




        </div>

            </div>



    
    </div>
    );
}
export default Mangalamfooter;