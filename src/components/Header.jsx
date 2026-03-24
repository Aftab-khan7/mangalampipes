import React from "react";
import logo from '../assets/manglam-logo.png';


function Header() {
    
    return(
        <div>
        <div className="section-header section">
            <div className="headnav">
                <div className="haadnav-sm">
                <div className="logo">
                    <img src={logo} alt="Mangalam Logo" />
                </div>
                <div className="burger">
                    <p></p>
                    <p></p>
                    <p></p>
                </div>
                </div>
                <div className="navbar">
                    <ul className="nav-box">
                        <li className="nav-list"><a className="nav-link" href="#">About Us</a></li>
                        <li className="nav-list"><a className="nav-link" href="#">Products</a></li>
                        <li className="nav-list"><a className="nav-link contact" href="#">Contact us</a></li>
                    </ul>
                </div>
            </div>
        </div>
</div>
    );
}

export default Header