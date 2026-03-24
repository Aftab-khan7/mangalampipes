import React , {useRef} from "react";
import rectangleImg from '../assets/rectangle.png';




function Industryinfo(){

const containerRef = useRef();
function scrollleft(){
    
        containerRef.current.scrollBy({
            left:-220,
            behaviour:"smooth",
        });
    
};
function scrollright(){
    
        containerRef.current.scrollBy({
            left:220,
            behaviour:"smooth",
        });
    
};

const cards = [
    {
         infoimage : rectangleImg,
         detailhead : "Fishnet Manufacturing",
         detaildesc : "High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications. ",
    }, {
         infoimage : rectangleImg,
         detailhead : "Fishnet Manufacturing",
         detaildesc : "High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications. ",
    }, {
         infoimage : rectangleImg,
         detailhead : "Fishnet Manufacturing",
         detaildesc : "High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications. ",
    }, {
         infoimage : rectangleImg,
         detailhead : "Fishnet Manufacturing",
         detaildesc : "High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications. ",
    }, {
         infoimage : rectangleImg,
         detailhead : "Fishnet Manufacturing",
         detaildesc : "High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications. ",
    },


];


    return(
        <div>

        <div className="section-indsutryinfo section">
            <div className="info-content">
                <div className="info-text">
                    <h2>Versatile Applications Across Industries</h2>
                    <p>From technical textiles to packaging materials, our precision-engineered machinery delivers superior performance across diverse applications.</p>
                </div>
                <div className="scroll-btn">
                    <div className="right-arrow arrow-circle" onClick={scrollright}><i className="fa-solid fa-arrow-right"></i> </div>

                    <div className="left-arrow arrow-circle" onClick={scrollleft}><i className="fa-solid fa-arrow-left"></i> </div>
                </div>
            </div>
            <div className="info-scroll" ref={containerRef}>
                {cards.map((item, index)=>(

                <div className="info-image" key={index}>
                    <img src={item.infoimage} alt="" />
                 <div className="industry-detail">
                    <p className="detail-head"> {item.detailhead}</p>
                    <p className="detail-desc">{item.detaildesc} </p>
                </div>
                
                </div>
                ))}
            </div>
        </div>
 </div>
    );
}
export default Industryinfo;
