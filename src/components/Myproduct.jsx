import React from "react";
import productImage from '../assets/product-image.jpg';
import bgImage from '../assets/product-bgimage.png';
import trustBadge from '../assets/trust-badge.png';

function Product(){

    return(
        <div>
        <div className="section-product section">
            <div className="product-image">
                <img src={productImage} alt="Product Image" />
            </div>
            <div className="product-content">
                <div className="product-badge">
                    <div className="badge"><p>BIS Certified</p></div>
                    <div className="badge"><p>ISO Certified</p></div>
                    <div className="badge"><p>CE Certified</p></div>
                </div>
                <div className="product-title">
                    <h1>Premium HDPE Pipes & Coils for Modern Infrastructure</h1>
                </div>
                <div className="product-info">
                    <ul>
                        <li><i className="fa-solid fa-circle-check"></i>Leak-Proof Fusion Joints </li>
                        <li><i className="fa-solid fa-circle-check"></i>Chemical Resistance </li>
                        <li><i className="fa-solid fa-circle-check"></i>50+ Year Service Life </li>
                        <li><i className="fa-solid fa-circle-check"></i>Flexible Installation </li>
                        <li><i className="fa-solid fa-circle-check"></i>Flexible Installation </li>
                    </ul>
                </div>
                <div className="product-pricing">
                    <div className="price-range">
                    <p>Price Range</p>
                    <b>₹4,80,000 - 7,90,000</b>
                    </div>
                    <div className="product-policy pc-bg">
                        <p>Shipping: 6-12 days</p>
                        <p>Returns: If returned within 7 days</p>
                    </div>
                    <div className="product-certification pc-bg">
                    <p>Certifications: ISO Certified, BIS Certified</p>
                    </div>
                </div>
                <div className="product-button ">
                    <p className="button-one poduct-active">Get Custom Quote</p>
                    <p className="button-two">View Technical Specs <span><i class="fa-solid fa-chevron-right"></i></span></p>
                </div>
            </div>
        </div>
    
    <div className="trust-badge section">
        <p>Trusted by Hundreds of Companies Globally</p>
        <div className="trusted-images">
        <img src={trustBadge} alt="Badge" />
        <img src={trustBadge} alt="Badge" />
        <img src={trustBadge} alt="Badge" />
        <img src={trustBadge} alt="Badge" />
        <img src={trustBadge} alt="Badge" />
        <img src={trustBadge} alt="Badge" />
    </div>
    </div>
    
    
    
    
    </div>
    );
}

export default Product;