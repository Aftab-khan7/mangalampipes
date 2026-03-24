import React, {useState} from "react";


function Faq(){
const [activeIndex, setActiveIndex] =useState(null);

    const faqs = [
        {
        que :'What is the purpose of a laser cutter for sheet metal? ',
        ans : 'It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.',
        },
        {
        que :'What are the benefits of using aluminum tubing in manufacturing?',
        ans : '2It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.',
        },
        {
        que :'How is aluminum tubing produced?',
        ans : '3It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.',
        },{
        que :'What are the common applications of aluminum tubing?',
        ans : '4It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.',
        },{
        que :'Can aluminum tubing be customized?',
        ans : '5It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.',
        }
        ];
        const toggleFAQ  = (index) =>{
            setActiveIndex(activeIndex === index ? null : index);
        }
return(
        <div>
            <div className="faq-section section">
            <h2><span className="faq-freq">Frequently</span> Asked Questions</h2>
            <div className="faq">
                {faqs.map((item, index) => (
        <div className="faq-box" key={index}>
            <div className="faq-q"
                onClick={()=> toggleFAQ(index)}
            >
                <p>{item.que}</p>
            </div>
            { activeIndex === index && (
            <div className="faq-a">
                <p>{item.ans}</p>
            </div>  
        )}
        </div>
))} 
</div>
            </div>

        <div className="email-catalouge section">
    <div className="catalouge-content">
        <p className="catalouge-head">Want us to email the entire catalogue?</p>
        <p>Enter your email and an expert will share the catalogue with you.</p>
    </div>
    <div className="catalouge-input">
        <input type="text" 
            placeholder="Email Address"
        />
        <p>Request Catalouge</p>
    </div>

        </div>


        </div>


    );
}
export default Faq;